---
id: functions
title: Funções e funções pipe
description: "As funções que geram um valor numa expressão de Automation Workflow e as funções pipe que o transformam: conversores, texto, aritmética, datas e booleanos."
sidebar_label: Funções e pipes
sidebar_position: 1
---

Além de uma consulta, podem aparecer duas coisas dentro de uma expressão. Uma **função** produz um valor a partir do nada. Uma **função pipe** transforma um valor que já tem.

## Funções {#functions}

Escrevem-se sozinhas, sem nenhum valor à frente.

| Função | Devolve |
|---|---|
| `{{NewGuid}}` | Um novo GUID. |
| `{{EmptyGuid}}` | O GUID vazio, `00000000-0000-0000-0000-000000000000`. |
| `{{NewDateUtc(value)}}` | Uma data e hora UTC. O argumento é obrigatório. |

`NewDateUtc` aceita:

| Argumento | Devolve |
|---|---|
| `Now` | A data e hora UTC atuais. |
| `Today` | Hoje à meia-noite. |
| `Yesterday` | Ontem à meia-noite. |
| `FirstDayOfYear` | 1 de janeiro do ano atual, à meia-noite. |
| `LastDayOfYear` | 31 de dezembro do ano atual, à meia-noite. |

```
{{NewDateUtc(Now)}}
{{NewDateUtc(FirstDayOfYear)}}
```

## Funções pipe {#pipe-functions}

Uma função pipe vem depois de um valor, separada por `|`. Algumas recebem um argumento entre parênteses. Encadeiam-se da esquerda para a direita.

```
{{['GetProjectFile']$.Content.Url | UrlEncode}}
{{['StartDate'] | AddDays(-1) | ToDateUtc}}
```

### Conversores {#converters}

| Pipe | Efeito |
|---|---|
| `ToBase64` | Codifica o valor em Base64. |
| `FromBase64` | Descodifica um valor Base64. |
| `UrlEncode` | Aplica o escape ao valor para uso num URL. |
| `ToJson` | Interpreta o valor como JSON. |
| `ToJsonString` | Serializa o valor para uma string JSON. |
| `ToDateUtc` | Lê o valor como uma data e hora UTC. |
| `FromUnixTimeSeconds` | Converte um timestamp Unix em segundos numa data. |
| `FromUnixTimeMilliSeconds` | Converte um timestamp Unix em milissegundos numa data. |

```
{{['CreateCsv']$ | ToBase64}}
{{['GetProjectFile']$.Content | ToJsonString}}
```

### Texto {#strings}

| Pipe | Efeito |
|---|---|
| `Trim` | Remove os espaços em branco à volta. |
| `ToLowerCase` | Converte o valor para minúsculas. |
| `ToUpperCase` | Converte o valor para maiúsculas. |
| `ToLowerCamelCase` | Converte o valor para lowerCamelCase. |
| `ToUpperCamelCase` | Converte o valor para UpperCamelCase. |
| `RemoveLeading('value')` | Remove `value` do início. |
| `RemoveTrailing('value')` | Remove `value` do fim. |
| `Join('value')` | Acrescenta `value`, ou junta um array usando-o como separador. |
| `Split('value')` | Divide por `value`. |

```
{{['MyText'] | RemoveLeading('DRAFT-') | Trim}}
{{['Codes']$ | Join(',')}}
```

### Testes {#tests}

| Pipe | Efeito |
|---|---|
| `IsNullOrEmpty` | Verdadeiro quando o valor é null ou vazio. |
| `Contains('value')` | Verdadeiro quando o valor contém `value`. |

É com estes que normalmente se constrói o `test` de uma ação [`Case`](/docs/build-and-extend/automations/actions#case).

### Aritmética {#arithmetic}

| Pipe | Efeito |
|---|---|
| `AddDecimal(value)` | Soma `value` a um número. |
| `Sum` | Soma um array. |
| `Min` | O menor valor de um array. |
| `Max` | O maior valor de um array. |
| `Avg` | A média de um array. |

```
{{['ArrayOfValues']$ | Sum}}
```

### Datas {#dates}

| Pipe | Efeito |
|---|---|
| `AddMonths(value)` | Desloca uma data em meses inteiros. |
| `AddDays(value)` | Desloca uma data em dias inteiros. |
| `AddHours(value)` | Desloca uma data em horas. |
| `AddMinutes(value)` | Desloca uma data em minutos. |

Os argumentos negativos recuam no tempo.

```
{{NewDateUtc(Today) | AddDays(-1)}}
```

## Artigos relacionados {#related-articles}

- [Escrever expressões](/docs/build-and-extend/automations/expressions/)
- [JSONPath](/docs/build-and-extend/automations/expressions/jsonpath)
