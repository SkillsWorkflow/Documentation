---
id: checklists
title: Listas de verificación
description: "Añada ítems de checklist a un job o a un presupuesto desde el Feed, márquelos como hechos bajo la descripción y véalos todos en la pestaña Check List."
sidebar_label: Listas de verificación
sidebar_position: 8
---

Una lista de verificación es una lista de ítems en un job o en un presupuesto. Cada ítem tiene una descripción, una fecha y una marca **Hecho**, y puede tener un tipo.

![img-box-shadow](/img/product/projects-and-jobs/checklists-items-in-description-placeholder.svg)
<figcaption>Ítems de checklist debajo de la descripción de un job, uno de ellos marcado como Hecho</figcaption>

## Disponibilidad {#availability}

Los jobs y los presupuestos tienen ítems de checklist. Lo que puede hacer depende de sus roles:

| Rol | Permite |
|---|---|
| `JobItemNavigate` | Ver los ítems debajo de la descripción |
| `JobItemRead` | Abrir la pestaña **Check List** |
| `JobItemCreate` | Añadir ítems |
| `JobItemWrite` | Cambiar y borrar ítems |

## Cómo se usa {#how-to-use}

### Añadir un ítem desde el Feed {#add-an-item-from-the-feed}

1. En el editor del Feed, haga clic en **Ítems**.
2. Introduzca el **Nombre**. Es obligatorio.
3. Seleccione un **Tipo** si su agencia usa tipos de ítem. Un tipo puede traer sus propios campos adicionales para rellenar.
4. Defina la **Fecha**. Empieza en el día de hoy.
5. Confirme con **OK** y publique.

El ítem aparece debajo de la descripción, en una tabla con **Descripción**, **Tipo**, **Fecha** y **Hecho**. La columna **Tipo** solo se muestra cuando al menos un ítem tiene tipo.

### Marcar un ítem como hecho {#mark-an-item-as-done}

Marque **Hecho** en el ítem, debajo de la descripción. La imagen de la persona que lo marcó aparece junto a la casilla. Pase el cursor sobre ella para ver el nombre, la fecha y la hora.

### Cambiar ítems mientras edita la descripción {#change-items-while-editing-the-description}

Haga clic en **Editar** en la descripción. La descripción y la fecha de cada ítem pasan a ser editables, y cada fila recibe **Duplicar** y **Borrar**.

### Ver todos los ítems en la pestaña Check List {#see-every-item-in-the-check-list-tab}

La pestaña **Check List** del job o del presupuesto reúne todos sus ítems. La pestaña se muestra a los usuarios con el rol `JobItemRead`.

## Reglas y comportamiento {#rules-and-behaviour}

- La lista **Tipo** ofrece los tipos de ítem disponibles para ese documento. Puede estar vacía.
- Un ítem duplicado empieza sin marcar.

## Artículos relacionados {#related-articles}

- [Uso del Feed](/docs/product/files-and-collaboration/using-feed)
- [Mis tareas](/docs/product/projects-and-jobs/my-tasks)
- [Cómo crear Jobs?](/docs/product/projects-and-jobs/create-jobs)
