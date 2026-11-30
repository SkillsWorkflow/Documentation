---
id: identifying-project-delays
title: Check the Delayed Projects That Need Your Attention
description: "See how a project manager asks the AI Assistant which of their projects are running late, finds the overdue tasks still open and closes one that was already delivered."
sidebar_label: Check Delayed Projects
sidebar_position: 3
---

import Walkthrough from '@site/src/components/UseCaseWalkthrough';

## Overview

Ask the AI Assistant, in your own words, which of your projects are running late and what is still open. It finds the delayed projects where you are on the team, lists their tasks with the people working on them, and confirms that it has not changed anything. A follow-up question focuses the answer on the overdue tasks. When you tell the assistant the work was already delivered and ask whether the tasks can be closed, it checks the stages each task can move to, prepares the change it can make and explains the one it cannot. Nothing moves until you approve.

The agency, client, project, task numbers, people and stages in this example are illustrative. The projects and tasks you see depend on the teams you are part of, and the stages a task can move to depend on its workflow.

<Walkthrough
  subtitle="An example conversation between a project manager and the AI Assistant."
  sidebar={
    <>
      <Walkthrough.CapabilityCard title="Delays that need you">
        The assistant finds the delayed projects on your teams and the tasks still open in them, narrows the list with each follow-up question, and moves a task to its next stage once you approve.
      </Walkthrough.CapabilityCard>
      <Walkthrough.ChecklistCard
        items={[
          'Ask which of your projects are running late and what is still open.',
          'Check How I read your question to see what was included and assumed.',
          'Ask for more detail on the overdue tasks.',
          'Say the work was delivered and ask whether the tasks can be closed.',
          'Review the stage change and select Approve.',
        ]}
      />
      <Walkthrough.PhrasingCard
        items={[
          'Which of my projects are running late?',
          'Which of these tasks are overdue?',
          'Who is responsible for the open tasks?',
          'These were delivered months ago. Can we close them?',
        ]}
      />
      <Walkthrough.NoteCard
        items={[
          'Follow-up questions build on the previous answer.',
          'Looking up projects and tasks does not change them, and the assistant confirms this in its answer.',
          'A task can only move to the stages its workflow allows from its current stage. When a task cannot be closed directly, the assistant tells you which stage comes next.',
          'The assistant asks for your approval before it moves a task to another stage. Select Discard to leave the task as it is.',
        ]}
      />
    </>
  }
>
  <Walkthrough.Message sender="you" name="You">
    <p>Which of my projects are running late? I want to wrap up anything overdue and see which tasks are still open.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>One of your projects is behind schedule: <strong>Summer Refresh</strong> for Brisa Drinks. It has <strong>2 open tasks, both overdue</strong>: one is waiting for approval and the other is still in progress. The remaining seven tasks are already Done.</p>
    <p>You are the executor on both open tasks, and John is working with you on the one in progress. Neither task has a responsible person assigned. I haven’t completed or changed anything.</p>
    <p><strong>How I read your question</strong></p>
    <ul>
      <li>Included: every project where you are on the team and that is flagged as delayed, not only the project open on your screen.</li>
      <li>Assumed: “open tasks” means unfinished jobs in those delayed projects. I checked every job and treated Done as finished.</li>
      <li>Shown: projects and tasks by earliest end date, with the finished tasks included for context.</li>
    </ul>
    <Walkthrough.DataTable
      columns={['Job Number', 'Job', 'Stage', 'End date', 'Executor']}
      rows={[
        ['2025 / 00001', 'Client Brief – Summer Refresh', 'To Approve', '04/07/2025', 'You'],
        ['2025 / 00002', 'Audience Research – Summer Refresh', 'In Progress', '09/07/2025', 'You, John'],
        ['2025 / 00003', 'Creative Concept – Summer Refresh', 'Done', '16/07/2025', 'Hannah'],
        ['2025 / 00004', 'Copywriting – Summer Refresh', 'Done', '22/07/2025', 'Alicia'],
        ['2025 / 00005', 'Key Visual – Summer Refresh', 'Done', '23/07/2025', 'Alicia'],
      ]}
    />
    <Walkthrough.Source label="Jobs · 9 rows" />
    <Walkthrough.Choices
      options={['Which of these tasks are overdue?', 'Who is responsible for the open tasks?']}
    />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="You">
    <p>Tell me more about the two overdue tasks.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>These are the two overdue tasks in Summer Refresh:</p>
    <ul>
      <li><strong>2025 / 00001 – Client Brief – Summer Refresh</strong> has been waiting for approval (To Approve) since it was due on 4 July 2025.</li>
      <li><strong>2025 / 00002 – Audience Research – Summer Refresh</strong> is still in progress (In Progress); it was due on 9 July 2025.</li>
    </ul>
    <p>I haven’t changed either of them.</p>
    <p><strong>How I read your question</strong></p>
    <ul>
      <li>Included: the two unfinished jobs I had already found overdue in your delayed project, Summer Refresh.</li>
      <li>I used the earlier results, so no new search was run and nothing was changed.</li>
    </ul>
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="You">
    <p>Both of these were delivered months ago. Can we close them?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p><strong>Client Brief – Summer Refresh</strong> can go straight to <strong>Done</strong>, so I’ve prepared that change for your approval.</p>
    <p><strong>Audience Research – Summer Refresh</strong> can’t be closed directly: from In Progress, its only available next stage is <strong>To Approve</strong>.</p>
    <Walkthrough.ApprovalCard
      title='Move this job to "Done"'
      subtitle="2025 / 00001 · Client Brief – Summer Refresh"
      rows={[['Target stage', 'Done']]}
      actions={[{ label: 'Discard' }, { label: 'Approve', primary: true }]}
    />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="You">
    <p>I reviewed the stage change and selected Approve.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <Walkthrough.CreatedJobCard
      label="Updated Job"
      title="Client Brief – Summer Refresh"
      number="2025 / 00001"
      rows={[
        ['Stage', 'Done'],
        ['Client', 'Brisa Drinks'],
        ['Project', 'Summer Refresh'],
        ['Department', 'Client Services'],
        ['Job type', 'Client Brief'],
        ['Priority', 'Low'],
      ]}
      actions={['Add people', 'Update the brief']}
    />
    <p>Client Brief – Summer Refresh is now Done.</p>
  </Walkthrough.Message>
</Walkthrough>

## Related articles

- [See the Jobs You're Working On](/docs/ai/use-cases/projects-and-jobs/finding-pending-tasks-and-actions)
- [AI Assistant](/docs/ai/ai-assistant)
