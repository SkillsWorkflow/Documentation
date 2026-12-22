---
id: timely
title: 'Timely'
description: "Timely es donde las personas registran realmente sus horas: un registro de tiempo ligero y agradable que los equipos usan de verdad."
sidebar_label: Timely
---

### Descripción {#description}

Timely es donde las personas registran realmente sus horas: un registro de tiempo ligero y agradable que los equipos usan de verdad. Skills Workflow es donde esas horas tienen que acabar, porque es donde se calculan el coste, la capacidad, la utilización y la facturación.

Esta integración permite a la agencia tener ambas cosas: las personas registran el tiempo en la herramienta que les gusta y la plataforma obtiene los datos de tiempo que necesita, sin que nadie introduzca las mismas horas dos veces ni exporte hojas de cálculo a final de mes.

Funciona en ambos sentidos, porque cada lado es propietario de una parte de la información:

- **Hacia Timely**: los clientes y proyectos en los que las personas necesitan registrar tiempo, y quién está asignado a ellos, se envían automáticamente. Nadie tiene que mantener una lista de proyectos en dos sitios y nunca se puede registrar tiempo en un proyecto que no existe.
- **Desde Timely**: las propias horas se convierten en timesheets en Skills Workflow y las etiquetas de Timely se convierten en tipos de trabajo, de modo que el tiempo llega ya categorizado.

La idea es que el registro del tiempo deje de ser una tarea administrativa. El registro se mantiene poblado por sí solo y las horas vuelven sin una conciliación mensual.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El intercambio se realiza a través de la API web de Timely, autenticada con la aplicación de Timely propia de la agencia mediante OAuth. No se necesitan archivos ni ninguna aplicación instalada localmente.

Está **basado en eventos en ambos sentidos**:

- Crear o activar un cliente o un proyecto en Skills Workflow lo envía a Timely de inmediato.
- Registrar, editar o eliminar horas en Timely notifica a Skills Workflow, que actualiza el timesheet correspondiente.

Hay disponible una carga en bloque para la población inicial de clientes en Timely.

---

### Intercambio de Datos (Desde Skills Workflow) {#data-exchange-from-skills-workflow}

| Enviado a Timely | Cuándo |
| --- | --- |
| **Clientes** | Se crea un cliente |
| **Proyectos** | Un proyecto pasa a Active (desde Draft o In Progress) |
| **Asignaciones del equipo del proyecto** | Se asigna a alguien a un proyecto o se le quita de él |

Los proyectos solo se envían cuando están realmente activos, por lo que los borradores no llenan el registro de tiempo.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

| Recibido de Timely | Se convierte en Skills Workflow en |
| --- | --- |
| **Horas registradas** | Timesheets, en el usuario y el proyecto correspondientes |
| **Etiquetas** | Tipos de trabajo |

Editar o eliminar una entrada en Timely actualiza o elimina el timesheet correspondiente, de modo que los dos se mantienen alineados y no coinciden solo en el momento de la creación.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Una cuenta de Timely**, con una aplicación registrada en la que Skills Workflow se autentique, y el identificador de la cuenta.
- **Webhooks configurados en Timely** para que las horas registradas, editadas y eliminadas notifiquen a Skills Workflow.
- **Un acuerdo sobre cómo corresponden las etiquetas de Timely** a los tipos de trabajo de Skills Workflow.

---

### A Tener en Cuenta {#good-to-know}

- **Los proyectos llegan a Timely solo cuando están en Active.** Si falta un proyecto en el registro de tiempo, su etapa es lo primero que hay que comprobar.
- **Los usuarios se emparejan entre los dos sistemas por su identificador de Timely**, almacenado en el usuario de Skills Workflow. No se pueden importar las horas de una persona que no ha sido emparejada.
- **El tiempo entra y la estructura sale.** Timely es el propietario de las horas; Skills Workflow es el propietario de los clientes, los proyectos y quién está en ellos.
- Eliminar una entrada en Timely elimina el timesheet en Skills Workflow: la sincronización no se limita a añadir.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| Timely - Oauth | Automatización | 2 | Activa | Gestiona el intercambio de tokens de OAuth con Timely |
| Timely-CreateClient | Automatización | 2 | Activa | Envía un nuevo cliente a Timely |
| Timely-OnClientCreated | Webhook | 1 | Activo | Dispara `Timely-CreateClient` al crearse un CommercialClient |
| Timely-ClientsFirstLoad | Automatización | 2 | Activa | Envío en bloque, bajo demanda, de los clientes existentes a Timely |
| Timely-CreateProject | Automatización | 3 | Activa | Envía un proyecto a Timely cuando pasa a Active |
| Timely-OnProjectCreated | Webhook | 4 | Activo | Dispara `Timely-CreateProject` cuando un Project pasa de Draft/InProgress a Active |
| Timely-ProjectAssignments | Automatización | 1 | Activa | Envía a Timely las asignaciones del equipo del proyecto |
| Timely-OnAssignmentCreated / (Deleted) | Webhook | 1 | Activo | Se disparan al crearse o eliminarse una Assignment de un Project |
| Timely-SyncWorktypes | Automatización | 3 | Activa | Trae las etiquetas de Timely a Skills Workflow como Worktypes |
| **Sincronización de timesheets heredada, por evento** | | | | |
| Timely-WebhookReceived | Automatización | 4 | Activa | Distribuye de inmediato los eventos `hours:created/updated/deleted` |
| Timely-CreateTimesheet | Automatización | 10 (la más alta de 2 versiones, ambas exportadas) | Activa | Crea un timesheet por cada evento de Timely, de inmediato |
| Timely-UpdateTimesheet | Automatización | 5 | Activa | Actualiza el timesheet correspondiente |
| Timely-DeleteTimesheet | Automatización | 2 | Activa | Elimina el timesheet correspondiente |
| Timely-CreateCustomTable | Automatización | 1 | Activa | Crea la tabla personalizada `TimelyTimesheets` de la que depende esta generación |
| **Sincronización de timesheets "2026", por lotes** | | | | |
| Timely-2026-WebHookReceived | Automatización | 2 | Activa | Registra cada evento entrante de Timely en la tabla personalizada `TimelyEvents` |
| Timely-2026-HandleEventsByDate | Automatización | 2 | **Sin disparador activo** (programador con `isActive: false`) | Procesaría en bloque los eventos almacenados de un día para convertirlos en timesheets |
| Timely-2026-CreateTimesheets | Automatización | 2 | Activa | Crea timesheets a partir de los datos de eventos resueltos, eliminando antes las entradas del mismo día |
| Timely-2026-DeleteUserTimesheetsByDay | Automatización | 2 | Activa | Elimina los timesheets de un usuario para un día, bajo demanda |
| Timely-2026-HandleFailedEvent | Automatización | 1 | Activa | Registra en `TimelyFailedEvents` un evento cuyo procesamiento ha fallado |
| Timely-2026-ProcessFailedEventsByDate | Automatización | 1 | Activa | Vuelve a procesar los eventos fallidos de una fecha |
| Timely-2026-CreateCustomTable | Automatización | 1 | Activa | Crea las tablas personalizadas `TimelyEvents` / `TimelyFailedEvents` de las que depende esta generación |
| Timely-2026-BulkUpdate | Automatización | 1 | Activa | Actualización en bloque bajo demanda; su cuerpo no se ha inspeccionado más |

Además de 14 consultas con nombre de apoyo (`Timely-ProjectDetailsById`, `Timely-ProjectIsValid`, `Timely-NewClients`, `Timely-NewWorkTypesByExternalId`, `Timely-GetTimelyTimesheetById`, `-GroupedById`, `-ByUserProjectDay`, `-GetTimelyTimesheetToUpdate`, `Timely-TimesheetDetailsByProject`, `-UpdateTimesheetDetailsByProject`, `Timely-2026-AllEvents-Get`, `-EventsByDate-Get`, `-FailedEvents-Get`, `-FailedEventsByUserAndDate`, `-UserByTimelyId-Get`).

Origen: archivos bajo `[Timely] [Integrations] ...` en la exportación del Marketplace (39 archivos, 38 componentes distintos tras eliminar un par de archivos adjuntos duplicado).

:::caution Existen dos mecanismos de sincronización de timesheets; el más reciente no está programado actualmente
Esta exportación contiene un flujo **heredado** (`Timely-WebhookReceived` → `Timely-CreateTimesheet`/`UpdateTimesheet`/`DeleteTimesheet`, un timesheet creado por evento en tiempo real) y una reescritura **"2026"** (`Timely-2026-WebHookReceived` almacena cada evento en una tabla personalizada `TimelyEvents`; `Timely-2026-HandleEventsByDate` procesaría en bloque los eventos de un día entero para convertirlos en timesheets, con los fallos registrados aparte en `TimelyFailedEvents`). Los dos conjuntos de automatizaciones están Activos individualmente, pero el programador propio de `Timely-2026-HandleEventsByDate` está desactivado, por lo que, salvo que otra cosa la llame directamente, los eventos llegan a `TimelyEvents` pero esta vía más reciente nunca los convierte en timesheets. A partir de la exportación no se puede determinar si el flujo heredado sigue siendo el que está en producción (con "2026" solo preparado para un cambio futuro) o si ambos están activos y podrían crear timesheets por duplicado.
:::

#### Cómo Funciona {#how-it-works}

- **Clientes**: `Timely-OnClientCreated` dispara `Timely-CreateClient` (confirmado por la coincidencia del id de automatización `9c9e17ec-...`), que envía el cliente con `POST` a `{api}/{account}/clients` y guarda el id de Timely devuelto (`PUT /api/v3/documentUserFieldValues`). `Timely-ClientsFirstLoad` hace lo mismo, bajo demanda, para todos los clientes existentes que encuentra `Timely-NewClients`.
- **Proyectos**: `Timely-OnProjectCreated` dispara `Timely-CreateProject` (confirmado por la coincidencia del id de automatización `efce2596-...`) cuando un proyecto llega a Active desde Draft o InProgress; construye los datos del proyecto (`Timely-ProjectDetailsById`) y los envía a `{api}/{account}/projects`.
- **Asignaciones**: `Timely-OnAssignmentCreated`/`Deleted` (limitados a las asignaciones de Project) dirigen `Timely-ProjectAssignments`, que valida el proyecto (`Timely-ProjectIsValid`) y lo actualiza en Timely.
- **Tipos de trabajo**: `Timely-SyncWorktypes` trae las etiquetas de Timely (`GET {api}/{account}/labels`), resuelve las nuevas (`Timely-NewWorkTypesByExternalId`) y las crea como Worktypes de Skills Workflow (`POST /api/Worktypes`); es el único flujo de datos maestros de entrada (Timely → Skills Workflow) que hay aquí.
- **Timesheets (heredado)**: `Timely-WebhookReceived` distribuye según `hours:created/updated/deleted` (ignorando los eventos etiquetados `Skills Workflow1`, para no reaccionar a sus propias escrituras de vuelta en Timely) hacia `Timely-CreateTimesheet` / `-UpdateTimesheet` / `-DeleteTimesheet`, cada una de las cuales obtiene el evento de Timely, construye o empareja el timesheet (`Timely-TimesheetDetailsByProject`, `Timely-GetTimelyTimesheetById`), lo crea, lo actualiza o lo elimina (`POST`/`PUT`/`DELETE /api/timesheets`) y escribe el enlace en la tabla personalizada `TimelyTimesheets`.
- **Timesheets ("2026")**: `Timely-2026-WebHookReceived` obtiene el evento y lo guarda como una fila en `TimelyEvents`. `Timely-2026-HandleEventsByDate` (actualmente sin disparador), para un día determinado, obtendría todos los usuarios activos de Timely, obtendría los eventos de cada uno para ese día, los resolvería con `TimelyEvents`/`Timely-2026-TimesheetDataByEvents` y los entregaría a `Timely-2026-CreateTimesheets` (que primero elimina cualquier timesheet existente de ese usuario y ese día y después los vuelve a crear a partir de los eventos resueltos). Los fallos se registran mediante `Timely-2026-HandleFailedEvent` y se pueden reintentar mediante `Timely-2026-ProcessFailedEventsByDate`.

#### Puntos de Contacto con el Sistema Externo {#external-system-contact-points}

- API de Timely (`{api}`/`{account}` procedentes de una clave de configuración `Config`): `GET/POST {account}/clients`, `{account}/projects`, `{account}/labels`, `{account}/users`, `{account}/users/{id}/events`, `{account}/events/{id}`.
- Entrada: Timely llama a los endpoints de `Timely-WebhookReceived` y `Timely-2026-WebHookReceived` con los eventos `hours:*`.
- API y analíticas propias de Skills Workflow: las consultas con nombre anteriores; `POST/PUT/DELETE /api/timesheets`, `POST /api/v3/timesheets`, `GET /api/v3/timesheets/lookup`, `POST /api/Worktypes`, `PUT /api/v3/documentUserFieldValues`, `GET/POST /api/v3/custom-tables/...`.

#### Configuración {#configuration}

- Una clave de configuración `Config`: contiene la URL base `api` y la `account` de Timely. Los valores no forman parte de la exportación.
- Las tablas personalizadas **`TimelyTimesheets`** (heredada) y **`TimelyEvents`** / **`TimelyFailedEvents`** ("2026") guardan dentro de Skills Workflow el registro interno de la propia integración.

#### Preguntas Abiertas {#open-questions}

- A partir de la exportación no se puede determinar si el flujo de timesheets que está realmente en producción es el heredado o el "2026"; véase la advertencia anterior.
- De `Timely-2026-BulkUpdate` no se ha inspeccionado el cuerpo, solo su nombre; solo con el resumen no se puede determinar qué actualiza en bloque.
- No se ha inspeccionado a fondo el mecanismo exacto de renovación de tokens de `Timely - Oauth`.
