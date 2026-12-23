---
id: expressions
title: Expressões
description: "Como as ações de um Automation Workflow leem os resultados umas das outras: a sintaxe de chavetas duplas, o pedido, os parâmetros e o #eval."
sidebar_label: Escrever expressões
sidebar_position: 0
---

As ações não recebem argumentos umas das outras diretamente. Cada uma escreve o seu resultado no contexto da execução com o seu próprio nome, e as ações seguintes leem desse contexto com uma expressão.

Uma expressão escreve-se entre chavetas duplas:

```
{{['ActionName']}}
```

## Ler o resultado de uma ação {#reading-an-actions-result}

Cada ação produz um resultado, disponível com o `name` da ação. Acrescente uma expressão [JSONPath](/docs/build-and-extend/automations/expressions/jsonpath) para chegar ao seu interior.

```json title="Using the Uri from an earlier GetProjectFile action"
{
  "actionType": "Download",
  "name": "DownloadFile",
  "next": "UploadFile",
  "url": "{{['GetProjectFile']$.Content.Uri}}"
}
```

`$` é a raiz do resultado referenciado. `.Content` é onde a maioria das ações coloca o que produziu, pelo que `{{['ActionName']$.Content}}` é a forma que vai escrever mais vezes.

## Ler o pedido que disparou a execução {#reading-the-triggering-request}

`{{['#HttpRequest']}}` contém o pedido que iniciou a execução: esquema, host, caminho, método, query, cabeçalhos e corpo. É a única entrada do contexto que não é uma ação.

```
{{['#HttpRequest'].Body.Name}}
{{['#HttpRequest'].Query.TenantName}}
```

As execuções agendadas não têm pedido de entrada, pelo que não há nada de útil nele. Consulte [Como se iniciam as automações](/docs/build-and-extend/automations/triggers).

## Ler parâmetros {#reading-parameters}

[`SetParameter`](/docs/build-and-extend/automations/actions#setparameter) guarda um valor com um nome à sua escolha, e esse valor é lido exatamente como o resultado de uma ação:

```
{{['SupplierCode']}}
```

Use-o para calcular algo uma vez e citá-lo em várias ações seguintes, em vez de repetir a mesma expressão longa.

## Pré-processadores {#preprocessors}

`#eval(<expression>)` avalia primeiro o seu argumento e substitui-o pelo valor, o que lhe permite construir uma expressão cuja *forma* depende dos dados. Pode aparecer em qualquer ponto de uma expressão, incluindo dentro de um filtro JSONPath.

```json title="Examples"
{
  "example1": "{{['#eval(['MapCustomDatabaseForm'].Name)'].Content}}",
  "example2": "{{['RecordsList'].Content..#eval(['MapCustomDatabaseForm'].Id)}}",
  "example3": "{{['RecordsList'].Content..#eval(['MapCustomDatabaseForm'].name).#eval(['MapCustomDatabaseForm'].Id)}}"
}
```

Recorra a ele apenas quando uma expressão simples não consegue exprimir o que precisa. Os pré-processadores aninhados são difíceis de ler e ainda mais difíceis de depurar.

## Artigos relacionados {#related-articles}

- [Funções e funções pipe](/docs/build-and-extend/automations/expressions/functions)
- [JSONPath](/docs/build-and-extend/automations/expressions/jsonpath)
- [Ações](/docs/build-and-extend/automations/actions)
