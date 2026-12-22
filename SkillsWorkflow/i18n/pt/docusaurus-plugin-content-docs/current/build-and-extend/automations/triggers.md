---
id: triggers
title: Como se iniciam as automações
description: "As três formas de iniciar um Automation Workflow: um evento do Skills Workflow, um webhook de entrada ou um agendamento, e o que cada uma disponibiliza."
sidebar_label: Como se iniciam as automações
sidebar_position: 1
---

Um Automation Workflow não corre sozinho. Algo tem de o iniciar, e aquilo que o inicia decide com o que a primeira ação tem de trabalhar.

## Eventos de sistema {#system-events}

Um workflow pode ser associado a um evento gerado pelo Skills Workflow, como a criação de um documento ou a sua mudança de etapa. O payload do evento chega como corpo do pedido e é lido através de `{{['#HttpRequest'].Body}}`.

Use esta forma quando a automação é uma regra de negócio: notificar um canal quando um projeto é criado, enviar um deliverable para um sistema externo quando chega a uma etapa.

## Webhooks {#webhooks}

Um [webhook](/docs/build-and-extend/api/webhooks) pode indicar um Automation Workflow como destino. O sistema externo chama o webhook e o workflow recebe o pedido completo, não apenas o corpo.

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

Todas as partes estão acessíveis: `{{['#HttpRequest'].Method}}`, `{{['#HttpRequest'].Query.TenantName}}`, `{{['#HttpRequest'].Headers.Accept}}`, e assim por diante.

Como quem chama fica à espera de uma resposta, os workflows disparados por webhook terminam normalmente numa ação `Result` que devolve um código de estado e um corpo reais. Consulte [Result](/docs/build-and-extend/automations/actions#result).

### Exigir autenticação {#requiring-authentication}

`requiresAuthentication` no workflow controla se a chamada de entrada tem de ser autenticada. Deixe-o ativo em qualquer endpoint acessível a partir do exterior.

## Agendamentos {#schedules}

Um workflow pode ter um bloco `scheduler` e correr com uma cadência, sem evento e sem quem o chame. É assim que se constroem as sincronizações recorrentes.

| Campo | Significado |
|---|---|
| `unit` | Quantos períodos entre execuções. Tem de ser maior do que zero. |
| `periodicity` | `Minutes`, `Hours`, `Days`, `Weeks` ou `Months`. |
| `startDateUtc` | Quando o agendamento começa. Não pode ficar com o valor por omissão. |
| `userId` | O utilizador em nome do qual a execução corre. Não pode ser um GUID vazio. |
| `isActive` | Indica se o agendamento está atualmente em execução. |
| `notification` | Definições de notificação opcionais para a execução. |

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

Uma execução agendada não tem pedido de entrada, pelo que `{{['#HttpRequest']}}` não contém nada de útil. Vá buscar o que precisa nas primeiras ações e use [`SetParameter`](/docs/build-and-extend/automations/actions#setparameter) para guardar os valores de que o resto da cadeia depende.

<!-- TODO screenshot: the scheduler configuration on an Automation Workflow, showing unit, periodicity and start date. -->
![img-box-shadow](/img/automation/scheduler-configuration.png)
<figcaption>Agendar uma automação</figcaption>

## Artigos relacionados {#related-articles}

- [Estrutura do workflow](/docs/build-and-extend/automations/workflow-structure)
- [Ações](/docs/build-and-extend/automations/actions)
- [Webhooks](/docs/build-and-extend/api/webhooks)
