---
id: closing-periods
title: Closing Periods
description: "A closing period locks a company's time sheets up to a date. See when it takes effect, what it blocks and how to block approvals too."
sidebar_label: Closing Periods
sidebar_position: 7
---

A closing period locks the time sheets of a company up to a date. Close a period once its hours have been reported or invoiced and must no longer change.

## Availability

Closing periods are kept in the **Closing Periods** workspace, a Marketplace component of the **Company** module. If your environment does not have it, [install it from the Marketplace](/docs/administration/system/install-from-marketplace).

## What a closing period holds

Each closing period belongs to one company and has a date and a tolerance.

| Value | Meaning |
|---|---|
| Company | The company whose time sheets are locked. Mandatory. |
| Date | The last day that is locked. Mandatory. |
| Tolerance | Number of days after the date during which the period is still open. A new closing period starts with 1. |

## Rules and behaviour

- A closing period takes effect when its date plus the tolerance is before today. A hypothetical period dated 31 March with a tolerance of 2 locks the time sheets from 3 April.
- The lock date of a company is the date of its most recent closing period in effect. A company with no closing period in effect is locked up to its **Time Sheet Locked Until** date.
- In **Time Sheets**, every day on or before the lock date is blocked for the users of that company.
- A week whose last day is on or before the lock date cannot be sent for approval.
- Planned hours periods of a project end on the closing period dates of its company. After the last closing period they follow the calendar month.
- Closing periods do not lock leaves. Leaves are locked up to the company's **Close Leaves Period** date.

## Configuration

### Block approvals on closed periods

By default a closing period blocks the hours, not the approval. To block approvals as well:

1. Go to **Maintenance → Companies** and open the company.
2. Open the **Timesheets And Leaves** tab.
3. Turn on **Block approvals on closed periods** and save.

<figure>

![img-box-shadow](/img/timesheets/closing-periods-company-setting-placeholder.svg)
<figcaption>Company form, Timesheets And Leaves tab, with Block approvals on closed periods turned on</figcaption>
</figure>

With the setting on, approving or rejecting a time sheet dated on or before the lock date fails with the message "Cannot change a Timesheet status of a blocked day."

**Time Sheet Locked Until** and **Close Leaves Period** are on the same tab.

## Related articles

- [Filling in Time Sheets](/docs/product/time/timesheets/filling-time-sheets)
- [Approving Time Sheets](/docs/product/time/timesheets/approving-time-sheets)
- [Install from the Marketplace](/docs/administration/system/install-from-marketplace)
- [Maintenance](/docs/administration/maintenance)
