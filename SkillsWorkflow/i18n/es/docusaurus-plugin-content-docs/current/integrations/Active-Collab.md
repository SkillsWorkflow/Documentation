---
id: active-collab
title: 'Active Collab'
description: "ActiveCollab es el gestor de tareas diario de algunos equipos: un tablero de tareas, listas, comentarios y archivos adjuntos."
sidebar_label: Active Collab
---

### Descripción {#description}

ActiveCollab es el gestor de tareas diario en el que viven algunos equipos: un tablero de tareas, listas, comentarios y archivos adjuntos. Skills Workflow es donde esas tareas tienen que existir como jobs, para que se puedan costear, dotar de recursos, analizar en informes y facturar. Esta integración refleja uno en el otro de forma continua.

El valor está en que ningún equipo tiene que cambiar su forma de trabajar. Las personas que ejecutan mantienen su tablero en ActiveCollab; la agencia mantiene en Skills Workflow una imagen completa y actual del trabajo, incluida la conversación que lo rodea y no solo el título de la tarea. Cada comentario y cada archivo adjunto añadido en el tablero llega al job, de modo que el registro del job es de verdad la historia completa y no una carcasa vacía que obliga a ir a otro sitio para entenderla.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El intercambio se realiza a través de la API web de ActiveCollab, con una dirección y un token configurados por la agencia. No se necesitan archivos ni ninguna aplicación instalada localmente.

La integración está **basada en eventos**. ActiveCollab llama a Skills Workflow cada vez que ocurre algo en una tarea y Skills Workflow reacciona de inmediato: no hay ejecución programada ni espera. Como vuelve a leer la tarea completa desde ActiveCollab y no se fía de la notificación, un evento que llega tarde o desordenado deja igualmente el job correcto.

Las tareas existentes de un proyecto entero también se pueden **importar en bloque** bajo demanda, sin esperar a que cada una cambie individualmente. Así es como se incorpora a Skills Workflow un proyecto que ya está en marcha en ActiveCollab.

El intercambio es **unidireccional**: ActiveCollab es la fuente de verdad de la tarea y Skills Workflow la sigue.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

**Tareas → Jobs**

| Qué ocurre en ActiveCollab | Resultado en Skills Workflow |
| --- | --- |
| Se crea una tarea | Se crea un job, con su briefing, su etapa inicial, sus etiquetas y la persona que la abrió |
| Una tarea cambia de nombre, de etiquetas o de persona asignada | El job correspondiente se actualiza y las etiquetas que ya no están en la tarea se eliminan del job |
| Una tarea pasa a otra lista de tareas | El job pasa a la etapa de workflow correspondiente |
| Se añade un comentario a una tarea | El comentario aparece en el job |
| Se adjunta un archivo a una tarea | El archivo adjunto queda registrado en el job |

Cuando se crea un job, la integración trae también los comentarios que la tarea ya tenía, de modo que el job no empieza sin su historial.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Una cuenta de ActiveCollab con acceso a la API**, además de la dirección y el token con los que Skills Workflow se autentica.
- **Webhooks configurados en ActiveCollab** que apunten a Skills Workflow, para los eventos de tareas, comentarios y archivos adjuntos.
- **Un proyecto de Skills Workflow** correspondiente a cada proyecto de ActiveCollab que se deba reflejar, con su identificador de ActiveCollab.
- **Un acuerdo sobre qué lista de tareas corresponde a qué etapa de workflow**, y sobre el departamento y el tipo de asignación con los que deben crearse los nuevos jobs.

---

### A Tener en Cuenta {#good-to-know}

- **Los jobs y las tareas se emparejan por el identificador de la tarea de ActiveCollab**, almacenado en el job. No debe editarse manualmente.
- **Una actualización solo se aplica si el job ya existe.** Si una tarea nunca se importó, los cambios posteriores no tienen nada que actualizar. Es el motivo habitual por el que un cambio no aparece y se resuelve ejecutando la importación en bloque de ese proyecto.
- **Las listas de tareas tienen que corresponder a etapas reales.** Una tarea movida a una lista sin etapa correspondiente en Skills Workflow deja el job donde está.
- La integración es unidireccional: mover un job o editar su briefing en Skills Workflow no cambia la tarea en ActiveCollab.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| ActiveCollab-ProcessWebHook | Automatización | 2 | Activa | Único endpoint de entrada: envía cada evento de webhook de ActiveCollab a la automatización correspondiente de las que siguen |
| ActiveCollab-CreateTask | Automatización | 3 | Activa | Crea un job a partir de una nueva tarea de ActiveCollab |
| ActiveCollab-UpdateTask | Automatización | 2 | Activa | Actualiza los campos y las etiquetas de un job a partir de una tarea de ActiveCollab actualizada |
| ActiveCollab-TaskListChanged | Automatización | 2 | Activa | Mueve la etapa de un job cuando su tarea cambia de lista de tareas |
| ActiveCollab-CommentCreated | Automatización | 2 | Activa | Añade un comentario a un job a partir de un comentario de una tarea de ActiveCollab |
| ActiveCollab-AttachmentCreated | Automatización | 2 | Activa | Registra un comentario en el job cuando se adjunta un archivo en ActiveCollab |
| ActiveCollab-ImportProjectTasks | Automatización | 3 | Activa | Importación en bloque, bajo demanda, de las tareas de un proyecto entero de ActiveCollab |
| ActiveCollab-GetJobByExternalId | Consulta | 2 | Activa | Busca el job correspondiente a un id de tarea de ActiveCollab |
| ActiveCollab-GetProjectByExternalId | Consulta | 1 | Activa | Busca el proyecto de Skills Workflow correspondiente a un id de proyecto de ActiveCollab |
| ActiveCollab-GetStageByName | Consulta | 2 | Activa | Resuelve una etapa de workflow por nombre, para los cambios de lista de tareas |
| ActiveCollab-GetTransitionByName | Consulta | 2 | Activa | Resuelve una transición de workflow por nombre, para la creación de jobs |
| ActiveCollab-GetUserByEmail | Consulta | 2 | Activa | Busca un usuario de Skills Workflow por correo electrónico; ninguna automatización de esta exportación la llama |

Origen: `[Active Collab] [Integrations] Process WebHook v2 (Automation) {Active}.json`, `[Active Collab] [Integrations] Create Task v3 (Automation) {Active}.json`, `[Active Collab] [Integrations] Update Task v2 (Automation) {Active}.json`, `[Active Collab] [Integrations] Task List Changed v2 (Automation) {Active}.json`, `[Active Collab] [Integrations] Comment Created v2 (Automation) {Active}.json`, `[Active Collab] [Integrations] Attachment Created v2 (Automation) {Active}.json`, `[Active Collab] [Integrations] Import Project Tasks v3 (Automation) {Active}.json`, y las consultas con nombre anteriores.

#### Cómo Funciona {#how-it-works}

1. ActiveCollab llama a un único endpoint de webhook de Skills Workflow para cada evento; `ActiveCollab-ProcessWebHook` lee `Body.type` y pone en cola la automatización correspondiente como trabajo en segundo plano (confirmado por la coincidencia de los ids de automatización): `TaskCreated` → `ActiveCollab-CreateTask` (`5ce6bf8d-...`), `TaskUpdated` → `ActiveCollab-UpdateTask` (`0e7691b1-...`), `TaskListChanged`/`TaskListChangedFromReorder` → `ActiveCollab-TaskListChanged` (`ddd8e1a9-...`), `CommentCreated` → `ActiveCollab-CommentCreated` (`e344d852-...`), `AttachmentCreated` → `ActiveCollab-AttachmentCreated` (`109f79d5-...`). Cualquier otro tipo termina sin realizar ninguna acción.
2. **Creación**: `ActiveCollab-CreateTask` obtiene la tarea completa de ActiveCollab (`GET {host}/api/v1/projects/{id}/tasks/{id}`), resuelve el proyecto de Skills Workflow (`ActiveCollab-GetProjectByExternalId`), el usuario creador por correo electrónico, el departamento y el tipo de asignación, y después crea el job (`POST /api/jobs`), establece los campos personalizados, publica el briefing (`POST /api/documentBriefs`), aplica la transición inicial (`ActiveCollab-GetTransitionByName`, `POST /api/posts`), trae los comentarios existentes de ActiveCollab y etiqueta el job.
3. **Actualización**: `ActiveCollab-UpdateTask` vuelve a obtener la tarea, encuentra el job por el id externo, actualiza el briefing, modifica el job (`PATCH /api/jobs/{id}`) y concilia las etiquetas (añade las nuevas y elimina las que ya no están).
4. **Cambio de etapa**: `ActiveCollab-TaskListChanged` obtiene de ActiveCollab el nombre de la nueva lista de tareas, lo resuelve a una etapa de Skills Workflow (`ActiveCollab-GetStageByName`), encuentra el job (`ActiveCollab-GetJobByExternalId`) y establece directamente su estado de workflow (`PUT /api/jobs/{id}/workflowstate`).
5. **Comentarios y archivos adjuntos**: `ActiveCollab-CommentCreated` y `ActiveCollab-AttachmentCreated` publican el comentario o el archivo adjunto en el job correspondiente (`POST /api/v3/posts`).
6. **Importación en bloque**: `ActiveCollab-ImportProjectTasks`, ejecutada bajo demanda para un proyecto, obtiene todas las tareas de ese proyecto de ActiveCollab y comprueba cada una con los valores del campo personalizado `ActiveCollabId` que ya existen en Skills Workflow, para importar solo lo que todavía no está.

#### Puntos de Contacto con el Sistema Externo {#external-system-contact-points}

- API de ActiveCollab (`{host}` procedente de una clave de configuración `Config`): `GET /api/v1/projects/{id}/tasks/{id}`, `GET /api/v1/projects/{id}/tasks`, `GET /api/v1/projects/{id}/task-lists/{id}`, `GET /api/v1/users/{id}`, `GET /api/v1/comments/task/{id}`, `POST /api/v1/projects/{id}/tasks/{id}/subtasks`.
- Entrada: ActiveCollab llama al endpoint de `ActiveCollab-ProcessWebHook` para cada evento de tarea, comentario o archivo adjunto.
- API y analíticas propias de Skills Workflow: las consultas con nombre anteriores; `POST /api/jobs`, `PATCH /api/jobs/{id}`, `PUT /api/jobs/{id}/workflowstate`, `POST /api/documentBriefs`, `POST /api/posts`, `POST /api/v3/document/{id}/tags`, `PUT /api/v3/documentUserFieldValues`.

#### Configuración {#configuration}

- Una clave de configuración `Config`: contiene el host y el token de ActiveCollab. Los valores no forman parte de la exportación.
- Campo personalizado **`ActiveCollabId`** en Deliverable: enlaza un job con el id de su tarea de ActiveCollab; se usa en las búsquedas y para detectar las tareas ya importadas.
- `Parameters.departmentName` y `Parameters.assignmentType`: se usan para resolver qué departamento y qué tipo de asignación reciben los nuevos jobs; sus valores no forman parte de la exportación.

#### Preguntas Abiertas {#open-questions}

- Ninguna automatización exportada llama a `ActiveCollab-GetUserByEmail`; los demás flujos llaman directamente a `GET /api/users/email?email=`, por lo que no se puede determinar si esta consulta se usa en otro lugar.
- La forma en que ActiveCollab está configurado para enviar sus webhooks a `ActiveCollab-ProcessWebHook` (qué eventos, qué proyectos) no forma parte de esta exportación.
