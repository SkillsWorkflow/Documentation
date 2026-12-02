---
id: ai-set-up
title: Set Up the AI for a Tenant
description: "Turn on the AI Assistant for a tenant: install the Agents & Skills workspace from the Marketplace, install the default agents and skills, switch on Enable AI and Enable chat in Maintenance → Configuration, and check the assistant answers."
sidebar_label: Set Up the AI
sidebar_position: 2
---

Setting up the AI for a tenant means installing the agents and the skills they read, then switching the AI on for the tenant's users. The steps below are for an administrator of the tenant. What users do with the assistant afterwards is in [AI Assistant](/docs/ai/ai-assistant).

## Prerequisites

- Access to **Maintenance**, including **Configuration**, **Marketplace** and the **AI** area.
- The tenant can reach the Skills Workflow Marketplace.

## Install the Agents & Skills workspace

Agents and skills are installed and kept up to date from the **Agents & Skills** workspace.

1. Go to **Maintenance** and search for **Agents & Skills**. If it is listed in the **AI** area, go to the next section.
2. Otherwise, go to **Maintenance → Marketplace** and search for **Agents & Skills**. It is in the **Maintenance** category, **Artificial Intelligence (AI)** module.
3. Install it with **⊕** in **Actions**.

The full procedure is in [Install components from the Marketplace](/docs/administration/system/install-from-marketplace).

<figure>

![img-box-shadow](/img/ai/setup/marketplace-agents-and-skills.png)
<figcaption>Agents & Skills in Maintenance → Marketplace, Maintenance category, Artificial Intelligence (AI) module</figcaption>
</figure>

## Install the agents and skills

Install every agent and skill below. They are the ones Skills Workflow marks as default.

| Agents | Skills |
|---|---|
| Skilio-Supervisor | analytics-query-builder |
| brief-validator | brief-writing |
| brief-writer | date-time |
| data-agent | document-batch |
| document-agent | document-operations |
| estimate-agent | estimate-contract-operations |
| user-admin-agent | user-lifecycle |
| workflow-agent | workflow-operations |
| writing-agent | workspace-suggestions |

1. Go to **Maintenance** and open **Agents & Skills**.
2. Open the **Marketplace** tab on the left. It lists what the Marketplace offers this tenant, with **Installed** or **Not installed** under each name.

   <figure>

   ![img-box-shadow](/img/ai/setup/agents-and-skills-marketplace-tab.png)
   <figcaption>The Marketplace tab of Agents & Skills, with the status of each agent</figcaption>
   </figure>

3. Click the import button (the download arrow under the filters) and choose **Import from Marketplace**.
4. Leave **Include pending versions** off. Select the agents and skills in the table above, then click **Review import**.

   <figure>

   ![img-box-shadow-popup](/img/ai/setup/import-from-marketplace.png)
   <figcaption>Import from Marketplace, with the version in the Marketplace and the version on this tenant</figcaption>
   </figure>

5. Check the review. Nothing has been written yet. Each item shows its status: an item already on the tenant shows **Update** or **Unchanged**, and unchanged items are skipped.
6. Click **Import … item(s)**.

<figure>

![img-box-shadow-popup](/img/ai/setup/review-import-from-marketplace.jpg)
<figcaption>Review import from Marketplace, before anything is written</figcaption>
</figure>

When the import ends, a summary shows each item as created, updated, unchanged, invalid or failed. One failure does not stop the others: import the failed items again.

To install a single item, select it in the list and click **Install vN**.

## Check that no skill is missing

In the **Marketplace** tab, click **Needed**. It lists the skills an installed agent uses that are not on the tenant. It must show **0**. If it does not, install the skills it lists.

## Turn on the AI

1. Go to **Maintenance → Configuration** and open the **System** tab.
2. Expand **System configuration → Artificial Intelligence (AI)**.
3. Click each setting below and turn it on in the panel on the right.

   | Setting | Turn on to |
   |---|---|
   | Enable AI | Allow every AI feature. The others have no effect while it is off. |
   | Enable chat | Show the AI Assistant panel to users. |
   | Enable AI Actions | Show the AI Actions button in rich text editors. See [AI Actions](/docs/ai/ai-actions). |

   Leave **Enable flow logging** off. Turn it on only while Support is diagnosing a problem.

4. Open the **Info** tab and click the save icon on the right of the tab bar.

<figure>

![img-box-shadow](/img/ai/setup/system-configuration-enable-ai.png)
<figcaption>Enable AI in Maintenance → Configuration → System → Artificial Intelligence (AI)</figcaption>
</figure>

Users who already have Skills Workflow open see the change after they reload the page.

## Check that the assistant answers

1. Reload the page.
2. Click the AI Assistant button in the bottom-right corner.
3. Open **Agent and context**, pick **Skilio Supervisor** and send a message.

If the button does not appear, check that **Enable AI** and **Enable chat** are on and saved. If an agent is missing from the list, check that it is installed in **Agents & Skills**.

## Keep the agents and skills up to date

Skills Workflow publishes new versions of the agents and skills in the Marketplace. In the **Marketplace** tab of **Agents & Skills**, **Updates** lists the installed items that have a newer approved version. Install them with **Import from Marketplace**, as above, or one at a time with **Update to vN**.

## Related articles

- [AI Assistant](/docs/ai/ai-assistant)
- [AI Agents](/docs/ai/agents)
- [AI Actions](/docs/ai/ai-actions)
- [Add Your Own Skills, Agents and Tools](/docs/ai/ai-extend)
- [Install components from the Marketplace](/docs/administration/system/install-from-marketplace)
- [Maintenance](/docs/administration/maintenance)
