---
id: price-tables
title: Price Tables
description: "A Price Table holds the prices used when quoting work, scoped to a company and a currency and valid between a start and an end date."
sidebar_label: Price Tables
sidebar_position: 2
---

# Price Tables

A Price Table holds the prices used when work is quoted. It is its own area in the main menu, and a Fee must be associated with one.

## Availability

Opening Price Tables needs the **PriceTableNavigate** permission; viewing one needs **PriceTableRead**, creating one needs **PriceTableCreate**, and editing one needs **PriceTableWrite**.

## Working with a price table

A price table's own fields are its **Name**, **Company**, **Currency**, **Start Date**, **End Date** and **Stage**. The dates bound the period the table is valid for.

A price table also has **Info**, **Files** and **Feed** sections, and can carry workspaces.

## Price table items

The items of a price table are its priced lines, edited in a grid.

Each line needs a **Service Group**, a **Service**, or both. The **Service Group** list holds the groups of the price table's **Company**. Saving a line with neither shows the warning "It is required to add more information to document".

- Choosing a **Service** fills its **Service Group**. It also fills the **Department** when the line has none.
- Changing the **Service Group** or the **Department** clears the **Service**.
- **Market Group**, **Idiom Group** and **Department** narrow a line to a market group, a language group or a department. These columns are hidden until you add them with the column chooser.
- **Division**, **Description**, **Sow**, **Unit** and **Amends** are read-only. They are also hidden by default.

The grid has one price column for each of the table's price columns, titled with the column's name. A price left empty is saved as 0. Price columns are kept in **Price Table Columns** in [Maintenance](/docs/administration/maintenance).

Adding a line needs the **PriceTableCreate** permission and editing a price needs **PriceTableWrite**. The **Import** option in the grid menu is shown to users with **MaintenanceWrite**. To remove a line, click the icon in its **Actions** column.

## Related articles

- [Markets, Market Groups and Brands](/docs/product/commercial/crm/markets-and-brands)
- [Create Rate Cards](/docs/product/commercial/rates/rate-cards)
- [Fees](/docs/product/commercial/fees)
- [Create Estimate](/docs/product/commercial/estimates/create-estimate)
