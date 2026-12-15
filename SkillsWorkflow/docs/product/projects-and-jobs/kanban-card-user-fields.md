---
id: kanban-card-user-fields
title: Show user fields on Kanban cards
description: "Choose which user fields appear on the cards of the Kanban boards for jobs, projects and requests, set with the CardUserFields workspace parameter. The values can also be searched and filtered."
sidebar_label: User fields on Kanban cards
sidebar_position: 7
---

The Kanban boards can show the user fields your agency added to jobs, projects or requests. You choose the fields in the board's `CardUserFields` parameter. Each field then appears on the card as one row of tags with its values, below the card's other tags, and the board's search and **Filters** work with those values too.

![img-box-shadow-sm](/img/product/projects-and-jobs/kanban-card-user-fields/cards.png)
<figcaption>Two job cards showing Prioritização, Aprovação do Cliente and Mercados de Lançamento. The second job is not approved, so it has no approval tag</figcaption>

## Availability

The `CardUserFields` parameter comes with these versions of the Kanban workspaces from the Marketplace. Install the version shown, or a later one, from **Maintenance → Marketplace**.

| Workspace | Version | Cards | Fields you can show |
|---|---|---|---|
| Kanban - job - Menu | 62 | Jobs | Job user fields |
| Kanban by Team - job - Menu | 21 | Jobs, in one column per person | Job user fields |
| Kanban - project - Document | 15 | The jobs of the project | Job user fields |
| Kanban - project - Menu | 12 | Projects | Project user fields |
| Kanban by Team - project - Menu | 5 | Projects, in one column per person | Project user fields |
| Kanban - request - Home | 15 | Requests | Request user fields |

To see which version a board runs, open its workspace window as in the steps below: the **Info** tab shows the **Version**.

Changing the parameter needs the `WorkspaceParametersWrite` role.

## Configuration

1. Open the Kanban board.
2. Click the workspace options button (the pie chart icon) at the top right of the board and point to **Definition**.

   ![img-box-shadow-sm](/img/product/projects-and-jobs/kanban-card-user-fields/workspace-menu.png)
   <figcaption>The workspace options menu with Definition open</figcaption>

3. Choose **Info**. If your environment lists **Parameters** under **Definition**, choose it and skip the next step.
4. In the **Workspace** window, open the **Parameters** tab.
5. Click the **Value** of `CardUserFields` and type the fields to show, separated by `;`. For example: `Prioritização;Aprovação do Cliente;Mercados de Lançamento`.
6. Click **OK**, then reload the page.

![img-box-shadow-popup](/img/product/projects-and-jobs/kanban-card-user-fields/parameters-tab.png)
<figcaption>The Parameters tab of the job Kanban, with three user fields in CardUserFields</figcaption>

How to write the value:

- Write each field by its name, its system name or its database name.
- Capital letters do not matter. Accents do: `Revisão Jurídica` and `Revisao Juridica` are two different fields.
- The order of the list is the order of the rows on the card.
- A name that matches no field of the board's cards is ignored, and so is a field listed twice.
- The fields must belong to the cards' own document type: job fields on the job boards and on **Kanban - project - Document**, project fields on the project boards, request fields on the request board.

## What the cards show

Each field takes one row, with its values only. Hover over the row to see the field's name with its values, for example *Mercados de Lançamento: Portugal, Espanha*.

| Field | On the card |
|---|---|
| Yes/No | When it is Yes, one tag with the field's name. The tooltip says *Name: Yes*. When it is No, nothing. |
| Selection lists | The chosen value. |
| Multiple selection | One tag per selected value, all on the same row. |
| Dates | The date in the user's date format. |
| Numbers | The number in the user's number format: whole numbers without decimals, decimal and money fields with up to 2 decimals. |
| Long text and rich text | The text on one line, without formatting, cut at 60 characters. |
| Lookups that store the identifier of the chosen record | Nothing. A query lookup with multiple selection shows the names of the selected records. |
| Unique identifier and binary fields | Nothing. |

A field with no value on a job, project or request adds nothing to that card. A row or a tag too long for the card is cut. The tooltip shows the full text.

## Search and filter

The board's search box also finds cards by the values of the configured fields. It does not search the other user fields.

The **Filters** list gets one group per configured field, captioned with the field's name and listing the values found on the board. Pick a value to keep only the cards that have it. A Yes/No field has a single item, its name, which keeps the cards where it is Yes.

![img-box-shadow-sm](/img/product/projects-and-jobs/kanban-card-user-fields/filters.png)
<figcaption>The Filters list offering França from the Mercados de Lançamento group</figcaption>

![img-box-shadow-sm](/img/product/projects-and-jobs/kanban-card-user-fields/search.png)
<figcaption>Searching for Espanha finds the jobs whose Mercados de Lançamento include it</figcaption>

## Rules and behaviour

- With `CardUserFields` empty, the board and its cards are exactly as they were before the parameter existed.
- A field with a read role is shown only to users who have that role. Administrators see every field.
- The read role hides the field on the board, but it does not protect its value. Leave confidential fields out of `CardUserFields`.
- On the **Kanban by Team** boards, a job or project assigned to several people shows the same values on each of its cards.
- After you edit a field's value on a job, project or request, reload or refresh the board to see the new value.

## Troubleshooting

If a configured field does not appear:

- Check the board's version on the **Info** tab against the table in [Availability](#availability).
- Check the spelling and the accents of the name in `CardUserFields`, and that it is a field of the cards' document type.
- A field created in the last hour can take up to an hour to be recognised. Try again later.
- Check that the user has the field's read role.
- Check that the cards on the board have a value in that field, and that the field is not one of the types that show nothing (see [What the cards show](#what-the-cards-show)).

## Turn it off

Open the **Parameters** tab again, clear the **Value** of `CardUserFields` and click **OK**. The cards go back to how they were.

## Related articles

- [Install components from the Marketplace](/docs/administration/system/install-from-marketplace)
- [Workspaces](/docs/build-and-extend/workspaces)
- [Using workspaces](/docs/product/dashboards-and-reporting/using-workspaces)
