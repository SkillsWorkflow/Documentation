---
id: closing-periods
title: Períodos de fecho
description: "Um período de fecho bloqueia as time sheets de uma empresa até uma data. Veja quando entra em vigor, o que bloqueia e como bloquear também as aprovações."
sidebar_label: Períodos de fecho
sidebar_position: 7
---

Um período de fecho bloqueia as time sheets de uma empresa até uma data. Feche um período quando as suas horas já foram reportadas ou faturadas e não devem mudar.

## Disponibilidade {#availability}

Os períodos de fecho são mantidos no workspace **Closing Periods**, um componente do Marketplace do módulo **Company**. Se o seu ambiente não o tiver, [instale-o a partir do Marketplace](/docs/administration/system/install-from-marketplace).

## O que contém um período de fecho {#what-a-closing-period-holds}

Cada período de fecho pertence a uma empresa e tem uma data e uma tolerância.

| Valor | Significado |
|---|---|
| Empresa | A empresa cujas time sheets ficam bloqueadas. Obrigatório. |
| Data | O último dia bloqueado. Obrigatório. |
| Tolerância | Número de dias após a data durante os quais o período continua aberto. Um período de fecho novo começa com 1. |

## Regras e comportamento {#rules-and-behaviour}

- Um período de fecho entra em vigor quando a sua data mais a tolerância é anterior a hoje. Um período hipotético com data de 31 de março e tolerância 2 bloqueia as time sheets a partir de 3 de abril.
- A data de bloqueio de uma empresa é a data do seu período de fecho em vigor mais recente. Uma empresa sem período de fecho em vigor fica bloqueada até à sua data **Timesheet bloqueada até**.
- Em **Time Sheets**, todos os dias iguais ou anteriores à data de bloqueio ficam bloqueados para os utilizadores dessa empresa.
- Uma semana cujo último dia é igual ou anterior à data de bloqueio não pode ser enviada para aprovação.
- Os períodos de horas planeadas de um projeto terminam nas datas dos períodos de fecho da sua empresa. Depois do último período de fecho seguem o mês de calendário.
- Os períodos de fecho não bloqueiam as ausências. As ausências ficam bloqueadas até à data **Periodo de bloqueio de Ferias** da empresa.

## Configuração {#configuration}

### Bloqueio de aprovações nos periodos fechados {#block-approvals-on-closed-periods}

Por omissão um período de fecho bloqueia as horas, não a aprovação. Para bloquear também as aprovações:

1. Vá a **Manutenção → Empresas** e abra a empresa.
2. Abra o separador **Timesheets e Leaves**.
3. Ative **Bloqueio de aprovações nos periodos fechados** e grave.

<figure>

![img-box-shadow](/img/timesheets/closing-periods-company-setting-placeholder.svg)
<figcaption>Formulário da empresa, separador Timesheets e Leaves, com Bloqueio de aprovações nos periodos fechados ativado</figcaption>
</figure>

Com a definição ativada, aprovar ou rejeitar uma time sheet com data igual ou anterior à data de bloqueio falha com a mensagem "Não é possível alterar o estado de uma Timesheet num dia bloqueado."

**Timesheet bloqueada até** e **Periodo de bloqueio de Ferias** estão no mesmo separador.

## Artigos relacionados {#related-articles}

- [Preencher Time Sheets](/docs/product/time/timesheets/filling-time-sheets)
- [Aprovar Time Sheets](/docs/product/time/timesheets/approving-time-sheets)
- [Instalar componentes do Marketplace](/docs/administration/system/install-from-marketplace)
- [Maintenance](/docs/administration/maintenance)
