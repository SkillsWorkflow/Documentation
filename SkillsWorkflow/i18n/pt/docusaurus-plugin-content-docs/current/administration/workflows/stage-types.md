---
id: stage-types
title: Tipos de etapa
description: "Um tipo de etapa é a classificação associada a uma etapa."
sidebar_label: Tipos de etapa
sidebar_position: 3
---

## O que é um tipo de etapa? {#what-is-a-stage-type}

Um **tipo de etapa** (stage type) é a classificação associada a uma [etapa](/docs/administration/workflows/stages). Cada etapa tem de ter exatamente um tipo de etapa.

Os tipos de etapa são usados para:
- **Relatórios**: agrupar e filtrar documentos por categoria de etapa, em vez de por nomes de etapa individuais
- **Automação**: disparar regras com base no tipo de etapa configurado na etapa atual
- **Agrupamento visual**: cada tipo de etapa tem a sua própria cor, usada como alternativa quando uma etapa não tem cor personalizada

---

## Como usar os tipos de etapa {#how-to-use-stage-types}

Pense no **nome da etapa** como o passo específico que os utilizadores veem, como "Draft", "Waiting for Approval" ou "Ready to Invoice".

Pense no **tipo de etapa** como o significado mais amplo por trás desse passo.

Por exemplo:

- várias etapas diferentes podem pertencer todas ao mesmo significado de negócio
- os relatórios podem agrupar essas etapas
- as automações podem reagir ao tipo em vez de a um único nome de etapa

Isto é útil quando equipas ou tipos de documento diferentes usam nomes de etapa ligeiramente diferentes, mas pretende manter o mesmo comportamento de negócio.

---

## Lista de referência por omissão {#default-reference-list}

O Skills Workflow inclui uma lista de tipos de etapa por omissão. Nem todos os ambientes usam todos eles, mas esta lista é a referência correta quando precisa dos valores de sistema por omissão.

Se precisar de confirmar que tipos de etapa estão realmente a ser usados no seu ambiente, consulte [`DE-Stages`](/docs/build-and-extend/api/data-extraction/de-stages).

Nessa query:

| Coluna | Significado |
|--------|---------|
| `StageId` | Identificador da etapa |
| `Stage` | Nome da etapa |
| `TypeId` | O identificador do tipo de etapa |
| `Type` | O nome do tipo de etapa atualmente usado nessa etapa |

---

## Tipos de etapa por omissão {#default-stage-types}

<details>
<summary>Ver os tipos de etapa por omissão</summary>

| Stage Type | Status | Cor por omissão |
|------------|--------|---------------|
| `None` | `0` | `#D6D6D6` |
| `Draft` | `1` | `#9E9E9E` |
| `New` | `2` | `#94DF89` |
| `Assigned` | `3` | `#61B73C` |
| `InProgress` | `4` | `#8ABEF3` |
| `ToApprove` | `5` | `#446FD2` |
| `Done` | `6` | `#B5A0E8` |
| `Canceled` | `7` | `#B5A0E8` |
| `InQuotation` | `8` | `#B9519E` |
| `InternallyApproved` | `9` | `#F6DC05` |
| `Approved` | `10` | `#F88A07` |
| `Production` | `11` | `#FF5E3A` |
| `QualityControl` | `12` | `#A2845E` |
| `Returned` | `13` | `—` |
| `Expired` | `14` | `—` |
| `ToPresent` | `15` | `—` |
| `NotApproved` | `16` | `—` |
| `Hidden` | `17` | `—` |
| `Rejected` | `18` | `—` |
| `Sent` | `19` | `—` |
| `NotBilled` | `20` | `—` |
| `WaitYourReference` | `21` | `—` |
| `Billing` | `22` | `—` |
| `PartiallyBilled` | `23` | `—` |
| `Billed` | `24` | `—` |
| `Activated` | `25` | `—` |
| `Deactivated` | `26` | `—` |
| `ExternalRefused` | `27` | `—` |
| `ToIntegrate` | `28` | `—` |
| `Integrated` | `29` | `—` |
| `PartiallyApproved` | `30` | `—` |
| `Current` | `31` | `—` |
| `ToEmit` | `32` | `—` |
| `Invoiced` | `33` | `—` |
| `NotExpectingInvoice` | `34` | `—` |
| `PartiallyInvoiced` | `35` | `—` |
| `PartiallyPaid` | `36` | `—` |
| `Paid` | `37` | `—` |

</details>

---

## Propriedades {#properties}

| Propriedade | Descrição |
|----------|-------------|
| **TypeId** | O identificador único do tipo de etapa. É útil sobretudo para APIs, exportações ou integrações. |
| **Name** | O nome do tipo de etapa usado no sistema. |
| **Status** | A referência numérica do tipo de etapa. É útil ao trabalhar com APIs, importações, exportações ou mapeamentos técnicos. |
| **Color** | A cor por omissão usada nas etapas com este tipo, salvo se a etapa tiver a sua própria cor. |

## Boas práticas {#good-practice}

- Mantenha os nomes das etapas fáceis de entender para os utilizadores, mas mantenha os tipos de etapa consistentes.
- Reutilize o mesmo tipo de etapa para etapas que têm o mesmo significado de negócio.
- Antes de criar relatórios ou integrações, confirme os valores usados no seu ambiente com [`DE-Stages`](/docs/build-and-extend/api/data-extraction/de-stages).
