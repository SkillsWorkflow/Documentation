---
id: automations
title: 'Automações Genéricas'
description: "Ao contrário das outras integrações desta secção, esta não está ligada a um sistema externo específico."
sidebar_label: Automações Genéricas
---

### Descrição {#description}

**Generic Create Project** é um endpoint do `Skills Workflow`.

Ao contrário das outras integrações desta secção, esta não está ligada a um sistema externo específico. É um ponto de entrada já pronto e protegido por credenciais que permite a **qualquer** sistema criar um projeto no Skills Workflow chamando um endereço web, sem que tenha de ser construída primeiro uma integração à medida.

É esse o seu valor. Quando a intranet de um cliente, uma ferramenta interna, um formulário ou uma plataforma de automação precisa de abrir projetos no Skills Workflow, a resposta habitual é um projeto de desenvolvimento: acordar um payload, construir uma automação, testá-la, instalá-la. Este endpoint elimina esse passo para o caso mais comum de todos. A agência emite uma chave para quem precisa, essa pessoa envia os dados do projeto, e o projeto existe.

É intencionalmente restrito: cria projetos e nada mais.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

O endpoint é um **endereço web para onde o sistema chamador envia um pedido**: o Skills Workflow não consulta nada e não há agendamento. Cada chamada é autenticada com um id e um segredo de aplicação emitidos pela agência, enviados como cabeçalhos do pedido. Uma chamada sem credenciais válidas é rejeitada de imediato.

A resposta é imediata e diz ao chamador o que aconteceu: o projeto criado em caso de sucesso, ou o motivo da recusa.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

**Um pedido → um Projeto**

O sistema chamador fornece:

| Obrigatório | Significado |
| --- | --- |
| Nome | O nome do projeto |
| Data de início | Quando o projeto começa |
| Cliente | O cliente a que o projeto pertence |
| Natureza do projeto | O tipo de projeto |
| Responsável do projeto | O utilizador que será o responsável; o projeto é criado como se fosse por esta pessoa |
| Classificação | A classificação do projeto |

Se tudo estiver presente e for válido, o projeto é criado e movido automaticamente para a sua primeira etapa de workflow disponível, pelo que chega pronto para se trabalhar nele em vez de ficar num estado indefinido.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **Um id e um segredo de aplicação** para cada sistema autorizado a chamar o endpoint, guardados na configuração do Skills Workflow.
- **O endereço do endpoint**, entregue a quem está a fazer a integração.
- **Acordo sobre os valores** que o chamador vai enviar para cliente, natureza do projeto, responsável do projeto e classificação, uma vez que têm de corresponder a registos que já existem no Skills Workflow.

---

### Monitorização e Tratamento de Erros {#monitoring-and-error-handling}

Como o chamador recebe uma resposta síncrona, as falhas aparecem do lado dele e não em silêncio no Skills Workflow:

| Resposta | Significado |
| --- | --- |
| Não autorizado | O id ou o segredo de aplicação estava em falta ou errado |
| Rejeitado | Faltavam um ou mais campos obrigatórios no pedido |
| Recusado | Os dados estavam completos, mas o Skills Workflow não conseguiu criar o projeto; o motivo é devolvido |

Nada é criado se o pedido não for bem-sucedido no seu todo, pelo que uma chamada falhada nunca deixa um projeto meio feito.

---

### Bom Saber {#good-to-know}

- **Apenas projetos.** Os jobs, os briefings e tudo o resto continuam a precisar da sua própria integração.
- **O projeto é criado em nome do responsável indicado**, pelo que aparece no Skills Workflow atribuído a uma pessoa real e não a uma conta de sistema.
- As credenciais são o ponto de falha habitual: se um sistema que estava a funcionar deixar de criar projetos, a chave é a primeira coisa a verificar.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| Generic - Create Project | Automação | 1 | Ativa | Endpoint HTTP de entrada que autentica um pedido e cria um projeto no Skills Workflow |

Origem: `[Automations] [Integrations] Generic - Create Project v1 (Automation) {Active}.json`.

#### Como Funciona {#how-it-works}

A automação é exposta como um endpoint HTTP (`isApiCall: true` em todas as ações, sem agendador definido: corre a pedido quando é chamada, não com um temporizador).

1. **Authenticate** (subfluxo `AuthenticateSW`): lê a chave de configuração `Generic-Authentication`, que guarda a lista de pares `x-appId`/`x-appSecret` válidos, e compara com ela os cabeçalhos `X-AppId` / `X-AppSecret` do pedido recebido. Se algum dos cabeçalhos estiver em falta ou não corresponder, a automação devolve `401 Unauthorized`.
2. **ValidateRequest**: valida que o corpo do pedido existe e contém `name`, `beginDateUtc`, `clientId`, `projectNatureId`, `projectOwnerId` e `classificationId`. Os campos em falta devolvem `400` com o erro de validação no corpo.
3. **CreateProject**: `POST /api/v3/projects` com `OperationType: Create` e o corpo do pedido como `CreateModel`, usando `X-AppUser` definido com o `projectOwnerId` fornecido pelo chamador. Uma resposta diferente de `201` devolve `400` com o conteúdo do erro da API.
4. **GetAvailableStages**: `GET /api/workflowStateTransitions?documentTypeName=Skill.Module.BusinessObjects.Project&documentId={projectId}` para encontrar a primeira transição de workflow do projeto.
5. **MoveStageToFirstAvailable**: `POST /api/posts` com uma ação `Transition` para mover o novo projeto para essa primeira etapa disponível, limpando qualquer estado de workflow anterior.
6. Em caso de sucesso, devolve `200` com o conteúdo do projeto criado.

#### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- Entrada: um endpoint HTTP nesta automação (o URL não está presente na exportação; as automações são invocadas através do seu próprio URL de execução, identificado pelo id da automação).
- Saída (interna): chama a API do próprio Skills Workflow: `POST /api/v3/projects`, `GET /api/workflowStateTransitions`, `POST /api/posts`.
- Autenticação: par de cabeçalhos personalizados `X-AppId` / `X-AppSecret`, validado face à chave de configuração `Generic-Authentication`.

#### Configuração {#configuration}

- Chave de configuração **`Generic-Authentication`**: guarda os valores de `x-appId` e `x-appSecret` aceites. O seu conteúdo não faz parte da exportação.

#### Questões em Aberto {#open-questions}

- Não é possível determinar a partir da exportação que sistema(s) externo(s) chama(m) realmente este endpoint: o componente é genérico por conceção e não está limitado a um terceiro específico.
- Não é possível determinar a partir da exportação o URL do endpoint nem o(s) chamador(es) específico(s) autorizado(s) através de `Generic-Authentication`.
