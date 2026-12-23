---
id: sign-in-as-a-delegate
title: Sign in as a delegate
description: "A delegate signs in with their own user name and password and then works in Skills Workflow as the user they act for."
sidebar_label: Sign in as a delegate
---

A delegate is a user allowed to sign in on behalf of another user. The delegate enters their own user name and password and then works as that user.

## Prerequisites

- You are one of the delegates of the user you act for, or you are a system administrator. A system administrator can sign in as any active user without being one of that user's delegates.
- The user you act for is active.

## How to use

1. On the sign-in page, enter your own **Username** and **Password**.
2. Tick **Login as delegate**. The option appears once you leave the **Username** field.
3. In **Delegator User Name**, enter the user name of the user you act for.
4. Sign in.

## Rules and behaviour

- **Login as delegate** is offered to users who are a delegate of at least one user, and to system administrators.
- During the session you work as the user you act for, with that user's roles and permissions.
- Timesheets changed during the session keep a record of the delegate who changed them.
- Sign-in fails when the user in **Delegator User Name** does not exist or is inactive, or when you are neither one of that user's delegates nor a system administrator.
- With **Login as delegate** unticked, or **Delegator User Name** empty, you sign in as yourself.

## Configuration

Delegates are assigned in the bulk editing dialog of a list of users:

1. Select the user, or the users, who will be acted for.
2. Open the bulk action.
3. In **Field**, choose **Add Delegate**. In **Value**, choose the user who becomes their delegate.
4. Click **Apply**.

To take a delegate away, choose **Remove Delegate** in **Field** and follow the same steps.

Adding a delegate needs the `UserCreate` role, and removing one needs `UserWrite`.

## Related articles

- [Second Sign-in Step](/docs/administration/users/second-sign-in-step)
- [Password recovery via "Forgot your password" option](/docs/administration/users/forgot-your-password)
