---
id: stage-types
title: Tipos de etapa
description: "Un tipo de etapa es la clasificación asociada a una etapa."
sidebar_label: Tipos de etapa
sidebar_position: 3
---

## ¿Qué es un tipo de etapa? {#what-is-a-stage-type}

Un **tipo de etapa** es la clasificación asociada a una [etapa](/docs/administration/workflows/stages). Cada etapa debe tener exactamente un tipo de etapa.

Los tipos de etapa se usan para:
- **Informes**: agrupar y filtrar documentos por categoría de etapa en lugar de por nombres de etapa individuales
- **Automatización**: disparar reglas en función del tipo de etapa configurado en la etapa actual
- **Agrupación visual**: cada tipo de etapa tiene su propio color, que se usa como alternativa cuando una etapa no tiene un color personalizado

---

## Cómo usar los tipos de etapa {#how-to-use-stage-types}

Piense en un **nombre de etapa** como el paso concreto que ven los usuarios, como "Draft", "Waiting for Approval" o "Ready to Invoice".

Piense en un **tipo de etapa** como el significado más amplio que hay detrás de ese paso.

Por ejemplo:

- varias etapas distintas pueden corresponder al mismo significado de negocio
- los informes pueden agrupar esas etapas
- las automatizaciones pueden reaccionar al tipo en lugar de a un único nombre de etapa

Esto es útil cuando distintos equipos o tipos de documento usan nombres de etapa ligeramente diferentes, pero usted sigue queriendo el mismo comportamiento de negocio.

---

## Lista de referencia predeterminada {#default-reference-list}

Skills Workflow incluye una lista predeterminada de tipos de etapa. No todos los entornos los usarán todos, pero esta lista es la referencia correcta cuando necesite los valores predeterminados del sistema.

Si necesita confirmar qué tipos de etapa se están usando realmente en su entorno, consulte [`DE-Stages`](/docs/build-and-extend/api/data-extraction/de-stages).

En esa consulta:

| Columna | Significado |
|--------|---------|
| `StageId` | Identificador de la etapa |
| `Stage` | Nombre de la etapa |
| `TypeId` | El identificador del tipo de etapa |
| `Type` | El nombre del tipo de etapa que se usa actualmente en esa etapa |

---

## Tipos de etapa predeterminados {#default-stage-types}

<details>
<summary>Ver los tipos de etapa predeterminados</summary>

| Tipo de etapa | Status | Color predeterminado |
|------------|--------|---------------|
| `None` | `0` | `#D6D6D6` |
| `Draft` | `1` | `#9E9E9E` |
| `New` | `2` | `#94DF89` |
| `Assigned` | `3` | `#61B73C` |
| `InProgress` | `4` | `#8ABEF3` |
| `ToApprove` | `5` | `#446FD2` |
| `Done` | `6` | `#B5A0E8` |
| `Canceled` | `7` | `#B5A0E8` |
| `InQuotation` | `8` | `#B9519E` |
| `InternallyApproved` | `9` | `#F6DC05` |
| `Approved` | `10` | `#F88A07` |
| `Production` | `11` | `#FF5E3A` |
| `QualityControl` | `12` | `#A2845E` |
| `Returned` | `13` | `—` |
| `Expired` | `14` | `—` |
| `ToPresent` | `15` | `—` |
| `NotApproved` | `16` | `—` |
| `Hidden` | `17` | `—` |
| `Rejected` | `18` | `—` |
| `Sent` | `19` | `—` |
| `NotBilled` | `20` | `—` |
| `WaitYourReference` | `21` | `—` |
| `Billing` | `22` | `—` |
| `PartiallyBilled` | `23` | `—` |
| `Billed` | `24` | `—` |
| `Activated` | `25` | `—` |
| `Deactivated` | `26` | `—` |
| `ExternalRefused` | `27` | `—` |
| `ToIntegrate` | `28` | `—` |
| `Integrated` | `29` | `—` |
| `PartiallyApproved` | `30` | `—` |
| `Current` | `31` | `—` |
| `ToEmit` | `32` | `—` |
| `Invoiced` | `33` | `—` |
| `NotExpectingInvoice` | `34` | `—` |
| `PartiallyInvoiced` | `35` | `—` |
| `PartiallyPaid` | `36` | `—` |
| `Paid` | `37` | `—` |

</details>

---

## Propiedades {#properties}

| Propiedad | Descripción |
|----------|-------------|
| **TypeId** | El identificador único del tipo de etapa. Es útil sobre todo para API, exportaciones o integraciones. |
| **Name** | El nombre del tipo de etapa que se usa en el sistema. |
| **Status** | La referencia numérica del tipo de etapa. Es útil al trabajar con API, importaciones, exportaciones o mapeos técnicos. |
| **Color** | El color predeterminado que se usa para las etapas de este tipo, salvo que la etapa tenga su propio color. |

## Buenas prácticas {#good-practice}

- Mantenga los nombres de etapa fáciles de entender para el usuario, pero mantenga coherentes los tipos de etapa.
- Reutilice el mismo tipo de etapa para las etapas que tienen el mismo significado de negocio.
- Antes de crear informes o integraciones, confirme los valores que se usan en su entorno con [`DE-Stages`](/docs/build-and-extend/api/data-extraction/de-stages).
