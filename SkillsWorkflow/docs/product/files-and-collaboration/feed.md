---
id: using-feed
title: Using the Feed
description: "Use the Feed to read document context, collaborate with your team, and control what client users can see."
sidebar_label: Using the Feed
sidebar_position: 1
---

The Feed is the collaboration area for a document. It brings together the document context, messages, workflow activity, files, notifications, and conversations in one place.

## Read the document context

<figure>

![img-box-shadow-feed](/img/university/feed/feed-document-context.png)
<figcaption>Document context in the Feed.</figcaption>

</figure>

At the top of the Feed, you can read the document description and its supporting information before reviewing the activity below. Depending on the document type and its configuration, this area can also show other descriptive fields and files attached to the document.

Use this information to understand the request or brief before adding a post. The document context is separate from the Feed timeline: update the description when the document's core context changes, and use posts to record collaboration and decisions.

## Add a post or workflow action

<figure>

![img-box-shadow-feed](/img/university/feed/feed-composer.png)
<figcaption>Composer and Feed actions.</figcaption>

</figure>

Use the composer below the document context to write a message. You can also use the available actions to add files, assign or notify people, and move the document forward in its workflow.

When you publish, the Feed records the post together with the actions performed. For example, a single Feed entry can contain a message, files, a workflow-stage change, and people who were notified or mentioned. The actions available to you depend on the document, its workflow, and your permissions.

## Use Feed actions

<figure>

![img-box-shadow-feed](/img/university/feed/feed-actions.jpeg)
<figcaption>Actions available below the Feed composer.</figcaption>

</figure>

Select an action below the composer, complete the information requested, and publish the post to record the change in the Feed. The following actions were available in the current WebApp:

| Action | What it does |
| --- | --- |
| **Move stage** | Selects an available workflow transition and moves the document to its destination stage. The transitions offered depend on the document's current stage and workflow. |
| **Items** | Creates an item from the Feed. Enter its name, select its type, and set its date. The available item types depend on your configuration. |
| **Add file** | Attaches a file to the post. You can also drag a file into the composer. |
| **Add assignment** | Opens the document's team assignments, grouped by assignment type. Use the controls available to add, update, or remove an assignment. |
| **Change end date** | Changes the document's end date and time. |
| **Additional information** | Opens the additional fields configured for the document so they can be completed or updated. The fields vary by document type and configuration. |
| **Notifications** | Lets you choose a user to notify when the post is published. |

:::caution
Do not use Notifications to include client users in an internal discussion. Notifying or `@mention`ing a client can make a post visible to that client.
:::

## Check a person's status before you assign them

<figure>

![img-box-shadow-feed](/img/university/feed/feed-avatar-status.png)
<figcaption>Status dot and profile card on an avatar in Add assignment.</figcaption>

</figure>

Every avatar shown in **Add assignment**, and in the document's Team panel, carries a status dot for online, offline, or on leave. A user without a chat client shows as offline.

Hover an avatar to open a profile card with the person's department, responsible person, email, workload, and a 14-day leave timeline. Approved leave scheduled within the next two weeks appears on that timeline.

## Deactivated users always show as inactive

<figure>

![img-box-shadow-feed](/img/university/feed/feed-avatar-inactive.png)
<figcaption>Inactive marker on a deactivated user's profile card.</figcaption>

</figure>

A deactivated user's avatar carries the inactive marker. This marker takes priority over the online, offline, and leave status.

## Follow the activity and conversations

<figure>

![img-box-shadow-feed](/img/university/feed/feed-activity-timeline.png)
<figcaption>Activity and conversations in the Feed timeline.</figcaption>

</figure>

The timeline shows the most recent activity first. Each entry can include the author, time of publication, message, files, workflow activity, and notified or mentioned people. Use comments and replies on a post to keep the conversation and its context together.

Use the Feed search to find previous activity when it is available in your workspace.

## Mention people and teams

Type `@` and at least two characters in a post or a reply. The list shows the users that match, followed by the document's teams and **All teams**. Click an entry, or press Enter on the highlighted one.

- A mentioned user is notified when you publish.
- A mentioned team notifies every person assigned to that team on the document. **All teams** notifies everyone assigned to the document.
- A document with nobody assigned offers users only.
- The published post names the people it notified.

An administrator can change which users the list offers with a [mentions query](/docs/administration/system/queryMentions).

## React to a post or a reply

1. Hover over the post or the reply.
2. Click the reaction icon. Its tooltip reads **How do you feel about this?**
3. Click one of the seven reactions.

The reactions in use appear under the post, each with the number of people who chose it. Hover over one to see their names. To remove your reaction, open the list again and click the reaction you chose.

## Read an earlier version of the description

A workflow transition that carries the `CreateVersion` action creates a new version of a job, an estimate or a request. From version 2 onwards:

- Hover over the author and date at the top right of the description. Two arrows appear with the version number between them. Click the left arrow to read the description of an earlier version and the right arrow to return.
- The description can be edited only while the latest version is shown.
- A post published on version 2 or later shows that version number next to its author and time. The tooltip reads **Version**.

## Visibility for client users

<figure>

![img-box-shadow-feed](/img/university/feed/feed-client-visibility.png)
<figcaption>Client-visible and internal posts.</figcaption>

</figure>

A user is treated as a client when the `IsClient` flag is enabled. Whether a client can see a discussion is defined on its parent post through `IsVisibleToClient`; it is not configured separately on a comment or reply.

When a post is created, the system sets its visibility automatically from the workflow: the `IsVisibleToClient` setting of the current stage or the destination stage determines whether the post is visible to clients. Comments and replies on a post that is not visible to clients are internal, because the client does not see that parent post in the normal Feed.

### Create an internal discussion

To keep a discussion internal:

1. Confirm that the external user is marked as a client (`IsClient`).
2. Create the post while the document is in a workflow stage that is not visible to clients.
3. Add comments and replies to that post.
4. Do not include clients in notifications or `@mention` clients, as this can make the post visible to the client.

## Good practices

- Read the description and supporting information before posting, so the conversation stays aligned with the document context.
- Keep related messages, decisions, and follow-up in the same post and its replies.
- Use a workflow stage that is not visible to clients before starting an internal conversation.
- Check a post as an internal user: a post visible to clients displays the **Can be seen by client** indicator. If this indicator is absent, the post is not visible to clients.

## Limitations and points of attention

- A client can still see posts that they created. Do not use a post created by a client for an internal discussion.
- Only the author of a post can change its visibility after it is created, and only when the author is not a client user. Click **Edit** on the post, choose **Internal team only** or **Client and team** in the selector next to the save button, and click **Save**. Other users cannot change the visibility of that post.
- The fields, actions, and options shown in the Feed can vary by document type, workflow configuration, and user permissions.

## Related articles

- [Annotations](/docs/product/files-and-collaboration/annotations)
- [Create Jobs](/docs/product/projects-and-jobs/create-jobs)
- [Tags](/docs/product/files-and-collaboration/tags)
- [Checklists](/docs/product/projects-and-jobs/checklists)
- [Receive and manage notifications](/docs/product/notifications/receive-and-manage-notifications)
