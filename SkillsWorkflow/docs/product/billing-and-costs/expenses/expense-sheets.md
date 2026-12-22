---
id:  expense-sheets
title: Expense Sheets
description: "It's possible to create and manage expenses relative to projects and other activities."
sidebar_label: Expense Sheets
sidebar_position: 1
---

It's possible to create and manage expenses relative to projects and other activities.

All costs will afect the project's profitability, for that reason

:::note 
To create a new **Expense Sheet** (multi-expense aggregating sheet), take the following steps. 
:::

1. Go the Expense Sheets module.
2. Select All list.

<figure>

![img-box-shadow](/img/university/expenses/university-expense-sheets-1.png)
<figcaption>Expense Sheets module</figcaption>
</figure>

3. Click on the '+' on the expenses list.

<figure>

![img-box-shadow](/img/university/expenses/university-expense-sheets-2-creation.png)
<figcaption>Creation pop-up</figcaption>
</figure>

4. Fill the Expense's fields:

- **Title** - A name which helps to easly find a specific expense.
- **Department** - The department to which the user belongs to.
- **Type** - Select the type of expense (this information is very important, it will define the flow of the expense).
- **Start Date / End Date** - Select the start date of the expense and the end date (should reflect the date on which the employee is reimbursed).

## Expense groups

Every expense belongs to one of three groups: **Cash Advance**, **Request** or **Reimbursable**. The group comes from the **Expense Type** you choose. The type list shows each type followed by its group.

An expense sheet lists its expenses in one panel per group.

- You see a panel only when you have the permission of its group: **ExpensesCashAdvanceRead**, **ExpensesRequestRead** or **ExpensesReimbursableRead**.
- Values in **Cash Advance** are always negative. Values in **Request** and **Reimbursable** are always positive. The sign you type is corrected.
- **Cash Advance** and **Reimbursable** total their **Value With Tax**, **Value Without Tax** and **Tax Value** columns. **Request** has no totals.

## Related articles

- [Create Expenses](/docs/product/billing-and-costs/expenses/create-expenses)
- [Approve Expenses](/docs/product/billing-and-costs/expenses/approve-expenses)
