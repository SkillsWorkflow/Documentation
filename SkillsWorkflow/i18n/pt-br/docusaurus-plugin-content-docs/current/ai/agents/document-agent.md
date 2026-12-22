---
id: document-agent
title: Agente de Documentos
description: "Crie, atualize, duplique, encontre e mova jobs, deliverables e outros documentos descrevendo o que precisa, com um cartão de aprovação antes de gravar."
sidebar_label: Agente de Documentos
sidebar_position: 2
---

O Agente de Documentos faz o trabalho que, de outra forma, você faria por formulários: criar um job, escrever o brief, preencher campos personalizados, mudar quem está na equipe, mover para a próxima etapa. Você descreve o resultado; ele descobre quais registros isso envolve e pede sua aprovação antes de gravar.

É o agente a escolher para tudo o que termina com um documento passando a existir ou sendo alterado.

## O que ele pode fazer {#what-it-can-do}

- Criar um job ou deliverable, com o brief escrito a partir do template de briefing do job type
- Atualizar, em um job existente, o título, a prioridade, o esforço, o valor de negócio, as datas, o job type e os indicadores de planejável, bloqueado e timesheet
- Duplicar um Job, Deliverable, Project, Estimate ou Request, opcionalmente levando a descrição, a equipe e os valores dos campos personalizados
- Ler e reescrever o brief de um documento
- Ler e definir valores de campos personalizados
- Adicionar e remover membros da equipe, em vários papéis em uma única alteração
- Mover um documento para outra etapa do workflow
- Pesquisar qualquer tipo de documento e abrir um em um popup ou navegar até ele
- Anexar a um brief um arquivo que você soltou no chat, ou publicá-lo no feed do documento

Para a lista completa das ferramentas por trás disso, veja [Ferramentas](/docs/ai/ai-tools).

## Como usar {#how-to-use-it}

1. Abra o [Assistente de IA](/docs/ai/ai-assistant) e selecione **Document Agent**.
2. Descreva o que você quer. Informe o cliente, o projeto ou o job, se souber.
3. Responda aos seletores que ele apresentar. Quando um nome corresponde a mais de um registro, ele pergunta qual é, sem adivinhar.
4. Leia o cartão de aprovação e aprove, negue ou, antes, edite um valor no cartão.

Ao trabalhar a partir de um documento já aberto na tela, deixe ligado o interruptor de contexto **Document**. Assim o agente sabe de qual documento você está falando sem que seja preciso dizer.

### Criando um job {#creating-a-job}

Descreva o trabalho com as mesmas palavras que usaria com um colega e inclua tudo o que o brief deve dizer.

```
Create a job for Northwind, spring campaign, artwork for the launch email.
Deadline end of next week.
```

O agente resolve o cliente, o projeto, o departamento e o job type, perguntando a você onde um nome for ambíguo. Antes de criar, ele lê o template de briefing do job type e escreve sua descrição nessa estrutura, para que o brief siga o formato da sua agência em vez de chegar como um parágrafo. O cartão de aprovação mostra os campos resolvidos e o brief redigido; edite ali o título ou a descrição se algum estiver errado.

Quando você não informa um cliente, um projeto ou um job type, aquele para o qual você cria a maior parte do seu trabalho é oferecido primeiro, como uma confirmação *Yes, use …* e não como um valor já preenchido. Desligue isso em **Use what I usually do to suggest values**, nas [Memórias de IA](/docs/ai/ai-memories#settings).

Se você mudar de ideia sobre o cliente no meio do fluxo, o projeto, o departamento e o job type que já tinha definido são perguntados de novo. Cada um deles pertence ao que está acima, e os valores disponíveis mudam com ele.

### Duplicando um documento {#duplicating-a-document}

Peça uma cópia e diga o que deve ser diferente:

```
Duplicate this job, but this one is for YouTube.
```

O agente lê o brief de origem, reescreve o nome e o brief para a diferença indicada e deixa todo o resto herdado. Cliente, projeto, departamento e job type sempre vêm do original e não podem ser alterados aqui. Ele pergunta se deve levar a descrição, a equipe e os valores dos campos personalizados, a menos que você já tenha dito.

Uma duplicação cria um documento novo. Para corrigir um título ou um brief em um documento que já existe, incluindo a cópia que você acabou de fazer, peça a alteração; não peça outra duplicação.

### Movendo de etapa {#moving-a-stage}

```
Move SKILLS0059S1492 to Client Approval.
```

O agente lista as transições realmente disponíveis nesse documento naquele momento, você escolhe uma e ele pede aprovação. Se a transição exigir um comentário, um motivo, horas, um arquivo ou campos adicionais, ele os coleta primeiro.

## Regras e comportamento {#rules-and-behaviour}

- Tudo o que grava pede aprovação primeiro, e negar não altera nada.
- O agente trabalha com as suas permissões. Um documento que você não pode ver, ele não consegue encontrar.
- Não há suporte para mudança de escopo: o cliente, o projeto, o departamento e o business object type de um documento ficam fixos depois que ele existe.
- Os campos personalizados são gravados pelo campo configurado, nunca pelo rótulo na tela; renomear um rótulo não quebra uma alteração.
- Os resultados de `Generate from template` dependem de o job type ter um template de briefing configurado. Sem ele, o brief é escrito apenas a partir da conversa.

## Artigos relacionados {#related-articles}

- [Assistente de IA](/docs/ai/ai-assistant)
- [Ferramentas](/docs/ai/ai-tools)
- [Agente de Workflows](/docs/ai/agents/workflow-agent)
- [Agente de Escrita](/docs/ai/agents/writing-agent)
- [Ações de IA](/docs/ai/ai-actions)
