---
id: stage-mappings
title: Stage Mappings
description: "Um mapeamento de etapas cria um vínculo automático entre etapas de workflows diferentes."
sidebar_label: Stage Mappings
sidebar_position: 5
---

## O que é um Stage Mapping? {#what-is-a-stage-mapping}

Um **mapeamento de etapas** (stage mapping) cria um vínculo automático entre etapas de workflows diferentes. Quando um documento chega a uma etapa específica, o sistema pode mover automaticamente um documento relacionado para outra etapa.

Isso é essencial para as **relações de documentos pai e filho**. Por exemplo:
- Quando um **Project** chega a "Approved", todos os seus **Deliverables** filhos devem passar de "Draft" para "Ready to Start"
- Quando um **Request** chega a "Cancelled", os **Estimates** vinculados a ele devem passar para "Cancelled"

---

## Como funciona {#how-it-works}

Um mapeamento de etapas define:

| Propriedade | Descrição |
|----------|-------------|
| **Workflow** | O workflow a que este mapeamento pertence. |
| **Document In Stage** | A condição: quando o documento relacionado está nesta etapa… |
| **Set Stage** | …mover o documento atual para esta etapa. |
| **Order** | A ordem de avaliação quando existem vários mapeamentos. |

O mapeamento é disparado automaticamente quando o documento relacionado de um documento muda de etapa. Nenhuma ação do usuário é necessária.

---

## Exemplo {#example}

Imagine um workflow de Deliverable com este mapeamento:

> **Quando** o Project pai está na etapa "Cancelled"
> **Então** definir o Deliverable para a etapa "Cancelled"

Isso garante que os documentos filhos fiquem sincronizados com o ciclo de vida do pai sem intervenção manual.

---

## Dicas {#tips}

- Os mapeamentos são avaliados por **ordem**: o primeiro mapeamento que corresponder prevalece.
- Um mapeamento de etapas só é disparado quando o **documento relacionado** muda de etapa, não o documento atual.
- Use mapeamentos para aplicar regras de negócio em hierarquias de documentos (Project → Deliverable → Task).
- Cuidado com mapeamentos circulares: se o Documento A mapeia para o Documento B e vice-versa, garanta que eles não criem loops infinitos.
