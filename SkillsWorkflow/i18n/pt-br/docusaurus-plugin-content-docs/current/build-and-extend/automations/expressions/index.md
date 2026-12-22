---
id: expressions
title: Expressões
description: "Como as ações de um Automation Workflow leem os resultados umas das outras: chaves duplas, conteúdo da ação, a requisição de origem, parâmetros e o #eval."
sidebar_label: Escrever expressões
sidebar_position: 0
---

As ações não recebem argumentos umas das outras diretamente. Cada uma grava seu resultado no contexto da execução, sob seu próprio nome, e as ações seguintes leem desse contexto com uma expressão.

Uma expressão é escrita entre chaves duplas:

```
{{['ActionName']}}
```

## Ler o resultado de uma ação {#reading-an-actions-result}

Toda ação produz um resultado, disponível sob o `name` da ação. Acrescente uma expressão [JSONPath](/docs/build-and-extend/automations/expressions/jsonpath) para chegar ao que está dentro dele.

```json title="Using the Uri from an earlier GetProjectFile action"
{
  "actionType": "Download",
  "name": "DownloadFile",
  "next": "UploadFile",
  "url": "{{['GetProjectFile']$.Content.Uri}}"
}
```

`$` é a raiz do resultado referenciado. `.Content` é onde a maioria das ações coloca o que produziu, então `{{['ActionName']$.Content}}` é a forma que você vai escrever com mais frequência.

## Ler a requisição que disparou a execução {#reading-the-triggering-request}

`{{['#HttpRequest']}}` contém a requisição que iniciou a execução: esquema, host, caminho, método, query, cabeçalhos e corpo. É a única entrada do contexto que não é uma ação.

```
{{['#HttpRequest'].Body.Name}}
{{['#HttpRequest'].Query.TenantName}}
```

As execuções agendadas não têm requisição de entrada, então não há nada de útil nela. Veja [Como as automações começam](/docs/build-and-extend/automations/triggers).

## Ler parâmetros {#reading-parameters}

[`SetParameter`](/docs/build-and-extend/automations/actions#setparameter) armazena um valor sob um nome que você escolhe, e ele é lido exatamente como o resultado de uma ação:

```
{{['SupplierCode']}}
```

Use-o para calcular algo uma vez e citá-lo em várias ações seguintes, em vez de repetir a mesma expressão longa.

## Pré-processadores {#preprocessors}

`#eval(<expression>)` avalia primeiro o argumento e substitui o valor, o que permite construir uma expressão cuja *forma* depende dos dados. Ele pode aparecer em qualquer lugar de uma expressão, inclusive dentro de um filtro JSONPath.

```json title="Examples"
{
  "example1": "{{['#eval(['MapCustomDatabaseForm'].Name)'].Content}}",
  "example2": "{{['RecordsList'].Content..#eval(['MapCustomDatabaseForm'].Id)}}",
  "example3": "{{['RecordsList'].Content..#eval(['MapCustomDatabaseForm'].name).#eval(['MapCustomDatabaseForm'].Id)}}"
}
```

Recorra a ele apenas quando uma expressão simples não conseguir expressar o que você precisa. Pré-processadores aninhados são difíceis de ler e mais difíceis ainda de depurar.

## Artigos relacionados {#related-articles}

- [Funções e funções pipe](/docs/build-and-extend/automations/expressions/functions)
- [JSONPath](/docs/build-and-extend/automations/expressions/jsonpath)
- [Actions](/docs/build-and-extend/automations/actions)
