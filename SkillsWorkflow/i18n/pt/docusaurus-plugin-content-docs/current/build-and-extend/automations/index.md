---
id: automations
title: Automações
description: "Os Automation Workflows executam uma cadeia de ações configuradas quando ocorre um evento, um webhook é chamado ou chega a hora de um agendamento."
sidebar_label: Visão geral
sidebar_position: 0
---

import AutomationGraph from '@site/src/components/automations/AutomationGraph';

Um Automation Workflow executa uma cadeia de ações configuradas sem que ninguém carregue num botão. Algo o inicia, uma condição opcional decide se deve continuar, e as ações fazem o trabalho: chamar uma API externa, mover um ficheiro por SFTP, construir um CSV, enviar email ou devolver uma resposta a quem o chamou.

<AutomationGraph />

Todos os workflows têm o mesmo esqueleto. Começam numa ação **Start** obrigatória e terminam num **Result**, e cada ação intermédia indica a que se lhe segue. Essa cadeia é todo o modelo, e é o que o construtor desenha.

## O que inicia um workflow {#what-starts-a-workflow}

Três coisas, descritas em [Como se iniciam as automações](/docs/build-and-extend/automations/triggers):

| Origem | Use para |
|---|---|
| Um evento de sistema | Reagir a trabalho que acontece no Skills Workflow, como a criação de um projeto. |
| Um webhook | Permitir que um sistema externo faça uma chamada, com o corpo do pedido disponível para todas as ações. |
| Um agendamento | Correr com uma cadência fixa, como uma sincronização de hora a hora. |

## Para onde ir a seguir {#where-to-go-next}

**As automações são novidade para si?** [Construir a sua primeira automação](/docs/build-and-extend/automations/getting-started) leva-o de um ecrã vazio a um workflow funcional que chama um endpoint externo.

**Está a construir uma agora?** [Ações](/docs/build-and-extend/automations/actions) é o catálogo de todos os tipos de ação, com os campos obrigatórios, o modelo JSON e exemplos. [Estrutura do workflow](/docs/build-and-extend/automations/workflow-structure) descreve as regras que um workflow tem de cumprir para poder ser gravado.

**Está a ligar dados entre ações?** [Expressões](/docs/build-and-extend/automations/expressions/) descreve a sintaxe `{{ }}`, as funções e as funções pipe disponíveis, e o JSONPath para chegar ao interior dos resultados.

**Quer um ponto de partida funcional?** As [Receitas](/docs/build-and-extend/automations/recipes/recipe-export-to-csv) são automações completas que pode copiar e adaptar.

## Artigos relacionados {#related-articles}

- [Webhooks](/docs/build-and-extend/api/webhooks)
- [Ações](/docs/build-and-extend/automations/actions)
- [Expressões](/docs/build-and-extend/automations/expressions/)
