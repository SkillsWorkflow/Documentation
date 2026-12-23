---
id: tags
title: Etiquetas
description: "Clasifique jobs, proyectos, presupuestos y otros documentos con etiquetas de colores elegidas de la lista que su agencia define por tipo de documento."
sidebar_label: Etiquetas
sidebar_position: 6
---

Las etiquetas son rótulos cortos de colores en un documento. Se eligen de la lista que su agencia define para cada tipo de documento.

![img-box-shadow-sm](/img/product/files-and-collaboration/tags-side-panel-placeholder.svg)
<figcaption>El bloque Etiquetas en el panel lateral de un job</figcaption>

## Disponibilidad {#availability}

El bloque **Etiquetas** está en el panel lateral de jobs, proyectos, solicitudes, presupuestos, contratos, budgets, tablas de precios y rate cards, junto a la etapa y el equipo.

Para añadir y quitar etiquetas se necesita permiso de escritura sobre ese tipo de documento. Sin él, las etiquetas son de solo lectura.

## Cómo se usa {#how-to-use}

### Añadir una etiqueta {#add-a-tag}

1. Haga clic en **+** en el bloque **Etiquetas**. Su tooltip dice **Agregar nueva tag**.
2. Para cambiar el color, pase el cursor sobre el punto a la izquierda del cuadro y haga clic en uno de los cinco colores. El gris es el predeterminado.
3. Escriba para buscar y haga clic en la etiqueta.

### Sustituir o quitar una etiqueta {#replace-or-remove-a-tag}

- Haga clic en el texto de una etiqueta para sustituirla. La etiqueta se quita y el cuadro se abre de nuevo con el mismo color.
- Haga clic en la **x** de una etiqueta para quitarla.

## Reglas y comportamiento {#rules-and-behaviour}

- La lista ofrece las etiquetas activas definidas para el tipo del documento.
- Una etiqueta que ya está en el documento no se vuelve a ofrecer.
- No se puede escribir una etiqueta nueva en el cuadro. Un administrador la crea primero.
- El color pertenece a la etiqueta en ese documento. La misma etiqueta puede tener otro color en otro documento.

## Configuración {#configuration}

Las etiquetas se crean en **Mantenimiento**, en **Tags**. Cada etiqueta tiene un **Nombre**, el tipo de **Documento** al que se aplica y un interruptor **Activo**. Desactive **Activo** para dejar de ofrecer una etiqueta.

Gestionar la lista requiere los roles de etiquetas: `TagNavigate` y `TagRead` para verla, `TagCreate` para añadir una etiqueta y `TagWrite` para cambiarla.

## Artículos relacionados {#related-articles}

- [Uso del Feed](/docs/product/files-and-collaboration/using-feed)
- [Maintenance](/docs/administration/maintenance)
