---
id: sign-in-as-a-delegate
title: Sign in as a delegate
description: "A delegate signs in with their own user name and password and then works in Skills Workflow as the user they act for."
sidebar_label: Sign in as a delegate
---

A delegate is a user allowed to sign in on behalf of another user. The delegate enters their own user name and password and then works as that user.

## Prerequisites

- You are one of the delegates of the user you act for. Adding a delegate to a user needs the `UserCreate` role, and removing one needs `UserWrite`.
- The user you act for is active.

## How to use

1. On the sign-in page, enter your own **Username** and **Password**.
2. Tick **Login as delegate**. The option appears once you leave the **Username** field.
3. In **Delegator User Name**, enter the user name of the user you act for.
4. Sign in.

## Rules and behaviour

- **Login as delegate** is offered to users who are a delegate of at least one user.
- During the session you work as the user you act for, with that user's roles and permissions.
- Timesheets changed during the session keep a record of the delegate who changed them.
- Sign-in fails when the user in **Delegator User Name** does not exist or is inactive, or when you are not one of that user's delegates.
- With **Login as delegate** unticked, or **Delegator User Name** empty, you sign in as yourself.

## Related articles

- [Second Sign-in Step](/docs/administration/users/second-sign-in-step)
- [Password recovery via "Forgot your password" option](/docs/administration/users/forgot-your-password)
