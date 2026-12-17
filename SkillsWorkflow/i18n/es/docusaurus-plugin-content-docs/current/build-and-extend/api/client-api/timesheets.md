---
id: timesheets
title: Hojas de tiempo
description: "Use la Client API para registrar, leer, cambiar y eliminar horas de hojas de tiempo de su propio usuario o de otros empleados: los campos que necesita cada entrada, qué campo indica al empleado, los roles y las reglas que rechazan una entrada."
sidebar_label: Hojas de tiempo
sidebar_position: 3
---

Un sistema de control de tiempo, de proyectos o de nóminas puede registrar las horas de los empleados en Skills Workflow a través de la Client API. Una solicitud registra las horas de un empleado, en un día, contra un trabajo, un proyecto o un cliente. Un usuario de integración con el rol adecuado registra las horas de todos los empleados con el mismo token.

En los ejemplos, los ID y los nombres de personas se sustituyen por marcadores como `<userId>`.

## Antes de empezar {#before-you-start}

- Un [token de acceso personal](/docs/administration/users/personal-access-tokens) del usuario de integración. Consulte [Autenticación de la API](/docs/build-and-extend/api/api-authentication).
- La dirección de su API. Consulte [Introducción a la API de Skills Workflow](/docs/build-and-extend/api/api-getting-started).
- Los roles siguientes en el usuario de integración. Compruébelos con `GET /api/v3/users/me/roles`. Un usuario con `"IsAdministrator": true` tiene todos los roles.

| Llamada | Roles |
| --- | --- |
| `POST /api/timesheets`, `POST /api/v3/timesheets` | `TimesheetCreate`, más `TimesheetCreateForAnyUser` para registrar horas de otro usuario |
| `GET /api/timesheets`, `GET /api/timesheets/{id}/details` | `TimesheetRead` |
| `PUT /api/timesheets/{id}` | `TimesheetWrite` |
| `DELETE /api/timesheets/{id}` | `TimesheetRead` |

Consulte [System Roles and Profiles](/docs/administration/system-roles-profiles) para dar roles a un usuario.

## 1. Encontrar al empleado

Cada entrada nombra al empleado dueño de las horas por su **User ID**. Búsquelo con `GET /api/users/all/lookup?userName={name}`, que no necesita ningún rol, o por correo electrónico o External ID con `UserRead`. Consulte [Encontrar IDs con la API](/docs/build-and-extend/api/api-finding-ids#users).

Envíe el `Id` del usuario, nunca el `EmployeeId`.

## 2. Encontrar contra qué se registran las horas

Una entrada se registra contra un trabajo, un proyecto o un cliente, y opcionalmente un tipo de trabajo.

| Usted conoce | Llamada | Use |
| --- | --- | --- |
| El número o el nombre del trabajo | `GET /api/jobs/lookup?number={number}` | `Id` como `jobId` |
| El nombre del proyecto | `GET /api/projects/lookup?name={name}&take=20` | `Id` como `projectId`, `ClientId` como `clientId` |
| El trabajo, y necesita su proyecto, cliente y fechas | `GET /api/jobs/{id}` | `ProjectId`, `ClientId`, `EntryDate`, `AgreedDate` |
| Su código de actividad | `GET /api/worktypes/lookup?skip=0&take=100` | `Id` como `workTypeId` |

Consulte [Encontrar IDs con la API](/docs/build-and-extend/api/api-finding-ids#jobs).

## 3. Registrar tiempo

`POST /api/timesheets` registra una entrada.

| Campo | Tipo | Obligatorio | Significado |
| --- | --- | --- | --- |
| `createdById` | GUID | Sí | El **User ID** del empleado al que pertenecen las horas. Envíelo siempre, también cuando las horas son del propio usuario de integración. |
| `date` | fecha | Sí | El día, como `yyyy-MM-dd`. |
| `jobId`, `projectId`, `clientId` | GUID | Al menos uno de estos, o `workTypeId` | Contra qué se registran las horas. Solo con `jobId`, el proyecto y el cliente salen del trabajo. |
| `workTypeId` | GUID | Cuando la empresa lo exige | El tipo de trabajo. |
| `durationHours`, `durationMinutes` | entero | Sí | La duración, mayor que 0 en total. Solo números enteros. Los minutos por encima de 59 pasan a horas: `0` horas y `90` minutos son 1:30. |
| `description` | cadena | No | El texto de la entrada. |
| `companyId` | GUID | No | La empresa. Si se omite, es la empresa del trabajo o la del empleado. |
| `realCreatedById` | GUID | No | Se ignora. Skills Workflow registra al usuario como el que se ejecuta la solicitud. |

<details>
<summary>Solicitud y respuesta: dos horas en un trabajo</summary>

```http
POST https://apiv2-{tenantName}.skillsworkflow.com/api/timesheets
Authorization: Bearer <your token>
Content-Type: application/json

{
  "createdById": "<userId>",
  "jobId": "<jobId>",
  "date": "2026-11-20",
  "durationHours": 2,
  "durationMinutes": 0,
  "description": "Revisão dos posts com o cliente"
}
```

`200 OK`. `TimesheetId` es el ID de la entrada nueva:

```json
{
  "TimesheetId": "<timesheetId>",
  "Details": "<br>Description: <br>Revisão dos posts com o cliente<br>",
  "HasDetails": true,
  "HasToFillTimesheets": false,
  "CanRequestApproval": true,
  "CanCancelApproval": true
}
```

</details>

La entrada se crea como New (`StatusNumber` 0), sin aprobación solicitada (`RequestedApproval` false).

## Registrar tiempo para otro usuario {#log-time-for-another-user}

Use la misma llamada, con el User ID del otro empleado en `createdById`. El usuario de integración necesita `TimesheetCreateForAnyUser` además de `TimesheetCreate`.

Sin `TimesheetCreateForAnyUser`, la respuesta es `400 Bad Request`, no `403`:

```json
{
  "Message": "The request is invalid.",
  "ModelState": {
    "Timesheet": ["User doesn't have permissions to insert timesheets."]
  }
}
```

El rol surte efecto en la siguiente llamada, con el mismo token.

Skills Workflow conserva a ambos usuarios en la entrada: el empleado en `CreatedById` y el usuario de integración, que la introdujo, en `RealCreatedById`. `realCreatedById` en el cuerpo de la solicitud se ignora. El departamento y la tipología de la entrada son los del empleado.

## 4. Leer las entradas

`GET /api/timesheets?fromDate={yyyy-MM-dd}&untilDate={yyyy-MM-dd}&userId={userId}` devuelve las entradas del usuario entre las dos fechas, ambas incluidas. También acepta `jobId`, `projectId`, `clientId`, `companyId` y `workTypeId`.

<details>
<summary>Respuesta, abreviada: una entrada registrada por el usuario de integración para un empleado</summary>

```json
[
  {
    "Id": "<timesheetId>",
    "Date": "2026-11-20T00:00:00",
    "CreatedById": "<employee userId>",
    "CreatedByName": "<employee name>",
    "RealCreatedById": "<integration userId>",
    "RealCreatedByName": "<integration user name>",
    "ClientId": "<clientId>",
    "ProjectId": "<projectId>",
    "JobId": "<jobId>",
    "JobName": "2026 / 00114 - Posts e stories da semana de abertura",
    "WorkTypeId": "00000000-0000-0000-0000-000000000000",
    "DurationHours": 1,
    "DurationMinutes": 30,
    "DurationHoursMinutes": "01:30",
    "Description": "Copy dos posts da semana de abertura",
    "StatusNumber": 0,
    "RequestedApproval": false,
    "Billable": true
  }
]
```

</details>

| Campo | Es |
| --- | --- |
| `CreatedById`, `CreatedByName` | El empleado dueño de las horas. |
| `RealCreatedById`, `RealCreatedByName` | El usuario que las introdujo. |

`GET /api/timesheets/{id}/details` devuelve la descripción de una entrada. Para leer hojas de tiempo para informes o de muchos usuarios a la vez, use la [consulta Timesheets](/docs/build-and-extend/api/data-extraction/de-timesheets) de la Data Extraction API.

## 5. Cambiar las horas

Un empleado tiene una entrada por día para el mismo trabajo, proyecto, cliente y tipo de trabajo. Para cambiar sus horas, cambie esa entrada: un segundo `POST` se rechaza.

`PUT /api/timesheets/{id}` con `"timesheetPutActions": "Hours"` sustituye la duración. No la suma.

<details>
<summary>Solicitud y respuesta: cambiar a 2:45</summary>

```http
PUT https://apiv2-{tenantName}.skillsworkflow.com/api/timesheets/<timesheetId>
Authorization: Bearer <your token>
Content-Type: application/json

{
  "timesheetPutActions": "Hours",
  "timesheetHoursPutModel": {
    "durationHours": 2,
    "durationMinutes": 45
  }
}
```

`200 OK` con la misma forma que la respuesta del `POST`.

</details>

Para cambiar la descripción, envíe `"timesheetPutActions": "Details"` con `"timesheetDetailsPutModel": { "description": "..." }`.

## 6. Eliminar una entrada

`DELETE /api/timesheets/{id}` elimina una entrada y devuelve `200 OK`. Un ID que no existe, o que ya se eliminó, devuelve `404 Not Found`.

## Varias entradas en una solicitud

`POST /api/v3/timesheets` acepta un `operationType` y las entradas en los mismos campos que `POST /api/timesheets`:

| `operationType` | Cuerpo | Hace |
| --- | --- | --- |
| `Create` | `createModel`: una entrada | Lo mismo que `POST /api/timesheets`, con la misma respuesta. |
| `CreateMany` | `createManyModel`: una matriz de entradas | Crea todas las entradas, o ninguna si se rechaza una. |
| `UpsertMany` | `upsertManyModel`: una matriz de entradas | Crea las entradas que no existen y sustituye las horas y la descripción de las que existen. Se puede enviar de nuevo sin riesgo. |

`CreateMany` y `UpsertMany` responden `200 OK` con el cuerpo vacío. Lea los ID con `GET /api/timesheets`. También necesitan `clientId` y `projectId` en cada entrada, incluso con un `jobId`; sin ellos la respuesta es *'client' must be defined.* y *'project' must be defined.*

<details>
<summary>UpsertMany: solicitud</summary>

```http
POST https://apiv2-{tenantName}.skillsworkflow.com/api/v3/timesheets
Authorization: Bearer <your token>
Content-Type: application/json

{
  "operationType": "UpsertMany",
  "upsertManyModel": [
    {
      "createdById": "<userId>",
      "clientId": "<clientId>",
      "projectId": "<projectId>",
      "jobId": "<jobId>",
      "date": "2026-11-12",
      "durationHours": 4,
      "durationMinutes": 30,
      "description": "Copy para posts (revisto)"
    }
  ]
}
```

`200 OK`, cuerpo vacío. La entrada del 12 de noviembre, registrada antes con 3 horas, ahora tiene 4:30.

</details>

Una entrada rechazada se notifica con su posición en la matriz, en `ErrorRowIndexes`:

```json
{
  "Message": "The request is invalid.",
  "ModelState": {
    "Timesheet": ["User doesn't have permissions to insert timesheets."],
    "ErrorRowIndexes": ["0"]
  }
}
```

## Reglas que rechazan una entrada

Una entrada rechazada recibe `400 Bad Request` con el mensaje en `ModelState`. La configuración de la empresa decide varias de estas reglas, así que la misma entrada puede aceptarse en una empresa y rechazarse en otra.

| Mensaje | Causa | Qué hacer |
| --- | --- | --- |
| *User cannot be null or empty!* | Falta `createdById`. | Envíe el User ID del empleado. |
| *The Timesheet must be associated with a document!* | No hay `jobId`, `projectId`, `clientId` ni `workTypeId`. | Envíe al menos uno. |
| *Invalid Hours - It's not possible to insert timesheets without time.* | La duración es 0. | Envíe `durationHours` o `durationMinutes`. |
| *'job' not found.*, *'work type' not found.*, *'created by' not found.* | El ID no existe en este entorno. | Vuelva a buscar el ID. Consulte [Encontrar IDs con la API](/docs/build-and-extend/api/api-finding-ids). |
| *'client' must be defined.*, *'project' must be defined.* | `CreateMany` o `UpsertMany` sin `clientId` o `projectId`. | Envíe ambos en cada entrada. |
| *User doesn't have permissions to insert timesheets.* (`400`) | `createdById` es otro usuario y el usuario de integración no tiene `TimesheetCreateForAnyUser`. | Dé el rol al usuario de integración. |
| *User doesn't have permissions to insert timesheets.* (`403`) | El usuario de integración no tiene `TimesheetCreate`. | Dé el rol al usuario de integración. |
| *Only one timesheet occurrence allowed.* | El empleado ya tiene una entrada en ese día para el mismo trabajo, proyecto, cliente y tipo de trabajo. | Cambie esa entrada con `PUT`, o use `UpsertMany`. |
| *Can only insert hours within the document dates.* | La fecha está fuera de las fechas del trabajo (`EntryDate` a `AgreedDate`) o del proyecto. | Registre las horas dentro de las fechas, o pida que se cambien las fechas del trabajo. Léalas con `GET /api/jobs/{id}`. |
| *Adding future Timesheets is not allowed in the User's Company!*, *Cannot insert hours on future days.* | La fecha es posterior a hoy y la empresa no permite horas futuras. | Registre horas hasta hoy. |
| *Cannot insert hours on locked day.* | El día es igual o anterior a la fecha de bloqueo de hojas de tiempo del empleado, o anterior a la fecha de inicio del empleado. | No se pueden añadir horas en días bloqueados. Pregunte a los administradores si hay que reabrir el período. |
| *Cannot add a Timesheet for a blocked day. Please verify your company closed periods.* | El día está en un período cerrado de la empresa. | Pregunte a los administradores. |
| *The timesheet user does not have a defined start date.* | El empleado no tiene fecha de inicio. | Pida a los administradores que la definan. |
| *Cannot insert hours on a holiday.*, *Cannot insert hours on a leave.*, *Cannot insert hours on weekends.* | La empresa no permite horas en festivos, días de ausencia ni fines de semana. | Omita esos días. |
| *You cannot insert these hours - You have leave hours that will take you over N hours for the day* | La ausencia del empleado más estas horas superan las horas del día. | Reduzca las horas. |
| *You can only insert increments of N minutes when saving a Timesheet.* | La empresa del empleado registra el tiempo en pasos de N minutos. | Redondee la duración a un múltiplo de N. |
| *You cannot insert more than N% of administrative hours for this week.* | Las horas administrativas de la semana superan el límite de la empresa. | Registre las horas contra un trabajo o proyecto de cliente. |
| *The Work Type is required.* | La empresa exige un tipo de trabajo. | Envíe `workTypeId`. |
| *The current document Stage doesn't allow Time Sheets insertion.* | La etapa actual del trabajo no admite horas. | Registre las horas cuando el trabajo esté en otra etapa, o en otro trabajo. |
| *Cannot insert hours for this document. It does not allow timesheets.*, *Can't insert hours for a job with AllowsTimesheet set to false.* | El trabajo, proyecto o cliente no admite horas. | Registre las horas en otro trabajo o proyecto. |
| *Cannot insert hours on a draft or cancelled document.*, *Cannot insert hours on a blocked document.* | El trabajo o proyecto es un borrador, está cancelado o bloqueado. | Registre las horas en otro trabajo o proyecto. |

## Lista de comprobación

- [ ] El usuario de integración tiene `TimesheetCreate`, y `TimesheetCreateForAnyUser` para registrar horas de otros.
- [ ] Cada empleado de su sistema corresponde a un **User ID** de Skills Workflow, no a un Employee ID.
- [ ] Cada entrada tiene `createdById`, `date`, una duración y un trabajo, proyecto o cliente.
- [ ] Las fechas se envían como `yyyy-MM-dd`.
- [ ] Las horas que ya existen se cambian con `PUT` o `UpsertMany`, no se envían de nuevo con `POST`.
- [ ] Cada respuesta `400` se registra con su `ModelState`, el empleado, la fecha y el trabajo.

## Artículos relacionados

- [Introducción a la API de Skills Workflow](/docs/build-and-extend/api/api-getting-started)
- [Autenticación de la API](/docs/build-and-extend/api/api-authentication)
- [Encontrar IDs con la API](/docs/build-and-extend/api/api-finding-ids)
- [Tokens de acceso personal](/docs/administration/users/personal-access-tokens)
- [Leave management](/docs/build-and-extend/api/client-api/leave-management)
- [Llenar Hojas de Tiempo](/docs/product/time/timesheets/filling-time-sheets)
- [Aprobar Hojas de Tiempo](/docs/product/time/timesheets/approving-time-sheets)
