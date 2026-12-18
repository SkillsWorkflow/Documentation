---
id: notes
title: Notas
description: "Escreva um caderno partilhado num documento no separador Notas e mantenha um caderno pessoal em As minhas notas."
sidebar_label: Notas
sidebar_position: 5
---

As Notas são um caderno num documento. O separador **Notas** reúne blocos de texto que a equipa escreve e edita em conjunto, e **As minhas notas**, no menu do utilizador, é um caderno pessoal que só o próprio pode abrir.

## Disponibilidade

As Notas estão desligadas até um administrador ligar **Enable document notes**. Consulte [Configuração](#configuração).

Com as Notas ligadas, o separador **Notas** aparece em todos os tipos de documento que têm o separador **Ficheiros**: projetos, jobs, clientes, contratos, pedidos, concursos, orçamentos, despesas, itens de despesa, ordens de compra, faturas, faturas de fornecedor, notas de fornecedor, notas de crédito de cliente, budgets, tabelas de preços e rate cards.

Pode ler a nota de um documento quando consegue abrir o documento. Pode escrever nela quando consegue editar o documento. Caso contrário, a nota é só de leitura.

<figure>

![img-box-shadow](/img/notes/notes-tab-show-to-client.png)
<figcaption>O separador Notas de um pedido, com o ícone Mostrar ao cliente no cabeçalho.</figcaption>

</figure>

## Escrever numa nota

Uma nota é uma lista de blocos. Cada bloco é de um destes tipos: **Texto**, **Cabeçalho**, **Lista com marcadores**, **Lista numerada**, **Lista de verificação**, **Citação** ou **Código**.

1. Selecione **Adicionar bloco** por baixo do último bloco. Abre-se um bloco de texto novo para edição.
2. Escreva o texto. Os blocos de texto, citação, cabeçalho e lista têm uma barra de ferramentas com negrito, itálico e ligação. Os cabeçalhos têm três níveis.
3. Selecione **Gravar**, ou **Cancelar** para descartar o que escreveu.

Para alterar um bloco, selecione-o. Só um bloco está aberto para edição de cada vez. Se abrir outro bloco enquanto o atual tem alterações por gravar, é-lhe perguntado se as quer descartar.

Numa lista de verificação, marque ou desmarque um item diretamente na nota, sem abrir o bloco. Ao editar uma lista de verificação, **Enter** acrescenta um item novo.

Pode mencionar colegas num bloco. Um colega mencionado na nota de um documento recebe uma notificação.

A imagem à direita de cada bloco mostra quem o alterou por último. Passe o rato por cima para ver a data e a hora.

### Alterar, mover ou apagar um bloco

Passe o rato por cima de um bloco e selecione o ícone à esquerda para abrir o menu do bloco:

- **Converter em** muda o bloco para outro tipo e mantém o texto.
- **Mover para cima** e **Mover para baixo** movem o bloco uma posição.
- **Apagar** remove o bloco depois de confirmar.

Também pode arrastar um bloco pelo mesmo ícone para outro lugar da nota.

## Mostrar uma nota ao cliente

A nota de um documento é interna. Os utilizadores de cliente não veem o separador **Notas**.

Para a partilhar, selecione **Mostrar ao cliente** no cabeçalho do documento. Os utilizadores de cliente passam a poder ler a nota, mas não a podem alterar. Selecione **Esconder do cliente** para a tornar novamente interna.

**Mostrar ao cliente** fica disponível quando a nota tem o primeiro bloco. Um utilizador de cliente mencionado numa nota interna não é notificado.

## Abrir o ficheiro da nota

Cada nota é guardada como um ficheiro Markdown, `index.md`, numa pasta **Notes** nos ficheiros do documento. Selecione **Abrir ficheiro** no cabeçalho para o descarregar.

No separador **Ficheiros**, a pasta **Notes** é só de leitura. Altere a nota no separador **Notas**. Os utilizadores de cliente nunca veem a pasta no separador **Ficheiros**.

## Quando outra pessoa alterou o bloco

Quando grava um bloco que um colega alterou enquanto o estava a editar, a gravação é recusada. O bloco mostra primeiro a versão do colega, com o nome dele, e o seu texto por baixo.

<figure>

![img-box-shadow](/img/notes/notes-block-changed-by-someone-else.png)
<figcaption>Um bloco alterado por um colega durante a edição, com Guardar por cima.</figcaption>

</figure>

Selecione **Guardar por cima** para substituir a versão dele pela sua, ou **Cancelar** para manter a dele.

Se um colega apagou um bloco em que estava a trabalhar, ou alterou um bloco antes de a sua marcação ou eliminação lá chegar, uma mensagem avisa-o e a nota é recarregada.

## As minhas notas

**As minhas notas** está no menu do utilizador. É um caderno de blocos igual ao de um documento, e pertence só a si.

<figure>

![img-box-shadow](/img/notes/my-notes-user-menu.png)
<figcaption>As minhas notas no menu do utilizador.</figcaption>

</figure>

- Mais ninguém pode abrir as suas notas, incluindo os administradores.
- Não podem ser mostradas a clientes.
- As menções em As minhas notas não enviam notificações.
- Os utilizadores de cliente não têm As minhas notas.

## Importar as suas notas antigas

Com as Notas ligadas, **As minhas notas** ocupa o lugar da antiga entrada **Notes** no menu. Se escreveu nas notas antigas, aparecem duas opções em As minhas notas:

- O ícone **Notas antigas** no cabeçalho abre as notas antigas, tal como estavam.
- **Importar as minhas notas antigas** copia o texto antigo para blocos. Está disponível enquanto As minhas notas estiver vazia.

<figure>

![img-box-shadow](/img/notes/my-notes-import-old-notes.png)
<figcaption>Importar as minhas notas antigas, em As minhas notas vazia.</figcaption>

</figure>

A importação mantém parágrafos, cabeçalhos, listas, listas de verificação, citações e código. Uma tabela passa a uma linha por linha da tabela, com as células separadas por uma barra. As imagens não são importadas, e uma mensagem avisa quando algumas ficaram de fora. As notas antigas não mudam.

<figure>

![img-box-shadow](/img/notes/my-notes-imported-old-notes.png)
<figcaption>As minhas notas depois da importação. A tabela passou a uma linha por linha.</figcaption>

</figure>

## Configuração

As Notas estão desligadas por omissão. Para as ligar:

1. Vá a **Maintenance → Configuration** e abra o separador **System**.
2. Em **System configuration**, abra **Preview** e selecione **Enable document notes**.
3. Ligue a definição e grave a configuração.

<figure>

![img-box-shadow](/img/notes/enable-document-notes.png)
<figcaption>Enable document notes em Preview, na System configuration.</figcaption>

</figure>

A definição aplica-se a todo o tenant. Desligada, o separador **Notas** e **As minhas notas** ficam escondidos, e as notas já escritas ficam nos ficheiros dos documentos.

## Artigos relacionados

- [Utilizar o Feed](/docs/product/files-and-collaboration/using-feed)
- [Ficheiros](/docs/product/files-and-collaboration/files)
- [Roles e Perfis](/docs/administration/system-roles-profiles)
