---
id: getting-started
title: Crie sua primeira automação
description: "Este passo a passo leva você de uma tela vazia a uma automação funcionando."
sidebar_label: Crie sua primeira automação
sidebar_position: 5
---

import AutomationGraph from '@site/src/components/automations/AutomationGraph';

Este passo a passo leva você de uma tela vazia a uma automação funcionando. Vamos criar uma automação comum: **quando um projeto é criado, notificar um sistema externo**. Ao final, você vai reconhecer a forma que todas as automações compartilham e saber como ligar as ações entre si.

:::info O que você vai criar
Uma automação que é disparada em *projeto criado*, chama um endpoint externo com os detalhes do novo projeto e retorna uma resposta de sucesso. Esta é a cadeia que queremos montar. Clique em qualquer passo para ver o que ele faz:
:::

<AutomationGraph preset="notify" height={420} />

Se ainda não fez isso, dê uma olhada na [Visão geral](/docs/build-and-extend/automations/) para ver como **Trigger → Condition → Actions** se encaixam. Toda automação é construída entre uma ação **Start** e uma ação **Result**, ambas obrigatórias.

## Passo 1: Abrir o construtor de Automation Workflows {#step-1-open-the-automation-workflows-builder}

Em **Customization → Automations**, escolha **New workflow**. Um novo Automation Workflow sempre começa com duas ações já no lugar, um `Start` e um `Result`, porque ambas são obrigatórias. Tudo o que você adiciona fica *entre* elas.

Dê um nome ao workflow, por exemplo `NotifyOnProjectCreated`.

## Passo 2: Escolher o evento que a dispara {#step-2-choose-the-event-that-triggers-it}

Selecione o evento do sistema que deve iniciar a automação. No nosso caso, um **projeto sendo criado**. Esse é o **Trigger** da automação.

:::tip
Os dados transportados pelo trigger ficam sempre disponíveis por meio do parâmetro `{{['#HttpRequest']}}`. Em um evento de projeto criado, os campos do novo projeto chegam em `{{['#HttpRequest'].Body}}`. Vamos usar isso no próximo passo.
:::

## Passo 3: Adicionar sua primeira ação {#step-3-add-your-first-action}

Adicione uma ação `Rest` entre `Start` e `Result` e dê a ela o nome `NotifyChannel`. Aponte `Start` para ela definindo o `next` de `Start` como `NotifyChannel`, e aponte o `next` de `NotifyChannel` para a ação `Result`.

Este é o padrão central: **cada ação nomeia a seguinte por meio de `next`**, formando a cadeia.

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

Repare em `{{['#HttpRequest'].Body.Name}}` dentro do corpo: isso traz o nome do projeto diretamente do trigger. O resultado de qualquer ação anterior pode ser referenciado da mesma forma, usando `{{['ActionName']}}`. Veja [Escrever expressões](/docs/build-and-extend/automations/expressions/) para a sintaxe completa.

## Passo 4: Confirmar o Result {#step-4-confirm-the-result}

A ação `Result` retorna a resposta que quem chamou recebe quando a cadeia termina. O padrão serve para o nosso caso: um `200` com um corpo JSON vazio.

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

## Passo 5: Revisar a automação inteira {#step-5-review-the-whole-automation}

Juntas, as três ações formam uma automação completa. É exatamente isto que é salvo:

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

## Passo 6: Testar e salvar {#step-6-test-and-save}

Execute a automação uma vez para conferir o resultado de cada ação na própria tela e depois salve. A partir de agora, ela é disparada automaticamente toda vez que um projeto é criado.

:::tip Adicione uma condição
Quer que ela seja executada só para alguns projetos? Adicione uma **Condition** para que a automação só prossiga quando o seu filtro for atendido, por exemplo, apenas para projetos acima de um determinado orçamento. Veja na [Visão geral](/docs/build-and-extend/automations/) onde as condições ficam no fluxo.
:::

## Para onde ir em seguida {#where-to-go-next}

- **[Actions](/docs/build-and-extend/automations/actions)**: todos os tipos de ação que você pode adicionar à cadeia, com modelos e exemplos.
- **[Expressões](/docs/build-and-extend/automations/expressions/)**: como as ações compartilham dados, além de funções, funções pipe e JSONPath.
- **[Estrutura do workflow](/docs/build-and-extend/automations/workflow-structure)**: as regras que um workflow precisa cumprir antes de ser salvo, sub-workflows e roteamento de erros.
- **[Receitas](/docs/build-and-extend/automations/recipes/recipe-export-to-csv)**: automações completas, prontas para copiar e colar, para cenários comuns.
