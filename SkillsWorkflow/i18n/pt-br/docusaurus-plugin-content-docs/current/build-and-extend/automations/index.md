---
id: automations
title: Automações
description: "Os Automation Workflows executam uma cadeia de ações configuradas quando um evento é disparado, um webhook é chamado ou um agendamento vence."
sidebar_label: Visão geral
sidebar_position: 0
---

import AutomationGraph from '@site/src/components/automations/AutomationGraph';

Um Automation Workflow executa uma cadeia de ações configuradas sem que ninguém aperte um botão. Algo o inicia, uma condição opcional decide se ele deve continuar, e as ações fazem o trabalho: chamar uma API externa, mover um arquivo por SFTP, montar um CSV, enviar e-mail ou retornar uma resposta a quem chamou.

<AutomationGraph />

Todo workflow tem o mesmo esqueleto. Ele começa em uma ação **Start** obrigatória e termina em um **Result**, e cada ação no meio nomeia a que vem depois dela. Essa cadeia é o modelo inteiro, e é o que o construtor desenha.

## O que inicia um workflow {#what-starts-a-workflow}

Três coisas, descritas em [Como as automações começam](/docs/build-and-extend/automations/triggers):

| Origem | Use para |
|---|---|
| Um evento do sistema | Reagir ao trabalho que acontece no Skills Workflow, como um projeto sendo criado. |
| Um webhook | Permitir que um sistema externo faça a chamada, com o corpo da requisição disponível para todas as ações. |
| Um agendamento | Executar em uma cadência fixa, como uma sincronização a cada hora. |

## Para onde ir em seguida {#where-to-go-next}

**Novo em automações?** [Crie sua primeira automação](/docs/build-and-extend/automations/getting-started) vai de uma tela vazia a um workflow funcionando que chama um endpoint externo.

**Criando uma agora?** [Actions](/docs/build-and-extend/automations/actions) é o catálogo de todos os tipos de ação, com os campos obrigatórios, o modelo JSON e exemplos. [Estrutura do workflow](/docs/build-and-extend/automations/workflow-structure) descreve as regras que um workflow precisa cumprir antes de ser salvo.

**Ligando dados entre ações?** [Expressões](/docs/build-and-extend/automations/expressions/) descreve a sintaxe `{{ }}`, as funções e funções pipe disponíveis e o JSONPath para chegar ao que está dentro dos resultados.

**Quer um ponto de partida que funcione?** As [Receitas](/docs/build-and-extend/automations/recipes/recipe-export-to-csv) são automações completas que você pode copiar e adaptar.

## Artigos relacionados {#related-articles}

- [Webhooks](/docs/build-and-extend/api/webhooks)
- [Actions](/docs/build-and-extend/automations/actions)
- [Expressões](/docs/build-and-extend/automations/expressions/)
