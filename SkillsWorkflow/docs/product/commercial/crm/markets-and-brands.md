---
title: Markets, Market Groups and Brands
description: "Markets, Market Groups and Brands are reference lists kept in Maintenance and used on jobs, projects, requests, price tables and rate cards."
sidebar_label: Markets and Brands
sidebar_position: 7
---

Markets, Market Groups and Brands are reference lists. An administrator keeps them in Maintenance, and the team picks from them on jobs, projects, requests, price tables and rate cards.

## Availability

Each list has its own four permissions: one to open it, one to view a record, one to create and one to edit.

| List | Open | View | Create | Edit |
|---|---|---|---|---|
| Markets | **MarketNavigate** | **MarketRead** | **MarketCreate** | **MarketWrite** |
| Market Groups | **MarketGroupNavigate** | **MarketGroupRead** | **MarketGroupCreate** | **MarketGroupWrite** |
| Brands | **BrandNavigate** | **BrandRead** | **BrandCreate** | **BrandWrite** |

See [Roles and Profiles](/docs/administration/system-roles-profiles) to add a permission to a profile.

## Create a market group, a market or a brand

1. Open [Maintenance](/docs/administration/maintenance) and select the **Clients, suppliers & markets** area.
2. Open **Market Groups**, **Markets** or **Brands**.
3. Add a record and fill in its fields.
4. Save.

Create the market group first. A market cannot be saved without one.

### Market group fields

A market group has a **Name**, which is required.

### Market fields

- **Name**, required.
- **Market Group**, required.
- **Code**.
- **Active**.

### Brand fields

- **Name**, required.
- **Client**, required. A brand belongs to one client.
- **Sector**.
- **Manager**, a user.
- **Code**.
- **Active** and **Blocked**.

## Where markets and brands are used

- The **Market** field of a job lists each market with its market group below the name.
- The **Brand** field of a project lists the brands of the project's client.
- A request has a **Brand** field.
- The items of a price table and of a rate card have a **Market Group** column.

## Related articles

- [Maintenance](/docs/administration/maintenance)
- [Price Tables](/docs/product/commercial/rates/price-tables)
- [Create Rate Cards](/docs/product/commercial/rates/rate-cards)
- [Create a commercial client](/docs/product/commercial/crm/create-commercial-client)
