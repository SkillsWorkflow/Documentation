---
id: closing-periods
title: Periodos de cierre
description: "Un periodo de cierre bloquea las hojas de tiempo de una compañía hasta una fecha. Vea cuándo entra en vigor, qué bloquea y cómo bloquear las aprobaciones."
sidebar_label: Periodos de cierre
sidebar_position: 7
---

Un periodo de cierre bloquea las hojas de tiempo de una compañía hasta una fecha. Cierre un periodo cuando sus horas ya se hayan reportado o facturado y no deban cambiar.

## Disponibilidad {#availability}

Los periodos de cierre se guardan en el workspace **Closing Periods**, un componente del Marketplace del módulo **Company**. Si su entorno no lo tiene, [instálelo desde el Marketplace](/docs/administration/system/install-from-marketplace).

## Qué contiene un periodo de cierre {#what-a-closing-period-holds}

Cada periodo de cierre pertenece a una compañía y tiene una fecha y una tolerancia.

| Valor | Significado |
|---|---|
| Compañía | La compañía cuyas hojas de tiempo se bloquean. Obligatorio. |
| Fecha | El último día bloqueado. Obligatorio. |
| Tolerancia | Número de días después de la fecha durante los cuales el periodo sigue abierto. Un periodo de cierre nuevo empieza con 1. |

## Reglas y comportamiento {#rules-and-behaviour}

- Un periodo de cierre entra en vigor cuando su fecha más la tolerancia es anterior a hoy. Un periodo hipotético con fecha 31 de marzo y tolerancia 2 bloquea las hojas de tiempo desde el 3 de abril.
- La fecha de bloqueo de una compañía es la fecha de su periodo de cierre en vigor más reciente. Una compañía sin periodo de cierre en vigor queda bloqueada hasta su fecha **Hoja de tiempo bloqueada hasta**.
- En **Hojas de tiempo**, todos los días iguales o anteriores a la fecha de bloqueo quedan bloqueados para los usuarios de esa compañía.
- Una semana cuyo último día es igual o anterior a la fecha de bloqueo no se puede enviar a aprobación.
- Los periodos de horas planificadas de un proyecto terminan en las fechas de los periodos de cierre de su compañía. Después del último periodo de cierre siguen el mes natural.
- Los periodos de cierre no bloquean los permisos. Los permisos se bloquean hasta la fecha **Periodo de bloqueo de Vacaciones** de la compañía.

## Configuración {#configuration}

### Bloqueo de aprobaciones en los periodos cerrados {#block-approvals-on-closed-periods}

Por defecto un periodo de cierre bloquea las horas, no la aprobación. Para bloquear también las aprobaciones:

1. Vaya a **Mantenimiento → Compañias** y abra la compañía.
2. Abra la pestaña **Hojas de tiempo y Permisos**.
3. Active **Bloqueo de aprobaciones en los periodos cerrados** y guarde.

<figure>

![img-box-shadow](/img/timesheets/closing-periods-company-setting-placeholder.svg)
<figcaption>Formulario de la compañía, pestaña Hojas de tiempo y Permisos, con Bloqueo de aprobaciones en los periodos cerrados activado</figcaption>
</figure>

Con el ajuste activado, aprobar o rechazar una hoja de tiempo con fecha igual o anterior a la fecha de bloqueo falla con el mensaje "No se puede cambiar el estado de una Timesheet de un día bloqueado."

**Hoja de tiempo bloqueada hasta** y **Periodo de bloqueo de Vacaciones** están en la misma pestaña.

## Artículos relacionados {#related-articles}

- [Llenar Hojas de Tiempo](/docs/product/time/timesheets/filling-time-sheets)
- [Aprobar Hojas de Tiempo](/docs/product/time/timesheets/approving-time-sheets)
- [Instalar componentes desde el Marketplace](/docs/administration/system/install-from-marketplace)
- [Maintenance](/docs/administration/maintenance)
