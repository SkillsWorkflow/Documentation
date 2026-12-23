---
id: getting-started
title: Cree su primera automatización
description: "Este recorrido le lleva de una pantalla vacía a una automatización en funcionamiento."
sidebar_label: Cree su primera automatización
sidebar_position: 5
---

import AutomationGraph from '@site/src/components/automations/AutomationGraph';

Este recorrido le lleva de una pantalla vacía a una automatización en funcionamiento. Crearemos una muy habitual: **cuando se crea un proyecto, notificar a un sistema externo**. Al terminar reconocerá la forma que comparten todas las automatizaciones y sabrá cómo conectar las acciones entre sí.

:::info Lo que va a crear
Una automatización que se dispara con *proyecto creado*, llama a un endpoint externo con los detalles del nuevo proyecto y devuelve una respuesta de éxito. Esta es la cadena que buscamos; haga clic en cualquier paso para ver lo que hace:
:::

<AutomationGraph preset="notify" height={420} />

Si aún no lo ha hecho, eche un vistazo a la [Descripción general](/docs/build-and-extend/automations/) para ver cómo encajan **Trigger → Condition → Actions**. Toda automatización se construye entre una acción **Start** y una acción **Result** obligatorias.

## Paso 1: Abrir el editor de Automation Workflows {#step-1-open-the-automation-workflows-builder}

En **Customization → Automations**, elija **New workflow**. Un Automation Workflow nuevo siempre empieza con dos acciones ya colocadas, un `Start` y un `Result`, porque ambas son obligatorias. Todo lo que añada va *entre* ellas.

Dé un nombre al workflow, por ejemplo `NotifyOnProjectCreated`.

## Paso 2: Elegir el evento que la desencadena {#step-2-choose-the-event-that-triggers-it}

Seleccione el evento del sistema que debe iniciar la automatización; en nuestro caso, la **creación de un proyecto**. Este es el **Trigger** de la automatización.

:::tip
Los datos que lleva el trigger están siempre disponibles a través del parámetro `{{['#HttpRequest']}}`. En un evento de proyecto creado, los campos del nuevo proyecto llegan en `{{['#HttpRequest'].Body}}`; lo usaremos en el paso siguiente.
:::

## Paso 3: Añadir su primera acción {#step-3-add-your-first-action}

Añada una acción `Rest` entre `Start` y `Result`, y llámela `NotifyChannel`. Apunte `Start` hacia ella estableciendo el `next` de `Start` en `NotifyChannel`, y apunte el `next` de `NotifyChannel` hacia la acción `Result`.

Este es el patrón central: **cada acción nombra la siguiente mediante `next`**, formando la cadena.

```json title="The NotifyChannel action"
{
  "actionType": "Rest",
  "name": "NotifyChannel",
  "next": "Exit",
  "Method": "POST",
  "bodyMediaType": "Json",
  "url": "https://hooks.example.com/projects",
  "body": "{\"text\":\"New project created: {{['#HttpRequest'].Body.Name}}\"}",
  "isApiCall": false,
  "ensureSuccessStatusCode": true
}
```

Fíjese en `{{['#HttpRequest'].Body.Name}}` dentro del cuerpo: eso toma el nombre del proyecto directamente del trigger. El resultado de cualquier acción anterior se puede referenciar de la misma manera, usando `{{['ActionName']}}`. Vea [Escribir expresiones](/docs/build-and-extend/automations/expressions/) para conocer la sintaxis completa.

## Paso 4: Confirmar el Result {#step-4-confirm-the-result}

La acción `Result` devuelve la respuesta que recibe quien llama una vez que termina la cadena. La predeterminada sirve para nuestro caso: un `200` con un cuerpo JSON vacío.

```json title="The Result action"
{
  "actionType": "Result",
  "name": "Exit",
  "httpResponse": {
    "statusCode": 200,
    "headers": { "content-type": "application/json" },
    "body": ""
  }
}
```

## Paso 5: Revisar la automatización completa {#step-5-review-the-whole-automation}

Juntas, las tres acciones forman una automatización completa. Esto es exactamente lo que se guarda:

```json title="NotifyOnProjectCreated"
{
  "name": "NotifyOnProjectCreated",
  "actions": [
    {
      "actionType": "Start",
      "name": "Start",
      "next": "NotifyChannel"
    },
    {
      "actionType": "Rest",
      "name": "NotifyChannel",
      "next": "Exit",
      "Method": "POST",
      "bodyMediaType": "Json",
      "url": "https://hooks.example.com/projects",
      "body": "{\"text\":\"New project created: {{['#HttpRequest'].Body.Name}}\"}",
      "isApiCall": false,
      "ensureSuccessStatusCode": true
    },
    {
      "actionType": "Result",
      "name": "Exit",
      "httpResponse": {
        "statusCode": 200,
        "headers": { "content-type": "application/json" },
        "body": ""
      }
    }
  ]
}
```

## Paso 6: Probar y guardar {#step-6-test-and-save}

Ejecute la automatización una vez para comprobar en línea el resultado de cada acción y, después, guarde. A partir de ahora se dispara automáticamente cada vez que se crea un proyecto.

:::tip Añadir una condición
¿Quiere que se ejecute solo para algunos proyectos? Añada una **Condition** para que la automatización continúe solo cuando se cumpla su filtro; por ejemplo, solo para los proyectos por encima de un determinado presupuesto. Vea la [Descripción general](/docs/build-and-extend/automations/) para saber dónde se sitúan las condiciones en el flujo.
:::

## Adónde ir después {#where-to-go-next}

- **[Acciones](/docs/build-and-extend/automations/actions)**: todos los tipos de acción que puede añadir a la cadena, con plantillas y ejemplos.
- **[Expresiones](/docs/build-and-extend/automations/expressions/)**: cómo comparten datos las acciones, además de las funciones, las funciones pipe y JSONPath.
- **[Estructura del workflow](/docs/build-and-extend/automations/workflow-structure)**: las reglas que un workflow debe cumplir antes de guardarse, los sub-workflows y el enrutamiento de errores.
- **[Recetas](/docs/build-and-extend/automations/recipes/recipe-export-to-csv)**: automatizaciones completas, listas para copiar y pegar, para escenarios habituales.
