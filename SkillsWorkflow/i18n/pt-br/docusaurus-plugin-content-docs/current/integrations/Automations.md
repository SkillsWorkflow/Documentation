---
id: automations
title: 'Automações Genéricas'
description: "Ao contrário das outras integrações desta seção, esta não está vinculada a um sistema externo específico."
sidebar_label: Automações Genéricas
---

### Descrição {#description}

**Generic Create Project** é um endpoint no `Skills Workflow`.

Ao contrário das outras integrações desta seção, esta não está vinculada a um sistema externo específico. É um ponto de entrada pronto e protegido por credenciais que permite a **qualquer** sistema criar um projeto no Skills Workflow chamando um endereço web, sem que seja preciso construir antes uma integração sob medida para isso.

Esse é o seu valor. Quando a intranet de um cliente, uma ferramenta interna, um formulário ou uma plataforma de automação precisa abrir projetos no Skills Workflow, a resposta habitual é um projeto de desenvolvimento: combinar um payload, construir uma automação, testá-la, implantá-la. Este endpoint elimina essa etapa para o caso mais comum de todos. A agência emite uma chave para quem precisa, essa pessoa envia os detalhes do projeto, e o projeto passa a existir.

Ele é intencionalmente restrito: cria projetos, e nada mais.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

O endpoint é um **endereço web para o qual o sistema chamador envia um POST**: o Skills Workflow não consulta nada periodicamente e não há agendamento. Toda chamada é autenticada com um id de aplicação e um segredo emitidos pela agência, enviados como cabeçalhos da requisição. Uma chamada sem credenciais válidas é rejeitada de imediato.

A resposta é imediata e informa ao chamador o que aconteceu: o projeto criado, em caso de sucesso, ou o motivo da recusa.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

**Uma requisição → um Projeto**

O sistema chamador fornece:

| Obrigatório | Significado |
| --- | --- |
| Nome | O nome do projeto |
| Data de início | Quando o projeto começa |
| Cliente | O cliente ao qual o projeto pertence |
| Natureza do projeto | O tipo de projeto |
| Responsável pelo projeto | O usuário que será o responsável; o projeto é criado como se fosse por essa pessoa |
| Classificação | A classificação do projeto |

Se tudo estiver presente e válido, o projeto é criado e movido automaticamente para a sua primeira etapa de workflow disponível, de modo que ele chega pronto para ser trabalhado, em vez de ficar em um estado de limbo.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Um id de aplicação e um segredo** para cada sistema autorizado a chamar o endpoint, guardados na configuração do Skills Workflow.
- **O endereço do endpoint**, entregue a quem estiver fazendo a integração.
- **Acordo sobre os valores** que o chamador enviará para cliente, natureza do projeto, responsável pelo projeto e classificação, já que eles precisam corresponder a registros que já existem no Skills Workflow.

---

### Monitoramento e Tratamento de Erros {#monitoring-and-error-handling}

Como o chamador recebe uma resposta de forma síncrona, as falhas aparecem do lado dele, e não silenciosamente no Skills Workflow:

| Resposta | Significado |
| --- | --- |
| Não autorizada | O id de aplicação ou o segredo estava ausente ou errado |
| Rejeitada | Um ou mais campos obrigatórios estavam ausentes na requisição |
| Recusada | Os detalhes estavam completos, mas o Skills Workflow não conseguiu criar o projeto; o motivo é retornado |

Nada é criado a menos que a requisição inteira tenha sucesso, de modo que uma chamada com falha nunca deixa um projeto pela metade.

---

### Bom Saber {#good-to-know}

- **Apenas projetos.** Jobs, briefs e todo o resto ainda precisam da sua própria integração.
- **O projeto é criado como o responsável informado**, de modo que ele aparece no Skills Workflow atribuído a uma pessoa real, e não a uma conta de sistema.
- As credenciais são o ponto de falha habitual: se um sistema que estava funcionando parar de criar projetos, a chave é a primeira coisa a verificar.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| Generic - Create Project | Automação | 1 | Ativa | Endpoint HTTP de entrada que autentica uma requisição e cria um projeto no Skills Workflow |

Origem: `[Automations] [Integrations] Generic - Create Project v1 (Automation) {Active}.json`.

#### Como Funciona {#how-it-works}

A automação é exposta como um endpoint HTTP (`isApiCall: true` em todas as ações, sem agendador definido; ela é executada sob demanda quando chamada, não por temporizador).

1. **Authenticate** (subfluxo `AuthenticateSW`): lê a chave de configuração `Generic-Authentication`, que guarda a lista de pares `x-appId`/`x-appSecret` válidos, e compara com ela os cabeçalhos `X-AppId` / `X-AppSecret` da requisição recebida. Se um dos cabeçalhos estiver ausente ou não corresponder, a automação retorna `401 Unauthorized`.
2. **ValidateRequest**: valida que o corpo da requisição está presente e contém `name`, `beginDateUtc`, `clientId`, `projectNatureId`, `projectOwnerId` e `classificationId`. Campos ausentes retornam `400` com o erro de validação como corpo.
3. **CreateProject**: `POST /api/v3/projects` com `OperationType: Create` e o corpo da requisição como `CreateModel`, usando `X-AppUser` definido com o `projectOwnerId` informado pelo chamador. Uma resposta diferente de `201` retorna `400` com o conteúdo de erro da API.
4. **GetAvailableStages**: `GET /api/workflowStateTransitions?documentTypeName=Skill.Module.BusinessObjects.Project&documentId={projectId}` para encontrar a primeira transição de workflow do projeto.
5. **MoveStageToFirstAvailable**: `POST /api/posts` com uma ação `Transition` para mover o novo projeto para essa primeira etapa disponível, limpando qualquer estado de workflow anterior.
6. Em caso de sucesso, retorna `200` com o conteúdo do projeto criado.

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- Entrada: um endpoint HTTP nesta automação (a URL não está presente na exportação; as automações são invocadas pela sua própria URL de execução, identificada pelo id da automação).
- Saída (interna): chama a API do próprio Skills Workflow: `POST /api/v3/projects`, `GET /api/workflowStateTransitions`, `POST /api/posts`.
- Autenticação: par de cabeçalhos personalizados `X-AppId` / `X-AppSecret`, validado com a chave de configuração `Generic-Authentication`.

#### Configuração {#configuration}

- Chave de configuração **`Generic-Authentication`**: guarda os valores aceitos de `x-appId` e `x-appSecret`. O seu conteúdo não faz parte da exportação.

#### Questões em Aberto {#open-questions}

- Não é possível determinar pela exportação quais sistemas externos de fato chamam este endpoint; o componente é genérico por design e não está limitado a um terceiro específico.
- Não é possível determinar pela exportação a URL do endpoint nem os chamadores específicos autorizados via `Generic-Authentication`.
