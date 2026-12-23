---
id: recipe-email-notification
title: Enviar uma notificação por e-mail
description: "Quando algo acontecer no Skills Workflow, avise as pessoas por e-mail, opcionalmente buscando mais detalhes antes."
sidebar_label: Notificação por e-mail
sidebar_position: 2
---

import AutomationGraph from '@site/src/components/automations/AutomationGraph';

Quando algo acontecer no Skills Workflow, avise as pessoas por e-mail, opcionalmente buscando mais detalhes antes. Clique em qualquer passo para ver o que ele faz:

<AutomationGraph preset="emailNotify" height={420} />

## Como funciona {#how-it-works}

1. **[Start](/docs/build-and-extend/automations/actions#start)** passa a execução para a primeira ação.
2. **[Rest](/docs/build-and-extend/automations/actions#rest)** (`GetDetails`) é opcional: use-o para buscar informações extras a incluir na mensagem. Remova este passo se o trigger já trouxer tudo o que você precisa em `{{['#HttpRequest']}}`.
3. **[E-mail](/docs/build-and-extend/automations/actions#e-mail)** (`SendEmail`) envia a notificação. O `body` aceita HTML e pode referenciar resultados anteriores com `{{['ActionName']}}`.
4. **[Result](/docs/build-and-extend/automations/actions#result)** retorna assim que o e-mail é enviado.

## A automação completa {#the-full-automation}

```json title="NotifyByEmail"
[
  {
    "actionType": "Start",
    "name": "Start",
    "next": "GetDetails"
  },
  {
    "actionType": "Rest",
    "name": "GetDetails",
    "next": "SendEmail",
    "Method": "GET",
    "url": "https://apiv2.example.com/api/projects/{{['#HttpRequest'].Body.Id}}"
  },
  {
    "actionType": "Email",
    "name": "SendEmail",
    "next": "Exit",
    "subject": "New project created",
    "body": "<p>Project <strong>{{['GetDetails'].Content.Name}}</strong> was just created.</p>",
    "fromDisplayName": "Notifications | Skills Workflow",
    "toAddress": "team@example.com"
  },
  {
    "actionType": "Result",
    "name": "Exit",
    "httpResponse": {
      "statusCode": 200,
      "headers": {},
      "body": ""
    }
  }
]
```

:::tip Adapte
Defina `toAddress`, `subject` e `body` para o seu caso. Para anexar um arquivo, por exemplo um CSV gerado, veja [Exportar dados para um arquivo CSV](/docs/build-and-extend/automations/recipes/recipe-export-to-csv) e adicione o arquivo aos `attachments` da ação E-mail.
:::
