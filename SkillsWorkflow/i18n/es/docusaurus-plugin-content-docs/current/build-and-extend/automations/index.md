---
id: automations
title: Automatizaciones
description: "Los Automation Workflows ejecutan una cadena de acciones configuradas cuando se dispara un evento, se llama a un webhook o vence una programación."
sidebar_label: Descripción general
sidebar_position: 0
---

import AutomationGraph from '@site/src/components/automations/AutomationGraph';

Un Automation Workflow ejecuta una cadena de acciones configuradas sin que nadie pulse un botón. Algo lo inicia, una condición opcional decide si debe continuar y las acciones hacen el trabajo: llamar a una API externa, mover un archivo por SFTP, generar un CSV, enviar correo o devolver una respuesta a quien llamó.

<AutomationGraph />

Todos los workflows tienen el mismo esqueleto. Empiezan en una acción **Start** obligatoria y terminan en un **Result**, y cada acción intermedia nombra la que le sigue. Esa cadena es todo el modelo, y es lo que dibuja el editor.

## Qué inicia un workflow {#what-starts-a-workflow}

Tres cosas, que se tratan en [Cómo se inician las automatizaciones](/docs/build-and-extend/automations/triggers):

| Origen | Úselo para |
|---|---|
| Un evento del sistema | Reaccionar al trabajo que ocurre en Skills Workflow, como la creación de un proyecto. |
| Un webhook | Permitir que un sistema externo llame, con el cuerpo de la solicitud disponible para todas las acciones. |
| Una programación | Ejecutarse con una cadencia fija, como una sincronización cada hora. |

## Adónde ir después {#where-to-go-next}

**¿Es nuevo en las automatizaciones?** [Cree su primera automatización](/docs/build-and-extend/automations/getting-started) lleva de una pantalla vacía a un workflow en funcionamiento que llama a un endpoint externo.

**¿Está creando una ahora?** [Acciones](/docs/build-and-extend/automations/actions) es el catálogo de todos los tipos de acción, con sus campos obligatorios, su plantilla JSON y ejemplos. [Estructura del workflow](/docs/build-and-extend/automations/workflow-structure) cubre las reglas que un workflow debe cumplir antes de poder guardarse.

**¿Está conectando datos entre acciones?** [Expresiones](/docs/build-and-extend/automations/expressions/) cubre la sintaxis `{{ }}`, las funciones y las funciones pipe disponibles, y JSONPath para acceder al interior de los resultados.

**¿Quiere un punto de partida que funcione?** Las [Recetas](/docs/build-and-extend/automations/recipes/recipe-export-to-csv) son automatizaciones completas que puede copiar y adaptar.

## Artículos relacionados {#related-articles}

- [Webhooks](/docs/build-and-extend/api/webhooks)
- [Acciones](/docs/build-and-extend/automations/actions)
- [Expresiones](/docs/build-and-extend/automations/expressions/)
