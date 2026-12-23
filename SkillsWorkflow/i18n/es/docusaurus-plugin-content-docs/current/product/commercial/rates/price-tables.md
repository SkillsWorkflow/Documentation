---
id: price-tables
title: Tablas de Precios
description: "Una Tabla de Precios guarda los precios usados al presupuestar trabajo, asociada a una compañía y a una moneda, y válida entre una fecha de inicio y una fecha de fin."
sidebar_label: Tablas de Precios
sidebar_position: 2
---

# Tablas de Precios

Una Tabla de Precios guarda los precios usados cuando se presupuesta trabajo. Es su propia
área en el menú principal, y un Fee debe estar asociado a una.

## Disponibilidad

Abrir Tablas de Precios necesita el permiso **PriceTableNavigate**; ver una necesita
**PriceTableRead**, crear una necesita **PriceTableCreate**, y editar una necesita
**PriceTableWrite**.

## Trabajar con una tabla de precios

Los campos propios de una tabla de precios son su **Nombre**, **Compañía**, **Moneda**,
**Fecha de Inicio**, **Fecha de Fin** y **Etapa**. Las fechas delimitan el periodo en el que
la tabla es válida.

Una tabla de precios también tiene secciones de **Info**, **Archivos** y **Feed**, y puede
tener workspaces.

## Ítems de la tabla de precios {#price-table-items}

Los ítems de una tabla de precios son sus líneas con precio, y se editan en una cuadrícula.

Cada línea necesita un **Grupo Servicio**, un **Servicio**, o ambos. La lista de **Grupo Servicio** contiene los grupos de la **Compañia** de la tabla de precios. Guardar una línea sin ninguno de los dos muestra el aviso "Es necesario agregar más información al documento".

- Al elegir un **Servicio** se rellena su **Grupo Servicio**. También se rellena el **Departamento** cuando la línea no tiene ninguno.
- Cambiar el **Grupo Servicio** o el **Departamento** borra el **Servicio**.
- **Grupos de Mercado**, **Grupo de Idioma** y **Departamento** limitan una línea a un grupo de mercado, a un grupo de idioma o a un departamento. Estas columnas están ocultas hasta que las añade con el selector de columnas.
- **División**, **Descripción**, **Sow**, **Unitario** y **Correcciones** son de solo lectura. También están ocultas por defecto.

La cuadrícula tiene una columna de precio por cada columna de precio de la tabla, con el nombre de la columna como título. Un precio que se deja vacío se guarda como 0. Las columnas de precio se mantienen en **Price Table Columns**, en [Maintenance](/docs/administration/maintenance).

Añadir una línea necesita el permiso **PriceTableCreate** y editar un precio necesita **PriceTableWrite**. La opción **Importación** del menú de la cuadrícula se muestra a los usuarios con **MaintenanceWrite**. Para quitar una línea, haga clic en el icono de su columna **Acciones**.

## Artículos relacionados

- [Mercados, Grupos de Mercado y Marcas](/docs/product/commercial/crm/markets-and-brands)
- [Crear Rate Cards](/docs/product/commercial/rates/rate-cards)
- [Fees](/docs/product/commercial/fees)
- [Crear Presupuesto](/docs/product/commercial/estimates/create-estimate)
