---
id: duplicating-estimates-for-the-next-years-of-a-fee
title: Copy a Client's Fee to the Next Year
description: "See how an account manager renews a client's retainer by asking the AI Assistant to copy this year's Fee, with its estimate, to next year."
sidebar_label: Copy a Fee to the Next Year
sidebar_position: 5
---

import Walkthrough from '@site/src/components/UseCaseWalkthrough';

## Overview

When a client renews its retainer, there is no need to rebuild the Fee and its estimate from scratch. Ask the AI Assistant for this year's Fee and its estimate, then ask it to copy both into a new Fee for next year. The assistant asks what the copy should include and shows the new Fee's name, dates and estimates on a card. Nothing is created until you select Copy.

## What happens

- The new Fee and its estimate are created as **drafts**, dated for the new year, and the estimate gets the new year in its name.
- The copied estimate has **no number yet**. Its value stays the same as this year's.
- This year's Fee and estimate are not changed.
- The assistant tells you what was not copied and gives you a button to open the new retainer.

The agency, client, Fees, estimates, numbers, values and stages in this example are illustrative. The documents you see depend on your access.

<Walkthrough
  subtitle="An example conversation between an account manager and the AI Assistant."
  sidebar={
    <>
      <Walkthrough.CapabilityCard title="From this year's Fee to next year's">
        The assistant copies the Fee and its estimate to the new year in one step, after you review the copy on a card.
      </Walkthrough.CapabilityCard>
      <Walkthrough.ChecklistCard
        items={[
          'Ask for the client’s Fee for this year and check its estimate.',
          'Ask the assistant to copy the Fee and its estimate into a new Fee for next year.',
          'Check the dates and the new name in the assistant’s answer.',
          'Choose what the copy includes: Description, Team or Custom fields, and select Continue.',
          'On the Copy contract card, check the name, dates, inflation and estimates. Select Edit details to change them.',
          'Select Copy and open the new retainer.',
        ]}
      />
      <Walkthrough.PhrasingCard
        items={[
          'Show me the fee we have with Orvella Tea this year and its estimate.',
          'Copy the Orvella Tea Retainer 2026 fee and its estimate into a new 2027 fee.',
          'Copy the fee to January–December 2027 and keep the 2026 fee as it is.',
        ]}
      />
      <Walkthrough.NoteCard
        items={[
          'The new Fee and its estimates are created as drafts. The estimates have no number yet.',
          'Each estimate moves by the same period as the Fee, with its lines, and gets the new year in its name.',
          'The estimate keeps its current inflation rate. If you change Inflation (%) on the card, the sale values are recalculated and sale prices typed by hand are replaced.',
          'Files, the feed, workflow and approval history, monthly line splits and billing conditions are not copied.',
          'If the Fee has more than one estimate, the assistant asks which ones to copy.',
          'If a contract with the new name already exists, the assistant asks whether to use it or choose another name.',
          'If the copy fails, nothing is created, and the assistant tells you why.',
          'Nothing is created until you select Copy. Select Discard to stop.',
        ]}
      />
    </>
  }
>
  <Walkthrough.Message sender="you" name="You">
    <p>Orvella Tea has just renewed its retainer for 2027. Show me the fee we have with them this year and its estimate.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>The approved 2026 retainer for Orvella Tea has a contract fee of <strong>€96,000</strong> excluding tax, covering 1 January–31 December 2026. It has one associated estimate, <strong>Orvella Tea Retainer 2026</strong>, which is <strong>Approved</strong>.</p>
    <Walkthrough.DataTable
      columns={['Estimate number', 'Estimate', 'Currency', 'Value without tax', 'Start date', 'End date', 'Stage']}
      rows={[
        ['2026 - 00118', 'Orvella Tea Retainer 2026', 'EUR', '96,000.00', '01/Jan/2026', '31/Dec/2026', 'Approved'],
      ]}
    />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="You">
    <p>Copy the Orvella Tea Retainer 2026 fee and its estimate into a new 2027 fee (1 January–31 December 2027). Keep the 2026 fee as it is.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>I’ll create a separate draft <strong>Orvella Tea Retainer 2027</strong>, covering 1 January–31 December 2027, with the estimate moved to the same period. The estimate keeps its current inflation rate, and the 2026 fee and estimate will remain unchanged.</p>
    <Walkthrough.Choices
      label="What should the copy include? Choose any"
      options={['Description', 'Team', 'Custom fields']}
    />
    <Walkthrough.Actions items={[{ label: 'Continue', primary: true }]} />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="You">
    <p>I selected Description, Team and Custom fields and selected Continue.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <Walkthrough.ApprovalCard
      title="Copy contract"
      rows={[
        ['Contract', 'Orvella Tea Retainer 2026'],
        ['Name', 'Orvella Tea Retainer 2027'],
        ['Start date', '01/Jan/2027'],
        ['End date', '31/Dec/2027'],
        ['Inflation (%)', 'The estimate’s current rate. Changing it recalculates the sale values; sale prices typed by hand are replaced.'],
        ['Estimates', 'Orvella Tea Retainer 2026 → Orvella Tea Retainer 2027. Each one moves by the same period as the contract, lines included.'],
        ['Copied', 'Each estimate with its lines and details'],
        ['Includes', 'Description, Team, Custom fields'],
      ]}
      actions={[{ label: 'Edit details' }, { label: 'Discard' }, { label: 'Copy', primary: true }]}
    />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="You">
    <p>I reviewed the details and selected Copy.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Created the draft <strong>Orvella Tea Retainer 2027</strong>, covering 1 January–31 December 2027. The 2026 contract remains unchanged.</p>
    <p>The copied estimate is also a draft, with no number yet: <strong>Orvella Tea Retainer 2027</strong>: €96,000, unchanged from 2026.</p>
    <p>Files, feed and workflow/approval history weren’t carried over; estimate billing conditions and monthly line splits also aren’t copied.</p>
    <Walkthrough.ApprovalCard
      title="Orvella Tea Retainer 2027"
      subtitle="Contract · Orvella Tea · Draft"
      rows={[
        ['Start date', '01/Jan/2027'],
        ['End date', '31/Dec/2027'],
        ['Total', '96,000.00 €'],
      ]}
      actions={[]}
    />
    <Walkthrough.ApprovalCard
      title="Orvella Tea Retainer 2027"
      subtitle="Estimate · Orvella Tea · Draft"
      rows={[
        ['Contract', 'Orvella Tea Retainer 2027'],
        ['Start date', '01/Jan/2027'],
        ['End date', '31/Dec/2027'],
        ['Total', '96,000.00 €'],
      ]}
      actions={[]}
    />
    <Walkthrough.Actions items={[{ label: 'Open the 2027 retainer' }]} />
  </Walkthrough.Message>
</Walkthrough>

## Related articles

- [Fees](/docs/product/commercial/fees)
- [Create Estimate](/docs/product/commercial/estimates/create-estimate)
- [Document Agent](/docs/ai/agents/document-agent)
