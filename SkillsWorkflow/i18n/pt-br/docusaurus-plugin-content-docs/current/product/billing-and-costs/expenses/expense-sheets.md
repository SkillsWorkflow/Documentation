---
id: expense-sheets
title: Folhas de Despesas
description: "É possível criar e gerir despesas relativas a projetos e outras atividades."
sidebar_label: Folhas de Despesas
sidebar_position: 1
---

## 1. Criar Folhas de Despesas

É possível criar e gerir despesas relativas a projetos e outras atividades.

Todos os custos afetarão a rentabilidade do projeto.

:::note
Para criar uma nova **Folha de Despesas** (folha de agregação de várias despesas), execute as seguintes etapas.
:::

1. Vá para o módulo Folhas de Despesas.

2. Selecione a lista All.

<figure>

![img-box-shadow](/img/university/expenses/university-expense-sheets-1.png)

<figcaption>Módulo de Folha de Despesas</figcaption>
</figure>

3. Clique no '+' na lista de despesas.

<figure>

![img-box-shadow](/img/university/expenses/university-expense-sheets-2-creation.png)

<figcaption>Pop-up de Criação</figcaption>
</figure>

4. Preencha os campos das Despasas:

- **Titulo** -Um nome que ajuda a localizar facilmente uma despesa específica.
- **Departamento** - O departamento ao qual o utilizador pertence.
- **Tipo** - Selecione o tipo de gasto (esta informação é muito importante, pois definirá o fluxo da despesa).
- **Data Inicio / Data Fim** - Selecione a data de início da despesa e a data de fim (deve refletir a data em que o funcionário é reembolsado).

## Grupos de despesas {#expense-groups}

Cada despesa pertence a um de três grupos: **Adiantamentos**, **Pedidos** ou **Reembolsos**. O grupo vem do **Tipo de despesa** que você escolher. A lista de tipos mostra cada tipo seguido do seu grupo.

Uma folha de despesas lista as despesas em um painel por grupo.

- Você só vê um painel quando tem a permissão do grupo correspondente: **ExpensesCashAdvanceRead**, **ExpensesRequestRead** ou **ExpensesReimbursableRead**.
- Os valores em **Adiantamentos** são sempre negativos. Os valores em **Pedidos** e **Reembolsos** são sempre positivos. O sinal que você digitar é corrigido.
- **Adiantamentos** e **Reembolsos** totalizam as colunas **Total com Impostos**, **Total sem Impostos** e **Valor Impostos**. **Pedidos** não tem totais.

## Artigos relacionados

- [Criar Despesas](/docs/product/billing-and-costs/expenses/create-expenses)
- [Aprovar Despesas](/docs/product/billing-and-costs/expenses/approve-expenses)
