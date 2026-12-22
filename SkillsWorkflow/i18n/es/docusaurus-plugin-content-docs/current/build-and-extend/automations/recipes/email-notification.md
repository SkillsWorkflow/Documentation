---
id: recipe-email-notification
title: Enviar una notificación por correo electrónico
description: "Cuando ocurra algo en Skills Workflow, avise a las personas por correo electrónico, obteniendo antes más detalle si lo desea."
sidebar_label: Notificación por correo electrónico
sidebar_position: 2
---

import AutomationGraph from '@site/src/components/automations/AutomationGraph';

Cuando ocurra algo en Skills Workflow, avise a las personas por correo electrónico, obteniendo antes más detalle si lo desea. Haga clic en cualquier paso para ver lo que hace:

<AutomationGraph preset="emailNotify" height={420} />

## Cómo funciona {#how-it-works}

1. **[Start](/docs/build-and-extend/automations/actions#start)** da paso a la primera acción.
2. **[Rest](/docs/build-and-extend/automations/actions#rest)** (`GetDetails`) es opcional: úselo para obtener información adicional que incluir en el mensaje. Quite este paso si el trigger ya lleva todo lo que necesita a través de `{{['#HttpRequest']}}`.
3. **[E-mail](/docs/build-and-extend/automations/actions#e-mail)** (`SendEmail`) envía la notificación. El `body` admite HTML y puede hacer referencia a resultados anteriores con `{{['ActionName']}}`.
4. **[Result](/docs/build-and-extend/automations/actions#result)** devuelve la respuesta una vez enviado el correo electrónico.

## La automatización completa {#the-full-automation}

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

:::tip Adáptela
Establezca `toAddress`, `subject` y `body` según su caso. Para adjuntar un archivo, por ejemplo un CSV generado, vea [Exportar datos a un archivo CSV](/docs/build-and-extend/automations/recipes/recipe-export-to-csv) y añada el archivo a los `attachments` de la acción E-mail.
:::
