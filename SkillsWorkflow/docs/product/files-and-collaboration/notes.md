---
id: notes
title: Notes
description: "Write a shared notebook on a document in the Notes tab, and keep a personal notebook in My notes."
sidebar_label: Notes
sidebar_position: 5
---

Notes is a notebook on a document. The **Notes** tab holds blocks of text that the team writes and edits together, and **My notes**, in the user menu, is a personal notebook only you can open.

## Availability

Notes is off until an administrator turns on **Enable document notes**. See [Configuration](#configuration).

With Notes on, the **Notes** tab appears on every document type that has a **Files** tab: projects, jobs, clients, contracts, requests, tenders, estimates, expenses, expense items, purchase orders, bills, supplier invoices, supplier notes, client credit notes, budgets, price tables and rate cards.

You can read a document's note when you can open the document. You can write in it when you can edit the document. Otherwise the note is read-only.

<figure>

![img-box-shadow](/img/notes/notes-tab-show-to-client.png)
<figcaption>The Notes tab of a request, with the Show to client icon in the header.</figcaption>

</figure>

## Write in a note

A note is a list of blocks. Each block is one of these types: **Text**, **Heading**, **Bulleted list**, **Numbered list**, **Checklist**, **Quote** or **Code**.

1. Select **Add block** below the last block. A new text block opens for editing.
2. Write the text. Text, quote, heading and list blocks have a toolbar with bold, italic and link. Headings have three levels.
3. Select **Save**, or **Cancel** to discard what you wrote.

To change a block, select it. One block is open for editing at a time. If you open another block while the current one has unsaved changes, you are asked whether to discard them.

In a checklist, tick or untick an item straight from the note, without opening the block. While editing a checklist, **Enter** adds a new item.

You can mention colleagues in a block. A colleague mentioned in a document's note receives a notification.

The picture on the right of each block shows who changed it last. Hover over it to see the date and time.

### Change, move or delete a block

Hover over a block and select the icon on its left to open its menu:

- **Turn into** changes the block to another type and keeps its text.
- **Move up** and **Move down** move the block one place.
- **Delete** removes the block after you confirm.

You can also drag a block by the same icon to another place in the note.

## Show a note to the client

A document's note is internal. Client users do not see the **Notes** tab.

To share it, select **Show to client** in the document header. Client users can then read the note, but not change it. Select **Hide from client** to make it internal again.

**Show to client** is available once the note has its first block. A client user mentioned in an internal note is not notified.

## Open the note's file

Each note is saved as a Markdown file, `index.md`, in a **Notes** folder in the document's files. Select **Open file** in the header to download it.

In the **Files** tab, the **Notes** folder is read-only. Change the note in the **Notes** tab. Client users never see the folder in the **Files** tab.

## When someone else changed the block

When you save a block that a colleague changed while you were editing it, the save is refused. The block shows the colleague's version first, with their name, and your text below it.

<figure>

![img-box-shadow](/img/notes/notes-block-changed-by-someone-else.png)
<figcaption>A block changed by a colleague during the edit, with Save over it.</figcaption>

</figure>

Select **Save over it** to replace their version with yours, or **Cancel** to keep theirs.

If a colleague deleted a block you were working on, or changed a block before your tick or deletion reached it, a message tells you so and the note is reloaded.

## My notes

**My notes** is in the user menu. It is a notebook of blocks like the one on a document, and it belongs to you alone.

<figure>

![img-box-shadow](/img/notes/my-notes-user-menu.png)
<figcaption>My notes in the user menu.</figcaption>

</figure>

- Nobody else can open your notes, administrators included.
- They cannot be shown to clients.
- Mentions in My notes do not send notifications.
- Client users do not have My notes.

## Import your old notes

With Notes on, **My notes** takes the place of the old **Notes** entry in the menu. If you wrote in the old notes, two options appear in My notes:

- The **Old notes** icon in the header opens the old notes, as they were.
- **Import my old notes** copies the old text into blocks. It is offered while My notes is empty.

<figure>

![img-box-shadow](/img/notes/my-notes-import-old-notes.png)
<figcaption>Import my old notes, in an empty My notes.</figcaption>

</figure>

The import keeps paragraphs, headings, lists, checklists, quotes and code. A table becomes one line per row, with the cells separated by a bar. Images are not imported, and a message tells you when some were left out. The old notes do not change.

<figure>

![img-box-shadow](/img/notes/my-notes-imported-old-notes.png)
<figcaption>My notes after the import. The table became one line per row.</figcaption>

</figure>

## Configuration

Notes is off by default. To turn it on:

1. Go to **Maintenance > Configuration** and open the **System** tab.
2. In **System configuration**, open **Preview** and select **Enable document notes**.
3. Turn the setting on and save the configuration.

<figure>

![img-box-shadow](/img/notes/enable-document-notes.png)
<figcaption>Enable document notes under Preview in System configuration.</figcaption>

</figure>

The setting applies to the whole tenant. Turned off, the **Notes** tab and **My notes** are hidden, and the notes already written stay in the documents' files.

## Related articles

- [Using the Feed](/docs/product/files-and-collaboration/using-feed)
- [Files](/docs/product/files-and-collaboration/files)
- [Roles and Profiles](/docs/administration/system-roles-profiles)
