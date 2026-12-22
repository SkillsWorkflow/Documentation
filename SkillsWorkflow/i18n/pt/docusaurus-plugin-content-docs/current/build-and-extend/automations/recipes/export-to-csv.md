---
id: recipe-export-to-csv
title: Exportar dados para um ficheiro CSV e entregá-lo
description: "Uma automação comum: ir buscar um conjunto de registos, transformá-los num ficheiro CSV e enviar esse ficheiro para outro sistema."
sidebar_label: Exportar dados para CSV
sidebar_position: 1
---

import AutomationGraph from '@site/src/components/automations/AutomationGraph';

Uma automação comum: ir buscar um conjunto de registos, transformá-los num ficheiro CSV e enviar esse ficheiro para outro sistema. A cadeia tem este aspeto. Clique em qualquer passo para ver o que faz:

<AutomationGraph preset="csvDelivery" height={520} />

## Como funciona {#how-it-works}

1. **[Start](/docs/build-and-extend/automations/actions#start)** passa a execução à primeira ação.
2. **[Rest](/docs/build-and-extend/automations/actions#rest)** (`GetData`) vai buscar as linhas a exportar, neste caso a uma query de analytics com nome.
3. **[Csv](/docs/build-and-extend/automations/actions#csv)** (`CreateCsv`) transforma essas linhas num CSV, escolhendo as colunas a incluir com `dataColumns`.
4. **[Rest](/docs/build-and-extend/automations/actions#rest)** (`DeliverFile`) envia o ficheiro, anexando-o em Base64 com o pipe `ToBase64`: `{{['CreateCsv']$ | ToBase64}}`.
5. **[Result](/docs/build-and-extend/automations/actions#result)** devolve o resultado.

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

:::tip Adapte-a
Altere o URL da query e `dataColumns` para os seus dados e aponte `DeliverFile` para o destino do ficheiro. Para enviar o ficheiro por email, troque `DeliverFile` por uma ação [E-mail](/docs/build-and-extend/automations/actions#e-mail). Consulte [Enviar uma notificação por email](/docs/build-and-extend/automations/recipes/recipe-email-notification).
:::
