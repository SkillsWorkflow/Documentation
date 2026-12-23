---
id: expressions
title: Expresiones
description: "Cómo leen las acciones de un Automation Workflow los resultados de las demás: la sintaxis de dobles llaves, la solicitud inicial, los parámetros y el preprocesador #eval."
sidebar_label: Escribir expresiones
sidebar_position: 0
---

Las acciones no reciben argumentos unas de otras directamente. Cada una escribe su resultado en el contexto de la ejecución con su propio nombre, y las acciones posteriores leen de ese contexto con una expresión.

Una expresión se escribe entre dobles llaves:

```
{{['ActionName']}}
```

## Leer el resultado de una acción {#reading-an-actions-result}

Toda acción produce un resultado, disponible con el `name` de la acción. Añada una expresión [JSONPath](/docs/build-and-extend/automations/expressions/jsonpath) para acceder a su interior.

```json title="Using the Uri from an earlier GetProjectFile action"
{
  "actionType": "Download",
  "name": "DownloadFile",
  "next": "UploadFile",
  "url": "{{['GetProjectFile']$.Content.Uri}}"
}
```

`$` es la raíz del resultado referenciado. `.Content` es donde la mayoría de las acciones ponen lo que han producido, así que `{{['ActionName']$.Content}}` es la forma que escribirá más a menudo.

## Leer la solicitud que desencadenó la ejecución {#reading-the-triggering-request}

`{{['#HttpRequest']}}` contiene la solicitud que inició la ejecución: esquema, host, ruta, método, consulta, cabeceras y cuerpo. Es la única entrada del contexto que no es una acción.

```
{{['#HttpRequest'].Body.Name}}
{{['#HttpRequest'].Query.TenantName}}
```

Las ejecuciones programadas no tienen solicitud entrante, así que no contiene nada útil. Vea [Cómo se inician las automatizaciones](/docs/build-and-extend/automations/triggers).

## Leer parámetros {#reading-parameters}

[`SetParameter`](/docs/build-and-extend/automations/actions#setparameter) almacena un valor con el nombre que usted elija, y se lee exactamente igual que el resultado de una acción:

```
{{['SupplierCode']}}
```

Úselo para calcular algo una vez y citarlo en varias acciones posteriores, en lugar de repetir la misma expresión larga.

## Preprocesadores {#preprocessors}

`#eval(<expression>)` evalúa primero su argumento y sustituye el valor, lo que le permite construir una expresión cuya *forma* depende de los datos. Puede aparecer en cualquier parte de una expresión, incluso dentro de un filtro JSONPath.

```json title="Examples"
{
  "example1": "{{['#eval(['MapCustomDatabaseForm'].Name)'].Content}}",
  "example2": "{{['RecordsList'].Content..#eval(['MapCustomDatabaseForm'].Id)}}",
  "example3": "{{['RecordsList'].Content..#eval(['MapCustomDatabaseForm'].name).#eval(['MapCustomDatabaseForm'].Id)}}"
}
```

Recurra a él solo cuando una expresión simple no pueda expresar lo que necesita. Los preprocesadores anidados son difíciles de leer y más difíciles aún de depurar.

## Artículos relacionados {#related-articles}

- [Funciones y funciones pipe](/docs/build-and-extend/automations/expressions/functions)
- [JSONPath](/docs/build-and-extend/automations/expressions/jsonpath)
- [Acciones](/docs/build-and-extend/automations/actions)
