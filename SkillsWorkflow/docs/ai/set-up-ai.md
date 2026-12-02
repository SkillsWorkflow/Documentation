---
id: ai-set-up
title: Set Up the AI for a Tenant
description: "Four steps to turn on the AI Assistant for a tenant: install the Agents & Skills workspace, install the agents and skills, turn on Enable AI and Enable chat, and check the assistant answers."
sidebar_label: Set Up the AI
sidebar_position: 2
---

Follow these four steps, in this order, to turn on the AI Assistant for your tenant. You need access to **Maintenance**.

## 1. Install the Agents & Skills workspace

1. Go to **Maintenance** and type **Agents & Skills** in the search box.
2. If **Agents & Skills** appears, it is already installed. Go to step 2.
3. If it does not appear, go to **Maintenance → Marketplace**, search for **Agents & Skills** and click **⊕** in **Actions** to install it.

<figure>

![img-box-shadow](/img/ai/setup/marketplace-agents-and-skills.png)
<figcaption>Agents & Skills in Maintenance → Marketplace</figcaption>
</figure>

## 2. Install the agents and skills

1. Go to **Maintenance** and open **Agents & Skills**.
2. On the left, click the **Marketplace** tab.

   <figure>

   ![img-box-shadow](/img/ai/setup/agents-and-skills-marketplace-tab.png)
   <figcaption>The Marketplace tab, on the left of Agents & Skills</figcaption>
   </figure>

3. Click the download arrow under the filters and choose **Import from Marketplace**.
4. Tick every item in this list. Leave **Include pending versions** unticked.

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

   <figure>

   ![img-box-shadow-popup](/img/ai/setup/import-from-marketplace.png)
   <figcaption>Import from Marketplace: tick the items in the list</figcaption>
   </figure>

5. Click **Review import**.
6. Click **Import … item(s)** and wait for the result.

<figure>

![img-box-shadow-popup](/img/ai/setup/review-import-from-marketplace.jpg)
<figcaption>The review. Click Import … item(s) to install.</figcaption>
</figure>

## 3. Turn on the AI

Two settings must be on. **Enable AI** alone is not enough: without **Enable chat**, the assistant does not appear.

1. Go to **Maintenance → Configuration** and click the **System** tab.
2. Open **System configuration**, then **Artificial Intelligence (AI)**.
3. Click **Enable AI** and turn it on in the panel on the right.
4. Click **Enable chat** and turn it on in the panel on the right.
5. Click the **Info** tab, then the save icon on the right of the tab bar.

<figure>

![img-box-shadow](/img/ai/setup/system-configuration-enable-ai.png)
<figcaption>Enable AI turned on, in the panel on the right</figcaption>
</figure>

| Setting | Turn on? |
|---|---|
| Enable AI | **Yes, required** |
| Enable chat | **Yes, required** |
| Enable AI Actions | Optional. Adds the AI Actions button to text editors. See [AI Actions](/docs/ai/ai-actions). |
| Enable flow logging | No. Only when Support asks for it. |

## 4. Check that it works

1. Reload the page.
2. Click the AI Assistant button in the bottom-right corner.
3. Type a message and send it. The assistant answers.

Other users see the assistant after they reload the page.

## If something does not work

- **The AI Assistant button does not appear.** Check that **Enable AI** and **Enable chat** are both on, that you saved on the **Info** tab, and reload the page.
- **The Marketplace tab is empty.** Reload the page. If it is still empty, contact Support.
- **An agent is missing from the assistant.** Repeat step 2 and tick that agent.
- **An item failed in the import.** Repeat step 2 for that item.

## Keep the agents and skills up to date

New versions are published in the Marketplace. In **Agents & Skills**, on the **Marketplace** tab, click **Updates** to see them, then install them as in step 2.

## Related articles

- [AI Assistant](/docs/ai/ai-assistant)
- [AI Agents](/docs/ai/agents)
- [AI Actions](/docs/ai/ai-actions)
- [Install components from the Marketplace](/docs/administration/system/install-from-marketplace)
