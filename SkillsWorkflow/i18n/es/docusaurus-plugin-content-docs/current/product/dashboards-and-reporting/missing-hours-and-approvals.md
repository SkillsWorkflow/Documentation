---
id: timesheet-approvals-dashboard
title: Workspace Missing Timesheet Hours and Approvals
description: "Información en tiempo real sobre los usuarios bloqueados por horas faltantes o por aprobaciones faltantes de las hojas de tiempo de sus subordinados."
sidebar_label: Workspace Missing Timesheet Hours and Approvals
sidebar_position: 8
---

Este workspace proporciona información en tiempo real sobre los usuarios bloqueados debido a horas faltantes y/o aprobaciones faltantes de las hojas de tiempo de sus subordinados.

Para acceder, seleccione "Missing Timesheet Hours and Approvals" en el menú Timesheet.

<figure>

![img-box-shadow](/img/university/dashboards/missing-timesheets-dashboard/university-missing-timesheets-1.png)
<figcaption>Workspace Missing Timesheet Hours and Approvals con los gráficos y la lista Blocked and Delinquent Users</figcaption>
</figure>

El workspace tiene gráficos en la parte superior y dos listas debajo.

## Gráficos

1. **Delinquent Users**: un gráfico de barras que muestra la cantidad de usuarios bloqueados por horas faltantes y aprobaciones faltantes. Al pasar el cursor sobre la barra se muestra el número de usuarios.
2. **Delinquent Users by Department**: un gráfico circular que muestra el porcentaje de esos usuarios en cada departamento. Al pasar el cursor sobre el gráfico se muestra el número de usuarios del departamento.
3. **Total Hours**: un gráfico de barras que muestra el número de horas atrasadas por horas faltantes y aprobaciones faltantes. Al pasar el cursor sobre la barra se muestra el número de horas.
4. **Total Hours by Department**: un gráfico circular que muestra el porcentaje de esas horas en cada departamento. Al pasar el cursor sobre el gráfico se muestra el número de horas del departamento.

## Blocked and Delinquent Users

Una lista de los usuarios, agrupados por departamento, con las siguientes columnas:

- **User**: nombre del usuario.
- **AD Username**: nombre de usuario de Active Directory del usuario.
- **Timesheet Required**: casilla que indica si el usuario está obligado a rellenar hojas de tiempo.
- **Blocked in SW**: casilla que indica que el usuario está bloqueado en Skills Workflow.
- **Blocked in AD**: casilla que indica que el usuario está bloqueado en Active Directory.
- **Blocking Reason**: por qué aparece el usuario: horas faltantes o aprobaciones faltantes.
- **Missing Hours**: total de horas atrasadas hasta la fecha.
- **Missing Days**: haga clic en **View** para abrir una ventana con los días que faltan.

## Log of Blocking and Unblocking

Una lista de los bloqueos y desbloqueos, con las columnas **User**, **Type**, **Date**, **Time** y **Processed**.

<figure>

![img-box-shadow](/img/university/dashboards/missing-timesheets-dashboard/university-missing-timesheets-2.png)
<figcaption>Lista Blocked and Delinquent Users y registro Log of Blocking and Unblocking</figcaption>
</figure>

## Artículos relacionados

- [Aprobar Hojas de Tiempo](/docs/product/time/timesheets/approving-time-sheets)
- [Llenar Hojas de Tiempo](/docs/product/time/timesheets/filling-time-sheets)
