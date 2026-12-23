---
id: stages
title: Stages
description: "Uma etapa representa um estado em que um documento pode estar em qualquer momento do seu ciclo de vida."
sidebar_label: Stages
sidebar_position: 2
---

## O que é uma Stage? {#what-is-a-stage}

Uma **etapa** (stage) representa um estado em que um documento pode estar em qualquer momento do seu ciclo de vida. Por exemplo, um Deliverable pode passar por etapas como *Draft*, *In Review*, *Approved* e *Closed*.

Todo workflow é construído a partir de uma sequência de etapas conectadas por [transições](/docs/administration/workflows/transitions).

---

## Propriedades {#properties}

| Propriedade | Descrição |
|----------|-------------|
| **Name** | O nome de exibição da etapa (por exemplo, "In Review"). |
| **Color** | Uma cor hexadecimal usada para distinguir visualmente a etapa na interface. |
| **Order** | Determina a ordem de exibição. Precisa ser única dentro do tipo de documento. |
| **Stage Type** | Classifica a etapa. Veja [Stage Types](/docs/administration/workflows/stage-types). |
| **Delayed** | Marca a etapa como indicador de atraso para relatórios. |
| **Visible to Client** | Se os usuários externos do cliente podem ver documentos nesta etapa. |
| **Allows Timesheet** | Se os usuários podem registrar horas em documentos nesta etapa. |
| **Percentage** | Um percentual de conclusão (0–100) associado a esta etapa. |
| **Suggest Percentage** | Se ativado, o sistema sugere automaticamente o percentual da etapa quando uma transição é disparada. |

<figure>

![img-box-shadow-sm](/img/workflow-management/stage-settings.png)
<figcaption>Propriedades da etapa no Workflow Management, onde Allows Timesheet aparece como Accepts hours e Delayed como Waiting on others.</figcaption>
</figure>

---

## Equipes da etapa {#stage-teams}

Cada etapa pode ter **atribuições de equipe** que controlam quem pode interagir com os documentos nessa etapa.

Uma equipe da etapa vincula um **tipo de atribuição** (por exemplo, Requester, Executor, Reviewer) a um conjunto de permissões:

| Permissão | Descrição |
|------------|-------------|
| **Allow Read** | A equipe pode ver o documento. |
| **Allow Write** | A equipe pode editar o documento. |
| **Allow Pending** | A equipe recebe notificações de pendentes/tarefas. |
| **Must Send Notification** | Uma notificação é enviada aos membros da equipe quando um documento entra nesta etapa. |

<figure>

![img-box-shadow-sm](/img/workflow-management/stage-team-access.png)
<figcaption>Equipes da etapa no Workflow Management. As colunas R, W, P e N são Allow Read, Allow Write, Allow Pending e Must Send Notification.</figcaption>
</figure>

:::tip
Use as equipes da etapa para garantir que só as pessoas certas possam ver e editar documentos em cada passo. Por exemplo, só a equipe *Executor* pode ter acesso de escrita durante a etapa "In Production".
:::

---

## Traduções {#translations}

Os nomes das etapas podem ser **traduzidos** para aparecerem no idioma da interface de cada usuário. O sistema armazena os nomes localizados por código de idioma (por exemplo, `en`, `pt`, `es`).

Por exemplo, uma etapa chamada "Approved" pode ter:
- **EN**: Approved
- **PT**: Aprovado
- **ES**: Aprobado

---

## Dicas {#tips}

- A **etapa inicial** é a etapa em que os novos documentos são criados (por exemplo, "Draft").
- A **etapa final** é o estado terminal (por exemplo, "Closed" ou "Completed").
- As etapas referenciadas por [transições](/docs/administration/workflows/transitions) não podem ser excluídas até que essas transições sejam removidas.
- Use os [tipos de etapa](/docs/administration/workflows/stage-types) para agrupar etapas para relatórios e regras de automação.
- Para editar etapas em um diagrama, use o [Workflow Management](/docs/administration/workflows/workflow-management).
