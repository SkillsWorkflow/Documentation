---
id: azure-devops
title: 'Azure DevOps'
description: "Azure DevOps (Boards) es donde el equipo de desarrollo sigue sus work items."
sidebar_label: Azure DevOps
---

### Descripción {#description}

Azure DevOps (Boards) es donde el equipo de desarrollo sigue sus work items. Skills Workflow es donde se abrió, se priorizó y se aprobó el ticket. Esta integración mantiene los dos al mismo paso, de modo que un ticket no tiene que registrarse dos veces y los dos registros no se desajustan.

La carencia que cubre es conocida: se informa de un error y se aprueba en Skills Workflow, después alguien lo vuelve a escribir en Azure DevOps y, a partir de ese momento, los dos sistemas llevan vidas separadas. El desarrollador cierra el work item; el solicitante sigue viendo el ticket abierto. Con esta integración, el work item se crea a partir del ticket, lleva consigo el archivo adjunto del briefing y sigue automáticamente la etapa del ticket, con el cambio atribuido a quien realmente lo movió y no a una cuenta de servicio.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El intercambio se realiza a través de la API REST de Azure DevOps, autenticada con un token de acceso guardado en la configuración de Skills Workflow. No se necesitan archivos ni ninguna aplicación instalada localmente.

Está **basado en eventos** y funciona en un solo sentido: Skills Workflow es la fuente de verdad del ticket y Azure DevOps lo sigue. Nada de lo que se hace en el tablero se escribe de vuelta en Skills Workflow.

---

### Intercambio de Datos (Desde Skills Workflow) {#data-exchange-from-skills-workflow}

**Tickets → Work items de tipo Bug**

Para cada ticket que cumple las condiciones se crea un work item, en la iteración actual del equipo, con el archivo adjunto al briefing del ticket subido a él.

No todos los tickets cumplen las condiciones. Un ticket se omite, de forma deliberada y sin crear nada, cuando es una personalización, cuando ya tiene un work item o cuando no está marcado como encontrado en una build.

**Cambios de etapa → estado del work item**

A medida que el ticket avanza, el estado del work item se actualiza para que coincida:

| El ticket pasa a | Estado en Azure DevOps |
| --- | --- |
| Approved by PM | Approved by PM |
| PM Tests | PM Validation(Dev) |
| To Install | Done |

La actualización se registra con la dirección de correo electrónico de la persona que movió el ticket, de modo que el tablero muestra quién hizo realmente el cambio.

Cualquier otro cambio de etapa se ignora, por lo que los movimientos no relacionados en Skills Workflow no generan ruido en el tablero.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Una organización, un proyecto y un equipo de Azure DevOps**, y un token de acceso con permiso para crear y actualizar work items y subir archivos adjuntos.
- **Las tres etapas de workflow** anteriores en el tipo de documento del ticket, con nombres que permitan emparejarlas.
- **Direcciones de correo electrónico de usuario que coincidan** entre Skills Workflow y Azure DevOps, para que el cambio de estado se pueda atribuir correctamente.

---

### A Tener en Cuenta {#good-to-know}

- **Solo las tres etapas anteriores mueven el work item.** Si se cambia el nombre de esas etapas, hay que actualizar la correspondencia para que coincida.
- **Un ticket solo crea un work item**: la integración lo comprueba primero, por lo que volver a dispararla no produce duplicados.
- **Las personalizaciones quedan excluidas por diseño**, al igual que los tickets no encontrados en una build.
- La integración es unidireccional. Cerrar un work item en Azure DevOps no mueve el ticket en Skills Workflow.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| Azure DevOps - Create Work Item in Visual Studio | Automatización | 2 | Activa | Crea un work item de tipo Bug en Azure DevOps para un deliverable que cumple las condiciones, con el archivo de su briefing adjunto |
| Azure DevOps - Update work item stage | Automatización | 1 | Activa | Actualiza el `System.State` del work item de Azure DevOps cuando cambia la etapa del deliverable de Skills Workflow |
| Azure DevOps - Update work item stage based on Ticket stage | Webhook | 1 | Activo | Dispara "Update work item stage" cada vez que la etapa de un deliverable cambia a To Install, Approved by PM o PM Tests |

Origen: `[Azure DevOps] [Integrations] Create Work Item in Azure DevOps v2 (Automation) {Active}.json`, `[Azure DevOps] [Integrations] Update work item stage v1 (Automation) {Active}.json`, `[Azure DevOps] [Integrations] Update work item stage based on Ticket stage v1 (Webhook) {Active}.json`.

#### Cómo Funciona {#how-it-works}

**Creación de un work item** (`Create Work Item in Azure DevOps`, disparada bajo demanda por una solicitud entrante que lleva `event.documentId.id`; la exportación no incluye el webhook o el botón que la dispara):
1. `POST /api/analytics/globalQuery/GetJobWorkItemAndBriefById/execute` busca el deliverable y el briefing por id y comprueba los indicadores `IsCustomization`, `HasWorkItem` y `HasFoundInBuild`. Si es una personalización, ya tiene un work item o no se encontró en la build, la automatización termina sin crear nada.
2. En caso contrario, lee la clave de configuración `AzureDevOps` para obtener el token de autenticación, obtiene la iteración actual del equipo (`GET .../<team>/_apis/work/teamsettings/iterations`) y crea el work item (`POST .../_apis/wit/workitems/$Bug`).
3. Descarga el archivo del briefing desde Skills Workflow (`GET /api/v3/file-system/files/{id}/content`, y después el enlace de descarga devuelto), lo adjunta al nuevo work item (`POST .../_apis/wit/attachments`, y después `PATCH .../_apis/wit/workitems/{id}` para enlazar el archivo adjunto) y escribe el resultado de vuelta en el deliverable (`POST /api/posts`).

**Sincronización del estado** (webhook `Update work item stage based on Ticket stage` → automatización `Update work item stage`, confirmado por la coincidencia del id de automatización `4369ef13-ade2-4bb1-a60f-8909a0b1a0fe`):
1. El webhook escucha los eventos `StageUpdated` en `Skill.Module.BusinessObjects.Deliverable` cuando el nombre de la transición es "To Install", "Approved by PM" o "PM Tests".
2. La automatización busca el work item y el correo electrónico del usuario (`POST /api/analytics/globalQuery/execute?queryName=WorkItemUserMail`), asigna el nombre de la transición a un estado de Azure DevOps (`To Install`→`Done`, `PM Tests`→`PM Validation(Dev)`, `Approved by PM`→`Approved by PM`) y pone en cola una modificación en segundo plano de los campos `System.State` y `System.ChangedBy` del work item (id del workflow de destino `7d5b3107-0afb-4f2f-87c0-aa746dd3f77c`, que no forma parte de esta exportación).

#### Puntos de Contacto con el Sistema Externo {#external-system-contact-points}

- API REST de Azure DevOps v6.0, organización `<organization>`, proyecto `<project>`, equipo `<team>` (`dev.azure.com/<organization>/<project>/...`):
  - `GET .../<team>/_apis/work/teamsettings/iterations`
  - `POST .../_apis/wit/workitems/$Bug`
  - `PATCH .../_apis/wit/workitems/{id}`
  - `POST .../_apis/wit/attachments`
  - Autenticación: token bearer/PAT leído de la clave de configuración `AzureDevOps`.
- Endpoints de la API y de las analíticas propias de Skills Workflow: consultas globales `GetJobWorkItemAndBriefById` y `WorkItemUserMail`, `/api/v3/file-system/files/{id}/content`, `/api/posts`.

#### Configuración {#configuration}

- Clave de configuración **`AzureDevOps`**: contiene el token de acceso de Azure DevOps. Su contenido no forma parte de la exportación.
- Dos consultas globales (de analíticas) de Skills Workflow, `GetJobWorkItemAndBriefById` y `WorkItemUserMail`, se referencian por nombre pero no están incluidas en esta exportación; su lógica exacta (cómo se determinan "customization" y "found in build") no se puede determinar.

#### Preguntas Abiertas {#open-questions}

- Lo que dispara `Create Work Item in Azure DevOps` (un webhook, un botón de un panel u otra automatización) no está incluido en esta exportación.
- El workflow de destino en segundo plano `7d5b3107-0afb-4f2f-87c0-aa746dd3f77c`, que es el que realmente modifica el estado en Azure DevOps, no forma parte de esta exportación.
