---
id: recipe-export-to-csv
title: Exportar dados para um arquivo CSV e entregá-lo
description: "Uma automação comum: buscar um conjunto de registros, transformá-los em um arquivo CSV e enviar esse arquivo para outro sistema."
sidebar_label: Exportar dados para CSV
sidebar_position: 1
---

import AutomationGraph from '@site/src/components/automations/AutomationGraph';

Uma automação comum: buscar um conjunto de registros, transformá-los em um arquivo CSV e enviar esse arquivo para outro sistema. A cadeia é esta. Clique em qualquer passo para ver o que ele faz:

<AutomationGraph preset="csvDelivery" height={520} />

## Como funciona {#how-it-works}

1. **[Start](/docs/build-and-extend/automations/actions#start)** passa a execução para a primeira ação.
2. **[Rest](/docs/build-and-extend/automations/actions#rest)** (`GetData`) busca as linhas a exportar, aqui a partir de uma query nomeada de analytics.
3. **[Csv](/docs/build-and-extend/automations/actions#csv)** (`CreateCsv`) transforma essas linhas em um CSV, escolhendo quais colunas incluir com `dataColumns`.
4. **[Rest](/docs/build-and-extend/automations/actions#rest)** (`DeliverFile`) envia o arquivo adiante, anexando-o em Base64 com o pipe `ToBase64`: `{{['CreateCsv']$ | ToBase64}}`.
5. **[Result](/docs/build-and-extend/automations/actions#result)** retorna o resultado.

## A automação completa {#the-full-automation}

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

:::tip Adapte
Altere a URL da query e `dataColumns` para os seus dados e aponte `DeliverFile` para onde o arquivo deve ir. Para enviar o arquivo por e-mail, troque `DeliverFile` por uma ação [E-mail](/docs/build-and-extend/automations/actions#e-mail). Veja [Enviar uma notificação por e-mail](/docs/build-and-extend/automations/recipes/recipe-email-notification).
:::
