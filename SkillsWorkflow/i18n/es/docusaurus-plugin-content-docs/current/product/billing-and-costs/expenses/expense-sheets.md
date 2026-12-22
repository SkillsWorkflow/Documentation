---
id:  expense-sheets
title: Crear Hojas de Gastos
description: "Puede crear y administrar gastos relacionados con proyectos y otras actividades."
sidebar_label: Crear Hojas de Gastos
sidebar_position: 1
---

Puede crear y administrar gastos relacionados con proyectos y otras actividades.

Todos los costos afectarán la rentabilidad del proyecto.

:::note 
Para crear una nueva **Hoja de Gastos** (Hoja de Agregación de Gastos Múltiples), realice los siguientes pasos.
:::

1. Vaya al módulo Hojas de gastos.

2. Seleccione la lista Todos.

<figure>

![img-box-shadow](/img/university/expenses/university-expense-sheets-1.png)
<figcaption>Módulo de Folha de Despesas</figcaption>
</figure>

3. Haga clic en el '+' en la lista de gastos.

<figure>

![img-box-shadow](/img/university/expenses/university-expense-sheets-2-creation.png)
<figcaption>Pop-up de Criação</figcaption>
</figure>

4. Complete los campos de Gastos:

- **Título**: Un nombre que lo ayuda a buscar fácilmente un gasto específico.
- **Departamento**: El departamento al que pertenece el usuario.
- **Tipo**: Seleccione el tipo de gasto (esta información es muy importante, ya que definirá el flujo de gastos).
- **Fecha de inicio/Fecha de finalización**: Seleccione la fecha de inicio y la fecha de finalización del gasto (debe reflejar la fecha en que se reembolsa al empleado).

## Grupos de gastos {#expense-groups}

Cada gasto pertenece a uno de tres grupos: **Adelantado**, **Solicitud** o **Reembolsable**. El grupo viene del **Tipo de gasto** que elija. La lista de tipos muestra cada tipo seguido de su grupo.

Una hoja de gastos muestra sus gastos en un panel por grupo.

- Solo ve un panel cuando tiene el permiso de su grupo: **ExpensesCashAdvanceRead**, **ExpensesRequestRead** o **ExpensesReimbursableRead**.
- Los valores de **Adelantado** son siempre negativos. Los valores de **Solicitud** y **Reembolsable** son siempre positivos. El signo que escriba se corrige.
- **Adelantado** y **Reembolsable** totalizan sus columnas **Importe con IVA**, **Importe sin IVA** y **Valor IVA**. **Solicitud** no tiene totales.

## Artículos relacionados

- [Crear Gastos](/docs/product/billing-and-costs/expenses/create-expenses)
- [Aprobar gastos](/docs/product/billing-and-costs/expenses/approve-expenses)
