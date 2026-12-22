---
id: azure-devops
title: 'Azure DevOps'
description: "O Azure DevOps (Boards) é onde a equipa de desenvolvimento acompanha os seus work items."
sidebar_label: Azure DevOps
---

### Descrição {#description}

O Azure DevOps (Boards) é onde a equipa de desenvolvimento acompanha os seus work items. O Skills Workflow é onde o ticket foi aberto, priorizado e aprovado. Esta integração mantém os dois a par, para que um ticket não tenha de ser registado duas vezes e os dois registos não se afastem.

A lacuna que fecha é conhecida: um bug é reportado e aprovado no Skills Workflow, depois alguém volta a escrevê-lo no Azure DevOps e, a partir daí, os dois sistemas têm vidas separadas. O programador fecha o work item; quem fez o pedido continua a ver o ticket aberto. Com esta integração, o work item é criado a partir do ticket, leva consigo o anexo do briefing e segue automaticamente a etapa do ticket, com a alteração atribuída a quem realmente o moveu e não a uma conta de serviço.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita através da API REST do Azure DevOps, autenticada com um token de acesso guardado na configuração do Skills Workflow. Não são necessários ficheiros nem nenhuma aplicação instalada localmente.

É **orientada a eventos** e corre numa só direção: o Skills Workflow é a fonte de verdade do ticket, e o Azure DevOps segue-o. Nada do que é feito no quadro escreve de volta no Skills Workflow.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

**Tickets → Work items do tipo Bug**

É criado um work item para um ticket elegível, na iteração atual da equipa, com o ficheiro anexado ao briefing do ticket carregado para ele.

Nem todos os tickets são elegíveis. Um ticket é ignorado, intencionalmente e sem criar nada, quando é uma customização, quando já tem um work item ou quando não está marcado como encontrado num build.

**Mudanças de etapa → estado do work item**

À medida que o ticket avança, o estado do work item é atualizado em conformidade:

| O ticket passa para | Estado no Azure DevOps |
| --- | --- |
| Approved by PM | Approved by PM |
| PM Tests | PM Validation(Dev) |
| To Install | Done |

A atualização é registada com o endereço de e-mail da pessoa que moveu o ticket, pelo que o quadro mostra quem fez realmente a alteração.

Qualquer outra mudança de etapa é ignorada, pelo que a movimentação não relacionada no Skills Workflow não cria ruído no quadro.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **Uma organização, um projeto e uma equipa do Azure DevOps**, e um token de acesso com permissão para criar e atualizar work items e carregar anexos.
- **As três etapas de workflow** acima no tipo de documento do ticket, com nomes que permitam fazer a correspondência.
- **Endereços de e-mail dos utilizadores que coincidam** entre o Skills Workflow e o Azure DevOps, para que a mudança de estado possa ser atribuída corretamente.

---

### Bom Saber {#good-to-know}

- **Só as três etapas acima movem o work item.** Se essas etapas mudarem de nome, o mapeamento tem de ser atualizado em conformidade.
- **Um ticket cria sempre um único work item**: a integração verifica primeiro, pelo que voltar a disparar não produz duplicados.
- **As customizações são excluídas por conceção**, tal como os tickets não encontrados num build.
- A integração é unidirecional. Fechar um work item no Azure DevOps não move o ticket no Skills Workflow.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| Azure DevOps - Create Work Item in Visual Studio | Automação | 2 | Ativa | Cria um work item do tipo Bug no Azure DevOps para um deliverable elegível, com o ficheiro do seu briefing anexado |
| Azure DevOps - Update work item stage | Automação | 1 | Ativa | Atualiza o `System.State` do work item do Azure DevOps quando a etapa do deliverable do Skills Workflow muda |
| Azure DevOps - Update work item stage based on Ticket stage | Webhook | 1 | Ativo | Dispara a "Update work item stage" sempre que a etapa de um deliverable muda para To Install, Approved by PM ou PM Tests |

Origem: `[Azure DevOps] [Integrations] Create Work Item in Azure DevOps v2 (Automation) {Active}.json`, `[Azure DevOps] [Integrations] Update work item stage v1 (Automation) {Active}.json`, `[Azure DevOps] [Integrations] Update work item stage based on Ticket stage v1 (Webhook) {Active}.json`.

#### Como Funciona {#how-it-works}

**Criar um work item** (`Create Work Item in Azure DevOps`, disparada a pedido por um pedido de entrada que transporta `event.documentId.id`; a exportação não inclui o webhook/botão que a dispara):
1. `POST /api/analytics/globalQuery/GetJobWorkItemAndBriefById/execute` procura o deliverable/briefing pelo id e verifica as flags `IsCustomization`, `HasWorkItem` e `HasFoundInBuild`. Se for uma customização, já tiver um work item ou não tiver sido encontrado no build, a automação termina sem criar nada.
2. Caso contrário, lê a chave de configuração `AzureDevOps` para obter o token de autenticação, obtém a iteração atual da equipa (`GET .../<team>/_apis/work/teamsettings/iterations`) e cria o work item (`POST .../_apis/wit/workitems/$Bug`).
3. Descarrega o ficheiro do briefing do Skills Workflow (`GET /api/v3/file-system/files/{id}/content`, e depois a ligação de download devolvida), anexa-o ao novo work item (`POST .../_apis/wit/attachments`, e depois `PATCH .../_apis/wit/workitems/{id}` para ligar o anexo) e escreve o resultado de volta no deliverable (`POST /api/posts`).

**Sincronizar o estado** (webhook `Update work item stage based on Ticket stage` → automação `Update work item stage`, confirmado pela correspondência do id da automação `4369ef13-ade2-4bb1-a60f-8909a0b1a0fe`):
1. O webhook escuta eventos `StageUpdated` em `Skill.Module.BusinessObjects.Deliverable` em que o nome da transição é "To Install", "Approved by PM" ou "PM Tests".
2. A automação procura o work item e o e-mail do utilizador (`POST /api/analytics/globalQuery/execute?queryName=WorkItemUserMail`), mapeia o nome da transição para um estado do Azure DevOps (`To Install`→`Done`, `PM Tests`→`PM Validation(Dev)`, `Approved by PM`→`Approved by PM`) e coloca em fila uma alteração em segundo plano dos campos `System.State` e `System.ChangedBy` do work item (id do workflow de destino `7d5b3107-0afb-4f2f-87c0-aa746dd3f77c`, que não faz parte desta exportação).

#### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- API REST v6.0 do Azure DevOps, organização `<organization>`, projeto `<project>`, equipa `<team>` (`dev.azure.com/<organization>/<project>/...`):
  - `GET .../<team>/_apis/work/teamsettings/iterations`
  - `POST .../_apis/wit/workitems/$Bug`
  - `PATCH .../_apis/wit/workitems/{id}`
  - `POST .../_apis/wit/attachments`
  - Autenticação: token bearer/PAT lido da chave de configuração `AzureDevOps`.
- Endpoints da API/analytics do próprio Skills Workflow: queries globais `GetJobWorkItemAndBriefById` e `WorkItemUserMail`, `/api/v3/file-system/files/{id}/content`, `/api/posts`.

#### Configuração {#configuration}

- Chave de configuração **`AzureDevOps`**: guarda o token de acesso do Azure DevOps. O seu conteúdo não faz parte da exportação.
- Duas queries globais (analytics) do Skills Workflow, `GetJobWorkItemAndBriefById` e `WorkItemUserMail`, são referidas pelo nome mas não estão incluídas nesta exportação. Não é possível determinar a sua lógica exata (como são determinados "customização" e "encontrado no build").

#### Questões em Aberto {#open-questions}

- O que dispara a `Create Work Item in Azure DevOps` (um webhook, um botão de painel ou outra automação) não está incluído nesta exportação.
- O workflow de destino em segundo plano `7d5b3107-0afb-4f2f-87c0-aa746dd3f77c`, que faz realmente a alteração de estado no Azure DevOps, não faz parte desta exportação.
