---
id: jsonpath
title: JSONPath
description: "A sintaxe JSONPath usada nas expressões de Automation Workflow para chegar ao resultado de uma ação: operadores, filtros e uma cola com um exemplo prático."
sidebar_label: JSONPath
sidebar_position: 2
---

Depois que uma expressão nomeia uma ação, é com JSONPath que você chega ao que está dentro do resultado dessa ação. `{{['GetClients']$.Content.documents.client[0].Name}}` é uma consulta seguida de um caminho.

Os caminhos aceitam a notação de ponto, `$.store.book[0].title`, ou a notação de colchetes, `$['store']['book'][0]['title']`. Os caminhos internos e de saída são sempre convertidos para a notação de colchetes.

## Operadores {#operators}

| Sintaxe | Descrição |
|---|---|
| `$` | O objeto ou elemento raiz. |
| `@` | O objeto ou elemento atual. |
| `.` ou `[ ]` | Operador de filho. |
| `..` | Descida recursiva. |
| `*` | Curinga. Todos os objetos ou elementos, qualquer que seja o nome. |
| `[ ]` | Operador de subscrito, o operador nativo de array em JSON. |
| `[ , ]` | União. Nomes alternativos ou índices de array como um conjunto. |
| `[start : end : step]` | Fatia de array. |
| `?()` | Aplica uma expressão de filtro. |
| `()` | Expressão de script, usando o mecanismo de script subjacente. |

Os filtros usam `?(<boolean expr>)` com `@` como o objeto atual, como em `$.store.book[?(@.price < 10)].title`. As expressões de script podem substituir um nome ou índice explícito, como em `$.store.book[(@.length-1)].title`.

## Um exemplo prático {#a-worked-example}

Todas as expressões da cola abaixo são executadas sobre este resultado:

```json
{
  "documents": {
    "client": [
      {
        "Id": "38ed55ac-cb45-4cbb-b89e-2f3cf480cb11",
        "Name": "Allbirds",
        "Code": "ABD",
        "HasContracts": false,
        "FullTimeEmployeeTime": 1800.0
      },
      {
        "Id": "3f826c2c-96c1-4d75-82d9-c29b4e50d4ef",
        "Name": "Amazon",
        "Code": "AMZ",
        "HasContracts": false,
        "FullTimeEmployeeTime": 0.0
      },
      {
        "Id": "682823e1-0651-4e8d-a655-ab3f8bcc8f6f",
        "Name": "Americanas",
        "Code": "",
        "HasContracts": false,
        "FullTimeEmployeeTime": 0.0
      }
    ]
  }
}
```

| Expressão | Resultado |
|---|---|
| `$.documents.client[*].Name` | Os nomes de todos os clientes. |
| `$..Name` | Todos os nomes, em qualquer profundidade. |
| `$.documents.*` | Tudo o que está sob `documents`. |
| `$.documents..Code` | O código de tudo o que está sob `documents`. |
| `$..client[2]` | O terceiro cliente. |
| `$..client[(@.length-1)]` ou `$..client[-1:]` | O último cliente. |
| `$..client[0,1]` ou `$..client[:2]` | Os dois primeiros clientes. |
| `$..client[?(@.Code)]` | Clientes que têm um código. |
| `$..client[?(@.FullTimeEmployeeTime>1800)]` | Clientes acima de 1800 de full-time employee time. |
| `$..client[?(@.Name=='Americanas')]` | Clientes chamados Americanas. |
| `$..client[?(@.Name=='Amazon' && @.Code=='AMZ')]` | Clientes que atendem às duas condições. |
| `$..client[?(@.Name=='Amazon' \|\| @.Code=='AMZ')]` | Clientes que atendem a uma das condições. |
| `$..*` | Todos os membros da estrutura. |

## Pré-processadores dentro de um caminho {#preprocessors-inside-a-path}

`#eval()` funciona dentro de uma expressão JSONPath, o que permite que um filtro compare com um valor calculado:

```
$..client[?(@.Code=='#eval(#eval(NewDateUtc(Today) | AddDays(-1)))')]
```

## Artigos relacionados {#related-articles}

- [Escrever expressões](/docs/build-and-extend/automations/expressions/)
- [Funções e funções pipe](/docs/build-and-extend/automations/expressions/functions)
