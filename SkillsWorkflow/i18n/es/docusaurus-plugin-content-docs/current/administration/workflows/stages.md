---
id: stages
title: Etapas
description: "Una etapa representa un estado en el que puede estar un documento en cualquier momento de su ciclo de vida."
sidebar_label: Etapas
sidebar_position: 2
---

## ¿Qué es una etapa? {#what-is-a-stage}

Una **etapa** representa un estado en el que puede estar un documento en cualquier momento de su ciclo de vida. Por ejemplo, un Deliverable puede pasar por etapas como *Draft*, *In Review*, *Approved* y *Closed*.

Todo workflow se construye a partir de una secuencia de etapas conectadas por [transiciones](/docs/administration/workflows/transitions).

---

## Propiedades {#properties}

| Propiedad | Descripción |
|----------|-------------|
| **Name** | El nombre visible de la etapa (p. ej. "In Review"). |
| **Color** | Un color hexadecimal que se usa para distinguir visualmente la etapa en la interfaz. |
| **Order** | Determina el orden de visualización. Debe ser único dentro del tipo de documento. |
| **Stage Type** | Clasifica la etapa; vea [Tipos de etapa](/docs/administration/workflows/stage-types). |
| **Delayed** | Marca la etapa como indicador de retraso para los informes. |
| **Visible to Client** | Si los usuarios externos del cliente pueden ver los documentos en esta etapa. |
| **Allows Timesheet** | Si los usuarios pueden registrar tiempo en los documentos en esta etapa. |
| **Percentage** | Un porcentaje de finalización (0–100) asociado a esta etapa. |
| **Suggest Percentage** | Si está activado, el sistema sugiere automáticamente el porcentaje de la etapa cuando se dispara una transición. |

<figure>

![img-box-shadow-sm](/img/workflow-management/stage-settings.png)
<figcaption>Propiedades de la etapa en Workflow Management, donde Allows Timesheet se muestra como Accepts hours y Delayed como Waiting on others.</figcaption>
</figure>

---

## Equipos de la etapa {#stage-teams}

Cada etapa puede tener **asignaciones de equipo** que controlan quién puede interactuar con los documentos en esa etapa.

Un equipo de etapa vincula un **tipo de asignación** (p. ej. Requester, Executor, Reviewer) a un conjunto de permisos:

| Permiso | Descripción |
|------------|-------------|
| **Allow Read** | El equipo puede ver el documento. |
| **Allow Write** | El equipo puede editar el documento. |
| **Allow Pending** | El equipo recibe notificaciones de pendientes/tareas. |
| **Must Send Notification** | Se envía una notificación a los miembros del equipo cuando un documento entra en esta etapa. |

<figure>

![img-box-shadow-sm](/img/workflow-management/stage-team-access.png)
<figcaption>Equipos de la etapa en Workflow Management. Las columnas R, W, P y N son Allow Read, Allow Write, Allow Pending y Must Send Notification.</figcaption>
</figure>

:::tip
Use los equipos de etapa para garantizar que solo las personas adecuadas puedan ver y editar los documentos en cada paso. Por ejemplo, puede que solo el equipo *Executor* tenga acceso de escritura durante la etapa "In Production".
:::

---

## Traducciones {#translations}

Los nombres de las etapas se pueden **traducir** para que aparezcan en el idioma de la interfaz de cada usuario. El sistema almacena los nombres localizados por código de idioma (p. ej. `en`, `pt`, `es`).

Por ejemplo, una etapa llamada "Approved" puede tener:
- **EN**: Approved
- **PT**: Aprovado
- **ES**: Aprobado

---

## Consejos {#tips}

- La **etapa inicial** es la etapa en la que se crean los documentos nuevos (p. ej. "Draft").
- La **etapa final** es el estado terminal (p. ej. "Closed" o "Completed").
- Las etapas referenciadas por [transiciones](/docs/administration/workflows/transitions) no se pueden eliminar hasta que se quiten primero esas transiciones.
- Use los [tipos de etapa](/docs/administration/workflows/stage-types) para agrupar etapas en los informes y en las reglas de automatización.
- Para editar etapas en un diagrama, use [Workflow Management](/docs/administration/workflows/workflow-management).
