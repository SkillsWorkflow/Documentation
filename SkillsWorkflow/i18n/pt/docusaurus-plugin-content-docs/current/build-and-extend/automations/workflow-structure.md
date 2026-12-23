---
id: workflow-structure
title: Estrutura do workflow
description: "A forma de um Automation Workflow: os campos do workflow, o encadeamento das ações por next, as regras para gravar, os sub-workflows e os erros."
sidebar_label: Estrutura do workflow
sidebar_position: 2
---

Um workflow é um documento JSON que contém uma lista de ações. O construtor desenha-o, mas é conhecer a forma subjacente que lhe permite ler um workflow exportado ou perceber por que razão um workflow se recusa a gravar.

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
| `name` | Obrigatório, e não pode estar vazio. |
| `active` | Indica se o workflow pode ser executado. |
| `version` | Incrementado à medida que o workflow é editado. |
| `logLevelType` | `Info`, `Warning` ou `Error`. Defina-o de acordo com a criticidade do workflow. |
| `requiresAuthentication` | Indica se uma chamada de entrada tem de ser autenticada. |
| `actions` | A cadeia. Veja abaixo. |
| `subWorkflows` | Cadeias de ações com nome que este workflow pode chamar. |
| `scheduler` | Presente apenas em workflows agendados. Consulte [Como se iniciam as automações](/docs/build-and-extend/automations/triggers#schedules). |

## Encadear ações {#chaining-actions}

Cada ação tem um `actionType` e um `name`, e o `name` é a forma como o resto do workflow se refere a ela. As ações não terminais têm `next`, que indica a ação que corre depois delas.

```json
{ "actionType": "Start",  "name": "Start",  "next": "FetchSuppliers" }
{ "actionType": "Rest",   "name": "FetchSuppliers", "next": "Exit", "method": "GET", "url": "..." }
{ "actionType": "Result", "name": "Exit" }
```

A ramificação funciona de forma diferente: [`Case`](/docs/build-and-extend/automations/actions#case) substitui `next` por `nextActions`, uma lista de ramos candidatos, e exatamente um deles tem de ser marcado com `{ "default": true }`.

## Regras que um workflow tem de cumprir {#rules-a-workflow-must-satisfy}

Estas regras são verificadas quando o workflow é gravado. Um workflow que viole alguma delas é rejeitado.

- Exatamente uma ação `Start`.
- Pelo menos uma ação `Result`.
- Os nomes das ações são únicos dentro do workflow e dentro de cada sub-workflow.
- Cada `next` indica uma ação que existe.
- Sem ciclos: uma ação não pode levar de volta a uma ação que já está no seu caminho.

Os workflows agendados acrescentam as suas próprias regras, listadas em [Agendamentos](/docs/build-and-extend/automations/triggers#schedules).

## Sub-workflows {#sub-workflows}

Um sub-workflow é uma cadeia com nome, guardada ao lado da principal e chamada por [`ExecuteSubWorkflow`](/docs/build-and-extend/automations/actions#executesubworkflow) ou executada por item por [`Loop`](/docs/build-and-extend/automations/actions#loop). Segue as mesmas regras do workflow: o seu próprio `Start`, o seu próprio `Result`, nomes únicos no seu interior.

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

Recorra a um quando as mesmas poucas ações se repetem, e sempre que precisar de `Loop`, que executa um sub-workflow por elemento.

## Quando uma ação falha {#when-an-action-fails}

Uma ação que falha termina a execução. `nextOnError` não é uma rota de erro geral: só [`ValidateJson`](/docs/build-and-extend/automations/actions#jsonvalidation) o usa. Quando falta uma propriedade obrigatória ao payload que verifica, a cadeia continua na ação indicada por `nextOnError`, e a lista de problemas fica guardada com o nome da ação.

Para tratar uma chamada falhada, deixe `ensureSuccessStatusCode` desligado na ação `Rest` e ramifique pelo código de estado com `Case`.

## Práticas a manter {#practices-worth-keeping}

Mantenha apenas os campos de que uma ação precisa e retire os que ficaram a null. Um workflow exportado cheio de propriedades não usadas é difícil de ler e esconde os campos que importam.

Aponte o ramo por omissão do `Case` para uma ação que trate o inesperado. Um `Case` sem ramo por omissão é rejeitado ao guardar o workflow.

Dê às ações o nome do que fazem e não do que são. `FetchSuppliers` diz mais ao leitor seguinte do que `Rest1`, e o nome é o que todas as expressões a jusante vão citar.

## Artigos relacionados {#related-articles}

- [Ações](/docs/build-and-extend/automations/actions)
- [Expressões](/docs/build-and-extend/automations/expressions/)
- [Como se iniciam as automações](/docs/build-and-extend/automations/triggers)
