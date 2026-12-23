---
id: create-estimate
title: Create estimate
description: "Estimates can either be linked to Fees or created directly under a Company, Leads, or Activity."
sidebar_label: Create estimate
sidebar_position: 6
unlisted: true
---

Estimates can either be linked to Fees or created directly under a Company, Leads, or Activity.

Should you wish to create an estimate associated with a specific Fee, please check our lesson 3 under the contracts section.

To generate an estimate under a Company or Activity you should navigate onto the document you wish to generate the estimate, press on the option +, and choose "estimate"

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-1.png)

<figcaption>The + menu on a project, with the Job and Estimate options</figcaption>
</figure>

Fill in the following fields:

- **Department** - The system will suggest the user department by default, but you can select other planable departments and set up different workflows if needed.
- **Estimate Type** - You can have several estimate types which will allow different configurations such as workflows, pull-out reports, etc.
- Click on the check mark to submit the post. The system will show a popup message with the confirmation that the estimate was successfully created.

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-2.png)

<figcaption>Estimate creation popup with the Title, Department, Type, Start Date and End Date fields</figcaption>
</figure>

On the Info tab, you can fill in the following fields:

- **Payment Condition** - It can be inherited from the Client or manually chosen.
- **Currency** - It can be inherited from the default currency defined in the Company or manually chosen.
- **Rate Card** and **Rate Card Column** - It can be inherited from the Client or manually picked.
- **Overheads** and **Margins** - Defined manually for each Estimate (optional).

## Create Quotes

To start building your Estimate details navigate to the Quotes tab where you will find 4 different sections:

- **Deliverables** - these are the services sold to the client (each line can represent actual deliverables, i.e. projects/jobs; a monthly fee, or any other structure you want to use for breaking down your Estimate).
- **Third Party Costs** - this is the first component of the estimate. These relate to external suppliers.
- **Expenses** - this is the second component of the estimate. Transportation, meals, hotel, are just some examples of expenses that can be estimated here.
- **Resources** - this is the final component of the estimate. Represents internal resources/man-hours being scoped for.

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-3.png)

<figcaption>Quotes tab with the Deliverables, Third Party, Expenses and Resources sections</figcaption>
</figure>

To create new Quotes you should:

1. Press on "+" to create a deliverable to estimate.
2. Each deliverable can represent a month in the retainer fee; a service, etc.

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-4.png)

<figcaption>New deliverable line with the Service dropdown open</figcaption>
</figure>

3. For each Deliverable you should include:

- **Description** - Fill in a name that describes what you are selling to the Client.
- **Service** - Choose the type of service you are Quoting.
- **Tax**- Can come directly from the Client or be manually entered.

### Quoting Third Party

To start quoting the Third Party, click on the word Third Party and the section will open up.

1. Select the deliverable you want to quote for from the dropdown.
2. Press on "+" to add Estimate Details.
3. The description, and service will be inhered from the deliverable line.
4. Select the supplier (external costs), supplier payment conditions.
5. Unit cost, and quantity cost (#).
6. Fill in the % Fee, or value to get your sell value.
7. Click on the Save icon.
8. Repeat the process if you need to add several external costs.

:::note
Please note that you can have several external costs under one client line. It will depend on how you want to show the estimate details to clients.
:::

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-5.png)

<figcaption>Third Party section with a quoted line under the selected deliverable</figcaption>
</figure>

### Quoting Expenses

To start quoting expenses, click on the "Expense" word and the section will open up.

1. Select the deliverable you want to quote for from the dropdown.
2. Press on "+" to add Estimate Details.
3. Select the expense type you need to quote (eg. Meals, Hotel).
4. Fill in the unit cost and quantity #.
5. Click on the Save icon.
6. Repeat the process if you need to add several expenses.

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-6.png)

<figcaption>Expenses section with an expense line under the selected deliverable</figcaption>
</figure>

### Quoting Resources

To start quoting the resources, click on the "Resources" word and the section will open up.

1. Select the deliverable you want to quote for from the dropdown.
2. Press on "+" to add Estimate Details or add multiple Typologies at once by clicking on the button Typologies icon.
3. You can scope based on typologies (i.e. titles) and/or specific Users.

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-7.png)

<figcaption>Resources section with the Typologies button</figcaption>
</figure>

For each Typology you will have to fill in the following required fields:

- **Table Rate** - Inherited automatically from the Table Rate chosen before on the Info tab.
- **Unit Cost** - Automatically the same as the table rate, but could be manually changed. Used only if you want to use a different rate that the one from the chosen Rate Card (table rate).
- **Hours** - Number of hours being sold to the Client.
- **Total Cost** - Hours x Unit Cost.
- **Unit Income** - Unit Cost + Margin.
- **Total Sell** - Total Cost + Margin or Unit Income x Hours.

* The Margin is the one defined on the Estimate's Info tab.

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-8.png)

<figcaption>Resources section with the quoted typologies grouped by deliverable</figcaption>
</figure>

As you fill in the values, the total per Deliverable on the Deliverables section at the top will be automatically updated.

Note that each individual column on the Estimate is controlled by access roles.

Please note that you can have several external costs, expenses, and resources under one client line. It will depend on how you want to show the estimate details to clients

## Related articles

- [Create Estimate](/docs/product/commercial/estimates/create-estimate)
- [Create lead](/docs/product/commercial/crm/create-lead)
