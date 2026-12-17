---
id: api-authentication
title: API authentication
description: "Authenticate Skills Workflow API calls with a personal access token of a dedicated integration user, or with app credentials, and know which user each call runs as and which roles it needs."
sidebar_label: Authentication
sidebar_position: -2
---

Every API request runs as one Skills Workflow user and can do only what that user's roles allow. The credentials you send decide which user that is.

| You send | The request runs as | With the roles of |
| --- | --- | --- |
| `Authorization: Bearer <personal access token>` | The user who created the token | That user, as they are at the moment of the call |
| `X-AppTenant`, `X-AppId`, `X-AppSecret` | The tenant's administrator user | The administrator, who holds every role |
| `X-AppTenant`, `X-AppId`, `X-AppSecret` and `X-AppUser: <user ID>` | The user in `X-AppUser` | That user |

Use a personal access token for a new integration.

## Personal access token

A personal access token belongs to one user. Send it in the `Authorization` header, after `Bearer `, with every request:

```bash
curl https://apiv2-{tenantName}.skillsworkflow.com/api/users/me \
  -H "Authorization: Bearer <your token>"
```

The token works only in that header and only with the `Bearer ` prefix. Sent without `Bearer `, or in any other header, the request gets `401 Unauthorized`.

### Set up an integration user

Give the integration its own user, with only the roles the integration needs. Timesheets it logs for other employees then show that user as the one who entered them.

1. Create a user for the integration. See [Create User](/docs/administration/users/create-user).
2. Give it a profile or roles that allow the calls your integration makes. Each guide lists the roles for its calls, for example [Timesheets](/docs/build-and-extend/api/client-api/timesheets#before-you-start). See [System Roles and Profiles](/docs/administration/system-roles-profiles).
3. Sign in to the web app as that user. Signing in with **Login as delegate** does not work: tokens cannot be managed in a delegated session.
4. Create the token in the user's profile, under **Personal access tokens**. See [Personal access tokens](/docs/administration/users/personal-access-tokens).
5. Store the token in your integration's secret store, and note its expiry date. A token lasts at most 365 days: create the next one before it expires.

To check the user and its roles, call `GET /api/users/me` and `GET /api/v3/users/me/roles` with the token. A user with `"IsAdministrator": true` passes every role check.

When the integration user's roles change, the token gets the change on the next call. You do not need a new token.

### Act on other users' records

The token always acts as its own user. To create or change records that belong to other users, such as other employees' timesheets or leaves, send the other user's ID in the request body and give the integration user the role that allows acting for others. Each guide names that role:

| Records | Field that names the other user | Extra role |
| --- | --- | --- |
| Timesheets | `createdById` | `TimesheetCreateForAnyUser` |
| Leaves | `UserId` | `CanManageOthersLeaves` |

The records keep the integration user as the one who entered them. See [Timesheets](/docs/build-and-extend/api/client-api/timesheets#log-time-for-another-user).

### What a token cannot do

A request made with a personal access token cannot:

- create or revoke personal access tokens;
- change a user's user name, email or sign-in names.

These requests get `403 Forbidden` with *This operation is not available with a personal access token.*

## App credentials

App credentials belong to the tenant, not to a user. Skills Workflow support provides them on request.

Send them as headers with every request:

```http
X-AppTenant: <TenantId>
X-AppId: <AppId>
X-AppSecret: <AppSecret>
X-AppUser: <userId>
```

`X-AppTenant` is the tenant ID supplied with the credentials, not the `{tenantName}` in the address. `X-AppUser` is optional and takes a user ID (a GUID):

- Without `X-AppUser`, the request runs as the tenant's administrator user, who holds every role.
- With `X-AppUser`, it runs as that user, with that user's roles.

Anyone with the app credentials can act as any user of the tenant. Keep them out of scripts that other people can read.

## Related articles

- [Personal access tokens](/docs/administration/users/personal-access-tokens)
- [Getting started with the API](/docs/build-and-extend/api/api-getting-started)
- [Find IDs with the API](/docs/build-and-extend/api/api-finding-ids)
- [System Roles and Profiles](/docs/administration/system-roles-profiles)
- [Second Sign-in Step](/docs/administration/users/second-sign-in-step)
