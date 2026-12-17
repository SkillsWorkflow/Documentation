---
id: personal-access-tokens
title: Personal access tokens
description: "Create, copy and revoke a personal access token in your Skills Workflow profile, and use it to call the Skills Workflow API as yourself from a script or an integration."
sidebar_label: Personal access tokens
sidebar_position: 5
---

A personal access token lets a script or an integration call the Skills Workflow API as you, without your password. Every call made with the token runs as your user, with the roles you have at the moment of the call. When an administrator adds or removes one of your roles, tokens you already created get the change at once.

Anyone who has the token can act as you. Keep it as safe as a password.

For an integration that runs unattended, create a dedicated user for it, give that user the roles the integration needs, sign in as that user and create the token there. See [API authentication](/docs/build-and-extend/api/api-authentication).

## Create a token

1. Open the menu under your picture, at the top right, and choose **Profile**.

    <figure>

    ![img-box-shadow-sm](/img/administration/users/personal-access-tokens/profile-menu.png)
    <figcaption>Profile in the menu under your picture.</figcaption>

    </figure>

2. Open the **Personal access tokens** tab.
3. Click **Create token**.
4. Type a **Name** that says where the token will be used.
5. Choose when it expires in **Expires in**: **30 days**, **90 days**, **1 year** or **Custom date…**. The form opens with **90 days** and shows the expiry date under the field.

    <figure>

    ![img-box-shadow-popup](/img/administration/users/personal-access-tokens/create-token.png)
    <figcaption>The token name and its lifetime. The date under the field is the expiry date, in UTC.</figcaption>

    </figure>

6. Click **Create token**.

The token appears once, already copied to your clipboard. Paste it where your script or integration keeps its secrets before you click **Done**. Use **Copy again** if the clipboard was overwritten.

<figure>

![img-box-shadow-popup](/img/administration/users/personal-access-tokens/copy-token.png)
<figcaption>The new token, shown only this once. Its value is hidden in this picture.</figcaption>

</figure>

After you close the window, nobody can see the token again, you included. If it is lost, revoke it and create a new one.

When your user has a valid email address, Skills Workflow emails you each time a token is created for your account, and again when a token is seven days from expiring.

## Use the token

Send the token in the `Authorization` header of every request, after `Bearer `:

```http
Authorization: Bearer <your token>
```

The token starts with `swp_`. It works only in the `Authorization` header and only with the `Bearer ` prefix. See [Getting started with the API](/docs/build-and-extend/api/api-getting-started) for a first call.

## See your tokens

The **Personal access tokens** tab lists every token you created.

<figure>

![img-box-shadow](/img/administration/users/personal-access-tokens/token-list.png)
<figcaption>Your tokens, newest first.</figcaption>

</figure>

| Column | Shows |
| --- | --- |
| **Name** | The name you gave the token. |
| **Token** | `swp_` and the last four characters, enough to recognise it. |
| **Status** | **Active**, **Expired** or **Revoked**. |
| **Created** | The day you created it. |
| **Expires (UTC)** | The day it stops working. |
| **Last used** | When it was last used, or **Never**. |

## Revoke a token

1. In the **Personal access tokens** tab, click the revoke icon at the end of the token's row.
2. Confirm with **Revoke**.

<figure>

![img-box-shadow-popup](/img/administration/users/personal-access-tokens/revoke-confirm.png)
<figcaption>Anything that uses a revoked token stops working at once.</figcaption>

</figure>

The token stays in the list with the status **Revoked**. A request sent with it gets `401 Unauthorized`.

Revoke a token as soon as you think someone else may have it, and when the script or integration that used it is retired.

## Rules and limits

- A token lasts at most 365 days and at least until tomorrow. To keep an integration running, create a new token before the old one expires and replace it where it is used.
- The name is required, has at most 100 characters, and must be different from the names of your other active tokens.
- A user can have at most 50 active tokens.
- A token stops working when it expires, when it is revoked, and when its user is deactivated.
- Tokens are created and revoked only in the web app, signed in as yourself. A request made with a token cannot create or revoke tokens, and you cannot manage tokens while you are signed in with **Login as delegate**.
- A request made with a token cannot change a user's user name, email or sign-in names. It gets `403` with *This operation is not available with a personal access token.*

## When the tab is missing

Personal access tokens depend on the environment. If your profile has no **Personal access tokens** tab, or the tab shows *Personal access tokens aren't available on this environment.*, contact Skills Workflow support.

## Related articles

- [Getting started with the API](/docs/build-and-extend/api/api-getting-started)
- [API authentication](/docs/build-and-extend/api/api-authentication)
- [Second Sign-in Step](/docs/administration/users/second-sign-in-step)
- [System Roles and Profiles](/docs/administration/system-roles-profiles)
