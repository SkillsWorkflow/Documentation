---
id: workflow-structure
title: Estructura del workflow
description: "La forma de un Automation Workflow: sus campos, cómo se encadenan las acciones con next, las reglas que debe cumplir para guardarse, los sub-workflows y los errores."
sidebar_label: Estructura del workflow
sidebar_position: 2
---

Un workflow es un documento JSON que contiene una lista de acciones. El editor lo dibuja, pero conocer la forma subyacente es lo que le permite leer un workflow exportado o averiguar por qué uno se niega a guardarse.

## El workflow {#the-workflow}

```json title="The envelope, with the actions omitted"
{
  "id": "guid",
  "tenantId": "guid",
  "name": "SyncSuppliers",
  "active": true,
  "version": 1,
  "logLevelType": "Info",
  "requiresAuthentication": false,
  "actions": [],
  "subWorkflows": [],
  "scheduler": null
}
```

| Campo | Significado |
|---|---|
| `name` | Obligatorio, y no puede estar vacío. |
| `active` | Si el workflow puede ejecutarse. |
| `version` | Se incrementa a medida que se edita el workflow. |
| `logLevelType` | `Info`, `Warning` o `Error`. Establézcalo según lo crítico que sea el workflow. |
| `requiresAuthentication` | Si una llamada entrante debe estar autenticada. |
| `actions` | La cadena. Vea más abajo. |
| `subWorkflows` | Cadenas de acciones con nombre a las que este workflow puede llamar. |
| `scheduler` | Presente solo en los workflows programados. Vea [Cómo se inician las automatizaciones](/docs/build-and-extend/automations/triggers#schedules). |

## Encadenar acciones {#chaining-actions}

Cada acción lleva un `actionType` y un `name`, y el `name` es la forma en que el resto del workflow se refiere a ella. Las acciones no terminales llevan `next`, que nombra la acción que se ejecuta después de ellas.

```json
{ "actionType": "Start",  "name": "Start",  "next": "FetchSuppliers" }
{ "actionType": "Rest",   "name": "FetchSuppliers", "next": "Exit", "method": "GET", "url": "..." }
{ "actionType": "Result", "name": "Exit" }
```

La bifurcación funciona de otra manera: [`Case`](/docs/build-and-extend/automations/actions#case) sustituye `next` por `nextActions`, una lista de ramas candidatas, y una de ellas puede marcarse con `{ "default": true }`.

## Reglas que un workflow debe cumplir {#rules-a-workflow-must-satisfy}

Se comprueban cuando se guarda el workflow. Un workflow que incumple alguna de ellas se rechaza.

- Exactamente una acción `Start`.
- Al menos una acción `Result`.
- Los nombres de las acciones son únicos dentro del workflow y dentro de cada sub-workflow.
- Cada `next` nombra una acción que existe.
- `Result` no debe llevar `next`.
- Ningún ciclo sin salida.

Los workflows programados añaden sus propias reglas, que se enumeran en [Programaciones](/docs/build-and-extend/automations/triggers#schedules).

## Sub-workflows {#sub-workflows}

Un sub-workflow es una cadena con nombre que se guarda junto a la principal y a la que llama [`ExecuteSubWorkflow`](/docs/build-and-extend/automations/actions#executesubworkflow) o que [`Loop`](/docs/build-and-extend/automations/actions#loop) ejecuta por cada elemento. Sigue las mismas reglas que el workflow: su propio `Start`, su propio `Result` y nombres únicos en su interior.

```json title="An empty sub-workflow, ready to fill in"
{
  "name": "CreateProjectIfNotExists",
  "actions": [
    {
      "actionType": "Start",
      "name": "Start",
      "next": "Exit"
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

Recurra a uno cuando las mismas pocas acciones se repitan, y siempre que necesite `Loop`, que ejecuta un sub-workflow por cada elemento.

## Cuando una acción falla {#when-an-action-fails}

Algunas acciones aceptan `nextOnError` junto a `next`. Cuando la acción falla, la cadena continúa en la acción que nombra `nextOnError` en lugar de detenerse. Úselo para los fallos de los que puede recuperarse: recurrir a un valor predeterminado, registrar y continuar, o devolver desde `Result` un error bien pensado.

Sin `nextOnError`, una acción que falla termina la ejecución.

## Prácticas que conviene mantener {#practices-worth-keeping}

Conserve solo los campos que una acción necesita y quite los que quedan en null. Un workflow exportado lleno de propiedades sin usar es difícil de leer y oculta los campos que importan.

Dé a `Case` una rama predeterminada. Sin ella, una prueba que no coincide es un callejón sin salida.

Nombre las acciones por lo que hacen y no por lo que son. `FetchSuppliers` le dice más al siguiente lector que `Rest1`, y el nombre es lo que citarán todas las expresiones posteriores.

## Artículos relacionados {#related-articles}

- [Acciones](/docs/build-and-extend/automations/actions)
- [Expresiones](/docs/build-and-extend/automations/expressions/)
- [Cómo se inician las automatizaciones](/docs/build-and-extend/automations/triggers)
