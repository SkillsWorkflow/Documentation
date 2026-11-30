---
id: finding-the-best-client-dashboard-or-portal
title: Find the Best Workspace to Show a Client
description: "See how an account manager asks the AI Assistant which workspace to use with a client, to show contract burn, check the team’s time and walk through the status of their jobs."
sidebar_label: Find the Best Client Workspace
sidebar_position: 3
---

import Walkthrough from '@site/src/components/UseCaseWalkthrough';

## Overview

Tell the AI Assistant what a client wants to follow, such as how their projects are going or how much of the contract they have used. The assistant matches the request to the workspaces in your agency, explains what each one shows and gives you a card to open it. It also warns you when a workspace shows information you may not want a client to see, such as cost and income.

The agency, client and workspaces in this example are illustrative. The assistant recommends from the workspaces available in your agency, using their names and descriptions, so the workspaces you see will differ.

<Walkthrough
  subtitle="An example conversation between an account manager and the AI Assistant."
  sidebar={
    <>
      <Walkthrough.CapabilityCard title="From the client’s question to the right workspace">
        The assistant points you to the workspace that answers what the client wants to know, and warns you about the ones that should stay internal.
      </Walkthrough.CapabilityCard>
      <Walkthrough.ChecklistCard
        items={[
          'Say what the client wants to follow.',
          'Read which workspace the assistant recommends and what it shows.',
          'Ask whether it is safe to share with the client.',
          'Ask for the workspace that fits each part of your meeting preparation.',
          'Open a workspace from its card.',
        ]}
      />
      <Walkthrough.PhrasingCard
        items={[
          'Which workspace should I use to show Orvella Tea their contract burn?',
          'Is it safe to share this workspace with the client?',
          'Where can I see how much of the team’s time goes into their projects?',
          'Which workspace can I use to walk them through their jobs?',
        ]}
      />
      <Walkthrough.NoteCard
        items={[
          'The assistant recommends from the workspaces your agency has and what their descriptions say. Clear workspace descriptions lead to better recommendations.',
          'Workspaces open inside Skills Workflow. Check what a workspace shows before you present it to a client.',
          'Views with cost, income or margins are meant for the agency. The assistant tells you when a workspace includes them.',
          'When no workspace shows only what you need, the assistant says so instead of suggesting one that does not fit.',
        ]}
      />
    </>
  }
>
  <Walkthrough.Message sender="you" name="You">
    <p>Orvella Tea wants to see how their projects are going and how much of the contract they have used. Which workspace should I use to show them?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Use <strong>Client Resourcing</strong> to show Orvella Tea how their projects are progressing against the contracted time, cost and income, including how much has been planned and logged and the burn percentage. You can open it from the card below.</p>
    <Walkthrough.WorkspaceCard title="Client Resourcing" subtitle="Workspace · Menu" actionLabel="Open" />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="You">
    <p>It shows cost and income too. Is it safe to share with the client, or is there a workspace that shows only the time burn?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>I wouldn’t share <strong>Client Resourcing</strong> as it is: it can show cost and income as well as the contract burn. I didn’t find a workspace described as showing only the time burn. The <strong>Team Allocation</strong> workspace also includes cost and income.</p>
    <p>For a client presentation, prepare a time-only summary separately, or check which fields are visible and who can access the workspace before you share it.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="You">
    <p>OK. Before the meeting, I want to check how much of the team’s time is going into their projects. Which workspace should I use for that?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p><strong>Team Allocation</strong> is a good fit to review how the team’s time is spread across projects: it compares contracted, planned and actual time, broken down by department, role group and person. You can open it from the card below.</p>
    <p><strong>Suggested workspaces</strong></p>
    <Walkthrough.WorkspaceCard title="Team Allocation" subtitle="Workspace · Menu" actionLabel="Open" />
    <Walkthrough.WorkspaceCard title="Monthly Client Burn" subtitle="Workspace · Menu" actionLabel="Open" />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="You">
    <p>And in the meeting itself, which workspace can I use to walk them through the status of their jobs?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Use the <strong>Kanban</strong> workspace to walk them through their active jobs by workflow stage, with the board filtered to Orvella Tea. Note that it hides draft, cancelled and completed jobs. The card below opens it.</p>
    <p><strong>Suggested workspaces</strong></p>
    <Walkthrough.WorkspaceCard title="Kanban" subtitle="Workspace · Menu" actionLabel="Open" />
    <Walkthrough.WorkspaceCard title="Global Planning" subtitle="Workspace · Menu" actionLabel="Open" />
  </Walkthrough.Message>
</Walkthrough>

## Related articles

- [Client Workspace](/docs/product/dashboards-and-reporting/client-dashboard)
- [Give a Client an Online Project Status Portal](/docs/ai/use-cases/client-dashboards-and-forms/providing-clients-with-an-online-project-status-portal)
- [AI Assistant](/docs/ai/ai-assistant)
