---
id: tags
title: Etiquetas
description: "Classifique jobs, projetos, orçamentos e outros documentos com etiquetas coloridas escolhidas da lista que a sua agência define por tipo de documento."
sidebar_label: Etiquetas
sidebar_position: 6
---

As etiquetas são rótulos curtos e coloridos em um documento. Elas são escolhidas da lista que a sua agência define para cada tipo de documento.

![img-box-shadow-sm](/img/product/files-and-collaboration/tags-side-panel-placeholder.svg)
<figcaption>O bloco Etiquetas no painel lateral de um job</figcaption>

## Disponibilidade {#availability}

O bloco **Etiquetas** fica no painel lateral de jobs, projetos, solicitações, orçamentos, contratos, budgets, tabelas de preços e rate cards, junto da etapa e da equipe.

Adicionar e remover etiquetas requer permissão de escrita sobre esse tipo de documento. Sem ela, as etiquetas são somente leitura.

## Como usar {#how-to-use}

### Adicionar uma etiqueta {#add-a-tag}

1. Clique em **+** no bloco **Etiquetas**. A tooltip diz **Adicionar nova tag**.
2. Para mudar a cor, passe o cursor sobre o ponto à esquerda da caixa e clique em uma das cinco cores. O cinza é o padrão.
3. Digite para pesquisar e clique na etiqueta.

### Substituir ou remover uma etiqueta {#replace-or-remove-a-tag}

- Clique no texto de uma etiqueta para substituí-la. A etiqueta é removida e a caixa abre novamente com a mesma cor.
- Clique no **x** de uma etiqueta para removê-la.

## Regras e comportamento {#rules-and-behaviour}

- A lista oferece as etiquetas ativas definidas para o tipo do documento.
- Uma etiqueta que já está no documento não é oferecida de novo.
- Não é possível digitar uma etiqueta nova na caixa. Um administrador a cria primeiro.
- A cor pertence à etiqueta nesse documento. A mesma etiqueta pode ter outra cor em outro documento.

## Configuração {#configuration}

As etiquetas são criadas em **Manutenção**, em **Tags**. Cada etiqueta tem um **Nome**, o tipo de **Documento** a que se aplica e um interruptor **Ativo**. Desligue **Ativo** para deixar de oferecer uma etiqueta.

Gerenciar a lista requer os roles de etiquetas: `TagNavigate` e `TagRead` para vê-la, `TagCreate` para adicionar uma etiqueta e `TagWrite` para alterá-la.

## Artigos relacionados {#related-articles}

- [Usando o Feed](/docs/product/files-and-collaboration/using-feed)
- [Maintenance](/docs/administration/maintenance)
