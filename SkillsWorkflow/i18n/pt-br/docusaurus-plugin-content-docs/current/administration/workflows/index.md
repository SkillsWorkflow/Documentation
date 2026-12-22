---
id: workflow-entities
title: Workflow
description: "Os workflows definem como os documentos avançam ao longo do ciclo de vida no Skills Workflow."
sidebar_label: Workflow
sidebar_position: 1
---

import WorkflowGraph from '@site/src/components/workflowentities/WorkflowGraph';

## Visão geral {#overview}

Os workflows definem como os documentos avançam ao longo do ciclo de vida no Skills Workflow. Cada tipo de documento (Projects, Deliverables, Estimates e outros) tem seu próprio workflow, que controla por quais etapas ele passa e o que acontece em cada passo.

### Finalidade {#purpose}

Um workflow permite modelar os passos de aprovação e de processamento de qualquer tipo de documento. Você decide:

- Quais **etapas** existem (por exemplo, Draft, In Review, Approved, Closed)
- Quais **transições** conectam essas etapas (por exemplo, “Submit for Review” move de Draft → In Review)
- Quais **ações** são executadas automaticamente quando uma transição é disparada (enviar e-mails, atualizar campos, criar documentos filhos)
- Quem tem **permissão** para executar cada transição (permissões baseadas em papéis)
- Se é preciso informar um **motivo** (motive)

### Casos de uso {#use-cases}

- Desenhar fluxos de aprovação para entregáveis criativos
- Configurar processos de revisão e aprovação em vários passos
- Automatizar notificações e atualizações de campos quando os documentos mudam de etapa
- Restringir as transições de etapa a papéis de segurança específicos
- Exigir motivos para rejeições ou cancelamentos
- Mapear etapas entre workflows relacionados (por exemplo, um Project e seus Deliverables)

---

## Mapa de entidades {#entity-map}

O diagrama interativo abaixo mostra como as entidades de workflow se relacionam entre si. Use a lista suspensa para focar em uma entidade específica ou clique em qualquer nó para saber mais sobre ela.

<WorkflowGraph />

---

## Conceitos principais {#key-concepts}

### Workflow {#workflow}

O contêiner de nível superior. Um tipo de documento pode ter vários workflows, cada um com sua própria etapa inicial e final. Para criar e editar workflows em um diagrama, use o [Workflow Management](/docs/administration/workflows/workflow-management).

### [Stages](/docs/administration/workflows/stages) {#stages}

Os estados pelos quais um documento passa (por exemplo, Draft, In Review, Approved). Inclui permissões das equipes, traduções e definições de visibilidade. [Leia mais →](/docs/administration/workflows/stages)

### [Stage Types](/docs/administration/workflows/stage-types) {#stage-types}

Classificam as etapas para que os relatórios, a automação e as regras visuais se mantenham consistentes em todo o workflow. [Leia mais →](/docs/administration/workflows/stage-types)

### [Transitions](/docs/administration/workflows/transitions) {#transitions}

Caminhos entre etapas. Configure ações, restrições por papel, motivos, validações, ações personalizadas e mais de 100 tipos de ação nativos. [Leia mais →](/docs/administration/workflows/transitions)

### [Stage Mappings](/docs/administration/workflows/stage-mappings) {#stage-mappings}

Vínculos automáticos de etapa entre workflows para relações de documentos pai e filho. [Leia mais →](/docs/administration/workflows/stage-mappings)

:::tip
Clique em qualquer nó do diagrama acima para ver um resumo e um link para a página detalhada.
:::
