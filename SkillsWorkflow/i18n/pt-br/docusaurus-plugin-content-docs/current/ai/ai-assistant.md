---
id: ai-assistant
title: Assistente de IA
description: "O painel do Assistente de IA: como abrir, escolher um agente, dar contexto, anexar arquivos, aprovar o que ele faz e gerenciar o histórico e as memórias."
sidebar_label: Skilio, Seu Assistente
sidebar_position: 2
---

O Assistente de IA é um painel de chat que fica ao lado do que você estiver trabalhando. Você digita o que quer em linguagem simples, o assistente lê a tela em que você está e responde ou faz o trabalho. Ele não abre uma tela separada e você não perde o ponto em que estava.

Dentro do painel você escolhe um **agente**. Cada agente foi criado para um tipo de trabalho e traz suas próprias ferramentas. Veja [Agentes](/docs/ai/agents) para saber qual escolher.

<figure>

![img-box-shadow](/img/ai/ai-assistant-panel.png)
<figcaption>O painel do Assistente de IA</figcaption>
</figure>

## Disponibilidade {#availability}

O assistente está em **Preview**. O painel traz um selo `Preview`, e vale a pena repetir as palavras do próprio produto: *this feature is still under development, so its behaviour may change — review AI results before using them.*

Quatro configurações em **Maintenance > Configuration > System > Artificial Intelligence (AI)** controlam o que seus usuários veem:

| Configuração | O que faz |
|---|---|
| Enable AI | Interruptor principal de todas as funcionalidades de IA. Quando desligado, todas as funcionalidades de IA ficam ocultas e nenhuma chamada de IA é feita. |
| Enable chat | Mostra o painel do Assistente de IA e habilita a edição com IA em contexto, sem sair da tela. |
| Enable AI Actions | Mostra o botão de Ações de IA nos editores de texto enriquecido. Veja [Ações de IA](/docs/ai/ai-actions). |
| Enable flow logging | Adiciona **Download Flow Log** ao menu do painel. Ligue apenas enquanto estiver diagnosticando um problema. |

`Enable AI` precisa estar ligado para que qualquer uma das outras tenha efeito. A instalação dos agentes e a ativação dessas configurações estão em [Configurar a IA em um tenant](/docs/ai/ai-set-up).

O painel também fica oculto enquanto a plataforma está em modo de configuração.

## Abrir o assistente {#open-the-assistant}

Clique no botão flutuante do assistente, no canto inferior direito. Ele é arrastável; mova-o se estiver cobrindo alguma coisa. O painel abre à direita, e o botão desaparece enquanto o painel está aberto. Recolher o painel deixa uma faixa estreita, na qual você clica para trazê-lo de volta.

<figure>

![img-box-shadow](/img/ai/ai-assistant-panel-button.png)
<figcaption>O botão flutuante do assistente</figcaption>
</figure>

## Escolher um agente {#pick-an-agent}

Agente e contexto compartilham um único controle, o ícone de controles deslizantes ao lado da caixa de mensagem: **Agent and context**. Abra-o e a seção **Agent** informa o agente em uso. Clique nesse nome para ver a lista completa com a descrição de cada agente e escolha outro.

Nada é selecionado por você. Sem uma seleção, o painel se recusa a enviar: *Select an agent before sending a message.*

Cada agente contribui com seus próprios prompts sugeridos para a conversa vazia. Clicar em um deles preenche a caixa de mensagem.

Abrir um editor de texto enriquecido enquanto o assistente está em outro agente gera uma oferta, e não uma troca, informando o que você está editando e o agente mais adequado para isso. **Switch** muda de agente, **Stay** mantém o que você tem e é lembrado pelo resto da sessão. Em uma conversa na qual você ainda não digitou nada, o painel troca sozinho e desfaz a troca se você sair dali.

## Dar contexto {#give-it-context}

O assistente não lê a sua conta inteira. Ele lê o que você permite, e a seção **Context for this message** do mesmo controle lista cada item, agrupado, com o motivo pelo qual está ali.

<figure>

![img-box-shadow](/img/ai/ai-chat-context-bar.png)
<figcaption>Agent and context, acima da caixa de mensagem</figcaption>
</figure>

Cada linha aparece somente quando há algo para enviar:

| Grupo | Linha | Envia |
|---|---|---|
| Current page | O nome do documento | O documento aberto por trás do painel |
| Current page | O nome do editor, com uma contagem de caracteres | O texto que você está editando agora |
| Job guidance | Brief instructions | A orientação que se aplica a esta resposta. **Remove** a descarta |
| More context | O nome do workspace | Seu layout, filtros e seleção |
| More context | Saved memories, com uma contagem | O que o assistente aprendeu sobre você |

O interruptor de uma linha mantém esse item fora da solicitação. O de **Saved memories** não é uma exceção por mensagem: ele grava a mesma configuração **Memory on** que a tela de memórias mostra. **Manage** abre essa tela. Veja [Memórias de IA](/docs/ai/ai-memories).

## Anexar arquivos {#attach-files}

Solte um arquivo na caixa de mensagem ou use **Attach file**. Cada arquivo vira um chip acima da caixa: imagens mostram uma pré-visualização, todo o resto mostra o ícone do seu tipo, e abaixo do nome você vê o tamanho, *Uploading…* ou o motivo pelo qual o arquivo foi recusado. Remova um com o `×` no seu chip.

O que acontece em seguida depende do arquivo, e o painel informa: *Images are analysed by the assistant. Other files are attached to the record.* Uma imagem é lida e descrita. Qualquer outro arquivo fica pronto para ser anexado a um brief ou publicado em um feed quando você pedir, e é levado para um job ou deliverable que a mesma conversa criar.

Os anexos permanecem com a conversa. Um agente ao qual você pede para escrever um brief ainda alcança o arquivo que você anexou duas mensagens atrás.

Não podem ser anexados:

- Arquivos acima do limite de upload do seu tenant, `FileSystemMaxSizeForUpload (MB)` em **Maintenance > Configuration > System > FileSystem**. Sem valor definido, o limite é de 10 MB.
- Arquivos de e-mail, `.msg` e `.eml`.
- Arquivos compactados.
- Programas e scripts, como `.exe`, `.bat`, `.ps1`, `.sh` e `.jar`.

Uma extensão que ninguém reconhece ainda é permitida. Um `.psd` ou um `.indd` é anexado a um registro sem nenhum problema.

<figure>

![img-box-shadow](/img/ai/ai-chat-attachment-chips.png)
<figcaption>Chips de anexo acima da caixa de mensagem</figcaption>
</figure>

## Aprovar o que ele faz {#approve-what-it-does}

Nada é gravado em seu nome sem um passo dado por você. Há dois mecanismos de controle, e qual deles você vê depende do agente.

O [Agente de Documentos](/docs/ai/agents/document-agent) mostra um cartão **Approval required** que informa a ação e lista os argumentos que ele está prestes a usar: o job que vai criar, a etapa para a qual vai mover um documento, as pessoas que vai adicionar a uma equipe.

Você tem três respostas:

- **Approve** executa a ação. O cartão mostra *Running* e depois *Approved*.
- **Deny** não altera nada. O assistente confirma e oferece as coisas específicas que você talvez queira mudar, como *Change project* ou *Change the name*.
- **Make changes** permite editar um argumento no próprio cartão antes de aprovar.

Alguns campos do cartão são editáveis no local. Um valor em cinza é um placeholder que mostra o que a plataforma vai preencher se você não digitar nada.

Ignorar o cartão é seguro. A ação não é executada, e nada se perde se você digitar outra coisa.

O [Agente de Workflows](/docs/ai/agents/workflow-agent) e o [Agente de Workspaces](/docs/ai/agents/workspace-agent) usam o outro mecanismo: eles montam uma **proposta**, mostram o que ela altera e esperam você aplicá-la. Uma proposta que você não aplicou pode ser revertida.

Quais ações geram um cartão de aprovação é definido por agente; um agente criado pela sua agência pode exigir aprovação para tanto ou tão pouco quanto vocês decidirem. Veja [Ferramentas](/docs/ai/ai-tools).

## Responder a uma pergunta {#answer-a-question}

Quando falta em um pedido algo que o assistente não consegue adivinhar, como qual cliente ou qual job type, ele pergunta com um seletor. Listas longas voltam parcialmente, com *Showing the first results — refine your search to narrow them down.* Digite na caixa de busca do seletor para reduzi-las.

## Acompanhar o que ele está fazendo {#follow-what-it-is-doing}

Enquanto o assistente trabalha, a mensagem que ele está escrevendo traz a execução acima dela, passo a passo. Cada passo informa o que está acontecendo nas suas palavras, e não nas da ferramenta (*Searching for clients…*, *Loading job type template…*, *Creating job…*), e uma contagem diz quantos passos a execução teve. Abra um passo para ver os argumentos com os quais ele foi chamado e o que voltou.

Use isso quando uma resposta surpreender você. Um brief escrito a partir do template errado normalmente aparece aqui como o template errado sendo carregado.

## Ler uma resposta a partir dos seus dados {#read-an-answer-from-your-data}

Quando um agente responde a partir de uma das suas queries de extração de dados, as linhas não ficam como uma tabela dentro de um parágrafo. O painel renderiza o resultado.

<figure>

![img-box-shadow](/img/ai/ai-chat-analytics-result.png)
<figcaption>Uma consulta de dados respondida no painel</figcaption>
</figure>

- Linhas que são documentos voltam como uma lista, agrupada por urgência: **Overdue**, **Due today**, **Tomorrow**, **This week**, **Later**, **No date**. As contagens no topo dão os totais, e clicar em uma linha abre o documento.
- Linhas que descrevem uma distribuição voltam como um gráfico com uma visualização em tabela ao lado. Um resultado que é ao mesmo tempo uma lista e uma distribuição é renderizado das duas formas.
- Resultados longos são cortados, com um controle **Show all** e uma contagem de linhas.
- Faça duas perguntas em uma mensagem e o painel mostra a última resposta, dizendo *2 queries ran — showing the last*.

Uma query que não pode ser executada avisa: *The data query could not be run*, ou *The assistant wrote a query this data does not support*.

Quais queries um agente pode alcançar é definido por agente. Veja [Ferramentas](/docs/ai/ai-tools#your-data).

## Histórico de chat {#chat-history}

As conversas são salvas por usuário. Abra **Chat History** no menu do painel para reabrir uma, e exclua conversas ali, uma por vez ou várias de uma vez. A exclusão de uma conversa não pode ser desfeita.

**New Chat** (o `+` no cabeçalho do painel) inicia uma conversa nova e mantém a atual no histórico. **Reset Chat** limpa a conversa na tela.

## Memórias {#memories}

O assistente leva de uma conversa para outra o que aprendeu sobre você: um cliente com quem você trabalha o tempo todo, o idioma em que você escreve, um job type que você sempre escolhe. Ele também conta o cliente, o projeto e o job type para os quais você cria documentos e os propõe na próxima vez.

Abra **Manage Memories** no menu do painel para revisar tudo isso, desligar uma memória, escrever uma você mesmo ou desligar a memória por completo. Um valor lembrado é uma sugestão: o assistente nunca chega a um cartão de aprovação com um valor que você não confirmou. [Memórias de IA](/docs/ai/ai-memories) cobre a tela, os dois modos de salvamento e os limites.

## Regras e comportamento {#rules-and-behaviour}

- O assistente age **como você**. Ele só pode ler e gravar o que as suas próprias permissões permitem, e um pedido de algo que você não pode ver volta vazio, não com privilégios elevados.
- O histórico de chat é mantido por usuário e por tenant. Dois usuários nunca compartilham uma conversa, e as conversas do mesmo usuário não passam de um tenant para outro.
- Uma conversa muito longa é compactada automaticamente em vez de falhar, e os detalhes mais antigos são os primeiros a sair. Inicie um **New Chat** quando mudar de assunto.
- A conversa não é armazenada pelo serviço do modelo. Cada solicitação é respondida e descartada ali; a transcrição que você vê é mantida pelo Skills Workflow, no seu usuário.
- As respostas são geradas. Revise qualquer coisa antes de enviá-la a um cliente ou de agir com base nela.

## Artigos relacionados {#related-articles}

- [Agentes](/docs/ai/agents)
- [Memórias de IA](/docs/ai/ai-memories)
- [Ferramentas](/docs/ai/ai-tools)
- [Ações de IA](/docs/ai/ai-actions)
- [Adicionar suas próprias skills, agentes e ferramentas](/docs/ai/ai-extend)
