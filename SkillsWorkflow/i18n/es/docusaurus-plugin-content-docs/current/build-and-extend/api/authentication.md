---
id: api-authentication
title: Autenticación de la API
description: "Autentique las llamadas a la API de Skills Workflow con un token de acceso personal de un usuario de integración dedicado, o con credenciales de aplicación, y sepa como qué usuario se ejecuta cada llamada y qué roles necesita."
sidebar_label: Autenticación
sidebar_position: -2
---

Cada solicitud a la API se ejecuta como un usuario de Skills Workflow y solo puede hacer lo que permiten los roles de ese usuario. Las credenciales que envía deciden cuál es ese usuario.

| Usted envía | La solicitud se ejecuta como | Con los roles de |
| --- | --- | --- |
| `Authorization: Bearer <personal access token>` | El usuario que creó el token | Ese usuario, tal como está en el momento de la llamada |
| `X-AppTenant`, `X-AppId`, `X-AppSecret` | El usuario administrador del tenant | El administrador, que tiene todos los roles |
| `X-AppTenant`, `X-AppId`, `X-AppSecret` y `X-AppUser: <user ID>` | El usuario de `X-AppUser` | Ese usuario |

Use un token de acceso personal en una integración nueva.

## Token de acceso personal

Un token de acceso personal pertenece a un usuario. Envíelo en el encabezado `Authorization`, después de `Bearer `, con cada solicitud:

```bash
curl https://apiv2-{tenantName}.skillsworkflow.com/api/users/me \
  -H "Authorization: Bearer <your token>"
```

El token solo funciona en ese encabezado y solo con el prefijo `Bearer `. Si se envía sin `Bearer `, o en cualquier otro encabezado, la solicitud recibe `401 Unauthorized`.

### Configurar un usuario de integración

Dé a la integración su propio usuario, con solo los roles que la integración necesita. Las hojas de tiempo que registre para otros empleados mostrarán entonces a ese usuario como quien las introdujo.

1. Cree un usuario para la integración. Consulte [Crear usuario](/docs/administration/users/create-user).
2. Dele un perfil o roles que permitan las llamadas que hace su integración. Cada guía lista los roles de sus llamadas, por ejemplo [Hojas de tiempo](/docs/build-and-extend/api/client-api/timesheets#before-you-start). Consulte [System Roles and Profiles](/docs/administration/system-roles-profiles).
3. Inicie sesión en la aplicación web como ese usuario. Iniciar sesión con **Ingresa como delegado** no funciona: los tokens no se pueden gestionar en una sesión delegada.
4. Cree el token en el perfil del usuario, en **Tokens de acceso personal**. Consulte [Tokens de acceso personal](/docs/administration/users/personal-access-tokens).
5. Guarde el token en el almacén de secretos de su integración y anote su fecha de caducidad. Un token dura como máximo 365 días: cree el siguiente antes de que caduque.

Para comprobar el usuario y sus roles, llame a `GET /api/users/me` y `GET /api/v3/users/me/roles` con el token. Un usuario con `"IsAdministrator": true` supera todas las comprobaciones de roles.

Cuando cambian los roles del usuario de integración, el token recibe el cambio en la siguiente llamada. No necesita un token nuevo.

### Actuar sobre los registros de otros usuarios

El token siempre actúa como su propio usuario. Para crear o cambiar registros que pertenecen a otros usuarios, como las hojas de tiempo o las ausencias de otros empleados, envíe el ID del otro usuario en el cuerpo de la solicitud y dé al usuario de integración el rol que permite actuar por otros. Cada guía indica ese rol:

| Registros | Campo que nombra al otro usuario | Rol adicional |
| --- | --- | --- |
| Hojas de tiempo | `createdById` | `TimesheetCreateForAnyUser` |
| Ausencias | `UserId` | `CanManageOthersLeaves` |

Los registros conservan al usuario de integración como quien los introdujo. Consulte [Hojas de tiempo](/docs/build-and-extend/api/client-api/timesheets#log-time-for-another-user).

### Lo que un token no puede hacer

Una solicitud hecha con un token de acceso personal no puede:

- crear ni revocar tokens de acceso personal;
- cambiar el nombre de usuario, el correo electrónico ni los nombres de inicio de sesión de un usuario.

Estas solicitudes reciben `403 Forbidden` con *This operation is not available with a personal access token.*

## Credenciales de aplicación

Las credenciales de aplicación pertenecen al tenant, no a un usuario. El soporte de Skills Workflow las facilita bajo petición.

Envíelas como encabezados con cada solicitud:

```http
X-AppTenant: <TenantId>
X-AppId: <AppId>
X-AppSecret: <AppSecret>
X-AppUser: <userId>
```

`X-AppTenant` es el ID del tenant facilitado con las credenciales, no el `{tenantName}` de la dirección. `X-AppUser` es opcional y acepta un ID de usuario (un GUID):

- Sin `X-AppUser`, la solicitud se ejecuta como el usuario administrador del tenant, que tiene todos los roles.
- Con `X-AppUser`, se ejecuta como ese usuario, con los roles de ese usuario.

Quien tenga las credenciales de aplicación puede actuar como cualquier usuario del tenant. Manténgalas fuera de los scripts que otras personas puedan leer.

## Artículos relacionados

- [Tokens de acceso personal](/docs/administration/users/personal-access-tokens)
- [Introducción a la API de Skills Workflow](/docs/build-and-extend/api/api-getting-started)
- [Encontrar IDs con la API](/docs/build-and-extend/api/api-finding-ids)
- [System Roles and Profiles](/docs/administration/system-roles-profiles)
- [Segundo paso al iniciar sesión](/docs/administration/users/second-sign-in-step)
