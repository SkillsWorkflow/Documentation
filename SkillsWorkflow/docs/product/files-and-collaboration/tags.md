---
id: tags
title: Tags
description: "Label jobs, projects, estimates and other documents with coloured tags picked from the list your agency defines for each document type."
sidebar_label: Tags
sidebar_position: 6
---

Tags are short coloured labels on a document. You pick them from the list your agency defines for each document type.

![img-box-shadow-sm](/img/product/files-and-collaboration/tags-side-panel-placeholder.svg)
<figcaption>The Tags block in the side panel of a job</figcaption>

## Availability

The **Tags** block is in the side panel of jobs, projects, requests, estimates, contracts, budgets, price tables and rate cards, with the stage and the team.

Adding and removing tags needs write permission on that type of document. Without it, the tags are read-only.

## How to use

### Add a tag

1. Click **+** in the **Tags** block. Its tooltip reads **Add new tag**.
2. To change the colour, hover over the dot on the left of the box and click one of the five colours. Grey is the default.
3. Type to search, then click the tag.

### Replace or remove a tag

- Click the text of a tag to replace it. The tag is removed and the box opens again in the same colour.
- Click the **x** on a tag to remove it.

## Rules and behaviour

- The list offers the active tags defined for the document's type.
- A tag already on the document is not offered again.
- You cannot type a new tag in the box. An administrator creates it first.
- The colour belongs to the tag on that document. The same tag can have another colour on another document.

## Configuration

Tags are created in **Maintenance**, under **Tags**. Each tag has a **Name**, the **Document** type it applies to, and an **Active** switch. Turn **Active** off to stop offering a tag.

Managing the list needs the tag roles: `TagNavigate` and `TagRead` to see it, `TagCreate` to add a tag and `TagWrite` to change one.

## Related articles

- [Using the Feed](/docs/product/files-and-collaboration/using-feed)
- [Maintenance](/docs/administration/maintenance)
