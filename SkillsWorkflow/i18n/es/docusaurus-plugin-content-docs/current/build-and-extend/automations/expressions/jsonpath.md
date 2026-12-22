---
id: jsonpath
title: JSONPath
description: "La sintaxis JSONPath que se usa en las expresiones de Automation Workflow para acceder al resultado de una acción: operadores, filtros y una chuleta con un ejemplo."
sidebar_label: JSONPath
sidebar_position: 2
---

Una vez que una expresión nombra una acción, JSONPath es la forma de acceder al interior del resultado de esa acción. `{{['GetClients']$.Content.documents.client[0].Name}}` es una búsqueda seguida de una ruta.

Las rutas aceptan la notación de puntos, `$.store.book[0].title`, o la notación de corchetes, `$['store']['book'][0]['title']`. Las rutas internas y las de salida se convierten siempre a la notación de corchetes.

## Operadores {#operators}

| Sintaxis | Descripción |
|---|---|
| `$` | El objeto o elemento raíz. |
| `@` | El objeto o elemento actual. |
| `.` o `[ ]` | Operador de hijo. |
| `..` | Descenso recursivo. |
| `*` | Comodín. Todos los objetos o elementos, sea cual sea su nombre. |
| `[ ]` | Operador de subíndice, el operador de matriz nativo de JSON. |
| `[ , ]` | Unión. Nombres alternativos o índices de matriz como un conjunto. |
| `[start : end : step]` | Segmento de matriz. |
| `?()` | Aplica una expresión de filtro. |
| `()` | Expresión de script, que usa el motor de scripts subyacente. |

Los filtros usan `?(<boolean expr>)` con `@` como objeto actual, como en `$.store.book[?(@.price < 10)].title`. Las expresiones de script pueden sustituir a un nombre o índice explícito, como en `$.store.book[(@.length-1)].title`.

## Un ejemplo práctico {#a-worked-example}

Todas las expresiones de la chuleta siguiente se ejecutan sobre este resultado:

```json
{
  "documents": {
    "client": [
      {
        "Id": "38ed55ac-cb45-4cbb-b89e-2f3cf480cb11",
        "Name": "Allbirds",
        "Code": "ABD",
        "HasContracts": false,
        "FullTimeEmployeeTime": 1800.0
      },
      {
        "Id": "3f826c2c-96c1-4d75-82d9-c29b4e50d4ef",
        "Name": "Amazon",
        "Code": "AMZ",
        "HasContracts": false,
        "FullTimeEmployeeTime": 0.0
      },
      {
        "Id": "682823e1-0651-4e8d-a655-ab3f8bcc8f6f",
        "Name": "Americanas",
        "Code": "",
        "HasContracts": false,
        "FullTimeEmployeeTime": 0.0
      }
    ]
  }
}
```

| Expresión | Resultado |
|---|---|
| `$.documents.client[*].Name` | Los nombres de todos los clientes. |
| `$..Name` | Todos los nombres, a cualquier profundidad. |
| `$.documents.*` | Todo lo que hay bajo `documents`. |
| `$.documents..Code` | El código de todo lo que hay bajo `documents`. |
| `$..client[2]` | El tercer cliente. |
| `$..client[(@.length-1)]` o `$..client[-1:]` | El último cliente. |
| `$..client[0,1]` o `$..client[:2]` | Los dos primeros clientes. |
| `$..client[?(@.Code)]` | Los clientes que tienen un código. |
| `$..client[?(@.FullTimeEmployeeTime>1800)]` | Los clientes con más de 1800 de tiempo de empleado a tiempo completo. |
| `$..client[?(@.Name=='Americanas')]` | Los clientes llamados Americanas. |
| `$..client[?(@.Name=='Amazon' && @.Code=='AMZ')]` | Los clientes que cumplen ambas condiciones. |
| `$..client[?(@.Name=='Amazon' \|\| @.Code=='AMZ')]` | Los clientes que cumplen cualquiera de las dos condiciones. |
| `$..*` | Todos los miembros de la estructura. |

## Preprocesadores dentro de una ruta {#preprocessors-inside-a-path}

`#eval()` funciona dentro de una expresión JSONPath, lo que permite que un filtro compare con un valor calculado:

```
$..client[?(@.Code=='#eval(#eval(NewDateUtc(Today) | AddDays(-1)))')]
```

## Artículos relacionados {#related-articles}

- [Escribir expresiones](/docs/build-and-extend/automations/expressions/)
- [Funciones y funciones pipe](/docs/build-and-extend/automations/expressions/functions)
