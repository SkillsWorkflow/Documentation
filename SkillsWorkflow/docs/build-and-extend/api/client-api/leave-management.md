---
id: leave-management
title: Leave management
description: Use the Client API to book, approve and cancel employees' leaves sent by an HR or absence system, in the right order, with the errors you can get and how to fix them.
sidebar_label: Leave management
sidebar_position: 2
---

An HR or absence system can send employees' leaves (vacation, sick leave, training and so on) to Skills Workflow through the Client API. A leave can only be booked against a leave type that is **assigned to the user for that year**. Most refused bookings come from a missing assignment, so check it for every user, leave type and year before you book.

Three records are involved:

| Record | What it is | API name |
| --- | --- | --- |
| Leave type | A kind of leave defined for the tenant, such as *Vacation*. It decides whether half days, hours, weekends and holidays are allowed, and whether the balance is limited. | `leave-types` |
| Leave type assignment | The leave type given to one user for one year, with that user's allowance and the dates it can be used between. | `leave-infos`. Its ID is the `UserInfoVacationId` of every leave. |
| Leave | One day (or part of a day) of absence for one user. A range of days is several leaves. | `leaves` |

## Base URL and authentication

For standard hosted API v2 URLs, use `https://apiv2-{tenantName}.skillsworkflow.com`. Replace `{tenantName}` with the **full assigned hostname segment** between `apiv2-` and `.skillsworkflow.com`; it may include an environment or region suffix. Use the API v2 hostname supplied for your environment if it differs from this pattern.

Send `X-AppTenant`, `X-AppId` and `X-AppSecret` with every request, and `Content-Type: application/json` with every request that has a body, `DELETE` included. See [Client API authentication](/docs/build-and-extend/api/client-api#authentication). To find user IDs through the API instead, see [Find IDs with the API](/docs/build-and-extend/api/api-finding-ids#users).

Without `X-AppUser`, requests run as the tenant's administrator user, who holds every role. With `X-AppUser: <user ID>`, they run as that user and need the roles listed in [Permissions](#permissions).

Send dates as `yyyy-MM-dd`. A date such as `11/01/2027` is read month first and books 1 November.

## Before you start: get the users

The users and their data are available in the [Data Extraction API](/docs/build-and-extend/api/data-extraction-api). Read them with its [Users query](/docs/build-and-extend/api/data-extraction/de-users) and use the data that comes from there: match your employees to its rows, and send the row's `UserId` as `{userId}` and `UserId` in every call on this page.

| Column | Use |
| --- | --- |
| `UserId` | The user ID the leave calls take. |
| `Email`, `UserName`, `ExternalId` | Columns to match your employees on. Two users can have the same `Email`: match on a column that is unique among your users. |
| `IsActive` | The query also returns inactive users, with `IsActive` set to `false` and the date in `InactivatedOnUtc`. |

## Booking leaves in four calls

<figure>

![img-box-shadow](/img/api/leave-management-flow.svg)
<figcaption>Check the assignment for every user, leave type and year before booking. Creating a leave type is rarely needed.</figcaption>

</figure>

1. `GET /api/v3/leave-types`: read the leave types once per run and map them to your system's absence codes.
2. `GET /api/v3/leave-infos/{userId}/{year}/{leaveTypeId}`: check that the user has the leave type for the year of the leave. A `200` gives you the assignment `Id`; a `404` means it is missing.
3. `POST /api/v3/leave-infos`: assign the leave type to the user for that year, only when step 2 returned `404`.
4. `POST /api/leaves`: book the days, one item per day, with `UserInfoVacationId` set to the assignment `Id`.

After booking you can [set the approval state](#set-the-approval-state), [read the leaves back](#read-leaves-back) and [cancel leaves](#update-and-cancel-leaves). [Creating a leave type](#optional-create-a-leave-type) is a separate, rarely needed call.

The examples below come from a real run on a development tenant, trimmed. IDs are replaced by placeholders such as `<leaveTypeId>`.

## 1. Get the leave types

`GET /api/v3/leave-types`

| Query parameter | Meaning |
| --- | --- |
| `name` | Returns only the types whose name contains this text (case-insensitive). |
| `userId` | Returns only the types without a company and the types of the user's companies. Use it when leave types are configured per company. |
| `skip`, `take` | Paging. With `take` omitted or `0`, every type is returned. |

The list is sorted by name and includes inactive types. Skip types with `"Active": false`: leaves cannot be booked on them.

<details>
<summary>Request and response</summary>

```http
GET https://apiv2-{tenantName}.skillsworkflow.com/api/v3/leave-types?skip=0&take=50
X-AppTenant: <TenantId>
X-AppId: <AppId>
X-AppSecret: <AppSecret>
```

`200 OK`, one object per leave type:

```json
[
  {
    "Id": "<leaveTypeId>",
    "Name": "Vacation",
    "Active": true,
    "Default": true,
    "AllowHalfDays": true,
    "AllowWeekendSelection": false,
    "AllowHolidaySelection": false,
    "UnlimitedDays": false,
    "TotalVacationDays": 25,
    "LeavesInHours": false,
    "HRApprovalOnly": false,
    "AllowNegative": false
  },
  {
    "Id": "<leaveTypeId>",
    "Name": "Medical appointment",
    "Active": true,
    "AllowHalfDays": false,
    "UnlimitedDays": false,
    "TotalVacationDays": 2,
    "LeavesInHours": true,
    "AllowNegative": false,
    "ExternalId": "HR-MEDAPPT",
    "Description": "Hours off for medical appointments"
  }
]
```

Properties without a value, such as an empty `ExternalId`, are left out of the response.

</details>

The properties that change how you book:

| Property | Effect on booking |
| --- | --- |
| `Active` | Leaves on an inactive type are refused. |
| `LeavesInHours` | The duration of each leave comes from `TotalMinutes`. Otherwise it is a full or half day. |
| `AllowHalfDays` | Whether the app offers half days for the type. The API does not check it. |
| `AllowWeekendSelection` | When `false`, a leave on a Saturday or Sunday is refused. |
| `AllowHolidaySelection` | When `false`, a leave on one of the user's holidays is refused. |
| `UnlimitedDays` | When `true`, the balance is never checked. |
| `AllowNegative` | When `true`, the balance and the daily limit are not checked. |
| `TotalVacationDays` | The type's default allowance. The allowance that counts is the one on the user's assignment. |
| `ExternalId` | Free text for your own code. Store your system's absence code here to map types reliably. |
| `CompanyId` | The company the type belongs to. Types without a company apply to every company. |

To map your absence codes, match on `ExternalId` (or on `Name`) in this list. Do not use `GET /api/v3/leave-types/external`: it currently matches the leave type **name**, not `ExternalId`, and answers `200` with an empty object (all-zero `Id`) when nothing matches.

## 2. Check whether the user has the leave type

`GET /api/v3/leave-infos/{userId}/{year}/{leaveTypeId}`

`userId` is the `UserId` from the [Users query](#before-you-start-get-the-users). `year` is the year of the leave you want to book. A user has at most one assignment per leave type and year.

| Response | Meaning |
| --- | --- |
| `200 OK` | The user has the leave type for that year. Keep the `Id`: it is the `UserInfoVacationId` for step 4. |
| `404 Not Found` with `"'leave info' not found."` | The user does not have the leave type for that year. Assign it in step 3. |
| `400 Bad Request` with `"'user' not found."` | The user ID does not exist. |

<details>
<summary>Request and responses</summary>

```http
GET https://apiv2-{tenantName}.skillsworkflow.com/api/v3/leave-infos/<userId>/2027/<leaveTypeId>
X-AppTenant: <TenantId>
X-AppId: <AppId>
X-AppSecret: <AppSecret>
```

`404 Not Found` when the leave type is not assigned for 2027:

```json
"'leave info' not found."
```

`200 OK` when it is:

```json
{
  "Id": "<leaveInfoId>",
  "Year": 2027,
  "TotalVacationDays": 25,
  "ApprovedVacationDays": 0,
  "ForApprovingVacationDays": 0,
  "ToSpendVacationDays": 25,
  "TotalVacationMinutes": 12000,
  "ToSpendVacationMinutes": 12000,
  "UserId": "<userId>",
  "LeaveType": {
    "Id": "<leaveTypeId>",
    "Name": "Vacation",
    "Active": true
  },
  "UserVacationTypeName": "Vacation (2027)",
  "StartDate": "2027-01-01T00:00:00",
  "ExpirationDate": "2027-12-31T00:00:00"
}
```

</details>

To read every assignment of a user in one call, use `GET /api/v3/users/{userId}/leave-infos`. It returns all years, without paging, in the same shape.

Check `StartDate` and `ExpirationDate` as well as the year: a leave outside those dates is refused even when the assignment exists.

## 3. Assign the leave type to the user

`POST /api/v3/leave-infos`

Call this only for the user, leave type and year combinations that step 2 reported as missing. The body takes an `OperationType`:

| `OperationType` | Body | Response | Use it when |
| --- | --- | --- | --- |
| `Create` | `CreateModel`: one assignment | `201 Created` with the assignment, including its `Id` | You assign one combination and want the `Id` back at once. |
| `UpsertMany` | `UpsertManyModel`: an array of assignments | `200 OK`, empty body | You assign many combinations and want re-runs to be safe. An existing user, leave type and year combination is updated, a missing one is created. Read the IDs afterwards with step 2. |

Fields of each assignment:

| Field | Type | Meaning |
| --- | --- | --- |
| `UserId` | GUID, required | The user. |
| `LeaveTypeId` | GUID, required | The leave type `Id` from step 1. |
| `Year` | integer, required | The year the assignment is for. |
| `TotalVacationDays` | number | The user's allowance for the year, in days. Skills Workflow converts it to minutes with the user's daily leave hours (25 days at 8 hours is 12,000 minutes). Send `0` for a type with `UnlimitedDays`. |
| `BonusDays` | number | Extra days on top of the allowance. |
| `StartDate` | date, send it | The first day leaves can be booked. Use `{year}-01-01` or the hire date. |
| `ExpirationDate` | date, send it | The last day leaves can be booked. Use `{year}-12-31` unless your policy allows using the balance later. |
| `Description` | string | Free text. |

Always send `Year`, `StartDate` and `ExpirationDate`. A `Create` request without them failed with `500` in testing.

<details>
<summary>Create: request and response</summary>

```http
POST https://apiv2-{tenantName}.skillsworkflow.com/api/v3/leave-infos
X-AppTenant: <TenantId>
X-AppId: <AppId>
X-AppSecret: <AppSecret>
Content-Type: application/json

{
  "OperationType": "Create",
  "CreateModel": {
    "UserId": "<userId>",
    "LeaveTypeId": "<leaveTypeId>",
    "Year": 2027,
    "TotalVacationDays": 25,
    "StartDate": "2027-01-01",
    "ExpirationDate": "2027-12-31"
  }
}
```

`201 Created`:

```json
{
  "Id": "<leaveInfoId>",
  "Year": 2027,
  "TotalVacationDays": 25,
  "ToSpendVacationDays": 25,
  "TotalVacationMinutes": 12000,
  "ToSpendVacationMinutes": 12000,
  "UserId": "<userId>",
  "LeaveType": {
    "Id": "<leaveTypeId>",
    "Name": "Vacation"
  },
  "UserVacationTypeName": "Vacation (2027)",
  "StartDate": "2027-01-01T00:00:00",
  "ExpirationDate": "2027-12-31T00:00:00"
}
```

Sending the same combination again with `Create` returns `400 Bad Request`:

```json
{
  "Message": "The request is invalid.",
  "ModelState": {
    "LeaveType": ["Only one Leave Type combination allowed."]
  }
}
```

</details>

<details>
<summary>UpsertMany: request and response</summary>

```http
POST https://apiv2-{tenantName}.skillsworkflow.com/api/v3/leave-infos
X-AppTenant: <TenantId>
X-AppId: <AppId>
X-AppSecret: <AppSecret>
Content-Type: application/json

{
  "OperationType": "UpsertMany",
  "UpsertManyModel": [
    {
      "UserId": "<userId>",
      "LeaveTypeId": "<leaveTypeId>",
      "Year": 2027,
      "TotalVacationDays": 0,
      "StartDate": "2027-01-01",
      "ExpirationDate": "2027-12-31"
    }
  ]
}
```

`200 OK` with an empty body. Sending the same request again also returns `200 OK` and leaves a single assignment.

</details>

To give the same leave types to many users at once with the same allowance, use `POST /api/v3/leave-infos/batch` with `"LeaveInfoBatchAction": 0` (apply). Users who already have a type for that year are not duplicated, and a repeated request returns the same result.

<details>
<summary>Batch: request and response</summary>

```http
POST https://apiv2-{tenantName}.skillsworkflow.com/api/v3/leave-infos/batch
X-AppTenant: <TenantId>
X-AppId: <AppId>
X-AppSecret: <AppSecret>
Content-Type: application/json

{
  "LeaveInfoBatchAction": 0,
  "UsersIdList": ["<userId>", "<userId>"],
  "LeaveTypesIdList": ["<leaveTypeId>"],
  "Details": {
    "Year": 2027,
    "TotalVacationDays": 5,
    "StartDate": "2027-01-01",
    "ExpirationDate": "2027-12-31"
  }
}
```

`200 OK`:

```json
{
  "Message": "Apply batch successfully executed."
}
```

</details>

Administrators can also assign leave types in the app. See [Assigning Absence Types](/docs/administration/calendars/create-assign-type).

## 4. Book the leaves

`POST /api/leaves`

The body is an **array with one item per day**. A leave of three days is three items. The whole request is saved or refused as one: if any day fails, no day is saved.

| Field | Type | Meaning |
| --- | --- | --- |
| `UserId` | GUID, always send it | The user taking the leave. If it is missing, the leave is booked for the user the request runs as. |
| `UserInfoVacationId` | GUID, required | The assignment `Id` from step 2 or 3. Not the leave type `Id`. |
| `Date` | date, required | The day, as `yyyy-MM-dd`. |
| `HalfDay` | boolean | `true` books half of the user's leave day. Used by types without `LeavesInHours`. |
| `TotalMinutes` | number | Duration in minutes for types with `LeavesInHours`. Ignored for the other types, whose duration is a full or half leave day. |
| `Status` | string | `New` (default when omitted), `Approved`, `Rejected`, `ApprovedHR` or `RejectedHR`. See [Set the approval state](#set-the-approval-state). |
| `Description` | string | Text shown with the leave (returned as `Motive`). |
| `ExternalId` | string | Your system's ID for this day. Stored and returned when you read the leave. Use it to find the leave again on a re-run. |

<details>
<summary>Request and response: one full day and one half day</summary>

```http
POST https://apiv2-{tenantName}.skillsworkflow.com/api/leaves
X-AppTenant: <TenantId>
X-AppId: <AppId>
X-AppSecret: <AppSecret>
Content-Type: application/json

[
  {
    "UserId": "<userId>",
    "UserInfoVacationId": "<leaveInfoId>",
    "Date": "2027-01-11",
    "HalfDay": false,
    "Description": "Winter break",
    "ExternalId": "HR-REQ-1042-2027-01-11"
  },
  {
    "UserId": "<userId>",
    "UserInfoVacationId": "<leaveInfoId>",
    "Date": "2027-01-12",
    "HalfDay": true,
    "Description": "Winter break",
    "ExternalId": "HR-REQ-1042-2027-01-12"
  }
]
```

`200 OK`, one object per leave created:

```json
[
  {
    "Id": "<leaveId>",
    "Date": "2027-01-11T00:00:00",
    "HalfDay": false,
    "UserVacationTypeId": "<leaveTypeId>",
    "UserInfoVacationId": "<leaveInfoId>",
    "UserInfoVacationName": "Vacation (2027)",
    "VacationPeriodId": "00000000-0000-0000-0000-000000000000",
    "RequestedApproval": false,
    "Motive": "Winter break",
    "State": 1,
    "UserId": "<userId>",
    "UserName": "<user name>",
    "TotalMinutes": 480,
    "HoursMinutesString": "08:00",
    "LeavesInHours": false,
    "ExternalId": "HR-REQ-1042-2027-01-11",
    "CompanyCanDeleteApprovedLeaves": false
  },
  {
    "Id": "<leaveId>",
    "Date": "2027-01-12T00:00:00",
    "HalfDay": true,
    "UserInfoVacationId": "<leaveInfoId>",
    "UserInfoVacationName": "Vacation (2027)",
    "RequestedApproval": false,
    "Motive": "Winter break",
    "State": 1,
    "UserId": "<userId>",
    "TotalMinutes": 240,
    "HoursMinutesString": "04:00",
    "ExternalId": "HR-REQ-1042-2027-01-12"
  }
]
```

</details>

<details>
<summary>Request and response: two hours on a type with LeavesInHours</summary>

```json
[
  {
    "UserId": "<userId>",
    "UserInfoVacationId": "<leaveInfoId>",
    "Date": "2027-01-20",
    "TotalMinutes": 120,
    "Description": "Dentist",
    "ExternalId": "HR-REQ-1051-2027-01-20"
  }
]
```

`200 OK`:

```json
[
  {
    "Id": "<leaveId>",
    "Date": "2027-01-20T00:00:00",
    "HalfDay": true,
    "UserInfoVacationName": "Medical appointment (2027)",
    "State": 1,
    "TotalMinutes": 120,
    "HoursMinutesString": "02:00",
    "LeavesInHours": true,
    "ExternalId": "HR-REQ-1051-2027-01-20"
  }
]
```

A leave in hours shorter than the user's leave day comes back with `"HalfDay": true`.

</details>

Each day is checked before anything is saved. A day is refused when:

- the assignment does not exist, or the date is before its `StartDate` or after its `ExpirationDate`;
- the leave type is inactive;
- the day is a Saturday or Sunday and the type has `AllowWeekendSelection: false`;
- the day is one of the user's holidays and the type has `AllowHolidaySelection: false`;
- the leaves already on that day plus the new one exceed the user's leave day (8 hours for an 8-hour day), unless the type has `AllowNegative`;
- the duration is zero;
- the remaining balance of the assignment is not enough, unless the type has `UnlimitedDays` or `AllowNegative`;
- the date is in a period whose leaves are locked: on or before the company's leaves closing date, or before the user's hire date.

The balance is checked against the leaves already saved, not against the other days of the same request. Six days sent in one request against a five-day allowance were all accepted. For a type with a limited balance, send one request per day, or book the range as a [leave period](#book-a-date-range-as-one-period).

### Book a date range as one period

`POST /api/v3/leave-periods` books a range from `FromDate` to `UntilDate` as one period. It skips Saturdays and Sundays when the type does not allow weekends, checks the balance day by day across the whole range, and refuses the whole range if one day fails (for example, a holiday).

<details>
<summary>Request and response: Friday to Monday</summary>

```http
POST https://apiv2-{tenantName}.skillsworkflow.com/api/v3/leave-periods
X-AppTenant: <TenantId>
X-AppId: <AppId>
X-AppSecret: <AppSecret>
Content-Type: application/json

{
  "UserId": "<userId>",
  "UserInfoVacationId": "<leaveInfoId>",
  "FromDate": "2027-03-05",
  "UntilDate": "2027-03-08",
  "HalfDay": false,
  "Description": "Long weekend in Porto"
}
```

`201 Created`. The weekend was skipped, so the period has two leaves:

```json
{
  "Id": "<leavePeriodId>",
  "Description": "Long weekend in Porto",
  "FromDate": "2027-03-05T00:00:00",
  "UntilDate": "2027-03-08T00:00:00",
  "UserId": "<userId>",
  "UserInfoVacation": {
    "Id": "<leaveInfoId>",
    "UserVacationTypeName": "Vacation (2027)"
  },
  "HalfDay": false,
  "TotalMinutes": 480,
  "LeaveIds": ["<leaveId>", "<leaveId>"]
}
```

A range with only weekend days returns `400 Bad Request` with `"The selected period has no leave days to register."`

</details>

Leave periods are created as `New`. Set `"RequestApproval": true` in the body to send them for approval, or approve their `LeaveIds` with `PUT /api/leaves/status`. Creating a leave period also needs the `LeavePeriodCreate` role.

## Set the approval state

A leave created without `Status` has `"State": 1` (New) and `"RequestedApproval": false`: it is pending and not yet sent to the approvers. Choose one of these, according to which system owns approval:

| The approval happens | Do this |
| --- | --- |
| In your HR system, before the leave reaches Skills Workflow | Send `"Status": "Approved"` in step 4. The leave is created approved (`"State": 3`, `"RequestedApproval": true`). |
| In your HR system, after the leave was created as New | Call `PUT /api/leaves/status` with `"Status": 3`. |
| In Skills Workflow | Call `PUT /api/leaves/{id}` with `"RequestApproval": true`. The leave goes to the user's leave approvers, who approve it in the app. See [Approving leaves](/docs/product/people/leaves/approving-leaves). |

`State` values: `1` New, `2` Rejected, `3` Approved, `4` Rejected by HR, `5` Approved by HR. In step 4, `Status` takes the names (`New`, `Rejected`, `Approved`, `RejectedHR`, `ApprovedHR`); any other value, such as `Pending`, is refused.

<details>
<summary>Send a leave for approval: PUT /api/leaves/&#123;id&#125;</summary>

```http
PUT https://apiv2-{tenantName}.skillsworkflow.com/api/leaves/<leaveId>
X-AppTenant: <TenantId>
X-AppId: <AppId>
X-AppSecret: <AppSecret>
Content-Type: application/json

{
  "Year": 2027,
  "RequestApproval": true,
  "NotifyApprovers": false,
  "UserInfoVacationId": "<leaveInfoId>"
}
```

`200 OK` with the leave, now `"RequestedApproval": true` and still `"State": 1`. `NotifyApprovers` defaults to `true`: set it to `false` if the approvers should not be notified.

</details>

<details>
<summary>Approve or reject leaves: PUT /api/leaves/status</summary>

```http
PUT https://apiv2-{tenantName}.skillsworkflow.com/api/leaves/status
X-AppTenant: <TenantId>
X-AppId: <AppId>
X-AppSecret: <AppSecret>
Content-Type: application/json

{
  "Ids": ["<leaveId>"],
  "Status": 3,
  "Motive": "Approved in the HR system",
  "AutomaticallyDetectHRStatuses": false,
  "Notify": false
}
```

`200 OK`, one object per leave changed:

```json
[
  {
    "Id": "<leaveId>",
    "Date": "2027-01-01T00:00:00",
    "RequestedApproval": true,
    "Motive": "Approved in the HR system",
    "State": 3,
    "ExternalId": "HR-REQ-1037-2027-01-01"
  }
]
```

Use `"Status": 2` with a `Motive` to reject. An empty `Ids` array returns `400 Bad Request` with `"No leave selected to change the status."` `Notify` defaults to `true` and sends the approval or rejection notifications.

</details>

`PUT /api/leaves/status` replaces the leave's description with `Motive`. Sending `"Motive": ""` erases the `Description` you sent in step 4, so send the text you want to keep.

## Read leaves back

`GET /api/users/{userId}/leaves/lookup?year={year}` returns every leave of the user in that year, with `Id`, `Date`, `HalfDay`, `TotalMinutes`, `State`, `RequestedApproval`, `UserInfoVacationId`, `VacationPeriodId` (all zeros when the leave is not part of a period) and `ExternalId`. It has no paging. Call it per user and year, and use it to decide what to create, change or delete on a re-run.

To read leaves for reporting or for many users at once, use the [Data Extraction API](/docs/build-and-extend/api/data-extraction-api) and its [Leaves query](/docs/build-and-extend/api/data-extraction/de-leaves).

## Update and cancel leaves

The API does not change the date, type or duration of an existing leave. To change one, delete it and create it again.

`PATCH /api/leaves/{id}` changes only `ExternalId` and `ExternalError`, in the form `{ "ExternalId": { "Value": "HR-REQ-1037-2027-01-01" } }`. Use it to attach your IDs to leaves that were created in the app.

`DELETE /api/leaves` deletes leaves. The body is a JSON array of leave IDs, and the request needs `Content-Type: application/json`; without it the API answers `415 Unsupported Media Type`.

<details>
<summary>Request and responses</summary>

```http
DELETE https://apiv2-{tenantName}.skillsworkflow.com/api/leaves
X-AppTenant: <TenantId>
X-AppId: <AppId>
X-AppSecret: <AppSecret>
Content-Type: application/json

["<leaveId>"]
```

`200 OK` with the deleted leaves.

An approved leave returns `400 Bad Request`, unless the user's company allows deleting approved leaves (`"CompanyCanDeleteApprovedLeaves": true` on the leave):

```json
{
  "Message": "- Approved Leaves cannot be deleted. Please ask your approver to disapprove them.</br>",
  "ModelState": {
    "StateNumber": ["Approved Leaves cannot be deleted. Please ask your approver to disapprove them."]
  }
}
```

</details>

`DELETE /api/leaves?forceDelete=true` deletes the leaves without any of these checks: approved, approved by HR and locked leaves are all deleted. Use it only when your HR system is the source of truth and the leave was cancelled there.

To cancel a leave period, delete the leaves in its `LeaveIds`.

## Optional: create a leave type

Leave types are normally created by the tenant's administrators, and your system only reads them. If your mapping needs a type that does not exist, ask the administrators first. See [Leave Types](/docs/administration/calendars/create-leave-type).

When your system must create it, call `POST /api/v3/leave-types` with `"OperationType": "Create"` and a `CreateModel` that takes the properties listed in [step 1](#1-get-the-leave-types), with `Name` required. Set `ExternalId` to your absence code. A new type is assigned to nobody: continue with step 3.

<details>
<summary>Request and response</summary>

```http
POST https://apiv2-{tenantName}.skillsworkflow.com/api/v3/leave-types
X-AppTenant: <TenantId>
X-AppId: <AppId>
X-AppSecret: <AppSecret>
Content-Type: application/json

{
  "OperationType": "Create",
  "CreateModel": {
    "Name": "Medical appointment",
    "Active": true,
    "LeavesInHours": true,
    "AllowHalfDays": false,
    "TotalVacationDays": 2,
    "ExternalId": "HR-MEDAPPT",
    "Description": "Hours off for medical appointments"
  }
}
```

`201 Created`:

```json
{
  "Id": "<leaveTypeId>",
  "Name": "Medical appointment",
  "Active": true,
  "Default": false,
  "AllowHalfDays": false,
  "AllowWeekendSelection": false,
  "AllowHolidaySelection": false,
  "UnlimitedDays": false,
  "TotalVacationDays": 2,
  "LeavesInHours": true,
  "AllowNegative": false,
  "ExternalId": "HR-MEDAPPT",
  "Description": "Hours off for medical appointments"
}
```

</details>

## Scenarios

### The user does not have the leave type

Step 2 returns `404`. Assign the type with step 3 and book with the new `Id`. Booking with an assignment of another year fails on the dates: a 2026 assignment refuses a leave on 11 January 2027 with *The expiration date was exceeded*. Plan the yearly assignments ahead, for example in December for the next year, with `UpsertMany` or the batch call.

### Leave types with and without a balance

A type with `UnlimitedDays` (sick leave, for example) never runs out: assign it with `TotalVacationDays: 0`. A type with a limited balance refuses the day that exceeds what is left on the assignment. If your HR system already decided the leave is valid, raise the allowance on the assignment (`UpsertMany` with the new `TotalVacationDays`) or ask the administrators to set `AllowNegative` on the type. Read `ToSpendVacationDays` on the assignment to see what is left.

### Half days and hours

For day-based types, send `HalfDay: true` for half a day. For types with `LeavesInHours`, send `TotalMinutes`. The day's leaves together cannot exceed the user's leave day: 600 minutes on an 8-hour day is refused.

### Weekends and holidays

When your HR system sends a range, send only the working days, or use a [leave period](#book-a-date-range-as-one-period), which skips weekends for you. A day on a holiday is refused when the type does not allow holidays. The holidays that count are the holidays without a company and those of the user's company, or only the user's own holidays when the user is set to use specific holidays. Leave those days out of the request.

### Approval

Decide which system approves. When your HR system approves, create the leaves with `"Status": "Approved"` and nobody in Skills Workflow has to act. When Skills Workflow approves, create them as New and send them for approval with `PUT /api/leaves/{id}`.

### A leave changes or is cancelled in your HR system

Delete the leave in Skills Workflow and, if it changed, create it again. Approved leaves need `forceDelete=true` unless the company allows deleting approved leaves. Rejecting the leave instead (`Status` 2) keeps it in Skills Workflow as a rejected leave.

### Duplicates and overlapping leaves

Skills Workflow does not refuse a second leave on the same day while the day's total stays within the user's leave day: two half days on the same date are accepted. A second full day on the same date is refused with *Cannot insert more than 08:00*. Read the user's leaves before booking and skip the days that already exist.

### Sending the same leaves again

Sending the same leaves again is safe when you:

1. Read the assignments (step 2) and create only the missing ones, or use `UpsertMany`, which never duplicates.
2. Send an `ExternalId` with every leave, unique per day, such as your request ID plus the date.
3. Read the user's leaves for the year with `GET /api/users/{userId}/leaves/lookup` and compare: create the days your system has and Skills Workflow does not, delete the days Skills Workflow has and your system no longer has.

If your system does not keep an `ExternalId`, compare on user, date and leave type instead, and delete and recreate the days that differ.

### Leave types per company

When leave types belong to companies, read them with `GET /api/v3/leave-types?userId={userId}` to get only the types that apply to that user.

## Permissions

Without `X-AppUser`, requests run as the administrator user and every call below is allowed. With `X-AppUser`, the user needs these roles. See [Roles and profiles](/docs/administration/system-roles-profiles).

| Call | Roles |
| --- | --- |
| `GET /api/v3/leave-types` | `LeaveTypeNavigate` |
| `GET /api/v3/leave-types/{id}` | `LeaveTypeRead` |
| `POST /api/v3/leave-types` | `LeaveTypeCreate` |
| `GET /api/v3/leave-infos/{userId}/{year}/{leaveTypeId}` | `LeaveInfoRead`, plus `VacationApprove` for another user's assignments |
| `GET /api/v3/users/{userId}/leave-infos` | `LeaveInfoNavigate` and `LeaveInfoRead`, plus `VacationApprove` for another user |
| `POST /api/v3/leave-infos`, `POST /api/v3/leave-infos/batch` (apply) | `LeaveInfoCreate` |
| `POST /api/leaves` | `LeaveCreate`, plus `CanManageOthersLeaves` for another user |
| `POST /api/v3/leave-periods` | `LeavePeriodCreate`, plus `CanManageOthersLeaves` for another user |
| `PUT /api/leaves/{id}`, `PATCH /api/leaves/{id}` | `LeaveWrite`, plus `CanManageOthersLeaves` for another user's leave |
| `PUT /api/leaves/status` | `LeaveWrite` |
| `DELETE /api/leaves` | `LeaveWrite`, plus `CanManageOthersLeaves` for another user's leaves |
| `GET /api/users/{userId}/leaves/lookup` | For another user: `VacationApprove` or `CanManageOthersLeaves` |

A missing role returns `403 Forbidden` with a message such as `"User doesn't have permissions to get leave type."`, `"User doesn't have permissions to insert leave info."` or `"User doesn't have permissions to manage leave."`

## Troubleshooting

Validation errors come back as `400 Bad Request` with the message under `ModelState`:

```json
{
  "Message": "The request is invalid.",
  "ModelState": {
    "Leave": ["It is not allowed to insert leaves on a weekend."]
  }
}
```

| Symptom | Cause | Fix |
| --- | --- | --- |
| `400` `'UserInfoVacation' must be defined.` | `UserInfoVacationId` is missing, unknown, or is a leave type ID. | Send the assignment `Id` from step 2 or 3. |
| `400` `The expiration date was exceeded. You can only insert days until 31 Dec 2026 for this leave type.` | The assignment is for another year, or the date is after its `ExpirationDate`. | Use the assignment of the leave's year. Create it with step 3 if it is missing. |
| `400` `You can only insert days for this Leave Type starting from 23 Nov 2026.` | The date is before the assignment's `StartDate`. | Correct the date, or the assignment's `StartDate`. |
| `400` `Your current balance for this type of leave does not allow you to schedule these additional days.` | The assignment's balance is used up. | Raise `TotalVacationDays` on the assignment, or confirm with the administrators that the balance is correct. |
| `400` `It is not allowed to insert leaves on a weekend.` | Saturday or Sunday on a type without `AllowWeekendSelection`. | Leave weekend days out. |
| `400` `Cannot set a Leave over an existing Holiday.` | The day is one of the user's holidays. | Leave holidays out. |
| `400` `Cannot insert more than 08:00.` | The day already has leaves that, with this one, exceed the user's leave day. Usually the leave already exists. | Read the user's leaves and skip existing days. |
| `400` `There is one or more conflicting leave entries. Please delete them manually before creating a new period.` | `TotalMinutes` plus the day's existing leaves exceed the user's leave day. | Reduce `TotalMinutes`, or delete the conflicting leave. |
| `400` `Cannot insert a leave without duration.` | `TotalMinutes` is `0` on a type with `LeavesInHours`. | Send the duration in minutes. |
| `400` `You can only insert leaves starting at <date>.` | The date is in a locked period: on or before the company's leaves closing date, or before the user's hire date. | Leaves in a locked period cannot be added. Ask the administrators if the period must be reopened. |
| `400` `Cannot insert Leaves in an inactive Leave Type.` | The leave type is inactive. | Map the absence to an active type. |
| `400` `'Date' must be defined.` | `Date` is missing. | Send `Date` as `yyyy-MM-dd`. |
| Leave saved on the wrong day | The date was sent as `dd/MM/yyyy` and read month first. | Send `yyyy-MM-dd`. |
| `400` `Error converting value "Pending" to type 'SkillsWorkflow.Api.Models.VacationStatus'` | `Status` has a value Skills Workflow does not know. | Use `New`, `Approved`, `Rejected`, `ApprovedHR` or `RejectedHR`. |
| `400` `Only one Leave Type combination allowed.` | The user already has this leave type for that year. | Read it with step 2 and use its `Id`, or use `UpsertMany`. |
| `404` `'leave info' not found.` on step 2 | The leave type is not assigned for that year. | Assign it with step 3. |
| `400` `'user' not found.` | The user ID does not exist. | Take the `UserId` from the [Users query](#before-you-start-get-the-users) and check the user mapping. |
| `400` `Approved Leaves cannot be deleted. Please ask your approver to disapprove them.` | The leave is approved and the company does not allow deleting approved leaves. | Use `forceDelete=true` if your HR system cancelled it. |
| `400` `No leave selected to change the status.` | `Ids` is empty, or none of the leaves can be changed. | Send the leave IDs. |
| `415 Unsupported Media Type` on `DELETE /api/leaves` | The request has no `Content-Type: application/json`. | Add the header and send the IDs as a JSON array. |
| `403` `User doesn't have permissions to ...` | The `X-AppUser` user lacks a role. | Give the role, or call without `X-AppUser`. See [Permissions](#permissions). |
| `500` on `POST /api/v3/leave-infos` | `Year`, `StartDate` or `ExpirationDate` missing. | Send all three. |
| Leave created but not visible to approvers | It was created as New without approval requested. | Call `PUT /api/leaves/{id}` with `"RequestApproval": true`, or create it with `"Status": "Approved"`. |
| More days booked than the allowance | Several days were sent in one request: the balance is checked against saved leaves only. | Send one request per day for limited types, or use `POST /api/v3/leave-periods`. |
| The leave's description disappeared after approval | `PUT /api/leaves/status` replaces it with `Motive`. | Send the description again as `Motive`. |

## Checklist

- [ ] The credentials work and the `X-AppUser` user has the roles in [Permissions](#permissions), or calls run without `X-AppUser`.
- [ ] Every absence code in your system maps to an active leave type, by `ExternalId` or by name.
- [ ] Every user in your system maps to a `UserId` from the Data Extraction [Users query](#before-you-start-get-the-users).
- [ ] Before booking, your system checks the assignment for each user, leave type and year, and creates the missing ones.
- [ ] Dates are sent as `yyyy-MM-dd`, one item per day, without weekends and holidays.
- [ ] Every leave carries a unique `ExternalId`.
- [ ] You decided which system approves leaves, and your system sets `Status` or requests approval accordingly.
- [ ] Re-runs read the user's leaves first, and cancellations delete leaves in Skills Workflow.
- [ ] Every `400` response is logged with its `ModelState`, user, date and leave type.

## Related articles

- [Client API](/docs/build-and-extend/api/client-api)
- [Timesheet access blocking](/docs/build-and-extend/api/client-api/timesheet-access-blocking)
- [Timesheets](/docs/build-and-extend/api/client-api/timesheets)
- [API authentication](/docs/build-and-extend/api/api-authentication)
- [Leave Types](/docs/administration/calendars/create-leave-type)
- [Assigning Absence Types](/docs/administration/calendars/create-assign-type)
- [Scheduling leaves](/docs/product/people/leaves/scheduling-leaves)
- [Approving leaves](/docs/product/people/leaves/approving-leaves)
- [Data Extraction API](/docs/build-and-extend/api/data-extraction-api)
