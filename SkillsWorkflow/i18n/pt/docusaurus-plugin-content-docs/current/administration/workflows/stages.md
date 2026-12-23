---
id: stages
title: Etapas
description: "Uma etapa representa um estado em que um documento pode estar em qualquer momento do seu ciclo de vida."
sidebar_label: Etapas
sidebar_position: 2
---

## O que é uma etapa? {#what-is-a-stage}

Uma **etapa** (stage) representa um estado em que um documento pode estar em qualquer momento do seu ciclo de vida. Por exemplo, um Deliverable pode passar por etapas como *Draft*, *In Review*, *Approved* e *Closed*.

Cada workflow é construído a partir de uma sequência de etapas ligadas por [transições](/docs/administration/workflows/transitions).

---

## Propriedades {#properties}

| Propriedade | Descrição |
|----------|-------------|
| **Name** | O nome de apresentação da etapa (por exemplo, "In Review"). |
| **Color** | Uma cor hexadecimal usada para distinguir visualmente a etapa na interface. |
| **Order** | Determina a ordem de apresentação. Tem de ser única dentro do tipo de documento. |
| **Stage Type** | Classifica a etapa. Consulte [Tipos de etapa](/docs/administration/workflows/stage-types). |
| **Delayed** | Marca a etapa como indicador de atraso para os relatórios. |
| **Visible to Client** | Indica se os utilizadores externos do cliente podem ver os documentos nesta etapa. |
| **Allows Timesheet** | Indica se os utilizadores podem registar tempo nos documentos nesta etapa. |
| **Percentage** | Uma percentagem de conclusão (0–100) associada a esta etapa. |
| **Suggest Percentage** | Se estiver ativo, o sistema sugere automaticamente a percentagem da etapa quando uma transição é disparada. |

<figure>

![img-box-shadow-sm](/img/workflow-management/stage-settings.png)
<figcaption>Propriedades da etapa no Workflow Management, onde Allows Timesheet aparece como Accepts hours e Delayed como Waiting on others.</figcaption>
</figure>

---

## Equipas da etapa {#stage-teams}

Cada etapa pode ter **atribuições de equipa** que controlam quem pode interagir com os documentos nessa etapa.

Uma equipa da etapa liga um **tipo de atribuição** (por exemplo, Requester, Executor, Reviewer) a um conjunto de permissões:

| Permissão | Descrição |
|------------|-------------|
| **Allow Read** | A equipa pode ver o documento. |
| **Allow Write** | A equipa pode editar o documento. |
| **Allow Pending** | A equipa recebe notificações de pendentes/tarefas. |
| **Must Send Notification** | É enviada uma notificação aos membros da equipa quando um documento entra nesta etapa. |

<figure>

![img-box-shadow-sm](/img/workflow-management/stage-team-access.png)
<figcaption>Equipas da etapa no Workflow Management. As colunas R, W, P e N são Allow Read, Allow Write, Allow Pending e Must Send Notification.</figcaption>
</figure>

:::tip
Use as equipas da etapa para garantir que só as pessoas certas podem ver e editar os documentos em cada passo. Por exemplo, só a equipa *Executor* pode ter acesso de escrita durante a etapa "In Production".
:::

---

## Traduções {#translations}

Os nomes das etapas podem ser **traduzidos** para aparecerem no idioma da interface de cada utilizador. O sistema guarda os nomes localizados por código de idioma (por exemplo, `en`, `pt`, `es`).

Por exemplo, uma etapa chamada "Approved" pode ter:
- **EN**: Approved
- **PT**: Aprovado
- **ES**: Aprobado

---

## Dicas {#tips}

- A **etapa inicial** é a etapa onde os novos documentos são criados (por exemplo, "Draft").
- A **etapa final** é o estado terminal (por exemplo, "Closed" ou "Completed").
- As etapas referenciadas por [transições](/docs/administration/workflows/transitions) não podem ser eliminadas enquanto essas transições não forem removidas.
- Use os [tipos de etapa](/docs/administration/workflows/stage-types) para agrupar etapas em relatórios e regras de automação.
- Para editar etapas num diagrama, use o [Workflow Management](/docs/administration/workflows/workflow-management).
