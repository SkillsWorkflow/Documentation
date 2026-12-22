---
id: brief-validator
title: Validador de Briefs
description: "Verifique se um brief de marketing tem as informações necessárias para preparar um deliverable do cliente, usando as regras de briefing do próprio cliente."
sidebar_label: Validador de Briefs
sidebar_position: 6
---

O Validador de Briefs revisa um brief de marketing antes de o trabalho começar. Ele identifica as informações que estão faltando ou pouco claras e verifica o brief em relação às instruções que sua agência mantém para esse cliente. Ele dá apenas feedback; não cria nem altera um deliverable.

## Disponibilidade {#availability}

Um administrador da agência precisa adicionar o Validador de Briefs ao Assistente de IA e ativar a ferramenta `get_client_brief_instructions`. Para validar segundo as regras específicas de um cliente, forneça o contexto do cliente junto com o brief. Sem o contexto do cliente, o agente pode dar feedback geral, mas não consegue obter as instruções desse cliente.

## Como usar {#how-to-use-it}

1. Abra o [Assistente de IA](/docs/ai/ai-assistant) e selecione **Brief Validator**.
2. Cole o brief e identifique o cliente, ou mantenha disponível o contexto do cliente relevante.
3. Peça ao agente para validar o brief.
4. Acrescente os detalhes que ele identificar e peça para validar o brief novamente.

O resultado deve se concentrar no que está faltando ou pouco claro. Ele não deve inventar requisitos nem começar a criar o asset de marketing.

## Adicionar regras de briefing do cliente {#add-client-briefing-rules}

Crie o arquivo de instruções na área de arquivos do próprio cliente comercial selecionado. A pasta `ai-instructions` fica diretamente abaixo da pasta raiz desse cliente; coloque `brief-instructions.md` dentro dela.

![img](/img/ai/brief-validator-client-instructions-location.png)
<figcaption>Substitua este placeholder por uma captura de tela que mostre a árvore de arquivos do cliente, a pasta <code>ai-instructions</code> e o arquivo <code>brief-instructions.md</code>.</figcaption>

Use exatamente os nomes de pasta e de arquivo mostrados na imagem. Este é um arquivo no nível do cliente, não uma skill compartilhada do tenant nem um anexo no chat.

Mantenha as instruções focadas nas informações de que um brief utilizável precisa. Indique explicitamente quando um valor pode estar ausente, como `No call to action` ou `No specific client rules`, para que o agente não o peça sem necessidade.

## Como a validação é montada {#how-the-validation-is-assembled}

1. O usuário seleciona **Brief Validator** e fornece um brief com o contexto do cliente.
2. O agente chama `get_client_brief_instructions` com esse cliente.
3. A ferramenta abre a área de arquivos do cliente, encontra a pasta `ai-instructions` e lê `brief-instructions.md`.
4. A ferramenta devolve o conteúdo do arquivo ao agente. O agente usa essas regras para revisar o brief e devolve o feedback de validação.

A ferramenta procura apenas nesse local. Ela não examina outros arquivos do cliente, anexos do chat nem a pasta `$ai-agents/skills` do tenant. Se a pasta ou o arquivo estiver ausente, vazio ou não puder ser lido, as regras específicas do cliente não ficam disponíveis e o agente só pode dar feedback geral sobre a qualidade do brief.

## O que o usuário recebe {#what-the-user-receives}

Com a política de exemplo abaixo, um brief completo devolve `passed` com um resumo. Um brief com informações faltando ou pouco claras devolve `failed` e pede apenas os detalhes necessários. Nos dois casos, o agente não cria o deliverable.

## Exemplo de arquivo de instruções do cliente {#example-client-instruction-file}

O que segue é um exemplo de padrão de brief de marketing que uma agência pode adaptar para um cliente. Não é um template universal: acrescente os requisitos próprios do cliente de marca, jurídicos e de aprovação, quando se aplicarem.

```md
# Brief instructions

Validate whether the brief contains enough information to prepare a clear
marketing deliverable. Do not create the deliverable until the brief passes.

A brief must identify:

1. **Deliverable** — for example, one Instagram feed post, an email or landing page copy.
2. **Objective** — the result the deliverable should achieve.
3. **Audience** — who it is for.
4. **Main message** — the idea it should communicate.
5. **Call to action** — what the audience should do next, or `No call to action`.
6. **Client rules** — tone, required wording, restrictions or `No specific client rules`.
7. **Deadline** — a specific date or timing.

Return `failed` when a required item is missing or unclear. List only those
items and ask for the information needed. Return `passed` when the brief is
complete, then summarize the approved brief. Do not invent missing details.
```

Por exemplo, `We need some content` não é uma descrição de deliverable utilizável. `We need one Instagram feed post` é específico o suficiente para a validação continuar.

## Artigos relacionados {#related-articles}

- [Assistente de IA](/docs/ai/ai-assistant)
- [Agente de Documentos](/docs/ai/agents/document-agent)
- [Adicionar suas próprias skills, agentes e ferramentas](/docs/ai/ai-extend)
