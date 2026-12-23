---
id: stage-mappings
title: Mapeos de etapas
description: "Un mapeo de etapas crea un vínculo automático entre etapas de workflows distintos."
sidebar_label: Mapeos de etapas
sidebar_position: 5
---

## ¿Qué es un mapeo de etapas? {#what-is-a-stage-mapping}

Un **mapeo de etapas** crea un vínculo automático entre etapas de workflows distintos. Cuando un documento llega a una etapa concreta, el sistema puede mover automáticamente un documento relacionado a otra etapa.

Esto es esencial para las **relaciones de documentos padre e hijo**. Por ejemplo:
- Cuando un **Project** llega a "Approved", todos sus **Deliverables** hijos deben pasar de "Draft" a "Ready to Start"
- Cuando un **Request** llega a "Cancelled", sus **Estimates** vinculados deben pasar a "Cancelled"

---

## Cómo funciona {#how-it-works}

Un mapeo de etapas define:

| Propiedad | Descripción |
|----------|-------------|
| **Workflow** | El workflow al que pertenece este mapeo. |
| **Document In Stage** | La condición: cuando el documento relacionado está en esta etapa… |
| **Set Stage** | …mover el documento actual a esta etapa. |
| **Order** | El orden de evaluación cuando existen varios mapeos. |

El mapeo se dispara automáticamente cuando el documento relacionado de un documento cambia de etapa. No se requiere ninguna acción del usuario.

---

## Ejemplo {#example}

Imagine un workflow de Deliverable con este mapeo:

> **Cuando** el Project padre está en la etapa "Cancelled"
> **Entonces** poner el Deliverable en la etapa "Cancelled"

Esto garantiza que los documentos hijos se mantengan sincronizados con el ciclo de vida de su padre sin intervención manual.

---

## Consejos {#tips}

- Los mapeos se evalúan por **orden**: gana el primer mapeo que coincide.
- Un mapeo de etapas solo se dispara cuando el **documento relacionado** cambia de etapa, no el documento actual.
- Use los mapeos para aplicar reglas de negocio en las jerarquías de documentos (Project → Deliverable → Task).
- Tenga cuidado con los mapeos circulares: si el Documento A se mapea al Documento B y viceversa, asegúrese de que no creen bucles infinitos.
