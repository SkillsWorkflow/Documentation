---
id: finding-who-has-overdue-hours
title: Find Who Is Blocked for Missing Hours
description: "See how a project manager asks the AI Assistant who on the team is blocked for missing hours and how many hours each person is missing, who will be blocked in the next few days, which projects and jobs are affected, and where to follow it every week."
sidebar_label: Find Who Has Overdue Hours
sidebar_position: 10
---

import Walkthrough from '@site/src/components/UseCaseWalkthrough';

## Overview

Ask the AI Assistant, in your own words, who on your team is blocked for missing hours. Ask for their missing hours in the same question, and it answers with a table. You can then ask who will be blocked in the next few days if they do not record their time, which projects and jobs the blocked people were planned on, and where to follow the situation every week.

The agency, people and hours in this example are illustrative. The people you see depend on your access and on the data your agency makes available to the assistant.

<Walkthrough
  subtitle="An example conversation between a project manager and the AI Assistant."
  sidebar={
    <>
      <Walkthrough.CapabilityCard title="From missing hours to action">
        The assistant shows who is already blocked for missing hours and who is about to be, so you can follow up before the month closes and before work stops.
      </Walkthrough.CapabilityCard>
      <Walkthrough.ChecklistCard
        items={[
          'Ask who on your team is blocked, with their missing hours.',
          'Check How I read your question to see who was included and which period was used.',
          'Ask who will be blocked in the next few days and follow up with them.',
          'Ask which projects and jobs the blocked people were planned on, with planned and recorded hours.',
          'Use the Missing Time Sheet and Approvals workspace to follow it every week.',
        ]}
      />
      <Walkthrough.PhrasingCard
        items={[
          'Who on my team is blocked because of missing hours? Can you tell me their missing hours in a table?',
          'Who will be blocked in the next few days?',
          'Which of my projects and jobs are affected? Show the jobs the blocked people were planned on in November, with planned and recorded hours.',
        ]}
      />
      <Walkthrough.NoteCard
        items={[
          'A person blocked for missing hours cannot work in the platform until they record the missing hours.',
          'The days until block are updated once a day.',
          'Missing hours are each person’s total shortfall across all clients, not only the account you asked about. A block can also come from missing hours in earlier months.',
          'Missing hours are not linked to any job until they are recorded. The assistant compares planned and recorded time to show which jobs are likely affected.',
          'Until the missing hours are recorded, those jobs show less time than was worked, and their contract burn reads low.',
          'Only people who are required to fill in timesheets are included.',
        ]}
      />
    </>
  }
>
  <Walkthrough.Message sender="you" name="You">
    <p>I am closing the month on the Northwind Coffee account. Who on my team is blocked because of missing hours? Can you tell me their missing hours in a table?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p><strong>Two people on your planning team who work on Northwind Coffee are currently blocked.</strong> Their missing hours for <strong>1–30 November 2026</strong> are:</p>
    <Walkthrough.DataTable
      columns={['Users', 'Department', 'Typology group', 'Expected hours', 'Logged hours', 'Missing hours']}
      rows={[
        [<Walkthrough.User name="Anna Smith" avatar="/img/ai/avatars/anna-smith.svg" />, 'Account Management', 'Account Director', '168', '144', '24'],
        [<Walkthrough.User name="David Brown" avatar="/img/ai/avatars/david-brown.svg" />, 'Digital', 'Digital Producer', '168', '152', '16'],
      ]}
    />
    <p>These are their <strong>overall timesheet shortfalls</strong>, counting logged hours across all accounts, not hours owed to Northwind Coffee only. Their current blocks may also involve missing time from earlier periods.</p>
    <p>You can follow missing hours and blocks, including earlier periods, in the workspace below.</p>
    <Walkthrough.Source label="Time sheets · 2 rows" />
    <Walkthrough.WorkspaceCard title="Missing Time Sheet and Approvals" subtitle="Workspace · Menu" actionLabel="Open" />
    <p><strong>How I read your question</strong></p>
    <ul>
      <li>Included: active, plannable members of your planning team assigned to Northwind Coffee, required to submit timesheets and blocked as of 2 December 2026.</li>
      <li>Assumed: “closing the month” means November 2026. “My team” means the people you are planning responsible for.</li>
      <li>Calculation: expected hours account for working schedules, holidays and approved leave. Logged hours include every approval status from 1 to 30 November.</li>
    </ul>
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="You">
    <p>And who will be blocked in the next few days if they don’t record their time?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p><strong><Walkthrough.User name="Mark Evans" avatar="/img/ai/avatars/mark-evans.svg" /> has 3 days left before being blocked</strong> if the missing time is not recorded. No one else on your Northwind Coffee planning team has a countdown of three days or less.</p>
    <Walkthrough.DataTable
      columns={['Users', 'Department', 'Typology group', 'Status']}
      rows={[
        [<Walkthrough.User name="Mark Evans" avatar="/img/ai/avatars/mark-evans.svg" />, 'Account Management', 'Account Manager', '3 days left'],
      ]}
    />
    <Walkthrough.Source label="Users · 1 rows" />
    <p><strong>How I read your question</strong></p>
    <ul>
      <li>Included: the same active, plannable Northwind Coffee members of your planning team who must submit timesheets and are not blocked yet.</li>
      <li>Assumed: “the next few days” means a countdown of three days or less, including anyone already due.</li>
      <li>Used each person’s current blocking countdown. It can reflect missing time from earlier periods, not only November.</li>
    </ul>
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="You">
    <p>Which of my projects and jobs are affected? Show the jobs the blocked people were planned on in November, with planned and recorded hours.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>For November, <strong>one Northwind Coffee project has jobs with planned hours for the blocked people</strong>: <Walkthrough.Doc type="project" name="NWC0012 Northwind Christmas 2026" />. <Walkthrough.User name="Anna Smith" avatar="/img/ai/avatars/anna-smith.svg" /> had <strong>24 hours planned and none recorded</strong> on the Campaign Website job.</p>
    <Walkthrough.DataTable
      columns={['Job', 'Blocked person', 'Planned hours', 'Recorded hours']}
      rows={[
        [<Walkthrough.Doc type="job" name="NWC0012DIGI003 Campaign Website" />, <Walkthrough.User name="Anna Smith" avatar="/img/ai/avatars/anna-smith.svg" />, '24', '0'],
        [<Walkthrough.Doc type="job" name="NWC0012CRE005 Social Media Calendar" />, <Walkthrough.User name="David Brown" avatar="/img/ai/avatars/david-brown.svg" />, '20', '4'],
      ]}
    />
    <p>This identifies work exposed to the blocks. It does not establish that either job is delayed.</p>
    <Walkthrough.Source label="Time sheets · 2 rows" />
    <p><strong>How I read your question</strong></p>
    <ul>
      <li>Included: Northwind Coffee job bookings from 1 to 30 November 2026 for Anna Smith and David Brown, the two blocked people on your planning team.</li>
      <li>Compared: each person’s planned hours with their recorded hours on the same jobs and dates, counting every approval status. No matching recorded entries means zero hours.</li>
      <li>Assumed: “my projects and jobs” means the Northwind Coffee work booked to those blocked people, not only documents where you hold a team role. Mark Evans was excluded because they are not blocked yet.</li>
    </ul>
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="You">
    <p>Where can I follow this every week without asking?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Use the workspace card below for your weekly timesheet check. Choose the week’s date range and your company or division to review:</p>
    <ul>
      <li>Missing hours and days per person, accounting for leave and public holidays.</li>
      <li>Who is currently blocked, plus the history of blocks and unblocks.</li>
      <li>Managers and approvers for follow-up.</li>
    </ul>
    <p>It covers timesheet compliance across accounts, not the job-by-job comparison of planned and recorded hours for Northwind Coffee.</p>
    <Walkthrough.WorkspaceCard title="Missing Time Sheet and Approvals" subtitle="Workspace · Menu" actionLabel="Open" />
    <p><strong>How I read your question</strong></p>
    <ul>
      <li>Assumed: you want a reusable weekly view of the missing hours and blocks from this conversation.</li>
      <li>Selected an existing workspace for timesheet compliance. It does not show the blocking countdown or a planned-versus-recorded comparison by client.</li>
    </ul>
  </Walkthrough.Message>
</Walkthrough>

## Related articles

- [Missing Time Hours and Approvals Workspace](/docs/product/dashboards-and-reporting/timesheet-approvals-dashboard)
- [Filling in Time Sheets](/docs/product/time/timesheets/filling-time-sheets)
- [Check Contracted Hours and Team Capacity](/docs/ai/use-cases/resource-management/comparing-contracted-and-available-hours)
- [AI Assistant](/docs/ai/ai-assistant)
