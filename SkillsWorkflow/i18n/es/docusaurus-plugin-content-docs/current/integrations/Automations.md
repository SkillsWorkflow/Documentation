---
id: automations
title: 'Automatizaciones Genéricas'
description: "A diferencia de las demás integraciones de esta sección, esta no está vinculada a un sistema externo concreto."
sidebar_label: Automatizaciones Genéricas
---

### Descripción {#description}

**Generic Create Project** es un endpoint de `Skills Workflow`.

A diferencia de las demás integraciones de esta sección, esta no está vinculada a un sistema externo concreto. Es un punto de entrada ya preparado y protegido por credenciales que permite a **cualquier** sistema crear un proyecto en Skills Workflow llamando a una dirección web, sin que antes haya que construir una integración a medida.

Ese es su valor. Cuando la intranet de un cliente, una herramienta interna, un formulario o una plataforma de automatización necesita abrir proyectos en Skills Workflow, la respuesta habitual es un proyecto de desarrollo: acordar el formato de los datos, construir una automatización, probarla y desplegarla. Este endpoint elimina ese paso para el caso más común. La agencia emite una clave a quien la necesite, este envía los datos del proyecto y el proyecto existe.

Es deliberadamente limitado: crea proyectos y nada más.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El endpoint es una **dirección web a la que el sistema que llama envía los datos**: Skills Workflow no consulta nada y no hay programación. Cada llamada se autentica con un id de aplicación y un secreto emitidos por la agencia, enviados como cabeceras de la solicitud. Una llamada sin credenciales válidas se rechaza directamente.

La respuesta es inmediata e indica a quien llama lo que ha ocurrido: el proyecto creado en caso de éxito o el motivo por el que se rechazó.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

**Una solicitud → un Proyecto**

El sistema que llama proporciona:

| Obligatorio | Significado |
| --- | --- |
| Nombre | El nombre del proyecto |
| Fecha de inicio | Cuándo empieza el proyecto |
| Cliente | El cliente al que pertenece el proyecto |
| Naturaleza del proyecto | El tipo de proyecto |
| Responsable del proyecto | El usuario que será su responsable; el proyecto se crea como si lo hubiera creado esta persona |
| Clasificación | La clasificación del proyecto |

Si todo está presente y es válido, el proyecto se crea y pasa automáticamente a su primera etapa de workflow disponible, de modo que llega listo para trabajar en él y no queda en un estado indefinido.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Un id de aplicación y un secreto** para cada sistema autorizado a llamar al endpoint, guardados en la configuración de Skills Workflow.
- **La dirección del endpoint**, que se entrega a quien realiza la integración.
- **Un acuerdo sobre los valores** que enviará quien llama para el cliente, la naturaleza del proyecto, el responsable del proyecto y la clasificación, ya que deben corresponder a registros que ya existen en Skills Workflow.

---

### Supervisión y Gestión de Errores {#monitoring-and-error-handling}

Como quien llama recibe la respuesta de forma síncrona, los fallos aparecen en su lado y no en silencio en Skills Workflow:

| Respuesta | Significado |
| --- | --- |
| No autorizado | Faltaba el id de aplicación o el secreto, o eran incorrectos |
| Rechazado | Faltaban uno o varios campos obligatorios en la solicitud |
| Denegado | Los datos estaban completos, pero Skills Workflow no pudo crear el proyecto; se devuelve el motivo |

No se crea nada a menos que toda la solicitud tenga éxito, por lo que una llamada fallida nunca deja un proyecto a medio hacer.

---

### A Tener en Cuenta {#good-to-know}

- **Solo proyectos.** Los jobs, los briefings y todo lo demás siguen necesitando su propia integración.
- **El proyecto se crea como el responsable indicado**, por lo que aparece en Skills Workflow atribuido a una persona real y no a una cuenta de sistema.
- Las credenciales son el punto de fallo habitual: si un sistema que funcionaba deja de crear proyectos, la clave es lo primero que hay que comprobar.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| Generic - Create Project | Automatización | 1 | Activa | Endpoint HTTP de entrada que autentica una solicitud y crea un proyecto de Skills Workflow |

Origen: `[Automations] [Integrations] Generic - Create Project v1 (Automation) {Active}.json`.

#### Cómo Funciona {#how-it-works}

La automatización se expone como un endpoint HTTP (`isApiCall: true` en todas las acciones, sin programador definido: se ejecuta bajo demanda cuando se la llama, no con un temporizador).

1. **Authenticate** (subflujo `AuthenticateSW`): lee la clave de configuración `Generic-Authentication`, que contiene la lista de pares `x-appId`/`x-appSecret` válidos, y comprueba con ella las cabeceras `X-AppId` / `X-AppSecret` de la solicitud entrante. Si falta alguna de las cabeceras o no coincide, la automatización devuelve `401 Unauthorized`.
2. **ValidateRequest**: valida que el cuerpo de la solicitud esté presente y contenga `name`, `beginDateUtc`, `clientId`, `projectNatureId`, `projectOwnerId` y `classificationId`. Si faltan campos, devuelve `400` con el error de validación como cuerpo.
3. **CreateProject**: `POST /api/v3/projects` con `OperationType: Create` y el cuerpo de la solicitud como `CreateModel`, con `X-AppUser` establecido en el `projectOwnerId` indicado por quien llama. Una respuesta distinta de `201` devuelve `400` con el contenido del error de la API.
4. **GetAvailableStages**: `GET /api/workflowStateTransitions?documentTypeName=Skill.Module.BusinessObjects.Project&documentId={projectId}` para encontrar la primera transición de workflow del proyecto.
5. **MoveStageToFirstAvailable**: `POST /api/posts` con una acción `Transition` para mover el nuevo proyecto a esa primera etapa disponible, borrando cualquier estado de workflow anterior.
6. En caso de éxito, devuelve `200` con el contenido del proyecto creado.

#### Puntos de Contacto con el Sistema Externo {#external-system-contact-points}

- Entrada: un endpoint HTTP de esta automatización (la URL no está presente en la exportación; las automatizaciones se invocan mediante su propia URL de ejecución, identificada por el id de la automatización).
- Salida (interna): llama a la API propia de Skills Workflow: `POST /api/v3/projects`, `GET /api/workflowStateTransitions`, `POST /api/posts`.
- Autenticación: par de cabeceras personalizadas `X-AppId` / `X-AppSecret`, validado con la clave de configuración `Generic-Authentication`.

#### Configuración {#configuration}

- Clave de configuración **`Generic-Authentication`**: contiene los valores de `x-appId` y `x-appSecret` aceptados. Su contenido no forma parte de la exportación.

#### Preguntas Abiertas {#open-questions}

- A partir de la exportación no se puede determinar qué sistema o sistemas externos llaman realmente a este endpoint: el componente es genérico por diseño y no está limitado a un tercero concreto.
- La URL del endpoint y los sistemas concretos autorizados mediante `Generic-Authentication` no se pueden determinar a partir de la exportación.
