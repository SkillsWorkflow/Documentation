---
title: "CETA: Referencia Técnica"
description: "Especificación de interfaz de la integración con CETA: intercambio REST de clientes, productos, proyectos, jobs y timesheets, con correspondencia de campos."
sidebar_label: Referencia Técnica
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::info Referencia técnica
Esta página es la especificación de interfaz de la integración con CETA: formatos de archivo, convenciones de nombres y correspondencias campo por campo. Está dirigida al equipo que implementa el intercambio.

Para saber qué hace esta integración y cómo se configura, consulte **[CETA](./)**.
:::

### Descripción {#description}

Había la necesidad de intercambiar datos entre CETA y Skills Workflow

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

Servicio REST.

El alcance de los datos intercambiados en esta integración incluye:

- Datos maestros
- Clients & Products
- De Skills Workflow a CETA

- Projects & Jobs
- Los Projects se importan a Skills Workflow cuando están en estado "Pencil" y "Confirmed" en CETA
- Todos los Jobs se importan a Skills Workflow
- Sin embargo, solo los jobs aprobados son sugerencia de timesheet
- De CETA a Skills Workflow

- Timesheets
- Timesheets aprobados
- De Skills Workflow a CETA

---

### Intercambio de Datos {#data-exchange}

<Tabs
groupId="actions"
defaultValue="clients"
values={[
{label: 'Clientes', value: 'clients'},
{label: 'Productos', value: 'products'},
{label: 'Proyectos', value: 'projects'},
{label: 'Jobs', value: 'jobs'},
{label: 'Timesheets', value: 'timesheets'},
]
}>

<TabItem value="clients">

Los clientes se gestionan en Skills Workflow.

- Los nuevos clientes creados en Skills Workflow se crean automáticamente en CETA.
- Cualquier cambio en los datos del cliente también se sincroniza con CETA.

#### Datos de Clientes Intercambiados {#client-data-exchanged}

Los campos que se rellenan en CETA son:

- Name
- External Id
- Status
- Address
- Zip Code
- Country
- Client Manager

#### Correspondencias {#mappings}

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

Los productos se gestionan en Skills Workflow.

Los nuevos productos creados en Skills Workflow se crean automáticamente en CETA.
Cualquier cambio en los datos del cliente también se sincroniza con CETA.

#### Datos de Productos Intercambiados {#product-data-exchanged}

Los campos que se rellenan en CETA:

- Name
- External Id
- Status

#### Plantilla {#template}

```
Client Name - Client Name - Company Name (?)
Name - Product Name - Name
External Id - Product External Id - (?)
Status - Product Status - Status
```

</TabItem>

<TabItem value="projects">

Los proyectos se crean en CETA y se envían a Skills Workflow cuando están en estado New.

- El proyecto pasa a Confirmed en cuanto se confirma el primer Bid/Job
- En cuanto cambia el estado del proyecto, se actualiza en Skills Workflow

#### Datos de Proyectos Intercambiados {#project-data-exchanged}

Los campos que se rellenan en Skills:

- Title
- Status
- Number
- Type
- Client
- Product
- Project Owner
- Start Date
- End Date

#### Plantilla {#template-1}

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

Los jobs se crean en CETA y se envían a Skills Workflow.

- Se importan todos los jobs en estado no confirmado
- Solo los jobs confirmados rellenan previamente el timesheet del usuario

#### Datos de Jobs Intercambiados {#jobs-data-exchanged}

Los campos que se rellenan en Skills Workflow:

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

#### Plantilla {#template-2}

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

Los timesheets se introducen en Skills Workflow y se envían a CETA.

- Solo las horas aprobadas se envían a CETA

#### Datos de Timesheets Intercambiados {#time-sheet-data-exchanged}

Los campos que se rellenarán en CETA:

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

#### Plantilla {#template-3}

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

### Conclusión {#conclusion}

El contenido de este documento sienta las bases de la metodología de comunicación de datos y procesos entre Skills Workflow y las Agencias. Las transferencias de datos y procesos conocidas actualmente están recogidas en este documento, pero pueden crearse más a medida que se descubran nuevas necesidades de datos y procesos.
