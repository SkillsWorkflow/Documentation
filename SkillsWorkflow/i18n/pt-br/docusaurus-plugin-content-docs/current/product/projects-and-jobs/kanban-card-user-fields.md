---
id: kanban-card-user-fields
title: Mostrar campos de usuário nos cartões do Kanban
description: "Escolha quais campos de usuário aparecem nos cartões dos Kanban de jobs, projetos e pedidos, com o parâmetro de workspace CardUserFields. Os valores também podem ser pesquisados e filtrados."
sidebar_label: Campos de usuário no Kanban
sidebar_position: 7
---

Os Kanban podem mostrar os campos de usuário que sua agência adicionou aos jobs, projetos ou pedidos. Os campos são escolhidos no parâmetro `CardUserFields` do quadro. Cada campo aparece no cartão como uma linha de etiquetas com seus valores, abaixo das outras etiquetas do cartão, e a pesquisa e os **Filtros** do quadro também funcionam com esses valores.

![img-box-shadow-sm](/img/product/projects-and-jobs/kanban-card-user-fields/cards.png)
<figcaption>Dois cartões de jobs com Prioritização, Aprovação do Cliente e Mercados de Lançamento. O segundo job não está aprovado, por isso não tem a etiqueta da aprovação</figcaption>

## Disponibilidade

O parâmetro `CardUserFields` vem com estas versões dos workspaces Kanban do Marketplace. Instale a versão indicada, ou uma posterior, em **Manutenção → Marketplace**.

| Workspace | Versão | Cartões | Campos que pode mostrar |
|---|---|---|---|
| Kanban - job - Menu | 62 | Jobs | Campos de usuário do job |
| Kanban by Team - job - Menu | 21 | Jobs, em uma coluna por pessoa | Campos de usuário do job |
| Kanban - project - Document | 15 | Os jobs do projeto | Campos de usuário do job |
| Kanban - project - Menu | 12 | Projetos | Campos de usuário do projeto |
| Kanban by Team - project - Menu | 5 | Projetos, em uma coluna por pessoa | Campos de usuário do projeto |
| Kanban - request - Home | 15 | Pedidos | Campos de usuário do pedido |

Para ver qual versão um quadro tem, abra a janela do workspace como nos passos abaixo: a aba **Info** mostra a **Versão**.

Para alterar o parâmetro é necessário o role `WorkspaceParametersWrite`.

## Configuração

1. Abra o Kanban.
2. Clique no botão de opções do workspace (o ícone de gráfico circular), no canto superior direito do quadro, e aponte para **Definição**.

   ![img-box-shadow-sm](/img/product/projects-and-jobs/kanban-card-user-fields/workspace-menu.png)
   <figcaption>O menu de opções do workspace, com Definição aberta</figcaption>

3. Escolha **Info**. Se no seu ambiente aparecer **Parâmetros** dentro de **Definição**, escolha-o e pule o passo seguinte.
4. Na janela **Workspace**, abra a aba **Parâmetros**.
5. Clique no **Valor** de `CardUserFields` e escreva os campos a mostrar, separados por `;`. Por exemplo: `Prioritização;Aprovação do Cliente;Mercados de Lançamento`.
6. Clique em **OK** e recarregue a página.

![img-box-shadow-popup](/img/product/projects-and-jobs/kanban-card-user-fields/parameters-tab.png)
<figcaption>A aba Parâmetros do Kanban de jobs, com três campos de usuário em CardUserFields</figcaption>

Como escrever o valor:

- Escreva cada campo pelo nome, pelo nome de sistema ou pelo nome na base de dados.
- Maiúsculas e minúsculas não contam. Os acentos contam: `Revisão Jurídica` e `Revisao Juridica` são dois campos diferentes.
- A ordem da lista é a ordem das linhas no cartão.
- Um nome que não corresponda a nenhum campo dos cartões do quadro é ignorado, tal como um campo repetido.
- Os campos têm de pertencer ao tipo de documento dos próprios cartões: campos do job nos quadros de jobs e no **Kanban - project - Document**, campos do projeto nos quadros de projetos, campos do pedido no quadro de pedidos.

## O que os cartões mostram

Cada campo ocupa uma linha, só com os valores. Passe o mouse sobre a linha para ver o nome do campo com os valores, por exemplo *Mercados de Lançamento: Portugal, Espanha*.

| Campo | No cartão |
|---|---|
| Sim/Não | Quando é Sim, uma etiqueta com o nome do campo. A dica diz *Nome: Sim*. Quando é Não, nada. |
| Listas de seleção | O valor escolhido. |
| Seleção múltipla | Uma etiqueta por valor selecionado, todas na mesma linha. |
| Datas | A data no formato de data do usuário. |
| Números | O número no formato numérico do usuário: números inteiros sem casas decimais, campos decimais e monetários com até 2 casas decimais. |
| Texto longo e texto formatado | O texto em uma linha, sem formatação, cortado aos 60 caracteres. |
| Lookups que guardam o identificador do registo escolhido | Nada. Um lookup de query com seleção múltipla mostra os nomes dos registos selecionados. |
| Campos de identificador único e binários | Nada. |

Um campo sem valor num job, projeto ou pedido não acrescenta nada a esse cartão. Uma linha ou etiqueta demasiado comprida para o cartão é cortada. A dica mostra o texto completo.

## Pesquisar e filtrar

A caixa de pesquisa do quadro também encontra cartões pelos valores dos campos configurados. Não pesquisa os outros campos de usuário.

A lista **Filtros** ganha um grupo por cada campo configurado, com o nome do campo e os valores encontrados no quadro. Escolha um valor para manter só os cartões que o têm. Um campo Sim/Não tem um único item, o seu nome, que mantém os cartões em que o campo é Sim.

![img-box-shadow-sm](/img/product/projects-and-jobs/kanban-card-user-fields/filters.png)
<figcaption>A lista Filtros a oferecer França, do grupo Mercados de Lançamento</figcaption>

![img-box-shadow-sm](/img/product/projects-and-jobs/kanban-card-user-fields/search.png)
<figcaption>Pesquisar Espanha encontra os jobs cujos Mercados de Lançamento a incluem</figcaption>

## Regras e comportamento

- Com o `CardUserFields` vazio, o quadro e os cartões ficam exatamente como eram antes de o parâmetro existir.
- Um campo com role de leitura só é mostrado aos usuários que têm esse role. Os administradores veem todos os campos.
- O role de leitura esconde o campo no quadro, mas não protege o valor. Deixe os campos confidenciais fora do `CardUserFields`.
- Nos quadros **Kanban by Team**, um job ou projeto atribuído a várias pessoas mostra os mesmos valores em cada um dos seus cartões.
- Depois de alterar o valor de um campo num job, projeto ou pedido, recarregue ou atualize o quadro para ver o valor novo.

## Resolução de problemas

Se um campo configurado não aparecer:

- Confirme a versão do quadro na aba **Info** com a tabela em [Disponibilidade](#disponibilidade).
- Confirme a grafia e os acentos do nome no `CardUserFields`, e que é um campo do tipo de documento dos cartões.
- Um campo criado na última hora pode demorar até uma hora a ser reconhecido. Tente novamente mais tarde.
- Confirme que o usuário tem o role de leitura do campo.
- Confirme que os cartões do quadro têm valor nesse campo e que o campo não é de um dos tipos que não mostram nada (ver [O que os cartões mostram](#o-que-os-cartões-mostram)).

## Desativar

Volte para a aba **Parâmetros**, apague o **Valor** de `CardUserFields` e clique em **OK**. Os cartões voltam a ficar como eram.

## Artigos relacionados

- [Instalar componentes do Marketplace](/docs/administration/system/install-from-marketplace)
- [Workspaces](/docs/build-and-extend/workspaces)
- [Usando workspaces](/docs/product/dashboards-and-reporting/using-workspaces)
