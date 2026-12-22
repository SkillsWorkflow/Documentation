---
id: wms
title: 'WMS'
description: "WMS es un Work Management System independiente que funciona junto a Skills Workflow; cada uno contiene el mismo trabajo para un público distinto."
sidebar_label: WMS
---

:::info Integración en dos partes
"WMS" se entrega como dos paquetes del Marketplace, `WMS (Server)` y `WMS (Client)`, que comparten el mismo secreto de autenticación y el mismo patrón de llamada `/api/integration-workflows/{id}/execute` que usa el puente entre tenants [Client and Agencies](./client-and-agencies) en otra parte de esta exportación. Esto sugiere con fuerza que **WMS es otro tenant de Skills Workflow** que actúa como el Work Management System de la agencia y no un producto de terceros, aunque ningún archivo lo indica de forma explícita. Las dos mitades se documentan juntas en esta página: **Server** recibe los eventos de WMS y crea o actualiza registros aquí; **Client** envía a WMS los eventos propios de este tenant.
:::

### Descripción {#description}

WMS es un Work Management System independiente que funciona junto a Skills Workflow; cada uno contiene el mismo trabajo para un público distinto. Esta integración mantiene los dos reflejados de forma continua, en ambos sentidos, de modo que para las personas que lo usan un job existe una sola vez, con independencia del sistema en el que se encuentren.

Es la sincronización bidireccional más completa de esta sección. No intercambia un tipo de documento en el momento de la aprobación, sino que refleja el propio registro de trabajo y todo lo que lleva asociado: el proyecto, el job, el briefing, los comentarios, quién está asignado y los productos del cliente. Cuando cualquiera de ellos cambia en un lado, el otro lo sigue.

El valor está en que ninguno de los dos grupos tiene que moverse. Los equipos que trabajan en WMS siguen trabajando allí; los equipos que trabajan en Skills Workflow siguen trabajando aquí; y ninguno ve una copia desactualizada ni espera a que alguien transmita un estado. Los dos sistemas se comportan como un único registro compartido con dos puertas de entrada.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

Los dos sistemas se llaman directamente a través de la web. Cada solicitud, en cualquiera de los sentidos, lleva un secreto compartido que el lado receptor comprueba antes de aceptar nada, y una solicitud que no supera esa comprobación se rechaza directamente.

El intercambio está **basado en eventos en ambos sentidos**: se ejecuta cuando algo cambia, no según una programación, por lo que los dos lados se mantienen al mismo paso de forma continua y no convergen al final de una ejecución.

Los cambios entrantes se **ponen en cola y se procesan en segundo plano**, no se aplican en línea, por lo que una ráfaga de actividad en un lado no ralentiza al otro, y cada cambio lleva un contador de reintentos para que se pueda volver a intentar y no se pierda.

---

### Qué se Intercambia {#what-is-exchanged}

Los dos sentidos cubren lo mismo:

| Registro | Creado | Actualizado | Cambio de etapa | Eliminado |
| --- | --- | --- | --- | --- |
| **Proyecto** | ✓ | ✓ | ✓ | |
| **Job** | ✓ | ✓ | ✓ | |
| **Briefing** | ✓ | | | |
| **Comentario** | ✓ | ✓ | | |
| **Asignación** (quién está en el job) | ✓ | | | ✓ |
| **Producto del cliente** | | ✓ | | |

Cuando llega un job que pertenece a un proyecto que el lado receptor todavía no tiene, **primero se crea el proyecto**, después el job dentro de él y después se asigna el equipo, de modo que el trabajo nunca llega huérfano.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Las direcciones de ambos sistemas** y un secreto compartido acordado entre ellos.
- **Etapas de workflow coincidentes** en ambos lados, para que un cambio de etapa en uno se pueda aplicar en el otro.
- **Un acuerdo sobre el alcance**: qué departamentos y qué tipos de registro deben cruzar. Algunos eventos se filtran deliberadamente; consulte *A Tener en Cuenta*.

---

### A Tener en Cuenta {#good-to-know}

- **No todo cruza.** Las actualizaciones de jobs, por ejemplo, se pueden limitar a un departamento concreto, de modo que solo se refleja el trabajo que importa al otro sistema.
- **Los cambios de etapa de los proyectos son condicionales**: un proyecto solo comunica su cambio de etapa si realmente tiene jobs dentro, lo que evita que los proyectos vacíos generen ruido.
- **Una solicitud rechazada es silenciosa por diseño.** Una solicitud cuyo secreto compartido no coincide se rechaza sin efectos secundarios, por lo que una conexión mal configurada falla de forma cerrada y no escribe datos incorrectos.
- Como la sincronización es bidireccional y está basada en eventos, se espera que un cambio hecho en cualquiera de los lados aparezca en el otro en instantes; una diferencia persistente en un solo sentido apunta a la conexión y no al tiempo.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

**Lado Server** (recibe de WMS: `[WMS (Server)] [Integrations] Wms-...`):

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| Wms-ProcessWebhookTask | Automatización | 17 | Activa | Único endpoint de entrada: valida el secreto compartido y pone en cola `Wms-ExecuteWebhookTask` |
| Wms-ExecuteWebhookTask | Automatización | 18 | Activa | Distribuye, según el tipo de evento y el tipo de documento, a la automatización de las que siguen que lo gestiona |
| Wms-CreateJobAndProject | Automatización | 18 | Activa | Crea un job (y su proyecto, si es nuevo) a partir de un evento entrante de Deliverable creado |
| Wms-UpdateJob | Automatización | 19 | Activa | Actualiza un job (y modifica su proyecto) a partir de un evento entrante de Deliverable actualizado |
| Wms-MoveStage | Automatización | 17 | Activa | Mueve la etapa de un job a partir de un evento entrante de cambio de etapa de Deliverable |
| Wms-MoveProjectStage | Automatización | 1 | Activa | Mueve la etapa de un proyecto a partir de un evento entrante de cambio de etapa de Project |
| Wms-CreateDocumentBrief | Automatización | 17 | Activa | Crea un briefing a partir de un evento entrante de DocumentBrief creado |
| Wms-CreateOrUpdatePost | Automatización | 17 | Activa | Crea o actualiza un comentario a partir de un evento entrante de Post |
| Wms-CreateOrDeleteAssignment | Automatización | 17 | Activa | Crea o elimina una asignación de equipo a partir de un evento entrante de Assignment |
| Wms-UpdateProject | Automatización | 17 | Activa | Actualiza un proyecto a partir de un evento entrante de Project actualizado |
| Wms-UpdateProduct | Automatización | 17 | Activa | Actualiza un producto comercial a partir de un evento entrante de CommercialClientProduct actualizado |
| Wms-TestQuery | Automatización | 17 | Activa | Diagnóstico: ejecuta `wms-automation_ProjectLookup`; no forma parte del flujo de producción |
| 12 consultas con nombre de apoyo `wms-automation_*` | Consulta | varias | Activa | Buscan y validan los registros sobre los que actúa cada una de las automatizaciones anteriores |

**Lado Client** (envía a WMS: `[WMS (Client)] [Integrations] Wms...`):

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| Wms - On Job Created | Automatización | 18 | Activa | Envía a WMS un nuevo job (con sus briefings y asignaciones) |
| Wms - On Job Updated | Automatización | 17 | Activa | Envía a WMS la actualización de un job |
| Wms - On Stage Changed | Automatización | 18 | Activa | Envía a WMS el cambio de etapa de un job |
| Wms - On Project Updated | Automatización | 17 | Activa | Envía a WMS la actualización de un proyecto |
| Wms - On Project Stage Changed | Automatización | 2 | Activa | Envía a WMS el cambio de etapa de un proyecto, si el proyecto tiene jobs válidos |
| Wms - On DocumentBrief Created | Automatización | 17 | Activa | Envía a WMS un nuevo briefing |
| Wms - On Post Created | Automatización | 17 | Activa | Envía a WMS un nuevo comentario |
| Wms - On Assignment Created Or Deleted | Automatización | 17 | Activa | Envía a WMS una asignación o una desasignación de equipo |
| Wms - On Product Updated | Automatización | 17 | Activa | Envía a WMS la actualización de un producto comercial |
| Wms-CreateDocumentBriefEvent | Webhook | 17 | Activo | Se dispara al crearse un DocumentBrief |
| Wms-CreatePostEvent | Webhook | 17 | Activo | Se dispara al crearse un Post |
| Wms-CreatedAssignmentEvent / Wms-DeleteAssignmentEvent | Webhook | 17 | Activo | Se disparan al crearse o eliminarse una Assignment |
| Wms-OnJobStageChange | Webhook | 17 | Activo | Se dispara con `StageUpdated` de Deliverable |
| Wms-OnProjectStageChange | Webhook | 1 | Activo | Se dispara con `StageUpdated` de Project |
| Wms-UpdateJobEvent | Webhook | 17 | Activo | Se dispara con `Updated` de Deliverable, filtrado a un departamento concreto |
| Wms-UpdateProjectEvent | Webhook | 17 | Activo | Se dispara con `Updated` de Project |
| Wms-UpdatedCommercialClientProduct | Webhook | 17 | Activo | Se dispara con `Updated` de CommercialClientProduct |
| 12 consultas con nombre de apoyo `wms-automation*` | Consulta | varias | Activa | Construyen los datos que cada automatización envía a WMS |

Origen: archivos bajo `[WMS (Server)] [Integrations] Wms-...` / `wms-automation_...` (27 archivos, 26 componentes distintos) y `[WMS (Client)] [Integrations] Wms...` / `wms-automation...` (30 archivos, 30 componentes distintos) en la exportación del Marketplace.

#### Cómo Funciona {#how-it-works}

**Recepción desde WMS (lado Server):**
1. WMS llama al endpoint de `Wms-ProcessWebhookTask`. Este comprueba la cabecera de la solicitud `x-shared-secret` con un valor escrito en el código; si no coincide o el cuerpo está vacío, termina sin procesar nada. Después añade un `retryCount` de `0` si falta y pone en cola `Wms-ExecuteWebhookTask` (confirmado por la coincidencia del id de automatización `1ab7d093-249b-41bf-a099-443c98b5663c`) como trabajo en segundo plano con los datos codificados en Base64.
2. `Wms-ExecuteWebhookTask` decodifica los datos y distribuye según `Payload.type` (`Created` / `Updated` / `StageUpdated` / `Deleted`) combinado con `Payload.documentType`:
   - `Created` + `Deliverable` → `Wms-CreateJobAndProject`; `+ DocumentBrief` → `Wms-CreateDocumentBrief`; `+ Post` → `Wms-CreateOrUpdatePost`; `+ Assignment` → `Wms-CreateOrDeleteAssignment`.
   - `Updated` + `Deliverable` → `Wms-UpdateJob`; `+ Project` → `Wms-UpdateProject`; `+ Post` → `Wms-CreateOrUpdatePost`; `+ CommercialClientProduct` → `Wms-UpdateProduct`.
   - `StageUpdated` + `Deliverable` → `Wms-MoveStage`; `+ Project` → `Wms-MoveProjectStage`.
   - `Deleted` + `Assignment` → `Wms-CreateOrDeleteAssignment`.
3. Cada automatización de destino ejecuta su propia consulta de búsqueda (por ejemplo, `wms-automation_jobDataLookup`, `wms-automation_ProjectDataLookup`, `wms-automation_AssignmentDataLookup`) y aplica el cambio mediante la API propia de Skills Workflow (`POST /api/jobs`, `POST /api/v3/projects`, `POST /api/documentBriefs`, `POST /api/posts`, `PATCH /api/jobs/{id}`, `PATCH /api/projects/{id}`, `PATCH /api/commercialproducts/{id}`).
4. `Wms-CreateJobAndProject` además crea primero el proyecto si `wms-automation_ProjectLookup` no encuentra ninguno y después pasa tanto el nuevo proyecto como el job a su primera etapa disponible.

**Envío a WMS (lado Client):**
1. Cada una de las 9 automatizaciones "Wms - On ..." la dispara su webhook correspondiente, ejecuta una consulta de búsqueda para validar y construir los datos (por ejemplo, `wms-automation_jobLookupById`, `wms-automation_ProjectLookupById`, `wms-automation_AssignmentById`) y envía el resultado con `POST` a `{host}/api/integration-workflows/{automationId}/execute`, donde llega a `Wms-ProcessWebhookTask` del lado Server. El host de destino y el id de la automatización de destino se leen de una clave de configuración `Parameters` (o, en el caso de Project Stage Changed, `Config`), no están escritos en el código, por lo que el entorno o el tenant de WMS que recibe cada tipo de evento se puede configurar por automatización.
2. Algunas envían contexto adicional además del registro en sí: `Wms - On Job Created` obtiene también los briefings del job y del proyecto (`GET /api/documentBriefs?...`) y las asignaciones de equipo del proyecto (`wms-automation_ProjectAssignmentsById`); `Wms - On Assignment Created Or Deleted` comprueba primero que el job y el proyecto siguen siendo válidos (`wms-automation_jobIsValidById`, `wms-automation_ProjectIsValidById`); `Wms - On Project Stage Changed` solo envía si el proyecto tiene jobs válidos dentro (`wms-automation-ProjectHasValidJobs`).
3. `Wms-UpdateJobEvent` está filtrado en el propio webhook a un único departamento (id `284db428-3d20-4a2b-81d6-35033e0caaa2`): las actualizaciones de jobs de fuera de ese departamento no llegan a WMS.

#### Puntos de Contacto con el Sistema Externo {#external-system-contact-points}

- Client → WMS: `POST {host}/api/integration-workflows/{automationId}/execute`, cabecera `x-shared-secret`. El host y el id de la automatización son valores de configuración de cada automatización, no fijos.
- WMS → Server: llamadas entrantes al endpoint HTTP propio de `Wms-ProcessWebhookTask` (URL no incluida), autenticadas con la misma cabecera.
- API y analíticas propias de Skills Workflow en cada lado: las consultas con nombre `wms-automation*`; `POST /api/jobs`, `POST /api/v3/projects`, `POST /api/documentBriefs`, `POST /api/posts`, `PATCH /api/jobs/{id}`, `PATCH /api/projects/{id}`, `PATCH /api/commercialproducts/{id}`, `PUT /api/v3/documentUserFieldValues`, `PUT /api/v3/post-comments/{id}`, `GET /api/documentBriefs`.

#### Configuración {#configuration}

- Lado Server: el secreto compartido que valida `Wms-ProcessWebhookTask` está escrito en el código de la automatización y no en una clave de configuración.
- Lado Client: clave de configuración **`Parameters`** (y, de forma incoherente, `Config` en `Wms - On Project Stage Changed`): contiene `host` y `automationId` para cada automatización.
- Los valores no forman parte de la exportación.

:::danger Credencial encontrada en la exportación
Los 9 webhooks del lado Client llevan el mismo valor de `secret` compartido escrito en su propio JSON, que coincide con el valor que `Wms-ProcessWebhookTask` comprueba en el lado Server. El valor no se reproduce aquí. Si esta exportación es auténtica, considérelo comprometido y sustitúyalo; como ambos lados usan el mismo secreto, sustituirlo exige actualizar los dos.
:::

#### Preguntas Abiertas {#open-questions}

- En ninguna parte de la exportación se indica si "WMS" es realmente otro tenant de Skills Workflow (como sugieren el patrón de URL y el mecanismo de secreto compartido) o un producto de terceros construido con la misma forma de API.
- `Wms-TestQuery` parece una automatización de diagnóstico que quedó olvidada y no una parte de la tabla de distribución de producción.
- No se explica por qué `Wms - On Project Stage Changed` lee una clave de configuración `Config` mientras que todas las demás automatizaciones del lado Client leen `Parameters`; posiblemente sea una incoherencia de nombres introducida al añadirla más tarde (su versión, v2, es muy inferior a las v17/v18 de las demás).
- La exportación no explica por qué `Wms-UpdateJobEvent` está limitado a un único departamento mientras que los demás eventos de Deliverable no lo están.
