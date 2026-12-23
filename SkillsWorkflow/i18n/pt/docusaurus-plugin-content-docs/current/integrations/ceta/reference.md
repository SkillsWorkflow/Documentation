---
title: "CETA: Referência Técnica"
description: "Especificação de interface da integração CETA: a troca REST de clientes, produtos, projetos, jobs e timesheets, com os mapeamentos de campos."
sidebar_label: Referência Técnica
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::info Referência técnica
Esta página é a especificação de interface da integração CETA: formatos de ficheiro, convenções de nomes e mapeamentos campo a campo. Destina-se à equipa que implementa a troca de dados.

Para saber o que esta integração faz e como é configurada, consulte **[CETA](./)**.
:::

### Descrição {#description}

Houve a necessidade de trocar dados entre o CETA e o Skills Workflow

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

Serviço REST.

O âmbito dos dados trocados nesta integração inclui:

- Dados mestre
- Clientes e Produtos
- Do Skills Workflow para o CETA

- Projetos e Jobs
- Os projetos são importados para o Skills Workflow quando estão no estado "Pencil" e "Confirmed" no CETA
- Todos os Jobs são importados para o Skills Workflow
- No entanto, só os jobs aprovados são sugestão de timesheet
- Do CETA para o Skills Workflow

- Timesheets
- Timesheets aprovados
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

Os clientes são geridos no Skills Workflow.

- Os novos clientes criados no Skills Workflow são criados automaticamente no CETA.
- Qualquer alteração aos dados do cliente é também sincronizada com o CETA.

#### Dados de Cliente Trocados {#client-data-exchanged}

Os campos preenchidos no CETA são:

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

Os produtos são geridos no Skills Workflow.

Os novos produtos criados no Skills Workflow são criados automaticamente no CETA.
Qualquer alteração aos dados do cliente é também sincronizada com o CETA.

#### Dados de Produto Trocados {#product-data-exchanged}

Campos preenchidos no CETA:

- Name
- External Id
- Status

#### Modelo {#template}

```
Client Name - Client Name - Company Name (?)
Name - Product Name - Name
External Id - Product External Id - (?)
Status - Product Status - Status
```

</TabItem>

<TabItem value="projects">

Os projetos são criados no CETA e enviados para o Skills Workflow quando estão no estado New.

- O projeto passa a Confirmed assim que o primeiro Bid/Job é confirmado
- Assim que o estado do projeto muda, é atualizado no Skills Workflow

#### Dados de Projeto Trocados {#project-data-exchanged}

Campos preenchidos no Skills:

- Title
- Status
- Number
- Type
- Client
- Product
- Project Owner
- Start Date
- End Date

#### Modelo {#template-1}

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

Os jobs são criados no CETA e enviados para o Skills Workflow.

- Todos os jobs com estado não confirmado são importados
- Só os jobs confirmados pré-preenchem o timesheet do utilizador

#### Dados de Jobs Trocados {#jobs-data-exchanged}

Os campos preenchidos no Skills Workflow:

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

#### Modelo {#template-2}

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

Os timesheets são introduzidos no Skills Workflow e enviados para o CETA.

- Só as horas aprovadas são enviadas para o CETA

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

#### Modelo {#template-3}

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

O conteúdo deste documento estabelece a base da metodologia de comunicação de dados e processos entre o Skills Workflow e as Agências. As transferências de dados e processos atualmente conhecidas estão contidas neste documento, mas podem ser criadas outras à medida que forem identificadas necessidades adicionais de dados e processos.
