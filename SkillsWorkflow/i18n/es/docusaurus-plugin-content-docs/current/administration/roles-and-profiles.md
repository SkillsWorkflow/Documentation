---
id:  system-roles-profiles
title: Roles y Perfiles del Sistema
description: "Cómo se controla el acceso en Skills Workflow: qué concede un Rol y cómo los Perfiles agrupan roles para un usuario."
sidebar_label: Roles y Perfiles
sidebar_position: 1
---

## Los accesos de los usuarios se definen mediante Roles {#user-accesses-are-defined-by-roles}

- Prácticamente cualquier cosa en Skills Workflow se puede controlar mediante roles específicos.
- Esto significa que puedes llegar a especificar, para cada usuario, qué puede o no puede ver o cambiar.
- Solo tienes que concederle o denegarle un rol

## Categorías de roles {#categories-of-roles}
Hay 7 categorías de roles, que definen lo que puedes o no puedes hacer con un determinado módulo o documento.

| Categoría de Rol |      Acción     |
| ------------- |   -----------   |
| `Read`    | Te da derechos de solo lectura, es decir, puedes ver pero no puedes cambiar |
| `Write` | Te permite editar o modificar
| `Create` | Te permite crear
| `Save` | Incluye Read, Write y Create
| `Navigate` | Te permite navegar a un determinado módulo
| `All` | Te concede acceso a todos los documentos/datos de un determinado módulo
| `Approve` | Te da acceso para realizar aprobaciones en un módulo especificado

:::info
Estos sufijos, junto con el nombre del documento o módulo, constituyen el rol en sí.
P. ej.: el rol TimesheetNavigate te permitirá navegar al módulo Timesheet.
:::
## Documentos del Sistema {#system-documents}

- Client - Acceso al cliente
- Chat - Acceso al chat
- Crm - Acceso a la Lista de Clientes
- Contracts - Acceso a Fees
- Deliverable - Acceso a Jobs
- Estimate - Acceso a Estimados
- Expense - Acceso a Gastos
- Project - Acceso a Proyectos
- Ratecard - Acceso a Rate Cards
- Report - Acceso a Informes
- Files - Acceso a los archivos cargados en los documentos
- Gantt - Acceso al diagrama de Gantt
- Assignment - Acceso a las Asignaciones de Equipo
- Timesheet - Acceso a Timesheets
- Vacation - Acceso a Ausencias

## Documentos de Mantenimiento {#maintenance-documents}

- AccountGroup
- Account Management
- Costs
- Billing Product
- Billing Client
- Custom Views

## Crear Perfiles {#creating-profiles}

:::info 
Puedes agrupar un conjunto de roles en lo que llamamos un Perfil.
:::

- En lugar de conceder a los usuarios roles sueltos, les das Perfiles predefinidos.
- Los Perfiles hacen que los accesos de los usuarios sean mucho más fáciles de mantener y controlar.
- Los Perfiles también son totalmente personalizables en cuanto a los roles que contienen y a su nombre.

Un ejemplo típico es el Perfil Account, que está compuesto por los roles: DeliverableSave, ChatSave, EstimateRead, ProjectSave, VacationSave, TimesheetSave, TimesheetApprove, GanttSave.
## Perfiles Estándar {#standard-profiles}

Tenemos una lista estándar de Perfiles que vienen por defecto en Skills Workflow.

| Perfil       |      Derechos Estándar     |
| ------------- |   -----------            |
| `Requester Profile` | Se da a quien va a crear Jobs y Proyectos. Normalmente, todas las Cuentas. |
| `Responsible Profile` | Se da a los supervisores que no crearán Proyectos ni Jobs, pero que añadirán sus aportaciones. P. ej.: Jefes de Departamento. |
| `Executor Profile` | Se da a los ejecutores reales, como creativos, redactores, productores, etc. |
| `Finance Profile` | Se da a los usuarios de finanzas, que normalmente tienen visibilidad total sobre todo. |
| `HR Profile` | Se da a cualquier persona de Recursos Humanos que se encargue del mantenimiento de las ausencias de los usuarios. |
| `MaintenanceAccessProfile` | Se da al personal de TI que será administrador del sistema. |
| `MaintenanceReadProfile` | Se da al personal de TI que será administrador del sistema. |


## Control de Acceso a Documentos - Consideraciones Generales {#document-access-control---general-considerations}
Los roles específicos del documento siempre se validan antes que las reglas de control de acceso. Por ejemplo, en una operación de lectura de un Proyecto, si el Usuario no tiene el rol ProjectRead (nombre del documento o módulo con el sufijo de la operación que se va a comprobar), no tiene acceso de lectura a ningún Proyecto y las reglas no se aplicarán. Cada operación sobre un documento se valida con un tipo específico de rol:

| Operación sobre el Documento | Tipo de Rol |
| ------------- |   -----------         |
| Operaciones de Lectura | Roles Read |
| Operaciones de Creación | Roles Create  |
| Operaciones de Escritura | Roles Write |
| Operaciones de Eliminación | Roles Write |
| Operaciones de Listado | Roles Navigate |

:::info
El Acceso a Documentos puede tener dos conjuntos de reglas. Las reglas predeterminadas definen el conjunto inicial sobre el que se aplicarán las reglas de Acceso por Equipo
:::
## Reglas de los Roles All Access {#all-access-roles-rules}

Un Documento solo es accesible si el Usuario tiene acceso, como mínimo, a la Empresa del Documento. Un Documento en Borrador solo es accesible para el Usuario que lo creó.

Si el usuario no tiene el Rol All Access, tendrá acceso solo a los documentos en los que el Usuario esté asignado actualmente y el tipo de asignación permita acceso de lectura o escritura en la Etapa del documento;
Si el usuario tiene el Rol All Access: tendrá acceso a todos los documentos, respetando la jerarquía del documento. 

### Ejemplos de Jerarquía de Roles AllAccess de Documentos {#allaccess-document-roles-hierarchy-examples}

| Escenario      | Resultado |
| ------------- |   -----------         |
| 1 - Si el Usuario no tiene el Rol `AllProjectsAccess` | Tiene acceso solo a los Proyectos en los que el Usuario esté asignado actualmente y el tipo de asignación permita acceso de lectura o escritura en la Etapa del Proyecto |
| 2 - Si el Usuario tiene el Rol `AllProjectsAccess` pero no el Rol AllClientsAccess | Tiene acceso a todos los Proyectos de los Clientes Comerciales a los que el Usuario tiene acceso, más todos los Proyectos de la regla 1 |
| 3 - Si el Usuario tiene el Rol `AllProjectsAccess` y el Rol AllClientsAccess | Tiene acceso a todos los Proyectos |
| 4 - Si el Usuario no tiene el Rol `AllJobsAccess` | Tiene acceso solo a los Jobs en los que el Usuario esté asignado actualmente y el tipo de asignación permita acceso de lectura o escritura en la Etapa del Job;
| 5 - Si el Usuario tiene el Rol `AllJobsAccess` pero no el Rol AllProjectsAccess | Tiene acceso a todos los Jobs de los Proyectos en los que el Usuario esté asignado actualmente y el tipo de asignación permita acceso de lectura o escritura en la Etapa del Proyecto, más todos los Jobs de la regla 1 |
| 6 - Si el Usuario tiene el Rol `AllJobsAccess` y el Rol AllProjectsAccess pero no el Rol AllClientsAccess | Tiene acceso a todos los Jobs de todos los Proyectos de los Clientes Comerciales a los que el Usuario tiene acceso, más todos los Jobs de la regla 2, más todos los Jobs de la regla 1 |
| 7 – Si el Usuario tiene el Rol `AllJobsAccess`, el Rol AllProjectsAccess y el Rol AllClientsAccess |  Tiene acceso a todos los Jobs

### Ejemplos de All Access sin jerarquía {#no-hierarchy-all-access-examples}

- Tablas de Precios
- Notas de Proveedor
- Notas de Crédito de Cliente
- Facturas de Proveedor
- Rate Cards
- Órdenes de Compra
- Facturas

| Escenario       |          Resultado |
| ----------------    |       -----------         |
| 8 - Si el Usuario no tiene el Rol `AllSupplierNotesAccess` | Tiene acceso solo a las Notas de Proveedor en las que el Usuario esté asignado actualmente y el tipo de asignación permita acceso de lectura o escritura en la Etapa de la Nota de Proveedor |
| 9 – Si el Usuario tiene el Rol `AllSupplierNotesAccess` | Tiene acceso a todas las Notas de Proveedor dentro de la Empresa del Usuario, ya que este documento no tiene jerarquía |
