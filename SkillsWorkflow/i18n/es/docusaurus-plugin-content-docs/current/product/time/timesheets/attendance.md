---
id: attendance
title: Asistencia
description: "Compare las horas de su hoja de tiempo con su asistencia, ajuste un registro de entrada o salida y vea qué necesita una semana antes de la aprobación."
sidebar_label: Asistencia
sidebar_position: 8
---

La asistencia muestra, para cada día de su hoja de tiempo, las horas que estuvo presente según sus registros de entrada y salida. Una semana solo se puede enviar a aprobación cuando las horas registradas coinciden con ellas.

## Disponibilidad {#availability}

La asistencia es un ajuste de la compañía. Está desactivada por defecto. Vea [Configuración](#configuration).

## Cómo usar {#how-to-use}

### Comparar su asistencia con sus horas {#check-your-attendance-against-your-hours}

1. Vaya a **Hojas de tiempo**.
2. Mire la fila de totales al final de la cuadrícula. Debajo del total de cada día, un segundo valor muestra el tiempo de asistencia de ese día.

El tiempo de asistencia aparece en verde cuando es igual a las horas registradas ese día y en rojo cuando no lo es.

Pase el cursor sobre el total de un día para ver las horas reales de entrada y salida. Cuando un registro fue ajustado, el tooltip muestra también las horas ajustadas y el motivo.

### Ajustar un registro de asistencia {#adjust-an-attendance-record}

1. En la fila de totales, haga clic en el día que quiere ajustar. La asistencia de ese día se abre en un popup.
2. En la fila de la entrada o de la salida, cambie **Tiempo Ajustado**. **Fecha Ajustada** acepta el día de la asistencia o el día siguiente.
3. Rellene **Motivo**.
4. Indique en **Descanso** la pausa que se descuenta del día.
5. Haga clic en **OK**.

<figure>

![img-box-shadow-popup](/img/timesheets/attendance-popup-placeholder.svg)
<figcaption>Cuadrícula de Hojas de tiempo con el popup de asistencia de un día abierto</figcaption>
</figure>

El popup tiene una fila por cada registro:

| Columna | Muestra |
|---|---|
| **Tipo** | **Entrada** o **Salida** |
| **Fecha** y **Tiempo** | Cuándo se hizo el registro. Solo lectura. |
| Casilla | Marca el ajuste como offset |
| **Valor Offset** | Tiempo de offset usado por el registro. Editable solo cuando la casilla está marcada. |
| **Fecha Ajustada** y **Tiempo Ajustado** | El momento corregido |
| **Diferencia** | Tiempo entre el registro y su momento ajustado |
| **Motivo** | Razón del ajuste |

Debajo de la cuadrícula, **Tiempo Total** es el tiempo de asistencia del día, **Offset Balance** es el offset que aún tiene y **Descanso** es la pausa.

### Usar offset {#use-offset}

Marque la casilla de un registro para cubrir su ajuste con offset. **Valor Offset** toma la diferencia entre **Tiempo** y **Tiempo Ajustado**, y **Offset Balance** baja en la misma cantidad. Escriba otro **Valor Offset** para usar una cantidad distinta. Desmarque la casilla para devolver el tiempo al saldo.

## Reglas y comportamiento {#rules-and-behaviour}

- **Tiempo Total** son las horas de asistencia menos el **Descanso**. Es el valor que aparece en la fila de totales de la cuadrícula.
- El descanso no puede superar las horas trabajadas y el total no puede superar las 23:59.
- La salida ajustada debe ser posterior a la entrada ajustada.
- No se pueden añadir ni eliminar registros en el popup.
- Una semana solo se puede enviar a aprobación cuando, en cada uno de sus siete días, las horas registradas son iguales al **Tiempo Total** de ese día. Un día con horas y sin asistencia no coincide.

## Configuración {#configuration}

1. Vaya a **Mantenimiento → Compañias** y abra la compañía.
2. Abra la pestaña **Hojas de tiempo y Permisos**.
3. Active **Asistencia** y guarde.

Los usuarios de una compañía con **Asistencia** activada tienen un grupo **Asistencia** en su formulario de usuario.

## Artículos relacionados {#related-articles}

- [Llenar Hojas de Tiempo](/docs/product/time/timesheets/filling-time-sheets)
- [Aprobar Hojas de Tiempo](/docs/product/time/timesheets/approving-time-sheets)
- [Periodos de cierre](/docs/product/time/timesheets/closing-periods)
- [Maintenance](/docs/administration/maintenance)
