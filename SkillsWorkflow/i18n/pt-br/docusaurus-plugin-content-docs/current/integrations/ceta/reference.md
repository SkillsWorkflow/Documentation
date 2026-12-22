---
title: "CETA: Referência Técnica"
description: "Especificação de interface da integração com o CETA: a troca REST de clientes, produtos, projetos, jobs e timesheets, com os mapeamentos de campos."
sidebar_label: Referência Técnica
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::info Referência técnica
Esta página é a especificação de interface da integração com o CETA: formatos de arquivo, convenções de nomenclatura e mapeamentos campo a campo. Destina-se à equipe que implementa a troca de dados.

Para saber o que esta integração faz e como ela é configurada, consulte **[CETA](./)**.
:::

### Descrição {#description}

Havia a necessidade de trocar dados entre o CETA e o Skills Workflow

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

Serviço REST.

O escopo dos dados trocados nesta integração inclui:

- Dados mestres
- Clientes e Produtos
- Do Skills Workflow para o CETA

- Projetos e Jobs
- Os projetos são importados para o Skills Workflow quando estão no status "Pencil" e "Confirmed" no CETA
- Todos os Jobs são importados para o Skills Workflow
- No entanto, apenas os jobs aprovados são sugestão de timesheet
- Do CETA para o Skills Workflow

- Timesheets
- Timesheets Aprovados
- Do Skills Workflow para o CETA

---

### Troca de Dados {#data-exchange}

<Tabs
groupId="actions"
defaultValue="clients"
values={[
{label: 'Clientes', value: 'clients'},
{label: 'Produtos', value: 'products'},
{label: 'Projetos', value: 'projects'},
{label: 'Jobs', value: 'jobs'},
{label: 'Timesheets', value: 'timesheets'},
]
}>

<TabItem value="clients">

Os clientes são gerenciados no Skills Workflow.

- Os novos clientes criados no Skills Workflow são criados automaticamente no CETA.
- Qualquer alteração nos dados do cliente também é sincronizada com o CETA.

#### Dados de Cliente Trocados {#client-data-exchanged}

Os campos que são preenchidos no CETA são:

- Name
- External Id
- Status
- Address
- Zip Code
- Country
- Client Manager

#### Mapeamentos {#mappings}

```
Name - Client Name - Name
External Id - Client External Id - A/c Code
Status - Client Status - Status
Address - Client Address - Address
Zip Code - Client Zip Code - Postal Code
Country - Client Country - Country
Client Manager - Client Manager -  (?)
```

</TabItem>

<TabItem value="products">

Os produtos são gerenciados no Skills Workflow.

Os novos produtos criados no Skills Workflow são criados automaticamente no CETA.
Qualquer alteração nos dados do cliente também é sincronizada com o CETA.

#### Dados de Produto Trocados {#product-data-exchanged}

Os campos que são preenchidos no CETA:

- Name
- External Id
- Status

#### Template {#template}

```
Client Name - Client Name - Company Name (?)
Name - Product Name - Name
External Id - Product External Id - (?)
Status - Product Status - Status
```

</TabItem>

<TabItem value="projects">

Os projetos são criados no CETA e enviados ao Skills Workflow quando estão no estado New.

- O projeto passa a Confirmed assim que o primeiro Bid/Job é confirmado
- Assim que o status do projeto muda, ele é atualizado no Skills Workflow

#### Dados de Projeto Trocados {#project-data-exchanged}

Os campos que são preenchidos no Skills:

- Title
- Status
- Number
- Type
- Client
- Product
- Project Owner
- Start Date
- End Date

#### Template {#template-1}

```
Title - Project Title - Title
Status - Project Status - Status
Number - Project Number - Project #
Type - Project type - Project Type
Client - Project's Client - Client
Product - Project's Product - Product
Project Owner - Project Owner - 'executiveproducer' Post Producer (Unique external id)
Start Date - Project Start Date - Start Date
End Date - Project End Date - End Date
```

</TabItem>

<TabItem value="jobs">

Os jobs são criados no CETA e enviados ao Skills Workflow.

- Todos os jobs com status não confirmado são importados
- Apenas os jobs confirmados preenchem previamente o timesheet do usuário

#### Dados de Jobs Trocados {#jobs-data-exchanged}

Os campos que são preenchidos no Skills Workflow:

- Id
- Project Type
- Product
- Project #
- Client Name
- Title
- Start Date
- End Date
- Job Type
- Resources
- Status

#### Template {#template-2}

```
Number - Job Number - Id
?? - Quote Id
Project Type - Job's Project Type - Project Type
Product - Job's Product - Product
Project Number - Job's Project Number- Project #
Client - Job's Client
Title - Job Title
Start Date - Job Start Date
End Date - Job End Date
```

</TabItem>

<TabItem value="timesheets">

Os timesheets são inseridos no Skills Workflow e enviados ao CETA.

- Apenas as horas aprovadas são enviadas ao CETA

#### Dados de Timesheet Trocados {#time-sheet-data-exchanged}

Os campos que serão preenchidos no CETA:

- Id
- Company
- Department
- Client
- Product
- Project
- Job
- Time type
- Work type
- User
- Status
- Timesheet date
- Create date
- Approval date
- Hours

#### Template {#template-3}

```
Id - Unique Id
Company - Company Code
Department - Department External Id
Client - Client External Id
Product - Product External Id
Project - Project Number
Job - Job Number
Time type - 1 - Billable, 2 - Admin, 3 - Not Billable
Work type - Work Type External Id
User - User External ID
Status - Approved Status
Timesheet date - Timesheet Date
Create date - Created On Date
Approval date - Approval On Date
Hours - Amount of hours
```

</TabItem>

</Tabs>

### Conclusão {#conclusion}

O conteúdo deste documento cria a base para a metodologia de comunicação de dados e processos entre o Skills Workflow e as Agências. As transferências de dados e processos conhecidas atualmente estão contidas neste documento, mas outras podem ser criadas à medida que forem descobertas necessidades adicionais de dados e processos.
