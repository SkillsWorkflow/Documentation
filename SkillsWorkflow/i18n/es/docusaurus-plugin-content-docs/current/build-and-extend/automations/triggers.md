---
id: triggers
title: Cómo se inician las automatizaciones
description: "Las tres formas de iniciar un Automation Workflow: un evento de Skills Workflow, un webhook entrante o una programación, y lo que cada una pone a disposición de las acciones."
sidebar_label: Cómo se inician las automatizaciones
sidebar_position: 1
---

Un Automation Workflow no se ejecuta por sí solo. Algo tiene que iniciarlo, y lo que lo inicia decide con qué cuenta la primera acción para trabajar.

## Eventos del sistema {#system-events}

Un workflow se puede asociar a un evento generado por Skills Workflow, como la creación de un documento o su cambio de etapa. El payload del evento llega como cuerpo de la solicitud y se lee a través de `{{['#HttpRequest'].Body}}`.

Úselo cuando la automatización sea una regla de negocio: notificar a un canal cuando se crea un proyecto, enviar un deliverable a un sistema externo cuando llega a una etapa.

## Webhooks {#webhooks}

Un [webhook](/docs/build-and-extend/api/webhooks) puede nombrar un Automation Workflow como su destino. El sistema externo llama al webhook y el workflow recibe la solicitud completa, no solo el cuerpo.

```json title="What {{['#HttpRequest']}} carries"
{
  "Scheme": "https",
  "Host": "integrationworkflow.example.com",
  "Path": "/api/tenants/{tenantId}/integration-workflows/{AutomationId}/execute",
  "Method": "POST",
  "Query": {
    "TenantName": ["playground-dev"]
  },
  "Headers": {
    "Accept": ["application/json"]
  },
  "Body": {
    "parameter": "value"
  }
}
```

Se puede acceder a cada parte: `{{['#HttpRequest'].Method}}`, `{{['#HttpRequest'].Query.TenantName}}`, `{{['#HttpRequest'].Headers.Accept}}`, etcétera.

Como quien llama espera una respuesta, los workflows desencadenados por un webhook suelen terminar en una acción `Result` que devuelve un código de estado y un cuerpo reales. Vea [Result](/docs/build-and-extend/automations/actions#result).

### Exigir autenticación {#requiring-authentication}

`requiresAuthentication` en el workflow controla si la llamada entrante debe estar autenticada. Déjelo activado en cualquier endpoint accesible desde el exterior.

## Programaciones {#schedules}

Un workflow puede llevar un bloque `scheduler` y ejecutarse con una cadencia, sin evento y sin nadie que llame. Así se construyen las sincronizaciones recurrentes.

| Campo | Significado |
|---|---|
| `unit` | Cuántos periodos hay entre ejecuciones. Debe ser mayor que cero. |
| `periodicity` | `Minutes`, `Hours`, `Days`, `Weeks` o `Months`. |
| `startDateUtc` | Cuándo empieza la programación. No se puede dejar en su valor predeterminado. |
| `userId` | El usuario con el que se ejecuta. No puede ser un GUID vacío. |
| `isActive` | Si la programación está actualmente en ejecución. |
| `notification` | Ajustes de notificación opcionales para la ejecución. |

```json title="A workflow that runs every six hours"
{
  "name": "SyncSuppliersNightly",
  "active": true,
  "logLevelType": "Info",
  "requiresAuthentication": false,
  "scheduler": {
    "unit": 6,
    "periodicity": "Hours",
    "startDateUtc": "2026-01-05T02:00:00Z",
    "userId": "0f3b9c21-6d0e-4a55-9d6c-0b1f8b7d2a44",
    "isActive": true
  },
  "actions": []
}
```

Una ejecución programada no tiene solicitud entrante, así que `{{['#HttpRequest']}}` no contiene nada útil. En su lugar, obtenga lo que necesite en las primeras acciones y use [`SetParameter`](/docs/build-and-extend/automations/actions#setparameter) para guardar los valores de los que depende el resto de la cadena.

<!-- TODO screenshot: the scheduler configuration on an Automation Workflow, showing unit, periodicity and start date. -->
![img-box-shadow](/img/automation/scheduler-configuration.png)
<figcaption>Programar una automatización</figcaption>

## Artículos relacionados {#related-articles}

- [Estructura del workflow](/docs/build-and-extend/automations/workflow-structure)
- [Acciones](/docs/build-and-extend/automations/actions)
- [Webhooks](/docs/build-and-extend/api/webhooks)
