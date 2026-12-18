---
id: notes
title: Notas
description: "Escreva um caderno compartilhado em um documento na aba Notas e mantenha um caderno pessoal em Minhas notas."
sidebar_label: Notas
sidebar_position: 5
---

As Notas são um caderno em um documento. A aba **Notas** reúne blocos de texto que a equipe escreve e edita em conjunto, e **Minhas notas**, no menu do usuário, é um caderno pessoal que só você pode abrir.

## Disponibilidade

As Notas ficam desligadas até um administrador ativar **Enable document notes**. Veja [Configuração](#configuração).

Com as Notas ativadas, a aba **Notas** aparece em todos os tipos de documento que têm a aba **Arquivos**: projetos, jobs, clientes, contratos, solicitações, concorrências, orçamentos, despesas, itens de despesa, ordens de compra, faturas, faturas de fornecedor, notas de fornecedor, notas de crédito de cliente, budgets, tabelas de preços e rate cards.

Você pode ler a nota de um documento quando consegue abrir o documento. Pode escrever nela quando consegue editar o documento. Caso contrário, a nota é somente leitura.

<figure>

![img-box-shadow](/img/notes/notes-tab-show-to-client.png)
<figcaption>A aba Notas de uma solicitação, com o ícone Mostrar ao cliente no cabeçalho.</figcaption>

</figure>

## Escrever em uma nota

Uma nota é uma lista de blocos. Cada bloco é de um destes tipos: **Texto**, **Cabeçalho**, **Lista com marcadores**, **Lista numerada**, **Lista de verificação**, **Citação** ou **Código**.

1. Selecione **Adicionar bloco** abaixo do último bloco. Um novo bloco de texto abre para edição.
2. Escreva o texto. Os blocos de texto, citação, cabeçalho e lista têm uma barra de ferramentas com negrito, itálico e link. Os cabeçalhos têm três níveis.
3. Selecione **Salvar**, ou **Cancelar** para descartar o que escreveu.

Para alterar um bloco, selecione-o. Só um bloco fica aberto para edição por vez. Se você abrir outro bloco enquanto o atual tem alterações não salvas, o sistema pergunta se quer descartá-las.

Em uma lista de verificação, marque ou desmarque um item direto na nota, sem abrir o bloco. Ao editar uma lista de verificação, **Enter** adiciona um novo item.

Você pode mencionar colegas em um bloco. Um colega mencionado na nota de um documento recebe uma notificação.

A imagem à direita de cada bloco mostra quem o alterou por último. Passe o mouse sobre ela para ver a data e a hora.

### Alterar, mover ou apagar um bloco

Passe o mouse sobre um bloco e selecione o ícone à esquerda para abrir o menu do bloco:

- **Converter em** muda o bloco para outro tipo e mantém o texto.
- **Mover para cima** e **Mover para baixo** movem o bloco uma posição.
- **Apagar** remove o bloco depois que você confirma.

Você também pode arrastar um bloco pelo mesmo ícone para outro lugar da nota.

## Mostrar uma nota ao cliente

A nota de um documento é interna. Os usuários de cliente não veem a aba **Notas**.

Para compartilhá-la, selecione **Mostrar ao cliente** no cabeçalho do documento. Os usuários de cliente passam a poder ler a nota, mas não podem alterá-la. Selecione **Ocultar do cliente** para torná-la interna de novo.

**Mostrar ao cliente** fica disponível quando a nota tem o primeiro bloco. Um usuário de cliente mencionado em uma nota interna não é notificado.

## Abrir o arquivo da nota

Cada nota é salva como um arquivo Markdown, `index.md`, em uma pasta **Notes** nos arquivos do documento. Selecione **Abrir arquivo** no cabeçalho para baixá-lo.

Na aba **Arquivos**, a pasta **Notes** é somente leitura. Altere a nota na aba **Notas**. Os usuários de cliente nunca veem a pasta na aba **Arquivos**.

## Quando outra pessoa alterou o bloco

Quando você salva um bloco que um colega alterou enquanto você o editava, o salvamento é recusado. O bloco mostra primeiro a versão do colega, com o nome dele, e o seu texto abaixo.

<figure>

![img-box-shadow](/img/notes/notes-block-changed-by-someone-else.png)
<figcaption>Um bloco alterado por um colega durante a edição, com Salvar por cima.</figcaption>

</figure>

Selecione **Salvar por cima** para substituir a versão dele pela sua, ou **Cancelar** para manter a dele.

Se um colega excluiu um bloco em que você estava trabalhando, ou alterou um bloco antes que a sua marcação ou exclusão chegasse a ele, uma mensagem avisa você e a nota é recarregada.

## Minhas notas

**Minhas notas** fica no menu do usuário. É um caderno de blocos igual ao de um documento, e pertence só a você.

<figure>

![img-box-shadow](/img/notes/my-notes-user-menu.png)
<figcaption>Minhas notas no menu do usuário.</figcaption>

</figure>

- Ninguém mais pode abrir as suas notas, nem os administradores.
- Elas não podem ser mostradas a clientes.
- As menções em Minhas notas não enviam notificações.
- Os usuários de cliente não têm Minhas notas.

## Importar suas notas antigas

Com as Notas ativadas, **Minhas notas** ocupa o lugar da antiga entrada **Notes** no menu. Se você escreveu nas notas antigas, aparecem duas opções em Minhas notas:

- O ícone **Notas antigas** no cabeçalho abre as notas antigas, como estavam.
- **Importar minhas notas antigas** copia o texto antigo para blocos. Fica disponível enquanto Minhas notas estiver vazia.

<figure>

![img-box-shadow](/img/notes/my-notes-import-old-notes.png)
<figcaption>Importar minhas notas antigas, em Minhas notas vazia.</figcaption>

</figure>

A importação mantém parágrafos, cabeçalhos, listas, listas de verificação, citações e código. Uma tabela vira uma linha por linha da tabela, com as células separadas por uma barra. As imagens não são importadas, e uma mensagem avisa quando algumas ficaram de fora. As notas antigas não mudam.

<figure>

![img-box-shadow](/img/notes/my-notes-imported-old-notes.png)
<figcaption>Minhas notas depois da importação. A tabela virou uma linha por linha.</figcaption>

</figure>

## Configuração

As Notas ficam desligadas por padrão. Para ativá-las:

1. Acesse **Maintenance → Configuration** e abra a aba **System**.
2. Em **System configuration**, abra **Preview** e selecione **Enable document notes**.
3. Ative a configuração e salve.

<figure>

![img-box-shadow](/img/notes/enable-document-notes.png)
<figcaption>Enable document notes em Preview, na System configuration.</figcaption>

</figure>

A configuração vale para todo o tenant. Desligada, a aba **Notas** e **Minhas notas** ficam ocultas, e as notas já escritas continuam nos arquivos dos documentos.

## Artigos relacionados

- [Usando o Feed](/docs/product/files-and-collaboration/using-feed)
- [Arquivos](/docs/product/files-and-collaboration/files)
- [Roles e Perfis](/docs/administration/system-roles-profiles)
