---
id: workflow-entities
title: Workflow
description: "Los workflows definen cómo avanzan los documentos a lo largo de su ciclo de vida en Skills Workflow."
sidebar_label: Workflow
sidebar_position: 1
---

import WorkflowGraph from '@site/src/components/workflowentities/WorkflowGraph';

## Descripción general {#overview}

Los workflows definen cómo avanzan los documentos a lo largo de su ciclo de vida en Skills Workflow. Cada tipo de documento (Projects, Deliverables, Estimates y otros) tiene su propio workflow, que controla por qué etapas pasa y qué ocurre en cada paso.

### Finalidad {#purpose}

Un workflow le permite modelar los pasos de aprobación y de procesamiento de cualquier tipo de documento. Usted decide:

- Qué **etapas** existen (p. ej. Draft, In Review, Approved, Closed)
- Qué **transiciones** conectan esas etapas (p. ej. “Submit for Review” lleva de Draft → In Review)
- Qué **acciones** se ejecutan automáticamente cuando se dispara una transición (enviar correos electrónicos, actualizar campos, crear documentos hijos)
- Quién está **autorizado** a ejecutar cada transición (permisos basados en roles)
- Si debe indicarse un **motivo** (motive)

### Casos de uso {#use-cases}

- Diseñar flujos de aprobación para entregables creativos
- Configurar procesos de revisión y validación en varios pasos
- Automatizar notificaciones y actualizaciones de campos cuando los documentos cambian de etapa
- Restringir las transiciones de etapa a roles de seguridad específicos
- Exigir motivos para los rechazos o las cancelaciones
- Mapear etapas entre workflows relacionados (p. ej. un Project y sus Deliverables)

---

## Mapa de entidades {#entity-map}

El diagrama interactivo siguiente muestra cómo se relacionan entre sí las entidades de workflow. Use el desplegable para centrarse en una entidad concreta, o haga clic en cualquier nodo para saber más sobre ella.

<WorkflowGraph />

---

## Conceptos clave {#key-concepts}

### Workflow {#workflow}

El contenedor de nivel superior. Un tipo de documento puede tener varios workflows, cada uno con su propia etapa inicial y final. Para crear y editar workflows en un diagrama, use [Workflow Management](/docs/administration/workflows/workflow-management).

### [Etapas](/docs/administration/workflows/stages) {#stages}

Los estados por los que pasa un documento (p. ej. Draft, In Review, Approved). Incluye los permisos de equipo, las traducciones y los ajustes de visibilidad. [Leer más →](/docs/administration/workflows/stages)

### [Tipos de etapa](/docs/administration/workflows/stage-types) {#stage-types}

Clasifican las etapas para que los informes, la automatización y las reglas visuales se mantengan coherentes en todo el workflow. [Leer más →](/docs/administration/workflows/stage-types)

### [Transiciones](/docs/administration/workflows/transitions) {#transitions}

Caminos entre etapas. Configure acciones, restricciones por rol, motivos, validaciones, acciones personalizadas y más de 100 tipos de acción integrados. [Leer más →](/docs/administration/workflows/transitions)

### [Mapeos de etapas](/docs/administration/workflows/stage-mappings) {#stage-mappings}

Vínculos automáticos de etapas entre workflows para las relaciones de documentos padre e hijo. [Leer más →](/docs/administration/workflows/stage-mappings)

:::tip
Haga clic en cualquier nodo del diagrama anterior para ver un resumen y un enlace a la página detallada.
:::
