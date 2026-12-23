---
id: functions
title: Funciones y funciones pipe
description: "Las funciones que generan un valor en una expresión de Automation Workflow y las funciones pipe que lo transforman: conversores, cadenas, aritmética, fechas y pruebas."
sidebar_label: Funciones y pipes
sidebar_position: 1
---

Además de una búsqueda, en una expresión pueden aparecer dos cosas. Una **función** produce un valor de la nada. Una **función pipe** transforma un valor que usted ya tiene.

## Funciones {#functions}

Se escriben solas, sin ningún valor delante.

| Función | Devuelve |
|---|---|
| `{{NewGuid}}` | Un GUID nuevo. |
| `{{EmptyGuid}}` | El GUID vacío, `00000000-0000-0000-0000-000000000000`. |
| `{{NewDateUtc(value)}}` | Una fecha y hora UTC. El argumento es obligatorio. |

`NewDateUtc` acepta:

| Argumento | Devuelve |
|---|---|
| `Now` | La fecha y hora UTC actuales. |
| `Today` | Hoy a medianoche. |
| `Yesterday` | Ayer a medianoche. |
| `FirstDayOfYear` | El 1 de enero del año en curso, a medianoche. |
| `LastDayOfYear` | El 31 de diciembre del año en curso, a medianoche. |

```
{{NewDateUtc(Now)}}
{{NewDateUtc(FirstDayOfYear)}}
```

## Funciones pipe {#pipe-functions}

Una función pipe va después de un valor, separada por `|`. Algunas reciben un argumento entre paréntesis. Se encadenan de izquierda a derecha.

```
{{['GetProjectFile']$.Content.Url | UrlEncode}}
{{['StartDate'] | AddDays(-1) | ToDateUtc}}
```

### Conversores {#converters}

| Pipe | Efecto |
|---|---|
| `ToBase64` | Codifica el valor en Base64. |
| `FromBase64` | Decodifica un valor en Base64. |
| `UrlEncode` | Escapa el valor para usarlo en una URL. |
| `ToJson` | Analiza el valor y lo convierte en JSON. |
| `ToJsonString` | Serializa el valor en una cadena JSON. |
| `ToDateUtc` | Lee el valor como una fecha y hora UTC. |
| `FromUnixTimeSeconds` | Convierte una marca de tiempo Unix en segundos en una fecha. |
| `FromUnixTimeMilliSeconds` | Convierte una marca de tiempo Unix en milisegundos en una fecha. |

```
{{['CreateCsv']$ | ToBase64}}
{{['GetProjectFile']$.Content | ToJsonString}}
```

### Cadenas {#strings}

| Pipe | Efecto |
|---|---|
| `Trim` | Quita los espacios en blanco de los extremos. |
| `ToLowerCase` | Convierte el valor a minúsculas. |
| `ToUpperCase` | Convierte el valor a mayúsculas. |
| `ToLowerCamelCase` | Convierte el valor a lowerCamelCase. |
| `ToUpperCamelCase` | Convierte el valor a UpperCamelCase. |
| `RemoveLeading('value')` | Quita `value` del principio. |
| `RemoveTrailing('value')` | Quita `value` del final. |
| `Join('value')` | Añade `value` al final, o une una matriz usándolo como separador. |
| `Split('value')` | Divide por `value`. |

```
{{['MyText'] | RemoveLeading('DRAFT-') | Trim}}
{{['Codes']$ | Join(',')}}
```

### Pruebas {#tests}

| Pipe | Efecto |
|---|---|
| `IsNullOrEmpty` | Verdadero cuando el valor es nulo o está vacío. |
| `Contains('value')` | Verdadero cuando el valor contiene `value`. |

Con ellas se construye normalmente el `test` de una acción [`Case`](/docs/build-and-extend/automations/actions#case).

### Aritmética {#arithmetic}

| Pipe | Efecto |
|---|---|
| `AddDecimal(value)` | Suma `value` a un número. |
| `Sum` | Suma una matriz. |
| `Min` | El valor más pequeño de una matriz. |
| `Max` | El valor más grande de una matriz. |
| `Avg` | La media de una matriz. |

```
{{['ArrayOfValues']$ | Sum}}
```

### Fechas {#dates}

| Pipe | Efecto |
|---|---|
| `AddMonths(value)` | Desplaza una fecha en meses completos. |
| `AddDays(value)` | Desplaza una fecha en días completos. |
| `AddHours(value)` | Desplaza una fecha en horas. |
| `AddMinutes(value)` | Desplaza una fecha en minutos. |

Los argumentos negativos desplazan hacia atrás.

```
{{NewDateUtc(Today) | AddDays(-1)}}
```

## Artículos relacionados {#related-articles}

- [Escribir expresiones](/docs/build-and-extend/automations/expressions/)
- [JSONPath](/docs/build-and-extend/automations/expressions/jsonpath)
