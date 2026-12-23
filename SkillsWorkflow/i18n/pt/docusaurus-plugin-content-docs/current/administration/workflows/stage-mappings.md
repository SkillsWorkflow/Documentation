---
id: stage-mappings
title: Mapeamentos de etapas
description: "Um mapeamento de etapas cria uma ligação automática entre etapas de workflows diferentes."
sidebar_label: Mapeamentos de etapas
sidebar_position: 5
---

## O que é um mapeamento de etapas? {#what-is-a-stage-mapping}

Um **mapeamento de etapas** (stage mapping) cria uma ligação automática entre etapas de workflows diferentes. Quando um documento chega a uma etapa específica, o sistema pode mover automaticamente um documento relacionado para outra etapa.

Isto é essencial para as **relações de documentos pai–filho**. Por exemplo:
- Quando um **Project** chega a "Approved", todos os seus **Deliverables** filhos devem passar de "Draft" para "Ready to Start"
- Quando um **Request** chega a "Cancelled", os **Estimates** a ele ligados devem passar para "Cancelled"

---

## Como funciona {#how-it-works}

Um mapeamento de etapas define:

| Propriedade | Descrição |
|----------|-------------|
| **Workflow** | O workflow a que este mapeamento pertence. |
| **Document In Stage** | A condição: quando o documento relacionado está nesta etapa… |
| **Set Stage** | …mover o documento atual para esta etapa. |
| **Order** | A ordem de avaliação quando existem vários mapeamentos. |

O mapeamento é disparado automaticamente quando o documento relacionado de um documento muda de etapa. Não é necessária nenhuma ação do utilizador.

---

## Exemplo {#example}

Imagine um workflow de Deliverable com este mapeamento:

> **Quando** o Project pai está na etapa "Cancelled"
> **Então** colocar o Deliverable na etapa "Cancelled"

Isto garante que os documentos filhos se mantêm sincronizados com o ciclo de vida do pai, sem intervenção manual.

---

## Dicas {#tips}

- Os mapeamentos são avaliados por **ordem**: o primeiro mapeamento que corresponder prevalece.
- Um mapeamento de etapas só é disparado quando o **documento relacionado** muda de etapa, não o documento atual.
- Use os mapeamentos para impor regras de negócio em hierarquias de documentos (Project → Deliverable → Task).
- Tenha cuidado com os mapeamentos circulares: se o Documento A mapeia para o Documento B e vice-versa, garanta que não criam ciclos infinitos.
