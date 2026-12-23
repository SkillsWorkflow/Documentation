---
id: attendance
title: Presença
description: "Compare as horas da sua time sheet com a sua presença, ajuste um registro de entrada ou saída e veja o que uma semana precisa antes da aprovação."
sidebar_label: Presença
sidebar_position: 8
---

A presença mostra, para cada dia da sua time sheet, as horas em que você esteve presente segundo os seus registros de entrada e saída. Uma semana só pode ser enviada para aprovação quando as horas lançadas coincidem com elas.

## Disponibilidade {#availability}

A presença é uma configuração da empresa. Vem desativada por padrão. Veja [Configuração](#configuration).

## Como usar {#how-to-use}

### Comparar a presença com as suas horas {#check-your-attendance-against-your-hours}

1. Vá em **Time Sheets**.
2. Veja a linha de totais no final da grade. Abaixo do total de cada dia, um segundo valor mostra o tempo de presença desse dia.

O tempo de presença aparece em verde quando é igual às horas lançadas nesse dia e em vermelho quando não é.

Passe o cursor sobre o total de um dia para ver os horários reais de entrada e saída. Quando um registro foi ajustado, a tooltip mostra também os horários ajustados e o motivo.

### Ajustar um registro de presença {#adjust-an-attendance-record}

1. Na linha de totais, clique no dia que você quer ajustar. A presença desse dia abre em um popup.
2. Na linha da entrada ou da saída, altere **Tempo Ajustado**. **Data Ajustada** aceita o dia da presença ou o dia seguinte.
3. Preencha **Motivo**.
4. Informe em **Pausa** a pausa a descontar do dia.
5. Clique em **OK**.

<figure>

![img-box-shadow-popup](/img/timesheets/attendance-popup-placeholder.svg)
<figcaption>Grade de Time Sheets com o popup de presença de um dia aberto</figcaption>
</figure>

O popup tem uma linha para cada registro:

| Coluna | Mostra |
|---|---|
| **Tipo** | **Entrada** ou **Saída** |
| **Data** e **Tempo** | Quando o registro foi feito. Somente leitura. |
| Caixa de seleção | Marca o ajuste como offset |
| **Valor Offset** | Tempo de offset usado pelo registro. Editável apenas quando a caixa está marcada. |
| **Data Ajustada** e **Tempo Ajustado** | O momento corrigido |
| **Diferença** | Tempo entre o registro e o momento ajustado |
| **Motivo** | Razão do ajuste |

Abaixo da grade, **Tempo Total** é o tempo de presença do dia, **Saldo Offset** é o offset que você ainda tem e **Pausa** é a pausa.

### Usar offset {#use-offset}

Marque a caixa de um registro para cobrir o ajuste com offset. **Valor Offset** assume a diferença entre **Tempo** e **Tempo Ajustado**, e **Saldo Offset** cai no mesmo valor. Digite outro **Valor Offset** para usar um valor diferente. Desmarque a caixa para devolver o tempo ao saldo.

## Regras e comportamento {#rules-and-behaviour}

- **Tempo Total** são as horas de presença menos a **Pausa**. É o valor mostrado na linha de totais da grade.
- A pausa não pode exceder as horas trabalhadas e o total não pode exceder 23:59.
- A saída ajustada deve ser posterior à entrada ajustada.
- Não é possível adicionar nem excluir registros no popup.
- Uma semana só pode ser enviada para aprovação quando, em cada um dos seus sete dias, as horas lançadas são iguais ao **Tempo Total** desse dia. Um dia com horas e sem presença não coincide.

## Configuração {#configuration}

1. Vá em **Manutenção → Empresas** e abra a empresa.
2. Abra a aba **Timesheets e Leaves**.
3. Ative **Presença** e salve.

Os usuários de uma empresa com **Presença** ativada têm um grupo **Presença** no formulário de usuário.

## Artigos relacionados {#related-articles}

- [Preencher Time Sheets](/docs/product/time/timesheets/filling-time-sheets)
- [Aprovar Time Sheets](/docs/product/time/timesheets/approving-time-sheets)
- [Períodos de fechamento](/docs/product/time/timesheets/closing-periods)
- [Maintenance](/docs/administration/maintenance)
