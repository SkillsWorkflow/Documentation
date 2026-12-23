---
id: transitions
title: Transitions
description: "A transition defines a path that moves a document from one stage to another within the same workflow."
sidebar_label: Transitions
sidebar_position: 4
---

## What is a Transition?

A **transition** defines a path that moves a document from one [stage](/docs/administration/workflows/stages) to another within the same workflow. For example, "Submit for Review" might move a document from *Draft* to *In Review*.

Transitions are the core mechanism for controlling **how** and **when** documents progress through their lifecycle.

---

## Properties

| Property | Description |
|----------|-------------|
| **Name** | The display name shown to users (e.g. "Approve", "Reject"). |
| **From Stage** | The stage the document must be in to execute this transition. |
| **To Stage** | The stage the document will move to after execution. |
| **Order** | Display order in the UI when multiple transitions are available. |
| **Icon** | An optional icon displayed next to the transition button. |
| **Is Default** | Whether this is the default transition (pre-selected in the UI). |
| **Request Confirmation** | If enabled, shows a confirmation dialog before executing. |
| **Message Text** | Custom message shown in the confirmation dialog. |
| **Comment Required** | The user must enter a comment to execute the transition. |
| **Hours Required** | The user must log hours before executing the transition. |
| **File Upload Required** | The user must upload a file before executing the transition. |
| **File Upload Folder** | The target folder for required file uploads. |
| **User Must Be In Team** | Only users who are in the document's team can execute the transition. |
| **Must Send Notification** | A notification is sent when the transition executes. |

<figure>

![img-box-shadow-sm](/img/workflow-management/transition-settings.png)
<figcaption>Transition properties in Workflow Management. Message Text is shown as Confirmation text and the required options under Requirements.</figcaption>
</figure>

---

## Transition Roles

Transitions can be **restricted by security role**. Only users who have one of the allowed roles can execute the transition.

| Property | Description |
|----------|-------------|
| **Role** | The security role allowed to execute the transition. |
| **Check Limits** | If enabled, the role is only valid within a value range. |
| **Start Value / End Value** | The value range for limit-based restrictions (e.g. approval amount limits). |

<figure>

![img-box-shadow-sm](/img/workflow-management/transition-roles.png)
<figcaption>Transition roles in Workflow Management. Check value limits shows the From and To values.</figcaption>
</figure>

:::tip Example
You can set up a transition "Approve" that is only available to users with the "Manager" role, and a separate "Approve (Senior)" transition for amounts above €50,000 that requires the "Director" role with appropriate limit values.
:::

---

## Transition Motives

A **motive** is a reason the user must select when executing a transition. Motives are typically used for rejections or cancellations to capture structured feedback.

| Property | Description |
|----------|-------------|
| **Description** | The motive text shown to the user (e.g. "Budget exceeded", "Client request"). |
| **Active** | Whether this motive is currently available for selection. |

<figure>

![img-box-shadow-sm](/img/workflow-management/transition-motives.png)
<figcaption>Transition motives in Workflow Management.</figcaption>
</figure>

---

## Transition Custom Actions

**Custom actions** are scripts or plugins that execute when a transition fires. They extend the workflow with custom business logic beyond the built-in action types.

---

## Validation Query

A transition can have a **validation query** that checks whether the transition is allowed to proceed. The query receives the current document's ID and must return `1` if the transition can be executed.

This is useful for enforcing business rules that go beyond simple role and stage checks.

| Parameter | Type | Description |
|-----------|------|-------------|
| `CurrentDocumentId` | Uniqueidentifier | The ID of the document attempting the transition. |

The query should return `1` if valid. If invalid, it can return a message explaining why the transition was blocked.

:::note
Configure the validation query in the **Validate Query Name** field of the transition.
:::

---

## Transition Actions

**Actions** are automated operations that fire when a transition executes. Each action has a **type** that determines what it does. A transition can have multiple actions that run in sequence.

### How to Use

When configuring a transition action:
1. Select the **Action Type** from the list below
2. Some actions require an **Options** value (typically a query name)
3. The action fires automatically when the transition executes

<figure>

![img-box-shadow-sm](/img/workflow-management/transition-actions.png)
<figcaption>A transition action in Workflow Management, with its value field below the action type.</figcaption>
</figure>

To edit transitions on a diagram, use [Workflow Management](/docs/administration/workflows/workflow-management).

### Data-Source Actions

These actions execute a query and use the results to perform operations. Configure them by setting the Options field to the name of your query.

#### Block / Unblock Documents

Blocks or unblocks a list of documents returned by a query.

**Action Types:** `BlockDocuments`, `UnblockDocuments`

| Query Parameter | Type | Description |
|----------------|------|-------------|
| `CurrentDocumentId` | Uniqueidentifier | The ID of the document executing the transition. |

---

#### Change Documents Stage

Changes the stage of documents returned by a query to a specified target stage.

**Action Types:** `ChangeDocumentsStage`

The query must return these columns:

| Column | Type | Description |
|--------|------|-------------|
| `DocumentTypeName` | String | The document type (e.g. "Deliverable", "Project"). |
| `DocumentId` | Uniqueidentifier | The ID of the document to update. |
| `WorkflowStageId` | Uniqueidentifier | The target stage ID. |

<details>
<summary>SQL Example — Cancel child deliverables when parent is cancelled</summary>

```sql
SELECT 'Deliverable' AS DocumentTypeName,
       sd.Oid AS DocumentId,
       ws.Oid AS WorkflowStageId
FROM   Deliverable d
       JOIN WorkflowState dws ON dws.Oid = d.WorkflowState
       JOIN Deliverable sd ON sd.Parent = d.Oid
       JOIN WorkflowState sdws ON sdws.Oid = sd.WorkflowState
       JOIN Document doc ON doc.TypeName = 'Skill.Module.BusinessObjects.Deliverable'
       JOIN WorkflowState ws ON ws.Document = doc.Oid AND ws.Name = 'Cancelled'
WHERE  d.Oid = @CurrentDocumentId
       AND sdws.Name NOT IN ('Delivered', 'Completed', 'Cancelled')
```

</details>

---

#### Assign Team

Assigns users to teams on the current document based on query results.

**Action Types:** `AssignTeam`, `AssignDepartmentTeam`, `AssignJobTypeTeam`, `AssignCreatedByTeam`, `AssignCommercialClientProjectManagerTeam`

| Query Parameter | Type | Required | Description |
|----------------|------|----------|-------------|
| `CurrentDocumentId` | Uniqueidentifier | Yes | The document executing the transition. |
| `CurrentUserId` | Uniqueidentifier | No | The user triggering the transition. |

The query must return:

| Column | Type | Description |
|--------|------|-------------|
| `UserId` | Uniqueidentifier | The user to assign. |
| `TeamId` | Uniqueidentifier | The assignment type (team) to place the user in. |

---

### All Action Types Reference

Below is the complete list of action types available for transitions, organized by category.

:::info Options Conventions
- Multiple values are separated by **semicolons** (`;`)
- Stage names, team names, and query names are **case-sensitive**
- A dash (—) in the Options column means no configuration is needed
:::

#### Stage & Status Changes

| Action Type | Description | Options |
|-------------|-------------|---------|
| `ChangeDependentTaskStatusTo` | On a job, moves the jobs that depend on it to the stage named in the value (`Ready` when the value is empty), when their workflow has a transition to that stage. | `StageName` — target stage name. Defaults to `Ready` if empty. |
| `ChangeChildTaskStage` | On a job, moves its child jobs that are not cancelled to the stage the job is entering, when their workflow has a transition to that stage. | — (uses the transition's target stage) |
| `ChangeJobsStage` | On a project, sets the stage of its jobs that are not cancelled to the first stage named in the value. On an estimate, does the same for the jobs linked to its lines. | `ToStageName;StopStage1;StopStage2;...`: the first value is the target stage. The action stops at the first job found in one of the remaining stages, and the jobs after it are not changed. **Required.** |
| `ChangeProjectStage` | On a job or an estimate, moves its project to the stage named in the value. It does not run when the same transition has ChangeJobsStage. | `StageName` — target project stage. |
| `ChangeProjectsStage` | On a contract, moves its projects that are not cancelled to the stage named in the value. | `StageName`: the target project stage. |
| `ChangeEstimatesStage` | On a project or a job, moves its estimates that are not cancelled to the first stage named in the value. | `ToStageName;StopStage1;StopStage2;...`: same pattern as ChangeJobsStage. |
| `ChangePurchaseOrderStage` | On an estimate, or on a job linked to an estimate line, moves the related purchase orders to the first stage named in the value. | `ToStageName;StopStage1;StopStage2;...`: same pattern as ChangeJobsStage. The value must contain a semicolon, also when it has only the target stage (`ToStageName;`). |
| `ChangeBillStage` | On an estimate, or on a job linked to an estimate line, moves the related bills to the first stage named in the value. | `ToStageName;StopStage1;StopStage2;...`: same pattern as ChangeJobsStage. The value must contain a semicolon, also when it has only the target stage (`ToStageName;`). **Required.** |
| `UpdateParentStage` | On a job, moves its parent job to the first stage named in the value. A job without a parent job moves its project, and a job without a project moves its linked estimate. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: the first value is the target stage. The parent is not changed when it is in one of the remaining stages. **Required.** |
| `ChildrenStageIn` | On a job, blocks the transition when one of its direct child jobs is in a stage that is not listed in the value. It changes nothing. | `StageName1;StageName2;...` — allowed stage names. **Required.** |
| `SetChildrenStage` | On a job or an estimate, sets the stage of its child jobs or child estimates to the first stage named in the value, except those that are cancelled or in one of the other stages listed. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: the first value is the target stage. Children in one of the remaining stages are not changed. **Required.** |
| `SetParentStage` | On a job or an estimate, sets the stage of its parent job or parent estimate to the first stage named in the value, unless the parent is cancelled or in one of the other stages listed. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: the first value is the target stage. The parent is not changed when it is in one of the remaining stages. |
| `ChangeDocumentsStage` | Runs the queries named in the value and moves each document they return to the stage the query gives for it. | `QueryName1;QueryName2;...`: semicolon-separated query names. Each query must return `DocumentTypeName`, `DocumentId`, `WorkflowStageId`. |
| `ChangeRelatedEstimateStage` | On an estimate or a purchase order, runs on the related estimates the transition whose **Id in the other system** equals the value. | `ExternalId` — the ExternalId on the stage transition to match. |
| `ChangeRelatedQuoteStatus` | On a purchase order, marks the matching lines of the related estimate as approved when the value is `true`, and as not approved otherwise. | `true` or `false` — `true` approves, `false` disapproves quote items. |
| `ChangeEstimateExternalStatusTo` | On an estimate, or on a job with a linked estimate, queues a request to change the estimate's status in the integrated system to the status in the value. The estimate needs an ID in the other system. | `StatusValue` — the external status value to set. |
| `ChangeDeliverableExternalStatusTo` | On a job that has an ID in the other system, queues a request to change the job's status in the integrated system to the status in the value. | `StatusValue` — the external status value to set. |
| `ChangeDeliverableOrEstimateExternalStatusTo` | Queues a request to change the status in the integrated system to the status in the value: for the estimate when the document is an estimate or a job with a linked estimate, and for the job otherwise. | `StatusValue` — the external status value to set. |

#### Team & Assignment

| Action Type | Description | Options |
|-------------|-------------|---------|
| `Assign` | Suggests assigning people in the post that moves the document. | — |
| `RequiredAssign` | Blocks the transition unless the post that moves the document also assigns at least one person. | — |
| `AssignAdminResponsible` | On an expense, assigns the active administrative responsibles of the person who created it, in each team named in the value. | `TeamName1;TeamName2;...` — teams to assign admin responsibles into. |
| `UpdateProjectAssignments` | Brings the project's team in line with its documents: adds the people assigned on its jobs, estimates, purchase orders, bills and credit notes, and removes unprotected project assignments that are on none of them. | — |
| `CopyTeamFromRequest` | On a project created from a request, copies to the project the people assigned on the request, for each team named in the value. | `TeamName1;TeamName2;...` — team names to copy. **Required.** |
| `CopyTeamFromParent` | On a job or an estimate, copies the people assigned on its parent job or parent estimate, for each team named in the value. | `TeamName1;TeamName2;...` — team names to copy. **Required.** |
| `AssignTeamFromClientMarkets` | On a request, assigns in the teams named in the value the client's active users whose user field contains one of the request's markets. The value starts with that field's column name. | `ColumnName;TeamName1;TeamName2;...` — first value is the column name on the client markets table; remaining are team names. **Required.** |
| `CopyFromTeamToTeam` | Copies the document's people from the first team named in the value to the second. | `FromTeam;ToTeam;RemoveFrom;RemoveTo` — first two **required**; `RemoveFrom` / `RemoveTo` are optional booleans (`true`/`false`). |
| `MoveFromTeamToTeam` | Moves the document's people from the first team named in the value to the second: they are added to the second team and removed from the first. | `FromTeam;ToTeam` — both **required**. |
| `RemoveTeam` | Removes from the document everyone assigned in the team named in the value. | `TeamName` — the team to clear. **Required.** |
| `CopyTeamToFinancialCreatedDocuments` | Works only with Invoice or InvoiceJob on the same transition: copies the estimate's people from the first team named in the value to the second team on the bills and client credit notes those actions create. | `FromTeam;ToTeam` — used as companion to Invoice/InvoiceJob. |
| `CopyTeamToCreatedPurchaseOrders` | Works only with Buy on the same transition: copies the estimate's people from the first team named in the value to the second team on the purchase orders that Buy creates. | `FromTeam;ToTeam` — used as companion to Buy. |
| `AssignTeamFromClientBrands` | On a request, assigns in the teams named in the value the client's active users whose user field contains the request's brand. The value starts with that field's column name. | `ColumnName;TeamName1;TeamName2;...` — same pattern as AssignTeamFromClientMarkets. **Required.** |
| `AssignTeam` | Assigns to the document the people returned by the queries named in the value. Each row gives a user and the team to put the user in. | `QueryName1;QueryName2;...` — queries must return `UserId`, `TeamId`. |
| `CopyFromTeamToTeamByQuery` | Assigns the users returned by a query to the destination team. The value is the query name, the origin team and the destination team. | `QueryName;FromTeam;ToTeam;RemoveFrom;RemoveTo` — QueryName and FromTeam **required**; ToTeam, RemoveFrom (bool), RemoveTo (bool) optional. |
| `AssignDepartmentTeam` | Assigns to the document the users and teams returned by a query. The value is the query name followed by the team names passed to the query. | `QueryName;TeamName1;TeamName2;...` — query returning `UserId`, `TeamId`, plus optional team names. |
| `AssignJobTypeTeam` | Works like AssignDepartmentTeam. The query named in the value decides who is assigned. | `QueryName;TeamName1;TeamName2;...` — same as AssignDepartmentTeam. |
| `AssignCreatedByTeam` | Works like AssignDepartmentTeam. The query named in the value decides who is assigned. | `QueryName;TeamName1;TeamName2;...` — same as AssignDepartmentTeam. |
| `AssignCommercialClientProjectManagerTeam` | Works like AssignDepartmentTeam. The query named in the value decides who is assigned. | `QueryName;TeamName1;TeamName2;...` — same as AssignDepartmentTeam. |

#### Block & Unblock

| Action Type | Description | Options |
|-------------|-------------|---------|
| `Block` | Blocks the current document. The value lists what to block: `document`, `team`, `workflow`, `comment`, `description`. An empty value blocks `document`. | `type1;type2;...`: what to block: `document`, `team`, `workflow`, `comment`, `description`. Defaults to `document` if empty. |
| `Unblock` | Removes blocks from the current document. The value lists what to unblock, with the same words as Block. An empty value unblocks `document`. | `type1;type2;...` — same as Block. |
| `BlockChildren` | Blocks the children of the current document: a project's jobs and estimates, a job's direct child jobs, or an estimate's jobs and child estimates. The value lists what to block: `document`, `team`, `workflow`, `description`. | `type1;type2;...`: what to block: `document`, `team`, `workflow`, `description`. Defaults to `document` if empty. |
| `UnblockChildren` | Removes blocks from the same children as BlockChildren. The value lists what to unblock: `document`, `team`, `workflow`, `comment`, `description`. | `type1;type2;...` — same as Block. |
| `BlockDocuments` | Blocks the documents returned by a query. The value is the query name followed by what to block. | `QueryName;type1;type2;...`: the query name, then what to block, with the same words as Block. At least one is required: the query name alone blocks nothing. The query must return `DocumentId` and `DocumentTypeName`. |
| `UnblockDocuments` | Removes blocks from the documents returned by a query. The value is the query name followed by what to unblock. | `QueryName;type1;type2;...` — same as BlockDocuments. |

#### Estimates & Financial

| Action Type | Description | Options |
|-------------|-------------|---------|
| `Buy` | On an estimate, creates purchase orders from the supplier cost lines that are still to be purchased. The optional value names the purchase order stage that the existing orders for those lines are moved to first. | `CancelWorkflowStageName` — stage name for cancelling existing POs before re-purchasing. Optional. |
| `Invoice` | On an estimate, creates client invoices from its approved lines and billing conditions, and client credit notes for amounts billed in excess. On a purchase order, creates supplier invoices and supplier notes. | `FieldName`: optional. An additional field of the estimate lines. Invoices are split by its value. |
| `InvoiceJob` | On a job linked to an estimate line, or on an estimate, creates client invoices from the estimate's billing conditions when the type of those conditions allows it. | `CanInvoiceQueryName;InvoiceSeveral` — optional query name to validate; `InvoiceSeveral` is a boolean to allow multiple invoices. |
| `Credit` | On a client invoice, creates a client credit note from that invoice. The transition fails when the user cannot create client credit notes or the invoice is cancelled. | — |
| `ApproveItems` | On an estimate, marks every line as approved. On an expense, sets every expense item to approved and moves each one to its approved stage when a transition exists. | — |
| `DisapproveItems` | On an expense, sets every expense item to not approved and moves each one to its not approved stage when a transition exists. | — |
| `SynchronizeEstimateStageAndHistory` | On a job, moves the job's most recent estimate that is not cancelled to the estimate stage with the same name as the job's new stage. | — |
| `CreateEstimateVersion` | On a job, creates a new version of the estimate linked to the job, when the job has exactly one estimate that is not cancelled and its company has an integration configured. | — |
| `CloseProjectEstimates` | On a project, moves the project's estimates that are still in a stage of type New to the cancelled stage. | — |
| `EstimateMerge` | On an estimate with a parent estimate, copies its lines into the parent estimate, updates the lines copied before and recalculates the parent. | `DeleteOnCancel;IgnoreStage1;...` — first element can be `DeleteOnCancel` (case-insensitive) or a stage name; remaining are stages to ignore. Optional. |
| `EstimateUnmerge` | On an estimate with a parent estimate, marks the lines of the parent that were copied from it as not approved and recalculates the parent's totals. The lines are kept. | — |
| `CreateEstimatesFromRequest` | On an estimate, creates one draft child estimate for each job type returned by a query, with a line for each request detail. The value is the query name (`CreateEstimatesFromRequest` when empty) and, optionally, a second query that sets fields on the new estimates. | `QueryName;UpdateValuesQueryName` — first = query name (defaults to `CreateEstimatesFromRequest`); second = optional query for updating field values. |
| `ExceedsBudget` | On an estimate, blocks the transition when the estimate's total cost is above its project's budget, or when the query named in the value says so. Users with the role named second in the value are not blocked. | `QueryName;RoleName` — query returning a boolean + error message; optional role name for permission bypass. |
| `UpdateRealPlannedCost` | On a purchase order with a project, creates or updates the project's planned cost records with the actual cost of the linked estimate's supplier cost and expense lines. | — |

#### Planned Time & Workloads

| Action Type | Description | Options |
|-------------|-------------|---------|
| `CreatePlannedHoursFromEstimateItemDetails` | On an estimate with a project, adds the hours of the estimate's lines to the project's contracted and planned hours, and to the estimate's job when it has one. | — |
| `DeletePlannedHoursFromEstimateItemDetails` | On an estimate, subtracts the hours of its lines from the contracted hours of its project and job, and deletes the hour lines left with no planned hours. | — |
| `CreatePlannedCostsFromEstimateItemDetails` | On an estimate with a project, creates or updates a planned cost line in the project for each supplier cost line and each expense line of the estimate. | — |
| `DeletePlannedCostsFromEstimateItemDetails` | On an estimate with a project, sets to zero the planned cost of the lines created from the estimate. The lines are kept. | — |
| `CreatePlannedDeliverables` | On an estimate with a project, creates a draft job for each approved line whose service maps to a job type, and updates the project's contracted hours. The value sets the job subject: `EstimateItemDescription` (the default) or `EstimateItemName`. | `JobSubjectAs` — controls the job subject format. Defaults to `EstimateItemDescription` if empty. |
| `AddHoursToTimesheet` | On an estimate, job, project or commercial client, logs timesheet hours for the current user for the working time since the document last entered the stage named in the value. The value is required. | `FromWorkflowStateName` — the workflow stage name to calculate hours from. **Required.** |
| `CreatePlannedHoursDeliverableFromEstimateItemDetails` | On an estimate with a project, creates or updates one line per estimate line in the project's planned hours by deliverable, with the line's hours spread by month. | — |
| `DeletePlannedHoursDeliverableFromEstimateItemDetails` | On an estimate, sets to zero the contracted hours of its lines in the project's planned hours by deliverable, and deletes the lines with no planned hours. | — |
| `DeleteDailyWorkloads` | Deletes all the daily workload records of the document. | — |
| `CreateJobPlannedHoursFromEstimateItemDetails` | On an estimate, adds the hours of each line to the contracted and planned hours of the jobs created from that line. | — |
| `DeleteJobPlannedHoursFromEstimateItemDetails` | On an estimate, subtracts the hours of each line from the contracted hours of the jobs created from that line, and deletes the hour lines left with no planned hours. | — |

#### User Interaction & Popups

| Action Type | Description | Options |
|-------------|-------------|---------|
| `RequestMotive` | Asks the user to choose a motive in the post that moves the document. On an expense, the chosen motive is also saved as the expense's disapproval motive. | — |
| `RequestReference` | On an estimate, or on a job with an estimate, writes the reference sent with the move to the estimate's billing conditions. The transition fails when no reference is sent. | — |
| `RequestMotiveWithRequestedDate` | Asks the user for a motive and a date in the post that moves the document. On a job, that date becomes the job's requested date and agreed date. | — |
| `RequestComment` | Suggests adding a comment in the post that moves the document. | — |
| `RequestFlaggedAssignment` | Sends an email with the document's files to the people with a flagged assignment in the team named Responsible. | — |
| `RemoveFlaggedAssignments` | Removes the flagged assignments in the team named Responsible from the document. The creator's assignment stays when it is the creator's only one in that team. | — |
| `RequestClientUserFields` | Shows a popup with the document's user fields, with the required ones set by the document's client. | `ColumnName1;ColumnName2;...` — (optional) limits the popup to the listed fields. If empty, all fields are shown. This value does not make a field required: a field is required when the client has a yes/no additional field with the same column name set to yes. See [Additional fields on a transition](/docs/administration/workflows/workflow-management#additional-fields-on-a-transition). |
| `RequestUserFields` | Shows a popup with the document's user fields. The move is marked **Required** only when a field in the popup is required; otherwise it is **Suggested**. | `ColumnName1;ColumnName2;...` — (optional) limits the popup to the listed fields. If empty, all fields are shown. This value does not make a field required: that is the field's own **Required** option in Maintenance > Additional Information. See [Additional fields on a transition](/docs/administration/workflows/workflow-management#additional-fields-on-a-transition). |

#### Document & Field Management

| Action Type | Description | Options |
|-------------|-------------|---------|
| `CreateVersion` | On a job, estimate or request, saves the document as a version and increases its version number. On an estimate, the value `IncrementParent` versions the parent estimate. | `IncrementParent` — if set to `IncrementParent` on estimates, versions the parent estimate instead. Optional. |
| `FileUpload` | Suggests attaching files in the post that moves the document. | — |
| `Request` | On an estimate with cost lines supplied by another company of the group, creates or updates a draft related estimate in that company and locks those lines. On the related estimate, writes its prices back to the original estimate as costs. | — |
| `ActivateDocument` | Turns a draft document into an active one: validates it and gives it its document number when the document type is numbered. The transition fails when the validation fails. | — |
| `ResetUserFields` | Fills the document's empty lookup additional fields that have a default rule with the value that rule gives. | — |
| `ChangeClassification` | On a project or a job, sets the classification to the one named in the value. | `ClassificationName` — the target classification name. **Required.** |
| `SyncApprovalStatus` | On an expense item, sets its approval status from the type of the stage it enters, and moves the expense it belongs to to the matching stage when a transition exists. | — |
| `ChangeEndDateToCurrentDay` | On a job, sets the agreed date to the current date and time. | — |
| `IncreaseVersionDigit` | Adds 1 to one part of a version number such as 1.0.0 kept in an additional field of the document. The value is the position of the part and the field's column name. | `Digit;UserFieldColumnName` — `Digit` is the 1-based position; `UserFieldColumnName` is the user field to update (e.g. `uf_version`). **Required.** |
| `DecreaseVersionDigit` | Subtracts 1 from one part of a version number kept in an additional field of the document. The value is the position of the part and the field's column name. | `Digit;UserFieldColumnName` — same as IncreaseVersionDigit. **Required.** |
| `UnlinkRequest` | On an estimate with a related estimate, removes the link between the two. | — |
| `CustomTableWrite` | Inserts or updates rows in a custom table from the rows of a query. The value is the custom table name and the query name. | `CustomTableName;QueryName` — both **required**. First = custom table name; second = query returning rows to write. |
| `UpdateUserFields` | Updates additional field values on the documents returned by the queries named in the value. Each row gives the document, the field and the value. | `QueryName1;QueryName2;...` — queries must return `ColumnName`, `Value`, `DataTypeId`, and optionally `DocumentId` + `DocumentTypeName`. |
| `UpdateFields` | Updates standard fields on the documents returned by the query named in the value. Each row gives the document, the field and the value. | `QueryName` — query must return `DocumentId`, `DocumentTypeName`, `FieldName`, `FieldValue`. |
| `UpdateFieldsValues` | Inserts, updates or deletes records as told by the rows of the queries named in the value. The transition fails when one of the changes fails. | `QueryName1;QueryName2;...` — queries must return column names, values, `ActionType`, and `DocumentTypeName`. |

#### Document Creation & Automation

| Action Type | Description | Options |
|-------------|-------------|---------|
| `CreateJobsFromEstimateDeliverableQuantity` | On an estimate, creates one job for each unit of each line's quantity, using the line's job type. Units that already have an active job are skipped. | `FromTeam;ToTeam;UpdateValuesQueryName` — optional. FromTeam/ToTeam for copying assignments; query name for updating field values on created jobs. |
| `CreateTasksFromJobType` | On a job, creates child jobs from the task template named first in the value for the job's job type. | `TemplateName;FromTeam;ToTeam;CheckQuery;CreateQuery` — first value is the template name (**required**); remaining are optional. |
| `CreateDeliverablesFromRequest` | On an estimate, adds one line for each request detail and service returned by a query, and deletes the lines without a request detail, cancelling their jobs. The value is the query name (`CreateDeliverablesFromRequest` when empty). | `QueryName` — defaults to `CreateDeliverablesFromRequest` if empty. |
| `CreateProjectFrom` | On a request, creates a project from the request, copies its description and moves the project through its first transition. The value is a query name (`CreateProjectFromRequestWorkflowAction` when empty). | `QueryName` — defaults to `CreateProjectFromRequestWorkflowAction` if empty. |
| `CopyDescriptionFrom` | Copies the latest description of the document returned by the query named in the value into the current document, as a new description version. | `QueryName` — query must return `DocumentId`, `DocumentTypeName`. **Required.** |
| `Automation` | Runs the automation whose ID is the first part of the value. The optional second part names a query whose result is sent to the automation. The transition fails when the automation returns an error. | `AutomationId;QueryName` — first = GUID of the automation (**required**); second = optional query name providing payload JSON. |
| `SetCompanies` | On a project, makes the project's companies match the companies returned by the query named in the value. The transition fails when the query returns none. | `QueryName` — query returning `CompanyId` rows. |

#### External Integration

| Action Type | Description | Options |
|-------------|-------------|---------|
| `SendToExternal` | Queues the document to be sent to the integrated system. Nothing is added when the document is already in the queue. | — |
| `ToIntegrate` | On a job, marks the job as to integrate. Integrations use this mark to select the jobs to send. | — |
| `SendToExternalKeepOnError` | Works like SendToExternal, and marks the queued document to stay in its new stage when the integration fails. | — |

#### SAP Integration

| Action Type | Description | Options |
|-------------|-------------|---------|
| `SendToSap` | Works like SendToExternal. | — |
| `ApproveOnSap` | On an estimate, or on a job with a linked estimate, queues a request to approve the estimate in the integrated system. | — |
| `RejectOnSap` | On an estimate, or on a job with a linked estimate, queues a request to reject the estimate in the integrated system. | — |
| `SendApproveOnSap` | On an estimate, or on a job with a linked estimate, queues the estimate's `EstimateSendApprove` request for the integrated system. | — |
| `ApproveProductionOnSap` | On an estimate, or on a job with a linked estimate, queues a request to approve the estimate for production in the integrated system. | — |
| `CancelOnSap` | Queues a request to cancel the estimate, or the job's linked estimate, in the integrated system. A job without an estimate is cancelled itself, when it already has an ID in the other system. | — |
| `ActivateOnSap` | Queues a request to activate the estimate, or the job's linked estimate, in the integrated system. A job without an estimate is activated itself, when it already has an ID in the other system. | — |
