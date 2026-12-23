---
id: workflow-entities
title: Workflow
description: "Os workflows definem como os documentos percorrem o seu ciclo de vida no Skills Workflow."
sidebar_label: Workflow
sidebar_position: 1
---

import WorkflowGraph from '@site/src/components/workflowentities/WorkflowGraph';

## Visão geral {#overview}

Os workflows definem como os documentos percorrem o seu ciclo de vida no Skills Workflow. Cada tipo de documento (Projects, Deliverables, Estimates e outros) tem o seu próprio workflow, que controla as etapas por onde passa e o que acontece em cada passo.

### Objetivo {#purpose}

Um workflow permite modelar os passos de aprovação e de processamento de qualquer tipo de documento. É você quem decide:

- Que **etapas** existem (por exemplo, Draft, In Review, Approved, Closed)
- Que **transições** ligam essas etapas (por exemplo, “Submit for Review” passa de Draft → In Review)
- Que **ações** correm automaticamente quando uma transição é disparada (enviar emails, atualizar campos, criar documentos filhos)
- Quem está **autorizado** a executar cada transição (permissões baseadas em roles)
- Se é obrigatório indicar um **motivo** (motive)

### Casos de utilização {#use-cases}

- Desenhar fluxos de aprovação para entregáveis criativos
- Configurar processos de revisão e aprovação com vários passos
- Automatizar notificações e atualizações de campos quando os documentos mudam de etapa
- Restringir as transições de etapa a roles de segurança específicas
- Exigir motivos para rejeições ou cancelamentos
- Mapear etapas entre workflows relacionados (por exemplo, um Project e os seus Deliverables)

---

## Mapa de entidades {#entity-map}

O diagrama interativo abaixo mostra como as entidades de workflow se relacionam entre si. Use a lista pendente para se focar numa entidade específica, ou clique em qualquer nó para saber mais sobre ele.

<WorkflowGraph />

---

## Conceitos principais {#key-concepts}

### Workflow {#workflow}

O contentor de nível superior. Um tipo de documento pode ter vários workflows, cada um com a sua etapa inicial e final. Para criar e editar workflows num diagrama, use o [Workflow Management](/docs/administration/workflows/workflow-management).

### [Etapas](/docs/administration/workflows/stages) {#stages}

Os estados por onde um documento passa (por exemplo, Draft, In Review, Approved). Inclui permissões das equipas, traduções e definições de visibilidade. [Ler mais →](/docs/administration/workflows/stages)

### [Tipos de etapa](/docs/administration/workflows/stage-types) {#stage-types}

Classificam as etapas para que os relatórios, a automação e as regras visuais se mantenham consistentes em todo o workflow. [Ler mais →](/docs/administration/workflows/stage-types)

### [Transições](/docs/administration/workflows/transitions) {#transitions}

Caminhos entre etapas. Configure ações, restrições por role, motivos, validações, ações personalizadas e mais de 100 tipos de ação incorporados. [Ler mais →](/docs/administration/workflows/transitions)

### [Mapeamentos de etapas](/docs/administration/workflows/stage-mappings) {#stage-mappings}

Ligações automáticas de etapas entre workflows para relações de documentos pai–filho. [Ler mais →](/docs/administration/workflows/stage-mappings)

:::tip
Clique em qualquer nó do diagrama acima para ver um resumo e uma ligação para a página detalhada.
:::
