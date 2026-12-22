---
id: ai-extend
title: Adicionar suas próprias skills, agentes e ferramentas
description: "Estenda a IA com o seu jeito de trabalhar: skills que ensinam suas regras, agentes para seus processos e ferramentas que alcançam seus sistemas e relatórios."
sidebar_label: "Ensinar ao Skilio o jeito de trabalhar da sua agência"
sidebar_position: 6
---

Os quatro agentes que o Skills Workflow entrega conhecem a plataforma. Eles não conhecem a sua agência: a estrutura dos seus briefs, a sua nomenclatura, os seus hábitos de aprovação, o sistema em que vocês mantêm os orçamentos.

Três coisas permitem acrescentar isso, e elas se somam. Uma **skill** é conhecimento, um **agente** é um trabalho a fazer com ele, e uma **ferramenta** é algo que o agente alcança.

| Você quer | Adicione |
|---|---|
| Ensinar a um agente uma regra, um formato ou um processo seu | Uma **skill** |
| Ter um agente para um trabalho seu, com suas próprias instruções e seu próprio conjunto de ferramentas | Um **agente** |
| Permitir que um agente alcance um dos seus relatórios ou um sistema fora do Skills Workflow | Uma **ferramenta** |

Na primeira vez, trabalhe com o seu consultor do Skills Workflow. Nada aqui é difícil, mas um agente é tão bom quanto as ferramentas que recebe, e conceder as erradas é como um agente se torna inútil ou livre demais.

## Skills {#skills}

Uma skill é um conjunto de instruções escritas que um agente pode ler quando precisa. É como você para de se repetir: *"nossos briefs sempre começam com o objetivo de negócio"*, escrito uma vez, passa a valer para todos.

Uma skill é uma pasta que contém um arquivo `SKILL.md`: um cabeçalho curto que nomeia a skill e descreve quando usá-la, e depois as instruções em Markdown simples. Material mais longo (uma especificação completa de formato, uma tabela dos seus códigos, um exemplo resolvido) vai em uma pasta `references/` ao lado, e é lido somente quando o agente precisa desse nível de detalhe.

```
$ai-agents/skills/
  brief-house-style/
    SKILL.md
    references/
      SECTIONS.md
```

As skills ficam no sistema de arquivos do seu próprio tenant, em `$ai-agents/skills/`. É isso que as torna suas: as skills de uma agência nunca ficam visíveis para outra, e você pode alterar uma sem esperar por uma release.

**Uma skill só é usada pelos agentes que a listam.** Toda definição de agente traz os nomes das skills que ele pode ler; uma skill que ninguém lista nunca é anunciada, e um agente que lista uma skill que não existe simplesmente não a recebe. Quando uma skill deixa de ter efeito, o nome na definição do agente é a primeira coisa a conferir.

Os agentes recebem o nome e a descrição de cada skill em toda solicitação e buscam o corpo somente quando uma solicitação pede. Por isso as descrições importam: uma skill descrita de forma vaga é uma skill que nunca é lida.

## Agentes {#agents}

Um agente é uma definição, não código. Ele traz:

- **Nome e descrição**, que é o que o usuário vê no seletor de agentes do painel.
- **Instruções**: como ele se comporta, o que sempre faz, o que recusa.
- **Skills** que ele pode ler.
- **Ferramentas**, que são o que ele realmente pode fazer. Veja [Ferramentas](/docs/ai/ai-tools).
- **Ferramentas que exigem aprovação**, as que param e perguntam ao usuário primeiro.
- **Prompts sugeridos**, mostrados em uma conversa vazia.
- **Um ícone** que o identifica na lista.
- **Um modelo**, informado somente quando este agente precisa de um diferente do padrão da plataforma.

Depois de salvo, ele aparece no seletor de agentes junto com os quatro que já vêm. Não há etapa de implantação.

Vale a pena informar um modelo quando o trabalho pede: um modelo de raciocínio para um agente que precisa resolver algo, um mais barato para um agente que só classifica ou reescreve. Sem modelo informado, o agente roda com o que a plataforma tiver configurado, que é o que você quer para a maioria dos agentes.

Todo agente que você cria respeita as memórias do usuário que faz o pedido. Isso não é uma ferramenta que você concede e não pode ser desligado por agente; é a configuração do próprio usuário. Conceder as ferramentas de memória decide apenas se o seu agente pode acrescentar a esse repositório. Veja [Memórias de IA](/docs/ai/ai-memories).

Quatro coisas que vale a pena acertar:

- **Conceda o menor conjunto de ferramentas que resolve o trabalho.** Deixar a lista de ferramentas vazia dá ao agente todo o catálogo da plataforma, incluindo tudo o que grava.
- **Coloque toda ferramenta que grava na lista de aprovação.** Um agente que cria jobs sem perguntar acabará criando um que você não queria.
- **Escreva as instruções como regras, não como incentivo.** "Nunca crie um job sem cliente" se sustenta. "Tente ter cuidado com o cliente" não.
- **Um agente, um trabalho.** Um agente ao qual se pede tudo escolhe a ferramenta errada.

### Agentes que não são nossos {#agents-that-are-not-ours}

Um agente pode ser apontado para um serviço de IA que você já opera, em vez do modelo da própria plataforma. A conversa é retransmitida para o seu endpoint e a resposta volta para o mesmo painel de chat, com o mesmo histórico, os mesmos anexos e o mesmo seletor de agentes.

Este é o caminho para um modelo de briefing que a sua agência treinou ou um serviço que um cliente exige. A configuração do agente traz o endereço, como a solicitação é montada, em que ponto da resposta fica o resultado e o timeout. Os anexos são passados como links; nada é enviado inline. Um agente assim não usa skills nem ferramentas da plataforma: é o seu serviço respondendo.

## Ferramentas {#tools}

Duas formas de dar aos agentes capacidades além do catálogo nativo.

### Seus próprios relatórios {#your-own-reports}

Suas named queries de extração de dados podem ser expostas como ferramentas, uma ferramenta por query. Este é o caminho mais curto para um agente que responde perguntas sobre os seus próprios números: a query já existe, já tem os joins certos e já tem verificação de role.

Ligue as ferramentas de analytics para o agente e liste quais queries ele pode alcançar. Sem lista, ele recebe todas as queries que o seu tenant publica, normalmente mais do que um agente precisa.

Toda chamada é executada como o usuário que pergunta; um usuário a quem um relatório é recusado na plataforma também o tem recusado aqui. As queries são somente leitura.

Veja [Data Extraction API](/docs/build-and-extend/api/data-extraction-api) para saber o que o seu tenant publica.

### Seus próprios sistemas {#your-own-systems}

Um agente pode ser conectado a um **servidor MCP**, uma forma padrão de expor as operações de um sistema como ferramentas. Se um sistema que você usa já fala esse protocolo, ou se você pode colocar um pequeno serviço na frente de um que não fala, as ferramentas dele aparecem para o agente junto com as da própria plataforma.

Um servidor MCP é registrado uma vez para o seu tenant, com seu endereço, e depois nomeado em cada agente que deve usá-lo. A conexão é por agente e explícita: um agente que não nomeia um servidor não recebe nada dele. As conexões nunca são compartilhadas entre tenants.

## Regras e comportamento {#rules-and-behaviour}

- Tudo aqui é por tenant. Suas skills, seus agentes, seus servidores MCP e as ferramentas deles são só seus.
- As ferramentas da plataforma e as queries de extração de dados sempre rodam como o usuário conectado; concedê-las nunca amplia o que um usuário pode alcançar.
- Um servidor MCP é um serviço seu e tem seu próprio acesso. O que ele alcança, todo agente ao qual você o conecta alcança em nome de todos os usuários desse agente.
- Uma skill ou um agente é conteúdo, não uma release. Altere um e a próxima solicitação já o usa.
- Versione seus agentes e suas skills à medida que os altera. Nada obriga a isso, e sem versão é difícil rastrear uma edição ruim.

## Artigos relacionados {#related-articles}

- [Ferramentas](/docs/ai/ai-tools)
- [Agentes](/docs/ai/agents)
- [Memórias de IA](/docs/ai/ai-memories)
- [Ações de IA](/docs/ai/ai-actions)
- [Portais de Cliente](/docs/ai/ai-portals)
- [Data Extraction API](/docs/build-and-extend/api/data-extraction-api)
