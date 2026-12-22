---
id: bamboo
title: 'BambooHR'
description: "BambooHR is where the agency's people and their time off are managed."
sidebar_label: BambooHR
unlisted: true
---

:::caution Two of the three schedulers are delivered switched off
Only `BambooHR - Daily Employee Update` is delivered with its scheduler switched on. Until the schedulers of `BambooHR - Daily Create Employee` and `BambooHr - Leaves Update` are switched on, new employees are not created automatically and leave is not synced on its own schedule.
:::

### Description

BambooHR is where the agency's people and their time off are managed. This integration keeps Skills Workflow aligned with it on two fronts:

- **People** — employees created in BambooHR become users in Skills Workflow.
- **Time off** — leave requested and approved in BambooHR appears as leave in Skills Workflow.

The second one is what makes the difference day to day. Resourcing, scheduling, FTE and timesheets all depend on knowing who is actually available; if leave only lives in BambooHR, every one of those views is wrong. This integration means people book their holiday once, in HR, and the whole platform knows about it.

---

### Data Exchange Technology

The integration is delivered as three separate **Marketplace automations**, each on its own daily schedule. The integration polls BambooHR; it does not use webhooks.

| Automation | Role | Scheduler (as delivered) |
| --- | --- | --- |
| BambooHR - Daily Create Employee | Employees inserted in BambooHR → created as Users | **Disabled** |
| BambooHR - Daily Employee Update | Employees updated in BambooHR since yesterday → matching User fields updated | **Active** |
| BambooHr - Leaves Update | Time-off requests for the company's close-vacations period → leave created/updated/deleted in Skills Workflow | **Disabled** |

The two employee automations ask BambooHR which employees were inserted or updated, then read each employee's full record and apply it. A run that is late or picks up the same employee twice still leaves Skills Workflow correct.

---

### Data Exchange (To Skills Workflow)

**Employees**

New employees in BambooHR are created as Users in Skills Workflow:

| Field | Source |
| --- | --- |
| User | The BambooHR ID, stored in **BambooId** |
| UserName | The user's e-mail from BambooHR |
| Name | The user's full name |
| Typology | Created if it does not exist |
| Typology Group | Created if it does not exist |
| Department | The BambooHR ID, stored in **BambooId** on the department |
| Responsible | The user's supervisor in BambooHR |
| Required Hours | The working hours held in BambooHR |
| E-mail | The user's e-mail |
| Hire Date | The user's hire date |

**Time off**

For each employee, the automation reads their time-off requests from BambooHR across **every** status — approved, denied, requested, superseded and cancelled — and reflects them in Skills Workflow:

- A request that does not yet exist in Skills Workflow is created as leave and sent for approval.
- The leave is then approved or rejected so that its state matches the decision recorded in BambooHR.

Reading all statuses, rather than only approved ones, is what allows a holiday that was later cancelled or denied in BambooHR to be corrected in Skills Workflow instead of being left blocking the calendar.

Leave is matched per employee and per day, so re-running the automation does not create duplicates.

---

### Where This Data Is Used

- **User data** appears in the User Profile, and in Resourcing and Contracted Time.
- **Absence data** appears in approvals and scheduling.
- **FTE and Timesheets** use both.

---

### What the Agency Needs to Provide

- A BambooHR account with API access, the company domain, and an API key. All three automations read the domain and the key from a Skills Workflow configuration key.
- Confirmation of which Skills Workflow leave types the BambooHR time-off types map onto.

---

### Package Contents

To enable this integration, install the package from the Marketplace. It contains three automations (`BambooHR - Daily Create Employee`, `BambooHR - Daily Employee Update`, `BambooHr - Leaves Update`) and 8 supporting named queries (`BambooHr-GetSkillsInformation`, `BambooHr-GerUserByExternalId`, `BambooHr-UserExists`, `BambooHr-GetSupervisorByExternalId`, `BambooHr-GetsupervisorByEmail`, `BambooHr-GetUserLeaveInformation`, `BambooHr-GetUserLeavesForYear`, `BambooHr-GetCompanyCloseVacationsPeriod`).

---

### Security

- All three automations call BambooHR outbound, on a schedule. The integration uses no public or inbound endpoint and no shared key.
- All data is encrypted in transit and at rest.
- PII, and therefore GDPR compliance for the source data, remains controlled by BambooHR.
- The BambooHR API key is stored in Skills Workflow as a configuration key, not inside the automation.

---

### Good to Know

- Users and leave are matched by the BambooHR ID. It should not be edited manually.
- The integration is one-way. Leave approved in Skills Workflow does not create a request in BambooHR — HR remains the place where time off is booked.
- Leave is read for the six months that start on the company's close-vacations period date. Leave outside that window is not loaded.
