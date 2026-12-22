---
id: checklists
title: Checklists
description: "Add checklist items to a job or an estimate from the Feed, mark them as done below the description, and see them all in the Check List tab."
sidebar_label: Checklists
sidebar_position: 8
---

A checklist is a list of items on a job or an estimate. Each item has a description, a date and a **Done** mark, and can have a type.

![img-box-shadow](/img/product/projects-and-jobs/checklists-items-in-description-placeholder.svg)
<figcaption>Checklist items below the description of a job, one of them marked as Done</figcaption>

## Availability

Jobs and estimates have checklist items. What you can do depends on your roles:

| Role | Allows |
|---|---|
| `JobItemNavigate` | See the items below the description |
| `JobItemRead` | Open the **Check List** tab |
| `JobItemCreate` | Add items |
| `JobItemWrite` | Change and delete items |

## How to use

### Add an item from the Feed

1. In the Feed composer, click **Items**.
2. Enter the **Name**. It is required.
3. Select a **Type** if your agency uses item types. A type can bring its own additional fields to fill in.
4. Set the **Date**. It starts on today.
5. Confirm with **OK** and publish the post.

The item appears below the description, in a table with **Description**, **Type**, **Date** and **Done**. The **Type** column is shown only when at least one item has a type.

### Mark an item as done

Tick **Done** on the item below the description. The picture of the person who ticked it appears beside the box. Hover over it to see the name, date and time.

### Change items while editing the description

Click **Edit** on the description. Each item's description and date become editable, and every row gets **Duplicate** and **Delete**.

### See every item in the Check List tab

The **Check List** tab of the job or the estimate lists all its items in one place. The tab is shown to users with the `JobItemRead` role.

## Rules and behaviour

- The **Type** list offers the item types available for that document. It can be empty.
- A duplicated item starts not done.

## Related articles

- [Using the Feed](/docs/product/files-and-collaboration/using-feed)
- [My Tasks](/docs/product/projects-and-jobs/my-tasks)
- [Create Jobs](/docs/product/projects-and-jobs/create-jobs)
