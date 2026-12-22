---
id: recipe-email-notification
title: Enviar uma notificação por email
description: "Quando algo acontece no Skills Workflow, avise as pessoas por email, indo buscar primeiro mais detalhes se for preciso."
sidebar_label: Notificação por email
sidebar_position: 2
---

import AutomationGraph from '@site/src/components/automations/AutomationGraph';

Quando algo acontece no Skills Workflow, avise as pessoas por email, indo buscar primeiro mais detalhes se for preciso. Clique em qualquer passo para ver o que faz:

<AutomationGraph preset="emailNotify" height={420} />

## Como funciona {#how-it-works}

1. **[Start](/docs/build-and-extend/automations/actions#start)** passa a execução à primeira ação.
2. **[Rest](/docs/build-and-extend/automations/actions#rest)** (`GetDetails`) é opcional: use-a para ir buscar informação adicional a incluir na mensagem. Retire este passo se o trigger já trouxer tudo o que precisa através de `{{['#HttpRequest']}}`.
3. **[E-mail](/docs/build-and-extend/automations/actions#e-mail)** (`SendEmail`) envia a notificação. O `body` suporta HTML e pode referenciar resultados anteriores com `{{['ActionName']}}`.
4. **[Result](/docs/build-and-extend/automations/actions#result)** devolve a resposta depois de o email ser enviado.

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

:::tip Adapte-a
Defina `toAddress`, `subject` e `body` para o seu caso. Para anexar um ficheiro, por exemplo um CSV gerado, consulte [Exportar dados para um ficheiro CSV](/docs/build-and-extend/automations/recipes/recipe-export-to-csv) e adicione o ficheiro aos `attachments` da ação E-mail.
:::
