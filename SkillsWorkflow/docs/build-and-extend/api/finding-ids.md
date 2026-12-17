---
id: api-finding-ids
title: Find IDs with the API
description: "Get the Skills Workflow IDs of users, jobs, projects, clients and work types through the API, match them to the records of your own system, and tell a User ID from an Employee ID."
sidebar_label: Find IDs
sidebar_position: -1
---

API calls refer to users, jobs, projects and other records by their ID, a GUID. Your system knows them by a user name, an email, a job number or its own code. Look the IDs up once, keep the mapping in your system, and look them up again when a match fails.

Read the IDs from the environment you call. See [Getting started with the API](/docs/build-and-extend/api/api-getting-started).

In the examples, names and IDs are replaced by placeholders.

## Users

| Call | Finds | Role needed |
| --- | --- | --- |
| `GET /api/users/me` | The user the request runs as. The ID is in `UserId`. | None |
| `GET /api/users/all/lookup?userName={text}` | Users whose user name or name contains the text. | None |
| `GET /api/users/all/lookupWithCompany?userName={text}` | The same users, with email, company, department and division. | None |
| `GET /api/users/email?email={email}` | The user with that email. | `UserRead` |
| `GET /api/users/external?externalId={id}` | The user with that External ID. | `UserRead` |
| `GET /api/users/{id}` | One user, by ID. | `UserRead`, except for yourself |

The two lookups take `skip` and `take`, return active users only unless you send `showActiveOnly=false`, and do not return system administrators to a caller who is not one. `userName` matches the user name and the name, not the email.

<details>
<summary>Lookup by name: request and response</summary>

```bash
curl "https://apiv2-{tenantName}.skillsworkflow.com/api/users/all/lookup?userName=Cordeiro&skip=0&take=10" \
  -H "Authorization: Bearer <your token>"
```

`200 OK`:

```json
[
  {
    "Id": "<userId>",
    "Name": "<name>",
    "UserName": "<user name>",
    "HasImage": true,
    "CompanyName": "<company>",
    "Active": true
  }
]
```

</details>

<details>
<summary>Lookup with company: response, shortened</summary>

```json
[
  {
    "Id": "<userId>",
    "Mail": "<email>",
    "UserName": "<user name>",
    "Name": "<name>",
    "Active": true,
    "CompanyId": "<companyId>",
    "CompanyName": "<company>",
    "DepartmentId": "<departmentId>",
    "DepartmentName": "<department>",
    "DivisionId": "<divisionId>",
    "DivisionName": "<division>"
  }
]
```

</details>

<details>
<summary>By email: responses</summary>

`200 OK`, shortened:

```json
{
  "Id": "<userId>",
  "Oid": "<userId>",
  "UserName": "<user name>",
  "Name": "<name>",
  "Mail": "<email>",
  "IsActive": true,
  "CompanyId": "<companyId>",
  "EmployeeId": "<employeeId>",
  "HireDate": "2025-01-06T00:00:00",
  "StartDate": "2025-01-06T00:00:00",
  "RequiredHours": 8.0
}
```

`403 Forbidden` without `UserRead`:

```json
"User doesn't have permissions to get user."
```

`404 Not Found` when no user matches, the same for `/api/users/external`:

```json
"'user' not found."
```

</details>

To match your employees, pick one value that is unique in both systems: the user name, the email or the External ID. The [Data Extraction API](/docs/build-and-extend/api/data-extraction-api) also lists every user with `UserId`, `Email`, `UserName` and `ExternalId` in its [Users query](/docs/build-and-extend/api/data-extraction/de-users).

### User ID and Employee ID

A user has a **User ID** (`Id`, `Oid` or `UserId`, the same value) and an **Employee ID** (`EmployeeId`). They are different values. Calls that take a user, such as `createdById` in [Timesheets](/docs/build-and-extend/api/client-api/timesheets) or `UserId` in [Leave management](/docs/build-and-extend/api/client-api/leave-management), take the **User ID**. Never send the `EmployeeId` there.

## Jobs

`GET /api/jobs/lookup` finds jobs by `number` or `name` (a part is enough), and filters by `clientId` and `projectId`. `take` is 100 when omitted and cannot be more than 100.

<details>
<summary>Lookup by number: request and response</summary>

```bash
curl "https://apiv2-{tenantName}.skillsworkflow.com/api/jobs/lookup?number=00114&skip=0&take=10" \
  -H "Authorization: Bearer <your token>"
```

`200 OK`:

```json
[
  {
    "Id": "<jobId>",
    "Name": "Posts e stories da semana de abertura",
    "ProjectId": "<projectId>",
    "NameAndExternalId": "2026 / 00114 - Posts e stories da semana de abertura",
    "ParentJobId": "00000000-0000-0000-0000-000000000000",
    "DivisionId": "<divisionId>",
    "Number": "2026 / 00114"
  }
]
```

</details>

`GET /api/jobs/{id}` returns one job, with the IDs and dates that matter when you log time on it: `ClientId`, `ProjectId`, `CompanyId`, `EntryDate`, `AgreedDate`, `ProjectBeginDate`, `ProjectEndDate`, `AllowsTimesheet`, `StageAllowsTimesheet`, `IsDraft` and `Blocked`, under `Job`.

## Projects and clients

`GET /api/projects/lookup` finds projects by `name` (a part is enough), `clientId` or `clientName`. Always send `take`: without it the list comes back empty.

<details>
<summary>Lookup by name: request and response</summary>

```bash
curl "https://apiv2-{tenantName}.skillsworkflow.com/api/projects/lookup?name=Campanha&skip=0&take=20" \
  -H "Authorization: Bearer <your token>"
```

`200 OK`:

```json
[
  {
    "Id": "<projectId>",
    "ClientId": "<clientId>",
    "ClientName": "<client>",
    "ClientCode": "<client code>",
    "Name": "Campanha Verão 2026",
    "NameAndExternalId": "2026 / 00001 - Campanha Verão 2026",
    "Number": "2026 / 00001",
    "BeginDateUtc": "2026-04-01T09:00:00",
    "EndDateUtc": "2026-10-01T11:45:47.143"
  }
]
```

</details>

A project's client is in its `ClientId`. A job's project and client are in `ProjectId` and `ClientId` of `GET /api/jobs/{id}`.

## Work types

`GET /api/worktypes/lookup` lists the work types, each with `Id`, `Name`, `Description` and `ExternalId`. Filter with `companyId` and `businessObjectTypeId`, and page with `skip` and `take`. Map your activity codes to work types on `ExternalId` or `Name`.

## Related articles

- [Getting started with the API](/docs/build-and-extend/api/api-getting-started)
- [API authentication](/docs/build-and-extend/api/api-authentication)
- [Timesheets](/docs/build-and-extend/api/client-api/timesheets)
- [Leave management](/docs/build-and-extend/api/client-api/leave-management)
- [Data Extraction API](/docs/build-and-extend/api/data-extraction-api)
