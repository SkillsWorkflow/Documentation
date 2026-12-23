---
id: recipe-export-to-csv
title: Exportar datos a un archivo CSV y entregarlo
description: "Una automatización habitual: obtener un conjunto de registros, convertirlos en un archivo CSV y enviar ese archivo a otro sistema."
sidebar_label: Exportar datos a CSV
sidebar_position: 1
---

import AutomationGraph from '@site/src/components/automations/AutomationGraph';

Una automatización habitual: obtener un conjunto de registros, convertirlos en un archivo CSV y enviar ese archivo a otro sistema. La cadena tiene este aspecto; haga clic en cualquier paso para ver lo que hace:

<AutomationGraph preset="csvDelivery" height={520} />

## Cómo funciona {#how-it-works}

1. **[Start](/docs/build-and-extend/automations/actions#start)** da paso a la primera acción.
2. **[Rest](/docs/build-and-extend/automations/actions#rest)** (`GetData`) obtiene las filas que se exportan; aquí, desde una consulta de analítica con nombre.
3. **[Csv](/docs/build-and-extend/automations/actions#csv)** (`CreateCsv`) convierte esas filas en un CSV, eligiendo con `dataColumns` qué columnas incluir.
4. **[Rest](/docs/build-and-extend/automations/actions#rest)** (`DeliverFile`) envía el archivo, adjuntándolo en Base64 con el pipe `ToBase64`: `{{['CreateCsv']$ | ToBase64}}`.
5. **[Result](/docs/build-and-extend/automations/actions#result)** devuelve el resultado.

## La automatización completa {#the-full-automation}

```json title="ExportExpensesToCsv"
[
  {
    "actionType": "Start",
    "name": "Start",
    "next": "GetData"
  },
  {
    "actionType": "Rest",
    "name": "GetData",
    "next": "CreateCsv",
    "Method": "POST",
    "bodyMediaType": "Json",
    "url": "https://apiv2.example.com/api/analytics/globalQuery/Expense - Export/execute",
    "body": "{}"
  },
  {
    "actionType": "CreateCsv",
    "name": "CreateCsv",
    "next": "DeliverFile",
    "hasHeaderRecord": true,
    "delimiter": ",",
    "quote": "\"",
    "data": "{{['GetData'].Content.Data}}",
    "dataColumns": [
      "Employee",
      "CostCenter",
      "TotalValue",
      "ExpenseDate"
    ]
  },
  {
    "actionType": "Rest",
    "name": "DeliverFile",
    "next": "Exit",
    "Method": "POST",
    "bodyMediaType": "Raw",
    "url": "https://intake.example.com/api/files",
    "body": "{\"fileName\":\"expenses.csv\",\"content\":\"{{['CreateCsv']$ | ToBase64}}\"}",
    "requestHeaders": [
      {
        "name": "Content-Type",
        "value": "application/json"
      }
    ]
  },
  {
    "actionType": "Result",
    "name": "Exit",
    "httpResponse": {
      "statusCode": 200,
      "headers": {},
      "body": "{{['DeliverFile']}}"
    }
  }
]
```

:::tip Adáptela
Cambie la URL de la consulta y `dataColumns` según sus datos, y apunte `DeliverFile` al lugar al que deba ir el archivo. Para enviar el archivo por correo electrónico en su lugar, sustituya `DeliverFile` por una acción [E-mail](/docs/build-and-extend/automations/actions#e-mail); vea [Enviar una notificación por correo electrónico](/docs/build-and-extend/automations/recipes/recipe-email-notification).
:::
