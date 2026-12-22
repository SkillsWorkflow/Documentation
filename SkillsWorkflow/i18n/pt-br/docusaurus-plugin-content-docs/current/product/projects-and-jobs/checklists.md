---
id: checklists
title: Checklists
description: "Adicione itens de checklist a um job ou a um orçamento pelo Feed, marque-os como concluídos abaixo da descrição e veja todos na aba Check List."
sidebar_label: Checklists
sidebar_position: 8
---

Uma checklist é uma lista de itens em um job ou em um orçamento. Cada item tem uma descrição, uma data e uma marca **Concluído**, e pode ter um tipo.

![img-box-shadow](/img/product/projects-and-jobs/checklists-items-in-description-placeholder.svg)
<figcaption>Itens de checklist abaixo da descrição de um job, um deles marcado como Concluído</figcaption>

## Disponibilidade {#availability}

Os jobs e os orçamentos têm itens de checklist. O que você pode fazer depende dos seus roles:

| Role | Permite |
|---|---|
| `JobItemNavigate` | Ver os itens abaixo da descrição |
| `JobItemRead` | Abrir a aba **Check List** |
| `JobItemCreate` | Adicionar itens |
| `JobItemWrite` | Alterar e apagar itens |

## Como usar {#how-to-use}

### Adicionar um item pelo Feed {#add-an-item-from-the-feed}

1. No editor do Feed, clique em **Itens**.
2. Informe o **Nome**. É obrigatório.
3. Selecione um **Tipo** se a sua agência usar tipos de item. Um tipo pode trazer os seus próprios campos adicionais para preencher.
4. Defina a **Data**. Ela começa no dia de hoje.
5. Confirme com **OK** e publique.

O item aparece abaixo da descrição, em uma tabela com **Descrição**, **Tipo**, **Data** e **Concluído**. A coluna **Tipo** só é exibida quando pelo menos um item tem tipo.

### Marcar um item como concluído {#mark-an-item-as-done}

Marque **Concluído** no item, abaixo da descrição. A imagem da pessoa que o marcou aparece ao lado da caixa. Passe o cursor sobre ela para ver o nome, a data e a hora.

### Alterar itens enquanto edita a descrição {#change-items-while-editing-the-description}

Clique em **Editar** na descrição. A descrição e a data de cada item passam a ser editáveis, e cada linha recebe **Duplicar** e **Apagar**.

### Ver todos os itens na aba Check List {#see-every-item-in-the-check-list-tab}

A aba **Check List** do job ou do orçamento reúne todos os seus itens. A aba é exibida aos usuários com o role `JobItemRead`.

## Regras e comportamento {#rules-and-behaviour}

- A lista **Tipo** oferece os tipos de item disponíveis para esse documento. Pode estar vazia.
- Um item duplicado começa não concluído.

## Artigos relacionados {#related-articles}

- [Usando o Feed](/docs/product/files-and-collaboration/using-feed)
- [Minhas tarefas](/docs/product/projects-and-jobs/my-tasks)
- [Como criar atividades](/docs/product/projects-and-jobs/create-jobs)
