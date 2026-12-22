---
id: workflow-agent
title: Agente de Workflows
description: "Consulte e configure workflows (etapas, transições, ações, roles, motivos, equipes e mapeamentos) descrevendo a alteração que você quer."
sidebar_label: Agente de Workflows
sidebar_position: 3
---

O Agente de Workflows cuida do ciclo de vida em si: como um documento passa de uma etapa para a seguinte, quem pode movê-lo e o que precisa acontecer no caminho. Use-o para entender um workflow que você herdou ou para alterar um sem percorrer as telas de configuração.

Ele configura workflows. Mover um documento específico pelas suas etapas é com o [Agente de Documentos](/docs/ai/agents/document-agent).

## O que ele pode fazer {#what-it-can-do}

- Explicar um workflow existente: suas etapas, as transições entre elas e o que cada transição exige
- Adicionar, alterar ou reordenar etapas
- Criar transições entre etapas e definir o que uma transição pede
- Ajustar caminhos de aprovação e quem tem permissão para executar uma transição
- Alterar os motivos e as ações associados a uma transição
- Ler e definir as equipes e os mapeamentos que um workflow usa

## Como usar {#how-to-use-it}

1. Abra o [Assistente de IA](/docs/ai/ai-assistant) e selecione **Workflow Agent**.
2. Informe o workflow ou o tipo de documento a que ele pertence.
3. Peça primeiro para ele mostrar o workflow quando você for alterar um que não construiu.
4. Descreva a alteração como um resultado, por exemplo *"ninguém fora do Jurídico pode aprovar isto"*, e não como uma lista de campos.

Comece lendo antes de gravar:

```
Show me the workflow for Deliverables.
```

Depois altere uma coisa de cada vez:

```
Add a legal review step before Approved, and only Legal can move it out.
```

## Regras e comportamento {#rules-and-behaviour}

- Peça uma alteração de cada vez. Um pedido amplo volta como uma proposta a ser trabalhada, não como uma pilha de edições aplicadas.
- O agente valida uma alteração antes de aplicá-la e avisa quando uma alteração é recusada, sem aplicar parte dela.
- Uma alteração no workflow afeta todos os documentos que já estão nesse workflow. Leia o que ele propõe antes de aprovar.
- Os tipos de etapa são definidos pelo sistema. Veja [Tipos de etapa do workflow](/docs/administration/workflows/stage-types) para saber o que cada um significa.

## Artigos relacionados {#related-articles}

- [Assistente de IA](/docs/ai/ai-assistant)
- [Agente de Documentos](/docs/ai/agents/document-agent)
- [Ferramentas](/docs/ai/ai-tools)
