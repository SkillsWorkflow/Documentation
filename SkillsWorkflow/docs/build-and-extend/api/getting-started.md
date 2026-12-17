---
id: api-getting-started
title: Getting started with the Skills Workflow API
description: "Which Skills Workflow API to use for what, your API address, the Swagger and OpenAPI documents, a first call with a personal access token, paging, dates and the error responses you can get."
sidebar_label: Getting started
sidebar_position: -3
---

An integration reads and changes Skills Workflow data through the REST API of your environment. Every request is authenticated, runs as a Skills Workflow user, and can do only what that user's roles allow.

To build an integration:

1. Create a user for the integration and a [personal access token](/docs/administration/users/personal-access-tokens) for it. See [API authentication](/docs/build-and-extend/api/api-authentication).
2. Make a [first call](#make-a-first-call) to check the address and the token.
3. [Find the IDs](/docs/build-and-extend/api/api-finding-ids) of the users, jobs and projects your system refers to.
4. Follow the guide for your use case, such as [Timesheets](/docs/build-and-extend/api/client-api/timesheets) or [Leave management](/docs/build-and-extend/api/client-api/leave-management).

## Which API to use

| You want to | Use |
| --- | --- |
| Create, read, change or delete records one by one, such as timesheets, leaves and documents | The [Client API](/docs/build-and-extend/api/client-api) |
| Read large amounts of data for reports, dashboards or a data warehouse | The [Data Extraction API](/docs/build-and-extend/api/data-extraction-api) |
| Keep users and employees in step with another system, matched on an External ID | The [Integration API](/docs/build-and-extend/api/integration-api) |
| Be told when something happens in Skills Workflow | [Webhooks](/docs/build-and-extend/api/webhooks) |

The guides below use the Client API.

## Your API address

The API of a hosted environment is at `https://apiv2-{tenantName}.skillsworkflow.com`. Replace `{tenantName}` with the full segment assigned to your environment, which may include an environment or region suffix. Use the API address supplied for your environment if it differs from this pattern.

Each environment (production, test and others) has its own address. A token works only in the environment where it was created. Read IDs from the environment you call.

The address identifies your environment. A request to an address that belongs to no environment gets `400 Bad Request` with *Invalid hostname. There is no tenant for this hostname.*

## Browse the endpoints

Every API address serves its own reference:

| Address | Contents |
| --- | --- |
| `/swagger` | Swagger UI, with two documents to choose from: **SkillsWorkflow API v2** and **SkillsWorkflow API v3**. |
| `/openapi/v2.json` | The OpenAPI document of the endpoints without `/v3` in their path, such as `/api/timesheets` and `/api/users/all/lookup`. |
| `/openapi/v3.json` | The OpenAPI document of the endpoints under `/api/v3`, such as `/api/v3/timesheets`. |

Import an OpenAPI document into Postman or a code generator to get every endpoint with its parameters and models.

## Make a first call

`GET /api/users/me` returns the user the request runs as. Use it to check that the address and the token work.

```bash
curl https://apiv2-{tenantName}.skillsworkflow.com/api/users/me \
  -H "Authorization: Bearer <your token>"
```

`200 OK`, shortened:

```json
{
  "UserId": "<userId>",
  "UserName": "<user name>",
  "Name": "<name>",
  "CompanyId": "<companyId>",
  "EmployeeId": "<employeeId>",
  "IsActive": true,
  "HasToFillTimesheets": false,
  "RequiredHours": 8.0
}
```

`UserId` is the ID other calls take for this user. To see the user's roles, call `GET /api/v3/users/me/roles`:

```json
{
  "Roles": ["TimesheetRead", "TimesheetWrite", "TimesheetCreate", "..."],
  "IsAdministrator": false
}
```

A `401 Unauthorized` with an empty body means the token was not accepted. See [Errors](#errors).

## Requests and responses

- Send request bodies as JSON, with `Content-Type: application/json`.
- Send dates as `yyyy-MM-dd`.
- IDs are GUIDs. Property names in responses start with a capital letter, as in `UserId`.
- List and lookup endpoints take `skip` (records to skip) and `take` (records to return). Always send `take`: some lookups return an empty list without it, and some refuse more than 100 with `400` and *take cannot exceed 100.*

## Errors

| Status | Body | Meaning | What to do |
| --- | --- | --- | --- |
| `400 Bad Request` | `Message` and `ModelState` (below) | The request was understood and refused by a validation rule. | Read the messages in `ModelState`, correct the data and send it again. |
| `401 Unauthorized` | Empty | No token, an unknown, expired or revoked token, a token without `Bearer `, or a token sent in another header. | Send `Authorization: Bearer <token>` with an active token. |
| `403 Forbidden` | A JSON string, such as `"User doesn't have permissions to get user."` | The user the request runs as lacks a role for this call. | Give the user the role, or use another call. See [System Roles and Profiles](/docs/administration/system-roles-profiles). |
| `404 Not Found` | Empty, a JSON string such as `"'user' not found."`, or an object with `"title": "Not Found"` | The ID or the value you looked up does not exist. | Check the ID, and that it belongs to this environment. |
| `429 Too Many Requests` | *Too many failed personal access token attempts from this address. Try again later.* | Too many requests with invalid tokens came from your address within a minute. | Wait the seconds given in the `Retry-After` header and fix the token before retrying. |

A `400` lists each refused field under `ModelState`:

```json
{
  "Message": "The request is invalid.",
  "ModelState": {
    "Timesheet": ["Can only insert hours within the document dates."]
  }
}
```

When a request sends several records, `ModelState` also has `ErrorRowIndexes`, the zero-based positions of the refused records in your array:

```json
{
  "Message": "The request is invalid.",
  "ModelState": {
    "Timesheet": ["User doesn't have permissions to insert timesheets."],
    "ErrorRowIndexes": ["0"]
  }
}
```

Log the whole `400` body with the record that caused it. The messages name the rule that refused it.

## Related articles

- [Personal access tokens](/docs/administration/users/personal-access-tokens)
- [API authentication](/docs/build-and-extend/api/api-authentication)
- [Find IDs with the API](/docs/build-and-extend/api/api-finding-ids)
- [Timesheets](/docs/build-and-extend/api/client-api/timesheets)
- [Client API](/docs/build-and-extend/api/client-api)
- [Data Extraction API](/docs/build-and-extend/api/data-extraction-api)
