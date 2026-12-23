---
id: ai-memories
title: Memórias de IA
description: "O que o Assistente de IA lembra sobre você, a tela onde você revisa e altera isso, os dois modos de salvamento e os limites do repositório."
sidebar_label: Memórias
sidebar_position: 3
---

O Assistente de IA leva de uma conversa para a seguinte o que aprendeu sobre você: uma preferência que você declarou, uma regra que sua equipe segue, o cliente ao qual pertence a maior parte do seu trabalho. Ele usa isso para preencher pedidos posteriores em vez de fazer a mesma pergunta toda vez.

As memórias são suas. Elas ficam armazenadas no seu usuário, dentro do seu tenant, e ninguém mais da sua equipe pode lê-las.

Abra **Manage Memories** no menu do painel. A tela tem três abas.

## Saved {#saved}

Os fatos, as preferências e as regras que o assistente guarda, dos mais recentes para os mais antigos. Uma linha acima da lista os conta em relação aos 100 que o repositório permite. Use a caixa de busca para encontrar um em uma lista longa.

<figure>

![img-box-shadow](/img/ai/ai-memories-saved-tab.png)
<figcaption>Manage Memories, aba Saved</figcaption>
</figure>

Cada linha traz os selos que se aplicam a ela: **Pinned**, **Written by you**, **Observed** e **Off** para uma que você desligou. Abaixo, ela diz *Learned on* e a data.

Há quatro controles em cada linha:

- O interruptor desliga a memória. A linha fica onde está, mantém sua origem e deixa de ser enviada ao assistente.
- **Pin memory** a protege. Uma memória fixada nunca expira e nunca é removida automaticamente.
- **Edit memory** a abre para ser reescrita.
- **Delete memory** a remove em definitivo.

**Add** permite escrever uma você mesmo. Digite o que o assistente deve saber, escolha um **Type** entre Preference, Rule ou Fact e fixe-a se quiser que fique protegida. Uma memória que você escreve ou edita é tratada como confirmada: ela nunca expira e nunca é descartada para abrir espaço para uma mais nova.

## What you usually do {#what-you-usually-do}

Todo documento que você cria pelo assistente é contado para o cliente, o projeto, o departamento, o job type e o tipo de documento que ele usou. Esta aba é o registro disso, agrupado por campo, com cada entidade mostrando por quantas criações ela responde e quando você a usou pela última vez.

<figure>

![img-box-shadow](/img/ai/ai-memories-patterns-tab.png)
<figcaption>Manage Memories, What you usually do</figcaption>
</figure>

**Use always** torna uma entidade o seu valor presumido para aquele campo. Sua linha recebe o selo **Always**, ela encabeça seu grupo e é proposta antes de qualquer coisa que você simplesmente tenha usado com mais frequência. **Stop using always** desfaz isso e mantém a contagem acumulada.

**Forget** exclui a entrada. A contagem vai junto e a entidade deixa de ser proposta.

Uma criação é contada uma vez. Nada é somado ao reabrir uma conversa ou quando o assistente repete o que já fez.

## Settings {#settings}

<figure>

![img-box-shadow](/img/ai/ai-memories-settings-tab.png)
<figcaption>Manage Memories, aba Settings</figcaption>
</figure>

| Configuração | O que faz |
|---|---|
| Memory on | Interruptor principal. Com a memória desligada, nada do que está armazenado chega ao assistente e nada novo é salvo. Nada é excluído. |
| Save automatically and tell me | O assistente salva o que aprende ao longo do caminho e nunca esconde que está lembrando. Este é o padrão. Tudo o que ele salvou está na aba **Saved**, onde você pode desligar ou excluir. |
| Ask before saving | Nada é salvo até você concordar com aquele item específico na conversa. |
| Use what I usually do to suggest values | Permite que as entidades contadas acima proponham o cliente, o projeto e o job type enquanto você cria um documento. Você ainda confirma cada um. |

**Clear All** esvazia tanto a lista salva quanto as contagens. Suas configurações ficam como estão.

Com a memória desligada, você ainda pode editar e excluir o que está armazenado. Desligá-la nunca deixa **Clear All** como a única forma de alterar o repositório.

## Como o assistente usa uma memória {#how-the-assistant-uses-a-memory}

Um valor lembrado é uma sugestão, nunca uma decisão que você tomou. Quando o assistente preenche um campo a partir de um, o campo fica aberto: o valor lembrado chega no topo da lista de opções, e o pedido não chega ao cartão de aprovação até você escolhê-lo.

As memórias guardam nomes, não IDs de registros. O assistente consulta o nome nos dados reais antes de usá-lo.

Um projeto ou job type lembrado só é oferecido depois que seu cliente ou departamento está definido. Até lá, você recebe a lista completa, com o escopo correto.

## Regras e comportamento {#rules-and-behaviour}

- A lista salva guarda no máximo 100 entradas. As memórias fixadas e as que você mesmo escreveu nunca são removidas para abrir espaço; quando só elas enchem a lista, o assistente avisa que não conseguiu salvar uma nova.
- São contadas até 25 entidades por campo.
- Algo que o assistente inferiu, em vez de ter sido informado, expira após 90 dias. Fixar, editar ou confirmar o mantém. As entidades contadas nunca expiram; usar uma de novo a renova.
- As memórias são por usuário e por tenant. Duas pessoas nunca compartilham uma, e as memórias da mesma pessoa não passam de um tenant para outro.
- Todo agente respeita as suas memórias, inclusive os que a sua agência cria. Acrescentar ao repositório é uma ferramenta: só os agentes que a receberam podem gravar. Veja [Ferramentas](/docs/ai/ai-tools#memory).
- Desligar a memória deixa tudo no lugar. Ligue de novo e o assistente continua de onde estava.

## Artigos relacionados {#related-articles}

- [Assistente de IA](/docs/ai/ai-assistant)
- [Agentes](/docs/ai/agents)
- [Ferramentas](/docs/ai/ai-tools)
