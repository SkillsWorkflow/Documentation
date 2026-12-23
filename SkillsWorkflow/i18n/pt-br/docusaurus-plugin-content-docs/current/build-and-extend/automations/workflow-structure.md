---
id: workflow-structure
title: Estrutura do workflow
description: "A forma de um Automation Workflow: os campos do workflow, como as ações se encadeiam por next, as regras para salvar, sub-workflows e roteamento de erros."
sidebar_label: Estrutura do workflow
sidebar_position: 2
---

Um workflow é um documento JSON que contém uma lista de ações. O construtor o desenha, mas é conhecer a forma subjacente que permite ler um workflow exportado ou descobrir por que um deles se recusa a ser salvo.

## O workflow {#the-workflow}

```json title="The envelope, with the actions omitted"
{
  "id": "guid",
  "tenantId": "guid",
  "name": "SyncSuppliers",
  "active": true,
  "version": 1,
  "logLevelType": "Info",
  "requiresAuthentication": false,
  "actions": [],
  "subWorkflows": [],
  "scheduler": null
}
```

| Campo | Significado |
|---|---|
| `name` | Obrigatório, e não pode ficar vazio. |
| `active` | Se o workflow está apto a ser executado. |
| `version` | Incrementado à medida que o workflow é editado. |
| `logLevelType` | `Info`, `Warning` ou `Error`. Defina de acordo com o quanto o workflow é crítico. |
| `requiresAuthentication` | Se uma chamada de entrada precisa ser autenticada. |
| `actions` | A cadeia. Veja abaixo. |
| `subWorkflows` | Cadeias de ações nomeadas que este workflow pode chamar. |
| `scheduler` | Presente apenas em workflows agendados. Veja [Como as automações começam](/docs/build-and-extend/automations/triggers#schedules). |

## Encadear ações {#chaining-actions}

Toda ação tem um `actionType` e um `name`, e é pelo `name` que o restante do workflow se refere a ela. As ações não terminais têm `next`, que nomeia a ação executada depois delas.

```json
{ "actionType": "Start",  "name": "Start",  "next": "FetchSuppliers" }
{ "actionType": "Rest",   "name": "FetchSuppliers", "next": "Exit", "method": "GET", "url": "..." }
{ "actionType": "Result", "name": "Exit" }
```

A ramificação funciona de outro modo: [`Case`](/docs/build-and-extend/automations/actions#case) substitui `next` por `nextActions`, uma lista de ramos candidatos, e exatamente um deles precisa ser marcado com `{ "default": true }`.

## Regras que um workflow precisa cumprir {#rules-a-workflow-must-satisfy}

Elas são verificadas quando o workflow é salvo. Um workflow que viole qualquer uma delas é rejeitado.

- Exatamente uma ação `Start`.
- Pelo menos uma ação `Result`.
- Os nomes das ações são únicos dentro do workflow e dentro de cada sub-workflow.
- Todo `next` nomeia uma ação que existe.
- Sem ciclos: uma ação não pode levar de volta a uma ação que já está no seu caminho.

Os workflows agendados acrescentam suas próprias regras, listadas em [Agendamentos](/docs/build-and-extend/automations/triggers#schedules).

## Sub-workflows {#sub-workflows}

Um sub-workflow é uma cadeia nomeada, mantida ao lado da principal e chamada por [`ExecuteSubWorkflow`](/docs/build-and-extend/automations/actions#executesubworkflow) ou executada por item por [`Loop`](/docs/build-and-extend/automations/actions#loop). Ele segue as mesmas regras do workflow: seu próprio `Start`, seu próprio `Result`, nomes únicos dentro dele.

```json title="An empty sub-workflow, ready to fill in"
{
  "name": "CreateProjectIfNotExists",
  "actions": [
    {
      "actionType": "Start",
      "name": "Start",
      "next": "Exit"
    },
    {
      "actionType": "Result",
      "name": "Exit",
      "httpResponse": {
        "statusCode": 200,
        "headers": { "content-type": "application/json" },
        "body": ""
      }
    }
  ]
}
```

Recorra a um quando as mesmas poucas ações se repetirem, e sempre que precisar de `Loop`, que executa um sub-workflow por elemento.

## Quando uma ação falha {#when-an-action-fails}

Uma ação que falha encerra a execução. `nextOnError` não é uma rota de erro geral: só [`ValidateJson`](/docs/build-and-extend/automations/actions#jsonvalidation) o usa. Quando falta uma propriedade obrigatória no payload que ela verifica, a cadeia continua na ação que `nextOnError` nomeia, e a lista de problemas fica armazenada com o nome da ação.

Para tratar você mesmo uma chamada que falhou, deixe `ensureSuccessStatusCode` desligado na ação `Rest` e ramifique pelo código de status com `Case`.

## Práticas que vale a pena manter {#practices-worth-keeping}

Mantenha apenas os campos de que uma ação precisa e remova os que ficaram nulos. Um workflow exportado cheio de propriedades não usadas é difícil de ler e esconde os campos que importam.

Aponte o ramo padrão de `Case` para uma ação que trate o inesperado. Um `Case` sem ramo padrão é rejeitado ao salvar o workflow.

Nomeie as ações pelo que elas fazem, não pelo que elas são. `FetchSuppliers` diz mais ao próximo leitor do que `Rest1`, e o nome é o que toda expressão adiante vai citar.

## Artigos relacionados {#related-articles}

- [Actions](/docs/build-and-extend/automations/actions)
- [Expressões](/docs/build-and-extend/automations/expressions/)
- [Como as automações começam](/docs/build-and-extend/automations/triggers)
