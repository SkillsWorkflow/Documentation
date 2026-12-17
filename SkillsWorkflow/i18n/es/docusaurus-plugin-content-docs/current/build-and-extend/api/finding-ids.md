---
id: api-finding-ids
title: Encontrar IDs con la API
description: "Obtenga con la API los ID de Skills Workflow de usuarios, trabajos, proyectos, clientes y tipos de trabajo, empárejelos con los registros de su propio sistema y distinga un User ID de un Employee ID."
sidebar_label: Encontrar IDs
sidebar_position: -1
---

Las llamadas a la API se refieren a usuarios, trabajos, proyectos y otros registros por su ID, un GUID. Su sistema los conoce por un nombre de usuario, un correo electrónico, un número de trabajo o un código propio. Busque los ID una vez, guarde la correspondencia en su sistema y vuelva a buscarlos cuando falle una coincidencia.

Lea los ID del entorno al que llama. Consulte [Introducción a la API de Skills Workflow](/docs/build-and-extend/api/api-getting-started).

En los ejemplos, los nombres y los ID se sustituyen por marcadores.

## Usuarios {#users}

| Llamada | Encuentra | Rol necesario |
| --- | --- | --- |
| `GET /api/users/me` | El usuario como el que se ejecuta la solicitud. El ID está en `UserId`. | Ninguno |
| `GET /api/users/all/lookup?userName={text}` | Usuarios cuyo nombre de usuario o nombre contiene el texto. | Ninguno |
| `GET /api/users/all/lookupWithCompany?userName={text}` | Los mismos usuarios, con correo electrónico, empresa, departamento y división. | Ninguno |
| `GET /api/users/email?email={email}` | El usuario con ese correo electrónico. | `UserRead` |
| `GET /api/users/external?externalId={id}` | El usuario con ese External ID. | `UserRead` |
| `GET /api/users/{id}` | Un usuario, por ID. | `UserRead`, excepto para usted mismo |

Las dos búsquedas aceptan `skip` y `take`, devuelven solo usuarios activos salvo que envíe `showActiveOnly=false`, y no devuelven administradores del sistema a quien no lo es. `userName` coincide con el nombre de usuario y el nombre, no con el correo electrónico.

<details>
<summary>Búsqueda por nombre: solicitud y respuesta</summary>

```bash
curl "https://apiv2-{tenantName}.skillsworkflow.com/api/users/all/lookup?userName=Cordeiro&skip=0&take=10" \
  -H "Authorization: Bearer <your token>"
```

`200 OK`:

```json
[
  {
    "Id": "<userId>",
    "Name": "<name>",
    "UserName": "<user name>",
    "HasImage": true,
    "CompanyName": "<company>",
    "Active": true
  }
]
```

</details>

<details>
<summary>Búsqueda con empresa: respuesta, abreviada</summary>

```json
[
  {
    "Id": "<userId>",
    "Mail": "<email>",
    "UserName": "<user name>",
    "Name": "<name>",
    "Active": true,
    "CompanyId": "<companyId>",
    "CompanyName": "<company>",
    "DepartmentId": "<departmentId>",
    "DepartmentName": "<department>",
    "DivisionId": "<divisionId>",
    "DivisionName": "<division>"
  }
]
```

</details>

<details>
<summary>Por correo electrónico: respuestas</summary>

`200 OK`, abreviado:

```json
{
  "Id": "<userId>",
  "Oid": "<userId>",
  "UserName": "<user name>",
  "Name": "<name>",
  "Mail": "<email>",
  "IsActive": true,
  "CompanyId": "<companyId>",
  "EmployeeId": "<employeeId>",
  "HireDate": "2025-01-06T00:00:00",
  "StartDate": "2025-01-06T00:00:00",
  "RequiredHours": 8.0
}
```

`403 Forbidden` sin `UserRead`:

```json
"User doesn't have permissions to get user."
```

`404 Not Found` cuando ningún usuario coincide, igual para `/api/users/external`:

```json
"'user' not found."
```

</details>

Para emparejar a sus empleados, elija un valor que sea único en ambos sistemas: el nombre de usuario, el correo electrónico o el External ID. La [Data Extraction API](/docs/build-and-extend/api/data-extraction-api) también lista todos los usuarios con `UserId`, `Email`, `UserName` y `ExternalId` en su [consulta Users](/docs/build-and-extend/api/data-extraction/de-users).

### User ID y Employee ID

Un usuario tiene un **User ID** (`Id`, `Oid` o `UserId`, el mismo valor) y un **Employee ID** (`EmployeeId`). Son valores distintos. Las llamadas que aceptan un usuario, como `createdById` en [Hojas de tiempo](/docs/build-and-extend/api/client-api/timesheets) o `UserId` en [Leave management](/docs/build-and-extend/api/client-api/leave-management), aceptan el **User ID**. No envíe nunca el `EmployeeId` ahí.

## Trabajos {#jobs}

`GET /api/jobs/lookup` busca trabajos por `number` o `name` (basta una parte) y filtra por `clientId` y `projectId`. `take` vale 100 si se omite y no puede ser mayor que 100.

<details>
<summary>Búsqueda por número: solicitud y respuesta</summary>

```bash
curl "https://apiv2-{tenantName}.skillsworkflow.com/api/jobs/lookup?number=00114&skip=0&take=10" \
  -H "Authorization: Bearer <your token>"
```

`200 OK`:

```json
[
  {
    "Id": "<jobId>",
    "Name": "Posts e stories da semana de abertura",
    "ProjectId": "<projectId>",
    "NameAndExternalId": "2026 / 00114 - Posts e stories da semana de abertura",
    "ParentJobId": "00000000-0000-0000-0000-000000000000",
    "DivisionId": "<divisionId>",
    "Number": "2026 / 00114"
  }
]
```

</details>

`GET /api/jobs/{id}` devuelve un trabajo, con los ID y las fechas que importan al registrar tiempo en él: `ClientId`, `ProjectId`, `CompanyId`, `EntryDate`, `AgreedDate`, `ProjectBeginDate`, `ProjectEndDate`, `AllowsTimesheet`, `StageAllowsTimesheet`, `IsDraft` y `Blocked`, bajo `Job`.

## Proyectos y clientes

`GET /api/projects/lookup` busca proyectos por `name` (basta una parte), `clientId` o `clientName`. Envíe siempre `take`: sin él la lista vuelve vacía.

<details>
<summary>Búsqueda por nombre: solicitud y respuesta</summary>

```bash
curl "https://apiv2-{tenantName}.skillsworkflow.com/api/projects/lookup?name=Campanha&skip=0&take=20" \
  -H "Authorization: Bearer <your token>"
```

`200 OK`:

```json
[
  {
    "Id": "<projectId>",
    "ClientId": "<clientId>",
    "ClientName": "<client>",
    "ClientCode": "<client code>",
    "Name": "Campanha Verão 2026",
    "NameAndExternalId": "2026 / 00001 - Campanha Verão 2026",
    "Number": "2026 / 00001",
    "BeginDateUtc": "2026-04-01T09:00:00",
    "EndDateUtc": "2026-10-01T11:45:47.143"
  }
]
```

</details>

El cliente de un proyecto está en su `ClientId`. El proyecto y el cliente de un trabajo están en `ProjectId` y `ClientId` de `GET /api/jobs/{id}`.

## Tipos de trabajo

`GET /api/worktypes/lookup` lista los tipos de trabajo, cada uno con `Id`, `Name`, `Description` y `ExternalId`. Filtre con `companyId` y `businessObjectTypeId`, y pagine con `skip` y `take`. Relacione sus códigos de actividad con los tipos de trabajo mediante `ExternalId` o `Name`.

## Artículos relacionados

- [Introducción a la API de Skills Workflow](/docs/build-and-extend/api/api-getting-started)
- [Autenticación de la API](/docs/build-and-extend/api/api-authentication)
- [Hojas de tiempo](/docs/build-and-extend/api/client-api/timesheets)
- [Leave management](/docs/build-and-extend/api/client-api/leave-management)
- [Data Extraction API](/docs/build-and-extend/api/data-extraction-api)
