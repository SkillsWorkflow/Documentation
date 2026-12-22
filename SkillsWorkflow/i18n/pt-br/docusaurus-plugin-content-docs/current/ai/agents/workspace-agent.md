---
id: workspace-agent
title: Agente de Workspaces
description: "Construa e altere workspaces e dashboards descrevendo o que quer, e edite os arquivos por trás deles quando a alteração precisa de código."
sidebar_label: Agente de Workspaces
sidebar_position: 4
---

O Agente de Workspaces constrói e altera workspaces e dashboards. Descreva a visão que você quer e ele produz uma alteração que você revisa antes de ser aplicada: um painel novo, um filtro diferente, um gráfico lendo de outro lugar, um workspace inteiro do zero.

Ele trabalha em dois níveis e passa de um para o outro sozinho:

- **A definição do workspace**: componentes, layout, fontes de dados, filtros e como os componentes reagem uns aos outros. É a maior parte do trabalho.
- **Os arquivos por trás de um workspace**: as funções JavaScript individuais e a configuração JSON a partir das quais um workspace é construído. É para onde vai uma alteração quando nenhuma configuração a expressa: um formatador de coluna personalizado, uma função que filtra por status, um bug na configuração de um componente.

## O que ele pode fazer {#what-it-can-do}

- Criar um workspace ou adicionar um componente a um: grades, formulários, gráficos, indicadores, quadros
- Alterar a configuração de um componente, seus filtros e seu layout
- Ligar um componente a uma fonte de dados e ligar componentes para reagirem uns aos outros
- Ler o esquema de uma custom table ou um integration workflow e validar uma alteração em qualquer um deles
- Ler e editar os arquivos JavaScript e JSON por trás de um workspace
- Mostrar exatamente o que mudou antes de você salvar

## Como usar {#how-to-use-it}

1. Abra o workspace que você quer alterar, para que o agente o tenha em contexto.
2. Abra o [Assistente de IA](/docs/ai/ai-assistant), selecione **Workspace Agent** e deixe ligado o interruptor de contexto **Workspace**.
3. Descreva uma alteração.
4. Revise a proposta e depois aplique-a. Você pode reverter uma pré-visualização que não seja o que você queria.

Limite os pedidos a um painel, widget ou área de layout de cada vez. Um pedido amplo volta como uma sugestão para começar por um ponto específico.

```
Add a kanban panel of this week's deliverables, grouped by stage.
```

```
Change this grid to show a filter row, and default it to my department.
```

Para uma alteração em código, informe o componente e o comportamento:

```
Fix the column setup in the estimates grid — the total column shows blank for rows with no lines.
```

O agente lê primeiro os arquivos relevantes, diz o que planeja alterar e depois altera.

## Regras e comportamento {#rules-and-behaviour}

- Nada é salvo até você aplicar. Uma proposta pode ser revertida enquanto você está olhando para ela.
- O agente valida uma alteração no workspace antes de aplicá-la e informa uma rejeição, sem aplicá-la pela metade.
- Editar os arquivos por trás de um workspace é trabalhar perto do código. É adequado para studio leads e administradores técnicos; para layout, filtros e configurações de widgets, fique com o caminho em linguagem simples descrito acima.
- O agente trabalha com as suas permissões e só alcança os workspaces que você já consegue abrir.

## Artigos relacionados {#related-articles}

- [Assistente de IA](/docs/ai/ai-assistant)
- [Ferramentas](/docs/ai/ai-tools)
- [Workspaces](/docs/build-and-extend/workspaces)
