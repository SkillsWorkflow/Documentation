---
id: api-getting-started
title: Introducción a la API de Skills Workflow
description: "Qué API de Skills Workflow usar para cada fin, la dirección de su API, los documentos Swagger y OpenAPI, una primera llamada con un token de acceso personal, la paginación, las fechas y las respuestas de error que puede recibir."
sidebar_label: Introducción
sidebar_position: -3
---

Una integración lee y cambia datos de Skills Workflow a través de la API REST de su entorno. Cada solicitud está autenticada, se ejecuta como un usuario de Skills Workflow y solo puede hacer lo que permiten los roles de ese usuario.

Para crear una integración:

1. Cree un usuario para la integración y un [token de acceso personal](/docs/administration/users/personal-access-tokens) para él. Consulte [Autenticación de la API](/docs/build-and-extend/api/api-authentication).
2. Haga una [primera llamada](#make-a-first-call) para comprobar la dirección y el token.
3. [Encuentre los ID](/docs/build-and-extend/api/api-finding-ids) de los usuarios, trabajos y proyectos a los que se refiere su sistema.
4. Siga la guía de su caso de uso, como [Hojas de tiempo](/docs/build-and-extend/api/client-api/timesheets) o [Leave management](/docs/build-and-extend/api/client-api/leave-management).

## Qué API usar

| Usted quiere | Use |
| --- | --- |
| Crear, leer, cambiar o eliminar registros uno a uno, como hojas de tiempo, ausencias y documentos | La [Client API](/docs/build-and-extend/api/client-api) |
| Leer grandes cantidades de datos para informes, paneles o un almacén de datos | La [Data Extraction API](/docs/build-and-extend/api/data-extraction-api) |
| Mantener usuarios y empleados sincronizados con otro sistema, emparejados por un External ID | La [Integration API](/docs/build-and-extend/api/integration-api) |
| Recibir un aviso cuando ocurra algo en Skills Workflow | [Webhooks](/docs/build-and-extend/api/webhooks) |

Las guías siguientes usan la Client API.

## Su dirección de API {#your-api-address}

La API de un entorno alojado está en `https://apiv2-{tenantName}.skillsworkflow.com`. Sustituya `{tenantName}` por el segmento completo asignado a su entorno, que puede incluir un sufijo de entorno o de región. Use la dirección de API facilitada para su entorno si difiere de este patrón.

Cada entorno (producción, pruebas y otros) tiene su propia dirección. Un token solo funciona en el entorno donde se creó. Lea los ID del entorno al que llama.

La dirección identifica su entorno. Una solicitud a una dirección que no pertenece a ningún entorno recibe `400 Bad Request` con *Invalid hostname. There is no tenant for this hostname.*

## Explorar los endpoints

Cada dirección de API sirve su propia referencia:

| Dirección | Contenido |
| --- | --- |
| `/swagger` | Swagger UI, con dos documentos para elegir: **SkillsWorkflow API v2** y **SkillsWorkflow API v3**. |
| `/openapi/v2.json` | El documento OpenAPI de los endpoints sin `/v3` en su ruta, como `/api/timesheets` y `/api/users/all/lookup`. |
| `/openapi/v3.json` | El documento OpenAPI de los endpoints bajo `/api/v3`, como `/api/v3/timesheets`. |

Importe un documento OpenAPI en Postman o en un generador de código para obtener todos los endpoints con sus parámetros y modelos.

## Hacer una primera llamada {#make-a-first-call}

`GET /api/users/me` devuelve el usuario como el que se ejecuta la solicitud. Úselo para comprobar que la dirección y el token funcionan.

```bash
curl https://apiv2-{tenantName}.skillsworkflow.com/api/users/me \
  -H "Authorization: Bearer <your token>"
```

`200 OK`, abreviado:

```json
{
  "UserId": "<userId>",
  "UserName": "<user name>",
  "Name": "<name>",
  "CompanyId": "<companyId>",
  "EmployeeId": "<employeeId>",
  "IsActive": true,
  "HasToFillTimesheets": false,
  "RequiredHours": 8.0
}
```

`UserId` es el ID que las demás llamadas aceptan para este usuario. Para ver los roles del usuario, llame a `GET /api/v3/users/me/roles`:

```json
{
  "Roles": ["TimesheetRead", "TimesheetWrite", "TimesheetCreate", "..."],
  "IsAdministrator": false
}
```

Un `401 Unauthorized` con el cuerpo vacío significa que no se aceptó el token. Consulte [Errores](#errors).

## Solicitudes y respuestas

- Envíe los cuerpos de las solicitudes como JSON, con `Content-Type: application/json`.
- Envíe las fechas como `yyyy-MM-dd`.
- Los ID son GUID. Los nombres de las propiedades en las respuestas empiezan por mayúscula, como en `UserId`.
- Los endpoints de listas y de búsqueda aceptan `skip` (registros que se omiten) y `take` (registros que se devuelven). Envíe siempre `take`: algunas búsquedas devuelven una lista vacía sin él, y algunas rechazan más de 100 con `400` y *take cannot exceed 100.*

## Errores {#errors}

| Estado | Cuerpo | Significado | Qué hacer |
| --- | --- | --- | --- |
| `400 Bad Request` | `Message` y `ModelState` (abajo) | La solicitud se entendió y una regla de validación la rechazó. | Lea los mensajes de `ModelState`, corrija los datos y envíelos de nuevo. |
| `401 Unauthorized` | Vacío | No hay token, el token es desconocido, ha caducado o está revocado, el token no lleva `Bearer `, o se envió en otro encabezado. | Envíe `Authorization: Bearer <token>` con un token activo. |
| `403 Forbidden` | Una cadena JSON, como `"User doesn't have permissions to get user."` | El usuario como el que se ejecuta la solicitud no tiene un rol para esta llamada. | Dé el rol al usuario, o use otra llamada. Consulte [System Roles and Profiles](/docs/administration/system-roles-profiles). |
| `404 Not Found` | Vacío, una cadena JSON como `"'user' not found."`, o un objeto con `"title": "Not Found"` | El ID o el valor que buscó no existe. | Compruebe el ID y que pertenece a este entorno. |
| `429 Too Many Requests` | *Too many failed personal access token attempts from this address. Try again later.* | Desde su dirección llegaron demasiadas solicitudes con tokens no válidos en un minuto. | Espere los segundos indicados en el encabezado `Retry-After` y corrija el token antes de reintentar. |

Un `400` lista cada campo rechazado en `ModelState`:

```json
{
  "Message": "The request is invalid.",
  "ModelState": {
    "Timesheet": ["Can only insert hours within the document dates."]
  }
}
```

Cuando una solicitud envía varios registros, `ModelState` también incluye `ErrorRowIndexes`, las posiciones, empezando en cero, de los registros rechazados en su matriz:

```json
{
  "Message": "The request is invalid.",
  "ModelState": {
    "Timesheet": ["User doesn't have permissions to insert timesheets."],
    "ErrorRowIndexes": ["0"]
  }
}
```

Registre el cuerpo completo del `400` junto con el registro que lo causó. Los mensajes indican la regla que lo rechazó.

## Artículos relacionados

- [Tokens de acceso personal](/docs/administration/users/personal-access-tokens)
- [Autenticación de la API](/docs/build-and-extend/api/api-authentication)
- [Encontrar IDs con la API](/docs/build-and-extend/api/api-finding-ids)
- [Hojas de tiempo](/docs/build-and-extend/api/client-api/timesheets)
- [Client API](/docs/build-and-extend/api/client-api)
- [Data Extraction API](/docs/build-and-extend/api/data-extraction-api)
