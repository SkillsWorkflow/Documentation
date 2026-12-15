---
id: kanban-card-user-fields
title: Mostrar campos de usuario en las tarjetas del Kanban
description: "Elija qué campos de usuario aparecen en las tarjetas de los Kanban de jobs, proyectos y solicitudes, con el parámetro de workspace CardUserFields. Los valores también se pueden buscar y filtrar."
sidebar_label: Campos de usuario en el Kanban
sidebar_position: 7
---

Los Kanban pueden mostrar los campos de usuario que su agencia añadió a los jobs, proyectos o solicitudes. Los campos se eligen en el parámetro `CardUserFields` del tablero. Cada campo aparece en la tarjeta como una fila de etiquetas con sus valores, debajo de las demás etiquetas de la tarjeta, y la búsqueda y los **Filtros** del tablero también funcionan con esos valores.

![img-box-shadow-sm](/img/product/projects-and-jobs/kanban-card-user-fields/cards.png)
<figcaption>Dos tarjetas de jobs con Prioritização, Aprovação do Cliente y Mercados de Lançamento. El segundo job no está aprobado, por eso no tiene la etiqueta de la aprobación</figcaption>

## Disponibilidad

El parámetro `CardUserFields` viene con estas versiones de los workspaces Kanban del Marketplace. Instale la versión indicada, o una posterior, desde **Mantenimiento → Marketplace**.

| Workspace | Versión | Tarjetas | Campos que puede mostrar |
|---|---|---|---|
| Kanban - job - Menu | 62 | Jobs | Campos de usuario del job |
| Kanban by Team - job - Menu | 21 | Jobs, en una columna por persona | Campos de usuario del job |
| Kanban - project - Document | 15 | Los jobs del proyecto | Campos de usuario del job |
| Kanban - project - Menu | 12 | Proyectos | Campos de usuario del proyecto |
| Kanban by Team - project - Menu | 5 | Proyectos, en una columna por persona | Campos de usuario del proyecto |
| Kanban - request - Home | 15 | Solicitudes | Campos de usuario de la solicitud |

Para ver qué versión tiene un tablero, abra la ventana del workspace como en los pasos siguientes: la pestaña **Info** muestra la **Versión**.

Para cambiar el parámetro se necesita el rol `WorkspaceParametersWrite`.

## Configuración

1. Abra el Kanban.
2. Haga clic en el botón de opciones del workspace (el icono de gráfico circular), arriba a la derecha del tablero, y sitúe el cursor sobre **Definición**.

   ![img-box-shadow-sm](/img/product/projects-and-jobs/kanban-card-user-fields/workspace-menu.png)
   <figcaption>El menú de opciones del workspace, con Definición abierto</figcaption>

3. Elija **Info**. Si en su entorno aparece **Parámetros** dentro de **Definición**, elíjalo y sáltese el paso siguiente.
4. En la ventana **Workspace**, abra la pestaña **Parámetros**.
5. Haga clic en el **Valor** de `CardUserFields` y escriba los campos que quiere mostrar, separados por `;`. Por ejemplo: `Prioritização;Aprovação do Cliente;Mercados de Lançamento`.
6. Haga clic en **OK** y recargue la página.

![img-box-shadow-popup](/img/product/projects-and-jobs/kanban-card-user-fields/parameters-tab.png)
<figcaption>La pestaña Parámetros del Kanban de jobs, con tres campos de usuario en CardUserFields</figcaption>

Cómo escribir el valor:

- Escriba cada campo por su nombre, su nombre de sistema o su nombre en la base de datos.
- Las mayúsculas no importan. Los acentos sí: `Revisão Jurídica` y `Revisao Juridica` son dos campos distintos.
- El orden de la lista es el orden de las filas en la tarjeta.
- Un nombre que no corresponde a ningún campo de las tarjetas del tablero se ignora, igual que un campo repetido.
- Los campos tienen que pertenecer al tipo de documento de las propias tarjetas: campos del job en los tableros de jobs y en **Kanban - project - Document**, campos del proyecto en los tableros de proyectos, campos de la solicitud en el tablero de solicitudes.

## Lo que muestran las tarjetas

Cada campo ocupa una fila, solo con sus valores. Pase el ratón sobre la fila para ver el nombre del campo con sus valores, por ejemplo *Mercados de Lançamento: Portugal, Espanha*.

| Campo | En la tarjeta |
|---|---|
| Sí/No | Cuando es Sí, una etiqueta con el nombre del campo. La ayuda emergente dice *Nombre: Si*. Cuando es No, nada. |
| Listas de selección | El valor elegido. |
| Selección múltiple | Una etiqueta por valor seleccionado, todas en la misma fila. |
| Fechas | La fecha en el formato de fecha del usuario. |
| Números | El número en el formato numérico del usuario: enteros sin decimales, campos decimales y monetarios con hasta 2 decimales. |
| Texto largo y texto enriquecido | El texto en una línea, sin formato, cortado a los 60 caracteres. |
| Lookups que guardan el identificador del registro elegido | Nada. Un lookup de query con selección múltiple muestra los nombres de los registros seleccionados. |
| Campos de identificador único y binarios | Nada. |

Un campo sin valor en un job, proyecto o solicitud no añade nada a esa tarjeta. Una fila o etiqueta demasiado larga para la tarjeta se corta. La ayuda emergente muestra el texto completo.

## Buscar y filtrar

La caja de búsqueda del tablero también encuentra tarjetas por los valores de los campos configurados. No busca en los demás campos de usuario.

La lista **Filtros** recibe un grupo por cada campo configurado, con el nombre del campo y los valores encontrados en el tablero. Elija un valor para quedarse solo con las tarjetas que lo tienen. Un campo Sí/No tiene un solo elemento, su nombre, que deja las tarjetas en las que el campo es Sí.

![img-box-shadow-sm](/img/product/projects-and-jobs/kanban-card-user-fields/filters.png)
<figcaption>La lista Filtros ofreciendo França, del grupo Mercados de Lançamento</figcaption>

![img-box-shadow-sm](/img/product/projects-and-jobs/kanban-card-user-fields/search.png)
<figcaption>Buscar Espanha encuentra los jobs cuyos Mercados de Lançamento la incluyen</figcaption>

## Reglas y comportamiento

- Con `CardUserFields` vacío, el tablero y sus tarjetas quedan exactamente como estaban antes de que existiera el parámetro.
- Un campo con rol de lectura solo se muestra a los usuarios que tienen ese rol. Los administradores ven todos los campos.
- El rol de lectura oculta el campo en el tablero, pero no protege su valor. Deje los campos confidenciales fuera de `CardUserFields`.
- En los tableros **Kanban by Team**, un job o proyecto asignado a varias personas muestra los mismos valores en cada una de sus tarjetas.
- Después de cambiar el valor de un campo en un job, proyecto o solicitud, recargue o actualice el tablero para ver el valor nuevo.

## Solución de problemas

Si un campo configurado no aparece:

- Compare la versión del tablero en la pestaña **Info** con la tabla de [Disponibilidad](#disponibilidad).
- Revise la escritura y los acentos del nombre en `CardUserFields`, y que sea un campo del tipo de documento de las tarjetas.
- Un campo creado en la última hora puede tardar hasta una hora en reconocerse. Vuelva a intentarlo más tarde.
- Compruebe que el usuario tiene el rol de lectura del campo.
- Compruebe que las tarjetas del tablero tienen un valor en ese campo y que el campo no es de uno de los tipos que no muestran nada (vea [Lo que muestran las tarjetas](#lo-que-muestran-las-tarjetas)).

## Desactivar

Vuelva a la pestaña **Parámetros**, borre el **Valor** de `CardUserFields` y haga clic en **OK**. Las tarjetas vuelven a quedar como estaban.

## Artículos relacionados

- [Instalar componentes desde el Marketplace](/docs/administration/system/install-from-marketplace)
- [Workspaces](/docs/build-and-extend/workspaces)
- [Usar workspaces](/docs/product/dashboards-and-reporting/using-workspaces)
