---
id: timesheet-approvals-dashboard
title: Workspace Missing Timesheet Hours and Approvals
description: "Informação em tempo real sobre os utilizadores bloqueados por horas em falta ou por aprovações em falta das folhas de horas dos seus subordinados."
sidebar_label: Workspace Missing Timesheet Hours and Approvals
sidebar_position: 8
---

Este workspace fornece informação em tempo real sobre os utilizadores bloqueados por horas em falta e/ou por aprovações em falta das folhas de horas dos seus subordinados.

Para aceder, selecione "Missing Timesheet Hours and Approvals" no menu Timesheet.

<figure>

![img-box-shadow](/img/university/dashboards/missing-timesheets-dashboard/university-missing-timesheets-1.png)
<figcaption>Workspace Missing Timesheet Hours and Approvals com os gráficos e a lista Blocked and Delinquent Users</figcaption>
</figure>

O workspace tem gráficos no topo e duas listas por baixo.

## Gráficos

1. **Delinquent Users** - Um gráfico de barras que mostra o número de utilizadores bloqueados por horas em falta e por aprovações em falta. Ao passar o rato sobre a barra é apresentado o número de utilizadores.
2. **Delinquent Users by Department** - Um gráfico circular que mostra a percentagem desses utilizadores em cada departamento. Ao passar o rato sobre o gráfico é apresentado o número de utilizadores do departamento.
3. **Total Hours** - Um gráfico de barras que mostra o número de horas em atraso por horas em falta e por aprovações em falta. Ao passar o rato sobre a barra é apresentado o número de horas.
4. **Total Hours by Department** - Um gráfico circular que mostra a percentagem dessas horas em cada departamento. Ao passar o rato sobre o gráfico é apresentado o número de horas do departamento.

## Blocked and Delinquent Users

Uma lista dos utilizadores, agrupados por departamento, com as seguintes colunas:

- **User** - Nome do utilizador.
- **AD Username** - Nome de utilizador do Active Directory.
- **Timesheet Required** - Caixa de seleção que indica se o utilizador é obrigado a preencher folhas de horas.
- **Blocked in SW** - Caixa de seleção que indica que o utilizador está bloqueado no Skills Workflow.
- **Blocked in AD** - Caixa de seleção que indica que o utilizador está bloqueado no Active Directory.
- **Blocking Reason** - Porque é que o utilizador aparece na lista: horas em falta ou aprovações em falta.
- **Missing Hours** - Total de horas em atraso até à data.
- **Missing Days** - Clique em **View** para abrir uma janela com os dias em falta.

## Log of Blocking and Unblocking

Uma lista dos bloqueios e desbloqueios, com as colunas **User**, **Type**, **Date**, **Time** e **Processed**.

<figure>

![img-box-shadow](/img/university/dashboards/missing-timesheets-dashboard/university-missing-timesheets-2.png)
<figcaption>Lista Blocked and Delinquent Users e registo Log of Blocking and Unblocking</figcaption>
</figure>

## Artigos relacionados

- [Aprovar Time Sheets](/docs/product/time/timesheets/approving-time-sheets)
- [Preencher Time Sheets](/docs/product/time/timesheets/filling-time-sheets)
