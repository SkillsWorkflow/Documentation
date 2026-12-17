---
id: second-sign-in-step
title: Second Sign-in Step
description: "Require a 6-digit code sent by email after the password for a user, and what that user sees when signing in to Skills Workflow."
sidebar_label: Second Sign-in Step
---

A user with the second sign-in step turned on enters a 6-digit code after the password. Skills Workflow sends the code to the user's email address. An administrator turns the step on for each user.

## Availability

- The step applies to sign-ins with a user name and password. A user who signs in through SSO is not asked for a code.
- The user needs a valid email address in **Mail**.
- It cannot be turned on for a user marked **SSO Only**.
- The tenant needs version 30 or later of the **Info** workspace. See [Install components from the Marketplace](/docs/administration/system/install-from-marketplace).

## Require the second step for a user

1. Open **Maintenance** and enter **Users**.
2. Open the user.
3. On **Info**, in the **Details** tab, turn on **Require second step at sign-in**.
4. Save.

<figure>

![img-box-shadow-popup](/img/administration/users/second-sign-in-step-switch.png)
<figcaption>Require second step at sign-in, on the user's Info</figcaption>
</figure>

The user is asked for a code at the next sign-in with a password.

Saving is refused in two cases:

- The user has no valid email address: "The second sign-in step requires a valid email address." Fill in **Mail** first.
- The user is **SSO Only**: "The second sign-in step cannot be required for a user who signs in only with SSO."

While the step is on, **Mail** cannot be cleared. Users cannot turn the step off for themselves.

## Signing in with the code

After the user name and password, the sign-in page shows **Check your email** and the address the code was sent to, partly hidden.

<figure>

![img-box-shadow](/img/administration/users/second-sign-in-step-code.png)
<figcaption>Check your email, with the six boxes for the code</figcaption>
</figure>

1. Open the email with the subject "Your sign-in code".
2. Type or paste the 6 digits.
3. Select **Verify**.

The web app sign-in page and the portal sign-in page both ask for the code.

### Code rules

- A code is valid for 10 minutes and works once.
- After 5 wrong codes the page shows "Too many wrong codes. Sign in again with your password."
- **Send a new code** becomes available 60 seconds after the last code was sent. The previous code stops working.
- The code must be entered within 30 minutes of the password. After that the page shows "This sign-in has expired. Sign in again with your password."
- A user can have 10 wrong codes and receive 10 code emails in one hour. Past either limit the page shows "Too many attempts. Try again later." for an hour.

## Remember this browser

When the tenant allows it, the code page offers **Remember this browser for N days**. With the box ticked, that browser is not asked for a code again for that number of days.

- A user can have 10 remembered browsers. The eleventh replaces the oldest.
- All of a user's remembered browsers are forgotten when the password changes, when an administrator resets the password, and when **Require second step at sign-in** is turned off.
- Clearing the browser's site data also forgets that browser.

## Rules and behaviour

- With **Login as delegate**, the step follows the person who signs in. A delegate without the step is not asked for a code, even when acting for a user who has it.
- A password reset does not remove the step. The user is asked for a code at the next sign-in.
- An application that signs in with a user name and password is asked for the code too. Use a [personal access token](/docs/administration/users/personal-access-tokens) for integrations that run unattended.

## Configuration

The number of days a browser is remembered is set for the whole tenant.

1. Open the **Configuration** workspace from your profile.
2. In the **Security** tab, set **Remember browser for the second step (days, 0 = always ask)**.
3. Save.

Accepted values are 0 to 90. With 0, **Remember this browser** is not offered and every password sign-in asks for a code.

## Related articles

- [Password Policy](/docs/administration/users/password-policy)
- [Password recovery via "Forgot your password" option](/docs/administration/users/forgot-your-password)
- [Personal access tokens](/docs/administration/users/personal-access-tokens)
- [Create User](/docs/administration/users/create-user)
- [Install components from the Marketplace](/docs/administration/system/install-from-marketplace)
