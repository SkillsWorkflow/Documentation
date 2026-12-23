---
id: workflow-actions
title: Workflow Actions
description: "Reference of the action types a workflow transition can run, grouped by what they do, with a one-line description of each."
sidebar_label: Workflow Actions
sidebar_position: 8
---

A workflow action is something the platform does when a document moves through a [transition](/docs/administration/workflows/transitions): change the stage of related documents, assign people, create documents, ask the user for information, or send the document to another system. A transition can have several actions.

You add actions in [Workflow Management](/docs/administration/workflows/workflow-management), in **Maintenance**: select the transition on the diagram, open the **Actions** tab and pick the action in **Add action…**. Actions that need setup show a **Value** field below their name. When a value has several parts, the parts are separated by semicolons (`;`).

This page says what each action does. For the format of each value and the columns a query has to return, see [All Action Types Reference](/docs/administration/workflows/transitions#all-action-types-reference).

Most actions only act on some document types. On any other document type they do nothing and the transition continues.

## Stage changes

| Action | What it does |
|---|---|
| `ChangeChildTaskStage` | On a job, moves its child jobs that are not cancelled to the stage the job is entering, when their workflow has a transition to that stage. |
| `ChangeDependentTaskStatusTo` | On a job, moves the jobs that depend on it to the stage named in the value (`Ready` when the value is empty), when their workflow has a transition to that stage. |
| `ChangeJobsStage` | On a project, sets the stage of its jobs that are not cancelled to the first stage named in the value. On an estimate, does the same for the jobs linked to its lines. |
| `ChangeProjectStage` | On a job or an estimate, moves its project to the stage named in the value. It does not run when the same transition has ChangeJobsStage. |
| `ChangeProjectsStage` | On a contract, moves its projects that are not cancelled to the stage named in the value. |
| `ChangeEstimatesStage` | On a project or a job, moves its estimates that are not cancelled to the first stage named in the value. |
| `ChangePurchaseOrderStage` | On an estimate, or on a job linked to an estimate line, moves the related purchase orders to the first stage named in the value. |
| `ChangeBillStage` | On an estimate, or on a job linked to an estimate line, moves the related bills to the first stage named in the value. |
| `ChangeDocumentsStage` | Runs the queries named in the value and moves each document they return to the stage the query gives for it. |
| `ChangeRelatedEstimateStage` | On an estimate or a purchase order, runs on the related estimates the transition whose **Id in the other system** equals the value. |
| `ChangeRelatedQuoteStatus` | On a purchase order, marks the matching lines of the related estimate as approved when the value is `true`, and as not approved otherwise. |
| `ChildrenStageIn` | On a job, blocks the transition when one of its direct child jobs is in a stage that is not listed in the value. It changes nothing. |
| `SetChildrenStage` | On a job or an estimate, sets the stage of its child jobs or child estimates to the first stage named in the value, except those that are cancelled or in one of the other stages listed. |
| `SetParentStage` | On a job or an estimate, sets the stage of its parent job or parent estimate to the first stage named in the value, unless the parent is cancelled or in one of the other stages listed. |
| `UpdateParentStage` | On a job, moves its parent job to the first stage named in the value. A job without a parent job moves its project, and a job without a project moves its linked estimate. |
| `SyncApprovalStatus` | On an expense item, sets its approval status from the type of the stage it enters, and moves the expense it belongs to to the matching stage when a transition exists. |
| `SynchronizeEstimateStageAndHistory` | On a job, moves the job's most recent estimate that is not cancelled to the estimate stage with the same name as the job's new stage. |
| `CloseProjectEstimates` | On a project, moves the project's estimates that are still in a stage of type New to the cancelled stage. |

## Team and assignments

| Action | What it does |
|---|---|
| `Assign` | Suggests assigning people in the post that moves the document. |
| `RequiredAssign` | Blocks the transition unless the post that moves the document also assigns at least one person. |
| `AssignTeam` | Assigns to the document the people returned by the queries named in the value. Each row gives a user and the team to put the user in. |
| `AssignDepartmentTeam` | Assigns to the document the users and teams returned by a query. The value is the query name followed by the team names passed to the query. |
| `AssignJobTypeTeam` | Works like AssignDepartmentTeam. The query named in the value decides who is assigned. |
| `AssignCreatedByTeam` | Works like AssignDepartmentTeam. The query named in the value decides who is assigned. |
| `AssignCommercialClientProjectManagerTeam` | Works like AssignDepartmentTeam. The query named in the value decides who is assigned. |
| `AssignAdminResponsible` | On an expense, assigns the active administrative responsibles of the person who created it, in each team named in the value. |
| `AssignTeamFromClientMarkets` | On a request, assigns in the teams named in the value the client's active users whose user field contains one of the request's markets. The value starts with that field's column name. |
| `AssignTeamFromClientBrands` | On a request, assigns in the teams named in the value the client's active users whose user field contains the request's brand. The value starts with that field's column name. |
| `CopyTeamFromRequest` | On a project created from a request, copies to the project the people assigned on the request, for each team named in the value. |
| `CopyTeamFromParent` | On a job or an estimate, copies the people assigned on its parent job or parent estimate, for each team named in the value. |
| `CopyFromTeamToTeam` | Copies the document's people from the first team named in the value to the second. |
| `CopyFromTeamToTeamByQuery` | Assigns the users returned by a query to the destination team. The value is the query name, the origin team and the destination team. |
| `MoveFromTeamToTeam` | Moves the document's people from the first team named in the value to the second: they are added to the second team and removed from the first. |
| `RemoveTeam` | Removes from the document everyone assigned in the team named in the value. |
| `RemoveFlaggedAssignments` | Removes the flagged assignments in the team named Responsible from the document. The creator's assignment stays when it is the creator's only one in that team. |
| `RequestFlaggedAssignment` | Sends an email with the document's files to the people with a flagged assignment in the team named Responsible. |
| `UpdateProjectAssignments` | Brings the project's team in line with its documents: adds the people assigned on its jobs, estimates, purchase orders, bills and credit notes, and removes unprotected project assignments that are on none of them. |
| `CopyTeamToCreatedPurchaseOrders` | Works only with Buy on the same transition: copies the estimate's people from the first team named in the value to the second team on the purchase orders that Buy creates. |
| `CopyTeamToFinancialCreatedDocuments` | Works only with Invoice or InvoiceJob on the same transition: copies the estimate's people from the first team named in the value to the second team on the bills and client credit notes those actions create. |

## Block and unblock

| Action | What it does |
|---|---|
| `Block` | Blocks the current document. The value lists what to block: `document`, `team`, `workflow`, `comment`, `description`. An empty value blocks `document`. |
| `Unblock` | Removes blocks from the current document. The value lists what to unblock, with the same words as Block. An empty value unblocks `document`. |
| `BlockChildren` | Blocks the children of the current document: a project's jobs and estimates, a job's direct child jobs, or an estimate's jobs and child estimates. The value lists what to block: `document`, `team`, `workflow`, `description`. |
| `UnblockChildren` | Removes blocks from the same children as BlockChildren. The value lists what to unblock: `document`, `team`, `workflow`, `comment`, `description`. |
| `BlockDocuments` | Blocks the documents returned by a query. The value is the query name followed by what to block. |
| `UnblockDocuments` | Removes blocks from the documents returned by a query. The value is the query name followed by what to unblock. |

## Estimates, purchasing and invoicing

| Action | What it does |
|---|---|
| `ApproveItems` | On an estimate, marks every line as approved. On an expense, sets every expense item to approved and moves each one to its approved stage when a transition exists. |
| `DisapproveItems` | On an expense, sets every expense item to not approved and moves each one to its not approved stage when a transition exists. |
| `Buy` | On an estimate, creates purchase orders from the supplier cost lines that are still to be purchased. The optional value names the purchase order stage that the existing orders for those lines are moved to first. |
| `Invoice` | On an estimate, creates client invoices from its approved lines and billing conditions, and client credit notes for amounts billed in excess. On a purchase order, creates supplier invoices and supplier notes. |
| `InvoiceJob` | On a job linked to an estimate line, or on an estimate, creates client invoices from the estimate's billing conditions when the type of those conditions allows it. |
| `Credit` | On a client invoice, creates a client credit note from that invoice. The transition fails when the user cannot create client credit notes or the invoice is cancelled. |
| `Request` | On an estimate with cost lines supplied by another company of the group, creates or updates a draft related estimate in that company and locks those lines. On the related estimate, writes its prices back to the original estimate as costs. |
| `UnlinkRequest` | On an estimate with a related estimate, removes the link between the two. |
| `EstimateMerge` | On an estimate with a parent estimate, copies its lines into the parent estimate, updates the lines copied before and recalculates the parent. |
| `EstimateUnmerge` | On an estimate with a parent estimate, marks the lines of the parent that were copied from it as not approved and recalculates the parent's totals. The lines are kept. |
| `CreateEstimateVersion` | On a job, creates a new version of the estimate linked to the job, when the job has exactly one estimate that is not cancelled and its company has an integration configured. |
| `CreateEstimatesFromRequest` | On an estimate, creates one draft child estimate for each job type returned by a query, with a line for each request detail. The value is the query name (`CreateEstimatesFromRequest` when empty) and, optionally, a second query that sets fields on the new estimates. |
| `CreateDeliverablesFromRequest` | On an estimate, adds one line for each request detail and service returned by a query, and deletes the lines without a request detail, cancelling their jobs. The value is the query name (`CreateDeliverablesFromRequest` when empty). |
| `ExceedsBudget` | On an estimate, blocks the transition when the estimate's total cost is above its project's budget, or when the query named in the value says so. Users with the role named second in the value are not blocked. |
| `RequestReference` | On an estimate, or on a job with an estimate, writes the reference sent with the move to the estimate's billing conditions. The transition fails when no reference is sent. |
| `UpdateRealPlannedCost` | On a purchase order with a project, creates or updates the project's planned cost records with the actual cost of the linked estimate's supplier cost and expense lines. |

## Planned hours, costs and timesheets

| Action | What it does |
|---|---|
| `CreatePlannedHoursFromEstimateItemDetails` | On an estimate with a project, adds the hours of the estimate's lines to the project's contracted and planned hours, and to the estimate's job when it has one. |
| `DeletePlannedHoursFromEstimateItemDetails` | On an estimate, subtracts the hours of its lines from the contracted hours of its project and job, and deletes the hour lines left with no planned hours. |
| `CreateJobPlannedHoursFromEstimateItemDetails` | On an estimate, adds the hours of each line to the contracted and planned hours of the jobs created from that line. |
| `DeleteJobPlannedHoursFromEstimateItemDetails` | On an estimate, subtracts the hours of each line from the contracted hours of the jobs created from that line, and deletes the hour lines left with no planned hours. |
| `CreatePlannedHoursDeliverableFromEstimateItemDetails` | On an estimate with a project, creates or updates one line per estimate line in the project's planned hours by deliverable, with the line's hours spread by month. |
| `DeletePlannedHoursDeliverableFromEstimateItemDetails` | On an estimate, sets to zero the contracted hours of its lines in the project's planned hours by deliverable, and deletes the lines with no planned hours. |
| `CreatePlannedCostsFromEstimateItemDetails` | On an estimate with a project, creates or updates a planned cost line in the project for each supplier cost line and each expense line of the estimate. |
| `DeletePlannedCostsFromEstimateItemDetails` | On an estimate with a project, sets to zero the planned cost of the lines created from the estimate. The lines are kept. |
| `DeleteDailyWorkloads` | Deletes all the daily workload records of the document. |
| `AddHoursToTimesheet` | On an estimate, job, project or commercial client, logs timesheet hours for the current user for the working time since the document last entered the stage named in the value. The value is required. |

## Prompts when the user moves the document

| Action | What it does |
|---|---|
| `RequestMotive` | Asks the user to choose a motive in the post that moves the document. On an expense, the chosen motive is also saved as the expense's disapproval motive. |
| `RequestMotiveWithRequestedDate` | Asks the user for a motive and a date in the post that moves the document. On a job, that date becomes the job's requested date and agreed date. |
| `RequestComment` | Suggests adding a comment in the post that moves the document. |
| `FileUpload` | Suggests attaching files in the post that moves the document. |
| `RequestUserFields` | Shows a popup with the document's additional fields when the user moves the document. See [Additional fields on a transition](/docs/administration/workflows/workflow-management#additional-fields-on-a-transition). |
| `RequestClientUserFields` | Shows the same popup as RequestUserFields, with the required fields decided by the document's client. |

## Document and fields

| Action | What it does |
|---|---|
| `ActivateDocument` | Turns a draft document into an active one: validates it and gives it its document number when the document type is numbered. The transition fails when the validation fails. |
| `CreateVersion` | On a job, estimate or request, saves the document as a version and increases its version number. On an estimate, the value `IncrementParent` versions the parent estimate. |
| `IncreaseVersionDigit` | Adds 1 to one part of a version number such as 1.0.0 kept in an additional field of the document. The value is the position of the part and the field's column name. |
| `DecreaseVersionDigit` | Subtracts 1 from one part of a version number kept in an additional field of the document. The value is the position of the part and the field's column name. |
| `ChangeClassification` | On a project or a job, sets the classification to the one named in the value. |
| `ChangeEndDateToCurrentDay` | On a job, sets the agreed date to the current date and time. |
| `ResetUserFields` | Fills the document's empty lookup additional fields that have a default rule with the value that rule gives. |
| `UpdateUserFields` | Updates additional field values on the documents returned by the queries named in the value. Each row gives the document, the field and the value. |
| `UpdateFields` | Updates standard fields on the documents returned by the query named in the value. Each row gives the document, the field and the value. |
| `UpdateFieldsValues` | Inserts, updates or deletes records as told by the rows of the queries named in the value. The transition fails when one of the changes fails. |
| `CustomTableWrite` | Inserts or updates rows in a custom table from the rows of a query. The value is the custom table name and the query name. |
| `CopyDescriptionFrom` | Copies the latest description of the document returned by the query named in the value into the current document, as a new description version. |
| `SetCompanies` | On a project, makes the project's companies match the companies returned by the query named in the value. The transition fails when the query returns none. |

## Document creation and automation

| Action | What it does |
|---|---|
| `CreateProjectFrom` | On a request, creates a project from the request, copies its description and moves the project through its first transition. The value is a query name (`CreateProjectFromRequestWorkflowAction` when empty). |
| `CreatePlannedDeliverables` | On an estimate with a project, creates a draft job for each approved line whose service maps to a job type, and updates the project's contracted hours. The value sets the job subject: `EstimateItemDescription` (the default) or `EstimateItemName`. |
| `CreateJobsFromEstimateDeliverableQuantity` | On an estimate, creates one job for each unit of each line's quantity, using the line's job type. Units that already have an active job are skipped. |
| `CreateTasksFromJobType` | On a job, creates child jobs from the task template named first in the value for the job's job type. |
| `Automation` | Runs the automation whose ID is the first part of the value. The optional second part names a query whose result is sent to the automation. The transition fails when the automation returns an error. |

## Integration with another system

| Action | What it does |
|---|---|
| `SendToExternal` | Queues the document to be sent to the integrated system. Nothing is added when the document is already in the queue. |
| `SendToExternalKeepOnError` | Works like SendToExternal, and marks the queued document to stay in its new stage when the integration fails. |
| `SendToSap` | Works like SendToExternal. |
| `ToIntegrate` | On a job, marks the job as to integrate. Integrations use this mark to select the jobs to send. |
| `ApproveOnSap` | On an estimate, or on a job with a linked estimate, queues a request to approve the estimate in the integrated system. |
| `SendApproveOnSap` | On an estimate, or on a job with a linked estimate, queues the estimate's `EstimateSendApprove` request for the integrated system. |
| `ApproveProductionOnSap` | On an estimate, or on a job with a linked estimate, queues a request to approve the estimate for production in the integrated system. |
| `RejectOnSap` | On an estimate, or on a job with a linked estimate, queues a request to reject the estimate in the integrated system. |
| `CancelOnSap` | Queues a request to cancel the estimate, or the job's linked estimate, in the integrated system. A job without an estimate is cancelled itself, when it already has an ID in the other system. |
| `ActivateOnSap` | Queues a request to activate the estimate, or the job's linked estimate, in the integrated system. A job without an estimate is activated itself, when it already has an ID in the other system. |
| `ChangeEstimateExternalStatusTo` | On an estimate, or on a job with a linked estimate, queues a request to change the estimate's status in the integrated system to the status in the value. The estimate needs an ID in the other system. |
| `ChangeDeliverableExternalStatusTo` | On a job that has an ID in the other system, queues a request to change the job's status in the integrated system to the status in the value. |
| `ChangeDeliverableOrEstimateExternalStatusTo` | Queues a request to change the status in the integrated system to the status in the value: for the estimate when the document is an estimate or a job with a linked estimate, and for the job otherwise. |

## Actions without a description

A description is not available yet for these actions:

- `Canceled`
- `CompleteState`
- `CreateEstimate`
- `RequestConfirmation`
- `Returned`
- `SendEmail`

## Related articles

- [Transitions](/docs/administration/workflows/transitions)
- [Workflow Management](/docs/administration/workflows/workflow-management)
- [Stages](/docs/administration/workflows/stages)
