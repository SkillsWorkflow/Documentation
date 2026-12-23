---
id: checklists
title: Checklists
description: "Adicione itens de checklist a um job ou a um orçamento a partir do Feed, marque-os como concluídos por baixo da descrição e veja-os todos no separador Check List."
sidebar_label: Checklists
sidebar_position: 8
---

Uma checklist é uma lista de itens num job ou num orçamento. Cada item tem uma descrição, uma data e uma marca **Concluído**, e pode ter um tipo.

![img-box-shadow](/img/product/projects-and-jobs/checklists-items-in-description-placeholder.svg)
<figcaption>Itens de checklist por baixo da descrição de um job, um deles marcado como Concluído</figcaption>

## Disponibilidade {#availability}

Os jobs e os orçamentos têm itens de checklist. O que pode fazer depende dos seus roles:

| Role | Permite |
|---|---|
| `JobItemNavigate` | Ver os itens por baixo da descrição |
| `JobItemRead` | Abrir o separador **Check List** |
| `JobItemCreate` | Adicionar itens |
| `JobItemWrite` | Alterar e apagar itens |

## Como utilizar {#how-to-use}

### Adicionar um item a partir do Feed {#add-an-item-from-the-feed}

1. No editor do Feed, clique em **Itens**.
2. Introduza o **Nome**. É obrigatório.
3. Selecione um **Tipo** se a sua agência usar tipos de item. Um tipo pode trazer os seus próprios campos adicionais para preencher.
4. Defina a **Data**. Começa no dia de hoje.
5. Confirme com **OK** e publique.

O item aparece por baixo da descrição, numa tabela com **Descrição**, **Tipo**, **Data** e **Concluído**. A coluna **Tipo** só é apresentada quando pelo menos um item tem tipo.

### Marcar um item como concluído {#mark-an-item-as-done}

Marque **Concluído** no item, por baixo da descrição. A imagem da pessoa que o marcou aparece ao lado da caixa. Passe o cursor sobre ela para ver o nome, a data e a hora.

### Alterar itens enquanto edita a descrição {#change-items-while-editing-the-description}

Clique em **Editar** na descrição. A descrição e a data de cada item passam a ser editáveis, e cada linha recebe **Duplicar** e **Apagar**.

### Ver todos os itens no separador Check List {#see-every-item-in-the-check-list-tab}

O separador **Check List** do job ou do orçamento reúne todos os seus itens. O separador é apresentado aos utilizadores com o role `JobItemRead`.

## Regras e comportamento {#rules-and-behaviour}

- A lista **Tipo** oferece os tipos de item disponíveis para esse documento. Pode estar vazia.
- Um item duplicado começa por concluir.

## Artigos relacionados {#related-articles}

- [Utilizar o Feed](/docs/product/files-and-collaboration/using-feed)
- [Minhas tarefas](/docs/product/projects-and-jobs/my-tasks)
- [Como criar atividades](/docs/product/projects-and-jobs/create-jobs)
