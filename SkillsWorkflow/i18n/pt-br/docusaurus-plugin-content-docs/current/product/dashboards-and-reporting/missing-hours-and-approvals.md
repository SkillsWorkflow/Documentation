---
id: timesheet-approvals-dashboard
title: Workspace Missing Timesheet Hours and Approvals
description: "Informações em tempo real sobre usuários bloqueados por horas faltantes ou por aprovações faltantes das timesheets de seus subordinados."
sidebar_label: Workspace Missing Timesheet Hours and Approvals
sidebar_position: 8
---

Este workspace fornece informações em tempo real sobre usuários bloqueados por horas faltantes e/ou por aprovações faltantes das timesheets de seus subordinados.

Para acessar, selecione "Missing Timesheet Hours and Approvals" no menu Timesheet.

<figure>

![img-box-shadow](/img/university/dashboards/missing-timesheets-dashboard/university-missing-timesheets-1.png)
<figcaption>Workspace Missing Timesheet Hours and Approvals com os gráficos e a lista Blocked and Delinquent Users</figcaption>
</figure>

O workspace tem gráficos na parte superior e duas listas abaixo deles.

## Gráficos

1. **Delinquent Users** - Um gráfico de barras que mostra o número de usuários bloqueados por horas faltantes e por aprovações faltantes. Ao passar o mouse sobre a barra, o número de usuários é exibido.
2. **Delinquent Users by Department** - Um gráfico de pizza que mostra o percentual desses usuários em cada departamento. Ao passar o mouse sobre o gráfico, o número de usuários do departamento é exibido.
3. **Total Hours** - Um gráfico de barras que mostra o número de horas em atraso por horas faltantes e por aprovações faltantes. Ao passar o mouse sobre a barra, o número de horas é exibido.
4. **Total Hours by Department** - Um gráfico de pizza que mostra o percentual dessas horas em cada departamento. Ao passar o mouse sobre o gráfico, o número de horas do departamento é exibido.

## Blocked and Delinquent Users

Uma lista dos usuários, agrupados por departamento, com as seguintes colunas:

- **User** - Nome do usuário.
- **AD Username** - Nome de usuário do Active Directory.
- **Timesheet Required** - Caixa de seleção que indica se o usuário é obrigado a preencher timesheets.
- **Blocked in SW** - Caixa de seleção que indica que o usuário está bloqueado no Skills Workflow.
- **Blocked in AD** - Caixa de seleção que indica que o usuário está bloqueado no Active Directory.
- **Blocking Reason** - Por que o usuário aparece na lista: horas faltantes ou aprovações faltantes.
- **Missing Hours** - Total de horas em atraso até o momento.
- **Missing Days** - Clique em **View** para abrir uma janela com os dias faltantes.

## Log of Blocking and Unblocking

Uma lista dos bloqueios e desbloqueios, com as colunas **User**, **Type**, **Date**, **Time** e **Processed**.

<figure>

![img-box-shadow](/img/university/dashboards/missing-timesheets-dashboard/university-missing-timesheets-2.png)
<figcaption>Lista Blocked and Delinquent Users e registro Log of Blocking and Unblocking</figcaption>
</figure>

## Artigos relacionados

- [Aprovar Time Sheets](/docs/product/time/timesheets/approving-time-sheets)
- [Preencher Time Sheets](/docs/product/time/timesheets/filling-time-sheets)
