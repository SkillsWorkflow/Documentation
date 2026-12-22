---
id: azure-devops
title: 'Azure DevOps'
description: "O Azure DevOps (Boards) é onde a equipe de desenvolvimento acompanha os seus work items."
sidebar_label: Azure DevOps
---

### Descrição {#description}

O Azure DevOps (Boards) é onde a equipe de desenvolvimento acompanha os seus work items. O Skills Workflow é onde o ticket foi aberto, priorizado e aprovado. Esta integração mantém os dois em sintonia, de modo que um ticket não precise ser registrado duas vezes e os dois registros não se desalinhem.

A lacuna que ela fecha é bem conhecida: um bug é reportado e aprovado no Skills Workflow, depois alguém o digita de novo no Azure DevOps e, a partir desse ponto, os dois sistemas têm vidas separadas. O desenvolvedor fecha o work item; o solicitante continua vendo o ticket aberto. Com esta integração, o work item é criado a partir do ticket, leva consigo o anexo do brief e acompanha a etapa do ticket automaticamente, com a alteração atribuída a quem de fato o moveu, e não a uma conta de serviço.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita pela API REST do Azure DevOps, autenticada com um token de acesso guardado na configuração do Skills Workflow. Não são necessários arquivos nem nenhum aplicativo instalado localmente.

Ela é **orientada a eventos** e funciona em uma única direção: o Skills Workflow é a fonte da verdade do ticket, e o Azure DevOps o acompanha. Nada do que é feito no quadro grava de volta no Skills Workflow.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

**Tickets → Work items do tipo Bug**

Um work item é criado para um ticket qualificado, na iteração atual da equipe, com o arquivo anexado ao brief do ticket enviado para ele.

Nem todo ticket se qualifica. Um ticket é ignorado, intencionalmente e sem criar nada, quando é uma customização, quando já tem um work item ou quando não está marcado como encontrado em uma build.

**Mudanças de etapa → status do work item**

À medida que o ticket avança, o estado do work item é atualizado para corresponder:

| O ticket passa para | Estado no Azure DevOps |
| --- | --- |
| Approved by PM | Approved by PM |
| PM Tests | PM Validation(Dev) |
| To Install | Done |

A atualização é registrada com o endereço de e-mail da pessoa que moveu o ticket, de modo que o quadro mostra quem de fato fez a alteração.

Qualquer outra mudança de etapa é ignorada, de modo que movimentações não relacionadas no Skills Workflow não geram ruído no quadro.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Uma organização, um projeto e uma equipe do Azure DevOps**, e um token de acesso com permissão para criar e atualizar work items e enviar anexos.
- **As três etapas de workflow** acima no tipo de documento do ticket, nomeadas de forma que possam ser associadas.
- **Endereços de e-mail de usuário que correspondam** entre o Skills Workflow e o Azure DevOps, para que a mudança de status possa ser atribuída corretamente.

---

### Bom Saber {#good-to-know}

- **Apenas as três etapas acima movem o work item.** Se essas etapas forem renomeadas, o mapeamento precisa ser atualizado para corresponder.
- **Um ticket cria apenas um work item**: a integração verifica antes, de modo que disparar de novo não produz duplicados.
- **As customizações são excluídas por design**, assim como os tickets não encontrados em uma build.
- A integração é unidirecional. Fechar um work item no Azure DevOps não move o ticket no Skills Workflow.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| Azure DevOps - Create Work Item in Visual Studio | Automação | 2 | Ativa | Cria um work item do tipo Bug no Azure DevOps para um deliverable qualificado, com o arquivo do seu brief anexado |
| Azure DevOps - Update work item stage | Automação | 1 | Ativa | Atualiza o `System.State` do work item do Azure DevOps quando a etapa do deliverable do Skills Workflow muda |
| Azure DevOps - Update work item stage based on Ticket stage | Webhook | 1 | Ativo | Dispara "Update work item stage" sempre que a etapa de um deliverable muda para To Install, Approved by PM ou PM Tests |

Origem: `[Azure DevOps] [Integrations] Create Work Item in Azure DevOps v2 (Automation) {Active}.json`, `[Azure DevOps] [Integrations] Update work item stage v1 (Automation) {Active}.json`, `[Azure DevOps] [Integrations] Update work item stage based on Ticket stage v1 (Webhook) {Active}.json`.

#### Como Funciona {#how-it-works}

**Criação de um work item** (`Create Work Item in Azure DevOps`, disparada sob demanda por uma requisição de entrada com `event.documentId.id`; a exportação não inclui o webhook/botão que a dispara):
1. `POST /api/analytics/globalQuery/GetJobWorkItemAndBriefById/execute` procura o deliverable/brief pelo id e verifica os flags `IsCustomization`, `HasWorkItem` e `HasFoundInBuild`. Se for uma customização, já tiver um work item ou não tiver sido encontrado na build, a automação sai sem criar nada.
2. Caso contrário, ela lê a chave de configuração `AzureDevOps` para obter o token de autenticação, obtém a iteração atual da equipe (`GET .../<team>/_apis/work/teamsettings/iterations`) e cria o work item (`POST .../_apis/wit/workitems/$Bug`).
3. Ela baixa o arquivo do brief do Skills Workflow (`GET /api/v3/file-system/files/{id}/content`, depois o link de download retornado), anexa-o ao novo work item (`POST .../_apis/wit/attachments`, depois `PATCH .../_apis/wit/workitems/{id}` para vincular o anexo) e grava o resultado de volta no deliverable (`POST /api/posts`).

**Sincronização de status** (webhook `Update work item stage based on Ticket stage` → automação `Update work item stage`, confirmado pela correspondência do id de automação `4369ef13-ade2-4bb1-a60f-8909a0b1a0fe`):
1. O webhook escuta eventos `StageUpdated` em `Skill.Module.BusinessObjects.Deliverable` em que o nome da transição é "To Install", "Approved by PM" ou "PM Tests".
2. A automação procura o work item e o e-mail do usuário (`POST /api/analytics/globalQuery/execute?queryName=WorkItemUserMail`), mapeia o nome da transição para um estado do Azure DevOps (`To Install`→`Done`, `PM Tests`→`PM Validation(Dev)`, `Approved by PM`→`Approved by PM`) e enfileira um patch em segundo plano dos campos `System.State` e `System.ChangedBy` do work item (id do workflow de destino `7d5b3107-0afb-4f2f-87c0-aa746dd3f77c`, que não faz parte desta exportação).

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- API REST v6.0 do Azure DevOps, organização `<organization>`, projeto `<project>`, equipe `<team>` (`dev.azure.com/<organization>/<project>/...`):
  - `GET .../<team>/_apis/work/teamsettings/iterations`
  - `POST .../_apis/wit/workitems/$Bug`
  - `PATCH .../_apis/wit/workitems/{id}`
  - `POST .../_apis/wit/attachments`
  - Autenticação: token bearer/PAT lido da chave de configuração `AzureDevOps`.
- Endpoints de API/analytics do próprio Skills Workflow: queries globais `GetJobWorkItemAndBriefById` e `WorkItemUserMail`, `/api/v3/file-system/files/{id}/content`, `/api/posts`.

#### Configuração {#configuration}

- Chave de configuração **`AzureDevOps`**: guarda o token de acesso do Azure DevOps. O seu conteúdo não faz parte da exportação.
- Duas queries globais (analytics) do Skills Workflow, `GetJobWorkItemAndBriefById` e `WorkItemUserMail`, são referenciadas pelo nome, mas não estão incluídas nesta exportação; não é possível determinar a sua lógica exata (como "customização" e "encontrado na build" são determinados).

#### Questões em Aberto {#open-questions}

- O que dispara `Create Work Item in Azure DevOps` (um webhook, um botão de painel ou outra automação) não está incluído nesta exportação.
- O workflow de destino em segundo plano `7d5b3107-0afb-4f2f-87c0-aa746dd3f77c`, que de fato executa o patch de estado no Azure DevOps, não faz parte desta exportação.
