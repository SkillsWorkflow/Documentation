---
id: attendance
title: Attendance
description: "Compare the hours on your time sheet with your attendance, adjust an entry or exit record and see what a week needs before approval."
sidebar_label: Attendance
sidebar_position: 8
---

Attendance shows, for each day of your time sheet, the hours you were present according to your entry and exit records. A week can only be sent for approval when the hours you logged match them.

## Availability

Attendance is a company setting. It is off by default. See [Configuration](#configuration).

## How to use

### Check your attendance against your hours

1. Go to **Time Sheets**.
2. Look at the total row at the bottom of the grid. Under the total of each day, a second value shows the attendance time of that day.

The attendance time is green when it equals the hours logged on that day and red when it does not.

Hover over a day's total to see the actual entry and exit times. When a record was adjusted, the tooltip also shows the adjusted times and the motive.

### Adjust an attendance record

1. In the total row, click the day you want to adjust. The attendance of that day opens in a popup.
2. In the row of the entry or the exit, change **Adjusted Time**. **Adjusted Date** accepts the attendance day or the day after.
3. Fill in **Motive**.
4. Set **Break** to the pause to deduct from the day.
5. Click **OK**.

<figure>

![img-box-shadow-popup](/img/timesheets/attendance-popup-placeholder.svg)
<figcaption>Time Sheets grid with the attendance popup of one day open</figcaption>
</figure>

The popup has one row for each record:

| Column | Shows |
|---|---|
| **Type** | **Entry** or **Exit** |
| **Date** and **Time** | When the record was made. Read-only. |
| Checkbox | Marks the adjustment as offset |
| **Offset Value** | Offset time used by the record. Editable only when the checkbox is ticked. |
| **Adjusted Date** and **Adjusted Time** | The corrected moment |
| **Difference** | Time between the record and its adjusted moment |
| **Motive** | Reason for the adjustment |

Below the grid, **Total Time** is the attendance time of the day, **Offset Balance** is the offset you still have, and **Break** is the pause.

### Use offset

Tick the checkbox of a record to cover its adjustment with offset. **Offset Value** takes the difference between **Time** and **Adjusted Time**, and **Offset Balance** drops by the same amount. Type another **Offset Value** to use a different amount. Untick the checkbox to return the time to the balance.

## Rules and behaviour

- **Total Time** is the attendance hours minus the **Break**. It is the value shown in the total row of the grid.
- The break cannot exceed the worked hours, and the total cannot exceed 23:59.
- The adjusted exit must be after the adjusted entry.
- Records cannot be added or deleted in the popup.
- A week can be sent for approval only when, on each of its seven days, the hours logged equal the **Total Time** of that day. A day with hours and no attendance does not match.

## Configuration

1. Go to **Maintenance → Companies** and open the company.
2. Open the **Timesheets And Leaves** tab.
3. Turn on **Attendance** and save.

Users of a company with **Attendance** turned on get an **Attendance** group on their user form.

## Related articles

- [Filling in Time Sheets](/docs/product/time/timesheets/filling-time-sheets)
- [Approving Time Sheets](/docs/product/time/timesheets/approving-time-sheets)
- [Closing Periods](/docs/product/time/timesheets/closing-periods)
- [Maintenance](/docs/administration/maintenance)
