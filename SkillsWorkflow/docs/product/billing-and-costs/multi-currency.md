---
id: multi-currency
title: Multi-currency
description: "Register currencies with their buy and sell rates, and set the currency and exchange rate on estimates, purchase orders, invoices and expenses."
sidebar_label: Multi-currency
sidebar_position: 3
---

Commercial and financial documents carry a currency and an exchange rate. Register the currencies each company works with, then choose the currency on the document. The exchange rate is filled in from the currency and can be changed on the document.

## Prerequisites

Managing currencies needs the **CurrencyNavigate**, **CurrencyRead**, **CurrencyCreate** and **CurrencyWrite** permissions.

## Register a currency

1. Go to **Maintenance → Currencies**.
2. Create a currency and fill in the form.
3. Save.

| Field | Use |
|---|---|
| **Name** | Mandatory. The name shown in the **Currency** field of the documents. |
| **Company** | Mandatory. The company the currency belongs to. |
| **Symbol** | Symbol of the currency. |
| **External Id** | Identifier of the currency in an external system. |
| **Active** | On for a new currency. |
| **Default** | Off for a new currency. |
| **Buy** | Exchange rate applied to purchases. Starts at 1. |
| **Sell** | Exchange rate applied to sales. Starts at 1. |
| **Iso Code** | ISO code of the currency. |
| **Price Round**, **Value Round**, **Vat Round** | Rounding of prices, values and VAT. Each starts at 2. |

<figure>

![img-box-shadow](/img/billing-and-costs/multi-currency-currency-form-placeholder.svg)
<figcaption>Maintenance → Currencies: a currency form with Buy, Sell and the rounding fields</figcaption>
</figure>

A company also has its own **Currency** field, on the company form in **Maintenance → Companies**.

## Set the currency on a document

| Document | Fields | Rate filled in when you choose the currency |
|---|---|---|
| Estimate | **Currency**, **Exchange** | **Sell** rate of the currency, or 1 when the currency has none |
| Estimate, **Third Party** lines | **Currency**, **Exchange** | **Buy** rate of the currency |
| Purchase order | **Currency**, **Exchange** | **Buy** rate of the currency |
| Bill, credit note, supplier invoice, supplier note | **Currency**, **Exchange** | |
| Expense sheet | **Currency**, **Exchange Rate** | |

On the **Third Party** grid of an estimate, **Currency** and **Exchange** are hidden columns. Add them with the column chooser.

## Rules and behaviour

- The currency list of a document is limited to the currencies of its company.
- Choosing a supplier on a third party line brings the supplier's currency and exchange rate to the line.
- The margin of a third party line divides the income by the **Exchange** of the estimate and the cost by the **Exchange** of the line.
- **Exchange** on an estimate, and **Currency** and **Exchange Rate** on an expense sheet, appear only when the document's configuration makes them visible. They can be edited only when it makes them editable.
- The [Banco Central do Brasil](/docs/integrations/banco-central-brazil) integration updates **Buy** and **Sell** once a day.

## Related articles

- [Create an Estimate](/docs/product/commercial/estimates/create-estimate)
- [Purchase Orders](/docs/product/billing-and-costs/billing/purchase-orders)
- [Bills](/docs/product/billing-and-costs/billing/bills)
- [Expense Sheets](/docs/product/billing-and-costs/expenses/expense-sheets)
- [Maintenance](/docs/administration/maintenance)
- [Banco Central do Brasil](/docs/integrations/banco-central-brazil)
