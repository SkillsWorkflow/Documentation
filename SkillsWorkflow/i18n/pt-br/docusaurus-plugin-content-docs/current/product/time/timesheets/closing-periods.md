---
id: closing-periods
title: Períodos de fechamento
description: "Um período de fechamento bloqueia as time sheets de uma empresa até uma data. Veja quando entra em vigor, o que bloqueia e como bloquear aprovações."
sidebar_label: Períodos de fechamento
sidebar_position: 7
---

Um período de fechamento bloqueia as time sheets de uma empresa até uma data. Feche um período quando as horas dele já foram reportadas ou faturadas e não devem mudar.

## Disponibilidade {#availability}

Os períodos de fechamento ficam no workspace **Closing Periods**, um componente do Marketplace do módulo **Company**. Se o seu ambiente não o tiver, [instale-o pelo Marketplace](/docs/administration/system/install-from-marketplace).

## O que contém um período de fechamento {#what-a-closing-period-holds}

Cada período de fechamento pertence a uma empresa e tem uma data e uma tolerância.

| Valor | Significado |
|---|---|
| Empresa | A empresa cujas time sheets ficam bloqueadas. Obrigatório. |
| Data | O último dia bloqueado. Obrigatório. |
| Tolerância | Número de dias após a data durante os quais o período continua aberto. Um período de fechamento novo começa com 1. |

## Regras e comportamento {#rules-and-behaviour}

- Um período de fechamento entra em vigor quando a data dele mais a tolerância é anterior a hoje. Um período hipotético com data de 31 de março e tolerância 2 bloqueia as time sheets a partir de 3 de abril.
- A data de bloqueio de uma empresa é a data do período de fechamento em vigor mais recente. Uma empresa sem período de fechamento em vigor fica bloqueada até a data **Timesheet bloqueada até**.
- Em **Time Sheets**, todos os dias iguais ou anteriores à data de bloqueio ficam bloqueados para os usuários dessa empresa.
- Uma semana cujo último dia é igual ou anterior à data de bloqueio não pode ser enviada para aprovação.
- Os períodos de horas planejadas de um projeto terminam nas datas dos períodos de fechamento da empresa dele. Depois do último período de fechamento seguem o mês do calendário.
- Os períodos de fechamento não bloqueiam as ausências. As ausências ficam bloqueadas até a data **Periodo de bloqueio de Ferias** da empresa.

## Configuração {#configuration}

### Bloqueio de aprovações nos periodos fechados {#block-approvals-on-closed-periods}

Por padrão um período de fechamento bloqueia as horas, não a aprovação. Para bloquear também as aprovações:

1. Vá em **Manutenção → Empresas** e abra a empresa.
2. Abra a aba **Timesheets e Leaves**.
3. Ative **Bloqueio de aprovações nos periodos fechados** e salve.

<figure>

![img-box-shadow](/img/timesheets/closing-periods-company-setting-placeholder.svg)
<figcaption>Formulário da empresa, aba Timesheets e Leaves, com Bloqueio de aprovações nos periodos fechados ativado</figcaption>
</figure>

Com a configuração ativada, aprovar ou rejeitar uma time sheet com data igual ou anterior à data de bloqueio falha com a mensagem "Não é possível alterar o estado de uma Timesheet num dia bloqueado."

**Timesheet bloqueada até** e **Periodo de bloqueio de Ferias** estão na mesma aba.

## Artigos relacionados {#related-articles}

- [Preencher Time Sheets](/docs/product/time/timesheets/filling-time-sheets)
- [Aprovar Time Sheets](/docs/product/time/timesheets/approving-time-sheets)
- [Instalar componentes do Marketplace](/docs/administration/system/install-from-marketplace)
- [Maintenance](/docs/administration/maintenance)
