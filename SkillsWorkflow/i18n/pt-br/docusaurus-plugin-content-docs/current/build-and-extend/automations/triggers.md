---
id: triggers
title: Como as automações começam
description: "As três formas de iniciar um Automation Workflow: um evento do Skills Workflow, um webhook de entrada ou um agendamento, e o que cada uma disponibiliza às ações."
sidebar_label: Como as automações começam
sidebar_position: 1
---

Um Automation Workflow não é executado sozinho. Algo precisa iniciá-lo, e o que o inicia define com o que a primeira ação pode trabalhar.

## Eventos do sistema {#system-events}

Um workflow pode ser associado a um evento gerado pelo Skills Workflow, como um documento sendo criado ou mudando de etapa. O payload do evento chega como corpo da requisição e é lido por meio de `{{['#HttpRequest'].Body}}`.

Use isto quando a automação for uma regra de negócio: notificar um canal quando um projeto é criado, enviar um deliverable a um sistema externo quando ele chega a uma etapa.

## Webhooks {#webhooks}

Um [webhook](/docs/build-and-extend/api/webhooks) pode indicar um Automation Workflow como destino. O sistema externo chama o webhook, e o workflow recebe a requisição inteira, não apenas o corpo.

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

Todas essas partes podem ser acessadas: `{{['#HttpRequest'].Method}}`, `{{['#HttpRequest'].Query.TenantName}}`, `{{['#HttpRequest'].Headers.Accept}}` e assim por diante.

Como quem chama espera uma resposta, os workflows disparados por webhook normalmente terminam em uma ação `Result` que retorna um código de status e um corpo reais. Veja [Result](/docs/build-and-extend/automations/actions#result).

### Exigir autenticação {#requiring-authentication}

`requiresAuthentication` no workflow controla se a chamada de entrada precisa ser autenticada. Deixe ativado em qualquer endpoint acessível de fora.

## Agendamentos {#schedules}

Um workflow pode ter um bloco `scheduler` e ser executado em uma cadência, sem evento e sem quem o chame. É assim que as sincronizações recorrentes são construídas.

| Campo | Significado |
|---|---|
| `unit` | Quantos períodos entre as execuções. Precisa ser maior que zero. |
| `periodicity` | `Minutes`, `Hours`, `Days`, `Weeks` ou `Months`. |
| `startDateUtc` | Quando o agendamento começa. Não pode ficar com o valor padrão. |
| `userId` | O usuário com o qual a execução roda. Não pode ser um GUID vazio. |
| `isActive` | Se o agendamento está em execução no momento. |
| `notification` | Configurações opcionais de notificação da execução. |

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

Uma execução agendada não tem requisição de entrada, então `{{['#HttpRequest']}}` não contém nada de útil. Busque o que você precisa nas primeiras ações e use [`SetParameter`](/docs/build-and-extend/automations/actions#setparameter) para guardar os valores dos quais o restante da cadeia depende.

<!-- TODO screenshot: the scheduler configuration on an Automation Workflow, showing unit, periodicity and start date. -->
![img-box-shadow](/img/automation/scheduler-configuration.png)
<figcaption>Agendar uma automação</figcaption>

## Artigos relacionados {#related-articles}

- [Estrutura do workflow](/docs/build-and-extend/automations/workflow-structure)
- [Actions](/docs/build-and-extend/automations/actions)
- [Webhooks](/docs/build-and-extend/api/webhooks)
