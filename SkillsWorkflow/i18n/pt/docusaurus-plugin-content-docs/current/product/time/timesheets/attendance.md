---
id: attendance
title: Presença
description: "Compare as horas da sua time sheet com a sua presença, ajuste um registo de entrada ou saída e veja o que uma semana precisa antes da aprovação."
sidebar_label: Presença
sidebar_position: 8
---

A presença mostra, para cada dia da sua time sheet, as horas em que esteve presente segundo os seus registos de entrada e saída. Uma semana só pode ser enviada para aprovação quando as horas registadas coincidem com elas.

## Disponibilidade {#availability}

A presença é uma definição da empresa. Está desativada por omissão. Veja [Configuração](#configuration).

## Como utilizar {#how-to-use}

### Comparar a presença com as suas horas {#check-your-attendance-against-your-hours}

1. Vá a **Time Sheets**.
2. Veja a linha de totais no fundo da grelha. Por baixo do total de cada dia, um segundo valor mostra o tempo de presença desse dia.

O tempo de presença aparece a verde quando é igual às horas registadas nesse dia e a vermelho quando não é.

Passe o cursor sobre o total de um dia para ver as horas reais de entrada e saída. Quando um registo foi ajustado, a tooltip mostra também as horas ajustadas e o motivo.

### Ajustar um registo de presença {#adjust-an-attendance-record}

1. Na linha de totais, clique no dia que quer ajustar. A presença desse dia abre num popup.
2. Na linha da entrada ou da saída, altere **Tempo Ajustado**. **Data Ajustada** aceita o dia da presença ou o dia seguinte.
3. Preencha **Motivo**.
4. Indique em **Pausa** a pausa a descontar do dia.
5. Clique em **OK**.

<figure>

![img-box-shadow-popup](/img/timesheets/attendance-popup-placeholder.svg)
<figcaption>Grelha de Time Sheets com o popup de presença de um dia aberto</figcaption>
</figure>

O popup tem uma linha por cada registo:

| Coluna | Mostra |
|---|---|
| **Tipo** | **Entrada** ou **Saída** |
| **Data** e **Tempo** | Quando o registo foi feito. Só de leitura. |
| Caixa de seleção | Marca o ajuste como offset |
| **Valor Offset** | Tempo de offset usado pelo registo. Editável apenas quando a caixa está marcada. |
| **Data Ajustada** e **Tempo Ajustado** | O momento corrigido |
| **Diferença** | Tempo entre o registo e o seu momento ajustado |
| **Motivo** | Razão do ajuste |

Por baixo da grelha, **Tempo Total** é o tempo de presença do dia, **Saldo Offset** é o offset que ainda tem e **Pausa** é a pausa.

### Usar offset {#use-offset}

Marque a caixa de um registo para cobrir o ajuste com offset. **Valor Offset** assume a diferença entre **Tempo** e **Tempo Ajustado**, e **Saldo Offset** desce no mesmo valor. Escreva outro **Valor Offset** para usar um valor diferente. Desmarque a caixa para devolver o tempo ao saldo.

## Regras e comportamento {#rules-and-behaviour}

- **Tempo Total** são as horas de presença menos a **Pausa**. É o valor mostrado na linha de totais da grelha.
- A pausa não pode exceder as horas trabalhadas e o total não pode exceder as 23:59.
- A saída ajustada tem de ser posterior à entrada ajustada.
- Não é possível adicionar nem eliminar registos no popup.
- Uma semana só pode ser enviada para aprovação quando, em cada um dos seus sete dias, as horas registadas são iguais ao **Tempo Total** desse dia. Um dia com horas e sem presença não coincide.

## Configuração {#configuration}

1. Vá a **Manutenção → Empresas** e abra a empresa.
2. Abra o separador **Timesheets e Leaves**.
3. Ative **Presença** e grave.

Os utilizadores de uma empresa com **Presença** ativada têm um grupo **Presença** no seu formulário de utilizador.

## Artigos relacionados {#related-articles}

- [Preencher Time Sheets](/docs/product/time/timesheets/filling-time-sheets)
- [Aprovar Time Sheets](/docs/product/time/timesheets/approving-time-sheets)
- [Períodos de fecho](/docs/product/time/timesheets/closing-periods)
- [Maintenance](/docs/administration/maintenance)
