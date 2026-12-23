---
id: workflow-structure
title: Workflow structure
description: "The shape of an Automation Workflow: the fields on the workflow itself, how actions chain through next, the rules that must hold before it saves, sub-workflows and error routing."
sidebar_label: Workflow structure
sidebar_position: 2
---

A workflow is a JSON document holding a list of actions. The builder draws it, but knowing the underlying shape is what lets you read an exported workflow or work out why one refuses to save.

## The workflow

```json title="The envelope, with the actions omitted"
{
  "id": "guid",
  "tenantId": "guid",
  "name": "SyncSuppliers",
  "active": true,
  "version": 1,
  "logLevelType": "Info",
  "requiresAuthentication": false,
  "actions": [],
  "subWorkflows": [],
  "scheduler": null
}
```

| Field | Meaning |
|---|---|
| `name` | Required, and cannot be empty. |
| `active` | Whether the workflow is eligible to run. |
| `version` | Incremented as the workflow is edited. |
| `logLevelType` | `Info`, `Warning` or `Error`. Set it against how critical the workflow is. |
| `requiresAuthentication` | Whether an inbound call must be authenticated. |
| `actions` | The chain. See below. |
| `subWorkflows` | Named action chains this workflow can call. |
| `scheduler` | Present only on scheduled workflows. See [How automations start](/docs/build-and-extend/automations/triggers#schedules). |

## Chaining actions

Every action carries an `actionType` and a `name`, and the `name` is how the rest of the workflow refers to it. Non-terminal actions carry `next`, naming the action that runs after them.

```json
{ "actionType": "Start",  "name": "Start",  "next": "FetchSuppliers" }
{ "actionType": "Rest",   "name": "FetchSuppliers", "next": "Exit", "method": "GET", "url": "..." }
{ "actionType": "Result", "name": "Exit" }
```

Branching works differently: [`Case`](/docs/build-and-extend/automations/actions#case) replaces `next` with `nextActions`, a list of candidate branches, and exactly one of them must be marked `{ "default": true }`.

## Rules a workflow must satisfy

These are checked when the workflow is saved. A workflow that breaks any of them is rejected.

- Exactly one `Start` action.
- At least one `Result` action.
- Action names are unique within the workflow, and within each sub-workflow.
- Every `next` names an action that exists.
- No cycles: an action cannot lead back to an action already on its path.

Scheduled workflows add their own rules, listed under [Schedules](/docs/build-and-extend/automations/triggers#schedules).

## Sub-workflows

A sub-workflow is a named chain kept beside the main one and called by [`ExecuteSubWorkflow`](/docs/build-and-extend/automations/actions#executesubworkflow) or run per item by [`Loop`](/docs/build-and-extend/automations/actions#loop). It follows the same rules as the workflow: its own `Start`, its own `Result`, unique names inside it.

```json title="An empty sub-workflow, ready to fill in"
{
  "name": "CreateProjectIfNotExists",
  "actions": [
    {
      "actionType": "Start",
      "name": "Start",
      "next": "Exit"
    },
    {
      "actionType": "Result",
      "name": "Exit",
      "httpResponse": {
        "statusCode": 200,
        "headers": { "content-type": "application/json" },
        "body": ""
      }
    }
  ]
}
```

Reach for one when the same few actions repeat, and whenever you need `Loop`, which runs a sub-workflow per element.

## When an action fails

A failing action ends the run. `nextOnError` is not a general error route: only [`ValidateJson`](/docs/build-and-extend/automations/actions#jsonvalidation) uses it. When the payload it checks is missing a required property, the chain continues at the action `nextOnError` names, and the list of problems is stored under the action name.

To handle a failed call yourself, leave `ensureSuccessStatusCode` off on the `Rest` action and branch on its status code with `Case`.

## Practices worth keeping

Keep only the fields an action needs, and drop the ones left null. An exported workflow full of unused properties is hard to read and hides the fields that matter.

Point the default branch of `Case` at an action that handles the unexpected. A `Case` without a default branch is rejected when the workflow is saved.

Name actions after what they do rather than what they are. `FetchSuppliers` tells the next reader more than `Rest1`, and the name is what every expression downstream will quote.

## Related articles

- [Actions](/docs/build-and-extend/automations/actions)
- [Expressions](/docs/build-and-extend/automations/expressions/)
- [How automations start](/docs/build-and-extend/automations/triggers)
