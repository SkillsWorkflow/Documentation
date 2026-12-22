---
id: getting-started
title: Construir a sua primeira automação
description: "Este guia leva-o de um ecrã vazio a uma automação funcional."
sidebar_label: Construir a sua primeira automação
sidebar_position: 5
---

import AutomationGraph from '@site/src/components/automations/AutomationGraph';

Este guia leva-o de um ecrã vazio a uma automação funcional. Vamos construir uma automação comum: **quando um projeto é criado, notificar um sistema externo**. No final vai reconhecer a forma que todas as automações partilham e saber como ligar ações entre si.

:::info O que vai construir
Uma automação que é disparada quando *um projeto é criado*, chama um endpoint externo com os detalhes do novo projeto e devolve uma resposta de sucesso. Esta é a cadeia que pretendemos obter. Clique em qualquer passo para ver o que faz:
:::

<AutomationGraph preset="notify" height={420} />

Se ainda não o fez, passe os olhos pela [Visão geral](/docs/build-and-extend/automations/) para ver como **Trigger → Condition → Actions** se encaixam. Todas as automações são construídas entre uma ação **Start** e uma ação **Result** obrigatórias.

## Passo 1: Abrir o construtor de Automation Workflows {#step-1-open-the-automation-workflows-builder}

Em **Customization → Automations**, escolha **New workflow**. Um novo Automation Workflow começa sempre com duas ações já colocadas, um `Start` e um `Result`, porque ambas são obrigatórias. Tudo o que adicionar fica *entre* elas.

Dê um nome ao workflow, por exemplo `NotifyOnProjectCreated`.

## Passo 2: Escolher o evento que a dispara {#step-2-choose-the-event-that-triggers-it}

Selecione o evento de sistema que deve iniciar a automação. No nosso caso, a **criação de um projeto**. Este é o **Trigger** da automação.

:::tip
Os dados transportados pelo trigger estão sempre disponíveis através do parâmetro `{{['#HttpRequest']}}`. Num evento de projeto criado, os campos do novo projeto chegam em `{{['#HttpRequest'].Body}}`. Vamos usá-lo no passo seguinte.
:::

## Passo 3: Adicionar a sua primeira ação {#step-3-add-your-first-action}

Adicione uma ação `Rest` entre `Start` e `Result` e dê-lhe o nome `NotifyChannel`. Aponte o `Start` para ela definindo o `next` do `Start` como `NotifyChannel`, e aponte o `next` de `NotifyChannel` para a ação `Result`.

Este é o padrão central: **cada ação indica a seguinte através de `next`**, formando a cadeia.

```json title="The NotifyChannel action"
{
  "actionType": "Rest",
  "name": "NotifyChannel",
  "next": "Exit",
  "Method": "POST",
  "bodyMediaType": "Json",
  "url": "https://hooks.example.com/projects",
  "body": "{\"text\":\"New project created: {{['#HttpRequest'].Body.Name}}\"}",
  "isApiCall": false,
  "ensureSuccessStatusCode": true
}
```

Repare em `{{['#HttpRequest'].Body.Name}}` dentro do corpo: vai buscar o nome do projeto diretamente ao trigger. O resultado de qualquer ação anterior pode ser referenciado da mesma forma, com `{{['ActionName']}}`. Consulte [Escrever expressões](/docs/build-and-extend/automations/expressions/) para a sintaxe completa.

## Passo 4: Confirmar o Result {#step-4-confirm-the-result}

A ação `Result` devolve a resposta que quem chamou recebe quando a cadeia termina. O valor por omissão serve para o nosso caso: um `200` com um corpo JSON vazio.

```json title="The Result action"
{
  "actionType": "Result",
  "name": "Exit",
  "httpResponse": {
    "statusCode": 200,
    "headers": { "content-type": "application/json" },
    "body": ""
  }
}
```

## Passo 5: Rever a automação completa {#step-5-review-the-whole-automation}

Juntas, as três ações formam uma automação completa. É exatamente isto que fica gravado:

```json title="NotifyOnProjectCreated"
{
  "name": "NotifyOnProjectCreated",
  "actions": [
    {
      "actionType": "Start",
      "name": "Start",
      "next": "NotifyChannel"
    },
    {
      "actionType": "Rest",
      "name": "NotifyChannel",
      "next": "Exit",
      "Method": "POST",
      "bodyMediaType": "Json",
      "url": "https://hooks.example.com/projects",
      "body": "{\"text\":\"New project created: {{['#HttpRequest'].Body.Name}}\"}",
      "isApiCall": false,
      "ensureSuccessStatusCode": true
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

## Passo 6: Testar e gravar {#step-6-test-and-save}

Execute a automação uma vez para verificar o resultado de cada ação no próprio ecrã e depois grave. A partir de agora, é disparada automaticamente sempre que um projeto é criado.

:::tip Adicionar uma condição
Quer que corra apenas para alguns projetos? Adicione uma **Condition** para que a automação só prossiga quando o seu filtro for cumprido, por exemplo, apenas para projetos acima de um determinado orçamento. Consulte a [Visão geral](/docs/build-and-extend/automations/) para ver onde as condições ficam no fluxo.
:::

## Para onde ir a seguir {#where-to-go-next}

- **[Ações](/docs/build-and-extend/automations/actions)**: todos os tipos de ação que pode adicionar à cadeia, com modelos e exemplos.
- **[Expressões](/docs/build-and-extend/automations/expressions/)**: como as ações partilham dados, mais as funções, as funções pipe e o JSONPath.
- **[Estrutura do workflow](/docs/build-and-extend/automations/workflow-structure)**: as regras que um workflow tem de cumprir para ser gravado, os sub-workflows e o encaminhamento de erros.
- **[Receitas](/docs/build-and-extend/automations/recipes/recipe-export-to-csv)**: automações completas, prontas a copiar e colar, para cenários comuns.
