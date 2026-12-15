---
id: kanban-card-user-fields
title: Mostrar campos de utilizador nos cartões do Kanban
description: "Escolha que campos de utilizador aparecem nos cartões dos Kanban de jobs, projetos e pedidos, com o parâmetro de workspace CardUserFields. Os valores também podem ser pesquisados e filtrados."
sidebar_label: Campos de utilizador no Kanban
sidebar_position: 7
---

Os Kanban podem mostrar os campos de utilizador que a sua agência acrescentou aos jobs, projetos ou pedidos. Os campos escolhem-se no parâmetro `CardUserFields` do quadro. Cada campo aparece no cartão como uma linha de etiquetas com os seus valores, por baixo das outras etiquetas do cartão, e a pesquisa e os **Filtros** do quadro também funcionam com esses valores.

![img-box-shadow-sm](/img/product/projects-and-jobs/kanban-card-user-fields/cards.png)
<figcaption>Dois cartões de jobs com Prioritização, Aprovação do Cliente e Mercados de Lançamento. O segundo job não está aprovado, por isso não tem a etiqueta da aprovação</figcaption>

## Disponibilidade

O parâmetro `CardUserFields` vem com estas versões dos workspaces Kanban do Marketplace. Instale a versão indicada, ou uma posterior, em **Manutenção → Marketplace**.

| Workspace | Versão | Cartões | Campos que pode mostrar |
|---|---|---|---|
| Kanban - job - Menu | 62 | Jobs | Campos de utilizador do job |
| Kanban by Team - job - Menu | 21 | Jobs, numa coluna por pessoa | Campos de utilizador do job |
| Kanban - project - Document | 15 | Os jobs do projeto | Campos de utilizador do job |
| Kanban - project - Menu | 12 | Projetos | Campos de utilizador do projeto |
| Kanban by Team - project - Menu | 5 | Projetos, numa coluna por pessoa | Campos de utilizador do projeto |
| Kanban - request - Home | 15 | Pedidos | Campos de utilizador do pedido |

Para ver que versão um quadro tem, abra a janela do workspace como nos passos abaixo: o separador **Info** mostra a **Versão**.

Para alterar o parâmetro é preciso o role `WorkspaceParametersWrite`.

## Configuração

1. Abra o Kanban.
2. Clique no botão de opções do workspace (o ícone de gráfico circular), no canto superior direito do quadro, e aponte para **Definição**.

   ![img-box-shadow-sm](/img/product/projects-and-jobs/kanban-card-user-fields/workspace-menu.png)
   <figcaption>O menu de opções do workspace, com Definição aberto</figcaption>

3. Escolha **Info**. Se no seu ambiente aparecer **Parâmetros** dentro de **Definição**, escolha-o e salte o passo seguinte.
4. Na janela **Workspace**, abra o separador **Parâmetros**.
5. Clique no **Valor** de `CardUserFields` e escreva os campos a mostrar, separados por `;`. Por exemplo: `Prioritização;Aprovação do Cliente;Mercados de Lançamento`.
6. Clique em **OK** e recarregue a página.

![img-box-shadow-popup](/img/product/projects-and-jobs/kanban-card-user-fields/parameters-tab.png)
<figcaption>O separador Parâmetros do Kanban de jobs, com três campos de utilizador em CardUserFields</figcaption>

Como escrever o valor:

- Escreva cada campo pelo nome, pelo nome de sistema ou pelo nome na base de dados.
- Maiúsculas e minúsculas não contam. Os acentos contam: `Revisão Jurídica` e `Revisao Juridica` são dois campos diferentes.
- A ordem da lista é a ordem das linhas no cartão.
- Um nome que não corresponda a nenhum campo dos cartões do quadro é ignorado, tal como um campo repetido.
- Os campos têm de pertencer ao tipo de documento dos próprios cartões: campos do job nos quadros de jobs e no **Kanban - project - Document**, campos do projeto nos quadros de projetos, campos do pedido no quadro de pedidos.

## O que os cartões mostram

Cada campo ocupa uma linha, só com os valores. Passe o rato por cima da linha para ver o nome do campo com os valores, por exemplo *Mercados de Lançamento: Portugal, Espanha*.

| Campo | No cartão |
|---|---|
| Sim/Não | Quando é Sim, uma etiqueta com o nome do campo. A dica diz *Nome: Sim*. Quando é Não, nada. |
| Listas de seleção | O valor escolhido. |
| Seleção múltipla | Uma etiqueta por valor selecionado, todas na mesma linha. |
| Datas | A data no formato de data do utilizador. |
| Números | O número no formato numérico do utilizador: números inteiros sem casas decimais, campos decimais e monetários com até 2 casas decimais. |
| Texto longo e texto formatado | O texto numa linha, sem formatação, cortado aos 60 caracteres. |
| Lookups que guardam o identificador do registo escolhido | Nada. Um lookup de query com seleção múltipla mostra os nomes dos registos selecionados. |
| Campos de identificador único e binários | Nada. |

Um campo sem valor num job, projeto ou pedido não acrescenta nada a esse cartão. Uma linha ou etiqueta demasiado comprida para o cartão é cortada. A dica mostra o texto completo.

## Pesquisar e filtrar

A caixa de pesquisa do quadro também encontra cartões pelos valores dos campos configurados. Não pesquisa os outros campos de utilizador.

A lista **Filtros** ganha um grupo por cada campo configurado, com o nome do campo e os valores encontrados no quadro. Escolha um valor para ficar só com os cartões que o têm. Um campo Sim/Não tem um único item, o seu nome, que deixa os cartões em que o campo é Sim.

![img-box-shadow-sm](/img/product/projects-and-jobs/kanban-card-user-fields/filters.png)
<figcaption>A lista Filtros a oferecer França, do grupo Mercados de Lançamento</figcaption>

![img-box-shadow-sm](/img/product/projects-and-jobs/kanban-card-user-fields/search.png)
<figcaption>Pesquisar Espanha encontra os jobs cujos Mercados de Lançamento a incluem</figcaption>

## Regras e comportamento

- Com o `CardUserFields` vazio, o quadro e os cartões ficam exatamente como eram antes de o parâmetro existir.
- Um campo com role de leitura só é mostrado aos utilizadores que têm esse role. Os administradores veem todos os campos.
- O role de leitura esconde o campo no quadro, mas não protege o valor. Deixe os campos confidenciais fora do `CardUserFields`.
- Nos quadros **Kanban by Team**, um job ou projeto atribuído a várias pessoas mostra os mesmos valores em cada um dos seus cartões.
- Depois de alterar o valor de um campo num job, projeto ou pedido, recarregue ou atualize o quadro para ver o valor novo.

## Resolução de problemas

Se um campo configurado não aparecer:

- Confirme a versão do quadro no separador **Info** com a tabela em [Disponibilidade](#disponibilidade).
- Confirme a escrita e os acentos do nome no `CardUserFields`, e que é um campo do tipo de documento dos cartões.
- Um campo criado na última hora pode demorar até uma hora a ser reconhecido. Tente mais tarde.
- Confirme que o utilizador tem o role de leitura do campo.
- Confirme que os cartões do quadro têm valor nesse campo e que o campo não é de um dos tipos que não mostram nada (ver [O que os cartões mostram](#o-que-os-cartões-mostram)).

## Desligar

Volte ao separador **Parâmetros**, apague o **Valor** de `CardUserFields` e clique em **OK**. Os cartões voltam a ficar como eram.

## Artigos relacionados

- [Instalar componentes do Marketplace](/docs/administration/system/install-from-marketplace)
- [Workspaces](/docs/build-and-extend/workspaces)
- [Usar workspaces](/docs/product/dashboards-and-reporting/using-workspaces)
