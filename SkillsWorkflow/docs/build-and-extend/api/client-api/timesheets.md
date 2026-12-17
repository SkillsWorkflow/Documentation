---
id: timesheets
title: Timesheets
description: "Use the Client API to log, read, change and delete timesheet hours for your own user or for other employees: the fields each entry needs, which field sets the employee, the roles, and the rules that refuse an entry."
sidebar_label: Timesheets
sidebar_position: 3
---

A time-tracking, project or payroll system can log employees' hours in Skills Workflow through the Client API. One request logs the hours of one employee, on one day, against a job, a project or a client. An integration user with the right role logs hours for every employee with the same token.

In the examples, IDs and people's names are replaced by placeholders such as `<userId>`.

## Before you start

- A [personal access token](/docs/administration/users/personal-access-tokens) of the integration user. See [API authentication](/docs/build-and-extend/api/api-authentication).
- Your API address. See [Getting started with the API](/docs/build-and-extend/api/api-getting-started).
- The roles below on the integration user. Check them with `GET /api/v3/users/me/roles`. A user with `"IsAdministrator": true` has every role.

| Call | Roles |
| --- | --- |
| `POST /api/timesheets`, `POST /api/v3/timesheets` | `TimesheetCreate`, plus `TimesheetCreateForAnyUser` to log hours for another user |
| `GET /api/timesheets`, `GET /api/timesheets/{id}/details` | `TimesheetRead` |
| `PUT /api/timesheets/{id}` | `TimesheetWrite` |
| `DELETE /api/timesheets/{id}` | `TimesheetRead` |

See [System Roles and Profiles](/docs/administration/system-roles-profiles) to give roles to a user.

## 1. Find the employee

Every entry names the employee who owns the hours by their **User ID**. Find it with `GET /api/users/all/lookup?userName={name}`, which needs no role, or by email or External ID with `UserRead`. See [Find IDs with the API](/docs/build-and-extend/api/api-finding-ids#users).

Send the user's `Id`, never the `EmployeeId`.

## 2. Find what the hours are logged against

An entry is logged against a job, a project or a client, and optionally a work type.

| You know | Call | Use |
| --- | --- | --- |
| The job number or name | `GET /api/jobs/lookup?number={number}` | `Id` as `jobId` |
| The project name | `GET /api/projects/lookup?name={name}&take=20` | `Id` as `projectId`, `ClientId` as `clientId` |
| The job, and need its project, client and dates | `GET /api/jobs/{id}` | `ProjectId`, `ClientId`, `EntryDate`, `AgreedDate` |
| Your activity code | `GET /api/worktypes/lookup?skip=0&take=100` | `Id` as `workTypeId` |

See [Find IDs with the API](/docs/build-and-extend/api/api-finding-ids#jobs).

## 3. Log time

`POST /api/timesheets` logs one entry.

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `createdById` | GUID | Yes | The **User ID** of the employee the hours belong to. Always send it, also when the hours are the integration user's own. |
| `date` | date | Yes | The day, as `yyyy-MM-dd`. |
| `jobId`, `projectId`, `clientId` | GUID | At least one of these, or `workTypeId` | What the hours are logged against. With `jobId` alone, the project and client come from the job. |
| `workTypeId` | GUID | When the company requires it | The work type. |
| `durationHours`, `durationMinutes` | integer | Yes | The duration, more than 0 in total. Whole numbers only. Minutes over 59 carry into hours: `0` hours and `90` minutes is 1:30. |
| `description` | string | No | The text of the entry. |
| `companyId` | GUID | No | The company. When omitted, it is the job's company, or the employee's company. |
| `realCreatedById` | GUID | No | Ignored. Skills Workflow records the user the request runs as. |

<details>
<summary>Request and response: two hours on a job</summary>

```http
POST https://apiv2-{tenantName}.skillsworkflow.com/api/timesheets
Authorization: Bearer <your token>
Content-Type: application/json

{
  "createdById": "<userId>",
  "jobId": "<jobId>",
  "date": "2026-11-20",
  "durationHours": 2,
  "durationMinutes": 0,
  "description": "Revisão dos posts com o cliente"
}
```

`200 OK`. `TimesheetId` is the ID of the new entry:

```json
{
  "TimesheetId": "<timesheetId>",
  "Details": "<br>Description: <br>Revisão dos posts com o cliente<br>",
  "HasDetails": true,
  "HasToFillTimesheets": false,
  "CanRequestApproval": true,
  "CanCancelApproval": true
}
```

</details>

The entry is created as New (`StatusNumber` 0), without approval requested (`RequestedApproval` false).

## Log time for another user

Use the same call, with the other employee's User ID in `createdById`. The integration user needs `TimesheetCreateForAnyUser` as well as `TimesheetCreate`.

Without `TimesheetCreateForAnyUser`, the answer is `400 Bad Request`, not `403`:

```json
{
  "Message": "The request is invalid.",
  "ModelState": {
    "Timesheet": ["User doesn't have permissions to insert timesheets."]
  }
}
```

The role takes effect on the next call, with the same token.

Skills Workflow keeps both users on the entry: the employee in `CreatedById`, and the integration user, who entered it, in `RealCreatedById`. `realCreatedById` in the request body is ignored. The entry's department and typology are the employee's.

## 4. Read the entries back

`GET /api/timesheets?fromDate={yyyy-MM-dd}&untilDate={yyyy-MM-dd}&userId={userId}` returns the user's entries between the two dates, both included. It also takes `jobId`, `projectId`, `clientId`, `companyId` and `workTypeId`.

<details>
<summary>Response, shortened: an entry logged by the integration user for an employee</summary>

```json
[
  {
    "Id": "<timesheetId>",
    "Date": "2026-11-20T00:00:00",
    "CreatedById": "<employee userId>",
    "CreatedByName": "<employee name>",
    "RealCreatedById": "<integration userId>",
    "RealCreatedByName": "<integration user name>",
    "ClientId": "<clientId>",
    "ProjectId": "<projectId>",
    "JobId": "<jobId>",
    "JobName": "2026 / 00114 - Posts e stories da semana de abertura",
    "WorkTypeId": "00000000-0000-0000-0000-000000000000",
    "DurationHours": 1,
    "DurationMinutes": 30,
    "DurationHoursMinutes": "01:30",
    "Description": "Copy dos posts da semana de abertura",
    "StatusNumber": 0,
    "RequestedApproval": false,
    "Billable": true
  }
]
```

</details>

| Field | Is |
| --- | --- |
| `CreatedById`, `CreatedByName` | The employee who owns the hours. |
| `RealCreatedById`, `RealCreatedByName` | The user who entered them. |

`GET /api/timesheets/{id}/details` returns the description of one entry. To read timesheets for reporting or for many users at once, use the Data Extraction API's [Timesheets query](/docs/build-and-extend/api/data-extraction/de-timesheets).

## 5. Change the hours

An employee has one entry per day for the same job, project, client and work type. To change its hours, change that entry: a second `POST` is refused.

`PUT /api/timesheets/{id}` with `"timesheetPutActions": "Hours"` replaces the duration. It does not add to it.

<details>
<summary>Request and response: change to 2:45</summary>

```http
PUT https://apiv2-{tenantName}.skillsworkflow.com/api/timesheets/<timesheetId>
Authorization: Bearer <your token>
Content-Type: application/json

{
  "timesheetPutActions": "Hours",
  "timesheetHoursPutModel": {
    "durationHours": 2,
    "durationMinutes": 45
  }
}
```

`200 OK` with the same shape as the `POST` response.

</details>

To change the description, send `"timesheetPutActions": "Details"` with `"timesheetDetailsPutModel": { "description": "..." }`.

## 6. Delete an entry

`DELETE /api/timesheets/{id}` deletes one entry and returns `200 OK`. An ID that does not exist, or was already deleted, returns `404 Not Found`.

## Several entries in one request

`POST /api/v3/timesheets` takes an `operationType` and the entries in the same fields as `POST /api/timesheets`:

| `operationType` | Body | Does |
| --- | --- | --- |
| `Create` | `createModel`: one entry | The same as `POST /api/timesheets`, with the same response. |
| `CreateMany` | `createManyModel`: an array of entries | Creates all the entries, or none if one is refused. |
| `UpsertMany` | `upsertManyModel`: an array of entries | Creates the entries that do not exist and replaces the hours and description of those that do. Safe to send again. |

`CreateMany` and `UpsertMany` answer `200 OK` with an empty body. Read the IDs back with `GET /api/timesheets`. They also need `clientId` and `projectId` on every entry, even with a `jobId`; without them the answer is *'client' must be defined.* and *'project' must be defined.*

<details>
<summary>UpsertMany: request</summary>

```http
POST https://apiv2-{tenantName}.skillsworkflow.com/api/v3/timesheets
Authorization: Bearer <your token>
Content-Type: application/json

{
  "operationType": "UpsertMany",
  "upsertManyModel": [
    {
      "createdById": "<userId>",
      "clientId": "<clientId>",
      "projectId": "<projectId>",
      "jobId": "<jobId>",
      "date": "2026-11-12",
      "durationHours": 4,
      "durationMinutes": 30,
      "description": "Copy para posts (revisto)"
    }
  ]
}
```

`200 OK`, empty body. The entry of 12 November, logged before with 3 hours, now has 4:30.

</details>

A refused entry is reported with its position in the array, in `ErrorRowIndexes`:

```json
{
  "Message": "The request is invalid.",
  "ModelState": {
    "Timesheet": ["User doesn't have permissions to insert timesheets."],
    "ErrorRowIndexes": ["0"]
  }
}
```

## Rules that refuse an entry

A refused entry gets `400 Bad Request` with the message under `ModelState`. Company settings decide several of these rules, so the same entry can be accepted in one company and refused in another.

| Message | Cause | What to do |
| --- | --- | --- |
| *User cannot be null or empty!* | `createdById` is missing. | Send the employee's User ID. |
| *The Timesheet must be associated with a document!* | No `jobId`, `projectId`, `clientId` or `workTypeId`. | Send at least one. |
| *Invalid Hours - It's not possible to insert timesheets without time.* | The duration is 0. | Send `durationHours` or `durationMinutes`. |
| *'job' not found.*, *'work type' not found.*, *'created by' not found.* | The ID does not exist in this environment. | Look the ID up again. See [Find IDs with the API](/docs/build-and-extend/api/api-finding-ids). |
| *'client' must be defined.*, *'project' must be defined.* | `CreateMany` or `UpsertMany` without `clientId` or `projectId`. | Send both on every entry. |
| *User doesn't have permissions to insert timesheets.* (`400`) | `createdById` is another user and the integration user lacks `TimesheetCreateForAnyUser`. | Give the integration user the role. |
| *User doesn't have permissions to insert timesheets.* (`403`) | The integration user lacks `TimesheetCreate`. | Give the integration user the role. |
| *Only one timesheet occurrence allowed.* | The employee already has an entry on that day for the same job, project, client and work type. | Change that entry with `PUT`, or use `UpsertMany`. |
| *Can only insert hours within the document dates.* | The date is outside the job's dates (`EntryDate` to `AgreedDate`) or the project's dates. | Log the hours inside the dates, or ask for the job's dates to be changed. Read them with `GET /api/jobs/{id}`. |
| *Adding future Timesheets is not allowed in the User's Company!*, *Cannot insert hours on future days.* | The date is after today and the company does not allow future hours. | Log hours up to today. |
| *Cannot insert hours on locked day.* | The day is on or before the employee's timesheet lock date, or before the employee's start date. | Hours on locked days cannot be added. Ask the administrators if the period must be reopened. |
| *Cannot add a Timesheet for a blocked day. Please verify your company closed periods.* | The day is in a closed period of the company. | Ask the administrators. |
| *The timesheet user does not have a defined start date.* | The employee has no start date. | Ask the administrators to set it. |
| *Cannot insert hours on a holiday.*, *Cannot insert hours on a leave.*, *Cannot insert hours on weekends.* | The company does not allow hours on holidays, leave days or weekends. | Leave those days out. |
| *You cannot insert these hours - You have leave hours that will take you over N hours for the day* | The employee's leave plus these hours exceed the day's hours. | Reduce the hours. |
| *You can only insert increments of N minutes when saving a Timesheet.* | The employee's company logs time in steps of N minutes. | Round the duration to a multiple of N. |
| *You cannot insert more than N% of administrative hours for this week.* | The week's administrative hours exceed the company's limit. | Log the hours against a client job or project. |
| *The Work Type is required.* | The company requires a work type. | Send `workTypeId`. |
| *The current document Stage doesn't allow Time Sheets insertion.* | The job's current stage does not take hours. | Log the hours when the job is in another stage, or on another job. |
| *Cannot insert hours for this document. It does not allow timesheets.*, *Can't insert hours for a job with AllowsTimesheet set to false.* | The job, project or client does not take hours. | Log the hours on another job or project. |
| *Cannot insert hours on a draft or cancelled document.*, *Cannot insert hours on a blocked document.* | The job or project is a draft, cancelled or blocked. | Log the hours on another job or project. |

## Checklist

- [ ] The integration user has `TimesheetCreate`, and `TimesheetCreateForAnyUser` to log hours for others.
- [ ] Every employee in your system maps to a Skills Workflow **User ID**, not an Employee ID.
- [ ] Every entry has `createdById`, `date`, a duration and a job, project or client.
- [ ] Dates are sent as `yyyy-MM-dd`.
- [ ] Hours that already exist are changed with `PUT` or `UpsertMany`, not posted again.
- [ ] Every `400` response is logged with its `ModelState`, employee, date and job.

## Related articles

- [Getting started with the API](/docs/build-and-extend/api/api-getting-started)
- [API authentication](/docs/build-and-extend/api/api-authentication)
- [Find IDs with the API](/docs/build-and-extend/api/api-finding-ids)
- [Personal access tokens](/docs/administration/users/personal-access-tokens)
- [Leave management](/docs/build-and-extend/api/client-api/leave-management)
- [Filling in Time Sheets](/docs/product/time/timesheets/filling-time-sheets)
- [Approving Time Sheets](/docs/product/time/timesheets/approving-time-sheets)
