---
id: notes
title: Notas
description: "Escriba un cuaderno compartido en un documento en la pestaña Notas y mantenga un cuaderno personal en Mis notas."
sidebar_label: Notas
sidebar_position: 5
---

Las Notas son un cuaderno en un documento. La pestaña **Notas** reúne bloques de texto que el equipo escribe y edita en conjunto, y **Mis notas**, en el menú de usuario, es un cuaderno personal que solo usted puede abrir.

## Disponibilidad

Las Notas están desactivadas hasta que un administrador active **Enable document notes**. Consulte [Configuración](#configuración).

Con las Notas activadas, la pestaña **Notas** aparece en todos los tipos de documento que tienen la pestaña **Archivos**: proyectos, jobs, clientes, contratos, solicitudes, licitaciones, presupuestos, gastos, partidas de gasto, órdenes de compra, facturas, facturas de proveedor, notas de proveedor, notas de crédito de cliente, budgets, tablas de precios y rate cards.

Puede leer la nota de un documento cuando puede abrir el documento. Puede escribir en ella cuando puede editar el documento. En caso contrario, la nota es de solo lectura.

<figure>

![img-box-shadow](/img/notes/notes-tab-show-to-client.png)
<figcaption>La pestaña Notas de una solicitud, con el icono Mostrar al cliente en el encabezado.</figcaption>

</figure>

## Escribir en una nota

Una nota es una lista de bloques. Cada bloque es de uno de estos tipos: **Texto**, **Encabezado**, **Lista con viñetas**, **Lista numerada**, **Lista de verificación**, **Cita** o **Código**.

1. Seleccione **Añadir bloque** debajo del último bloque. Se abre un bloque de texto nuevo para editar.
2. Escriba el texto. Los bloques de texto, cita, encabezado y lista tienen una barra de herramientas con negrita, cursiva y enlace. Los encabezados tienen tres niveles.
3. Seleccione **Guardar**, o **Cancelar** para descartar lo que escribió.

Para cambiar un bloque, selecciónelo. Solo un bloque está abierto para editar a la vez. Si abre otro bloque mientras el actual tiene cambios sin guardar, se le pregunta si quiere descartarlos.

En una lista de verificación, marque o desmarque un elemento directamente en la nota, sin abrir el bloque. Al editar una lista de verificación, **Enter** añade un elemento nuevo.

Puede mencionar a compañeros en un bloque. Un compañero mencionado en la nota de un documento recibe una notificación.

La imagen a la derecha de cada bloque muestra quién lo cambió por última vez. Pase el ratón por encima para ver la fecha y la hora.

### Cambiar, mover o borrar un bloque

Pase el ratón por encima de un bloque y seleccione el icono de su izquierda para abrir el menú del bloque:

- **Convertir en** cambia el bloque a otro tipo y mantiene su texto.
- **Subir** y **Bajar** mueven el bloque una posición.
- **Borrar** elimina el bloque después de que lo confirme.

También puede arrastrar un bloque por el mismo icono a otro lugar de la nota.

## Mostrar una nota al cliente

La nota de un documento es interna. Los usuarios de cliente no ven la pestaña **Notas**.

Para compartirla, seleccione **Mostrar al cliente** en el encabezado del documento. Los usuarios de cliente pueden entonces leer la nota, pero no cambiarla. Seleccione **Ocultar al cliente** para volver a hacerla interna.

**Mostrar al cliente** está disponible cuando la nota tiene su primer bloque. Un usuario de cliente mencionado en una nota interna no recibe notificación.

## Abrir el archivo de la nota

Cada nota se guarda como un archivo Markdown, `index.md`, en una carpeta **Notes** en los archivos del documento. Seleccione **Abrir archivo** en el encabezado para descargarlo.

En la pestaña **Archivos**, la carpeta **Notes** es de solo lectura. Cambie la nota en la pestaña **Notas**. Los usuarios de cliente nunca ven la carpeta en la pestaña **Archivos**.

## Cuando otra persona cambió el bloque

Cuando guarda un bloque que un compañero cambió mientras usted lo editaba, el guardado se rechaza. El bloque muestra primero la versión del compañero, con su nombre, y su texto debajo.

<figure>

![img-box-shadow](/img/notes/notes-block-changed-by-someone-else.png)
<figcaption>Un bloque cambiado por un compañero durante la edición, con Guardar encima.</figcaption>

</figure>

Seleccione **Guardar encima** para reemplazar la versión del compañero por la suya, o **Cancelar** para mantener la del compañero.

Si un compañero eliminó un bloque en el que usted trabajaba, o cambió un bloque antes de que su marca o eliminación llegara a él, un mensaje se lo indica y la nota se recarga.

## Mis notas

**Mis notas** está en el menú de usuario. Es un cuaderno de bloques como el de un documento, y le pertenece solo a usted.

<figure>

![img-box-shadow](/img/notes/my-notes-user-menu.png)
<figcaption>Mis notas en el menú de usuario.</figcaption>

</figure>

- Nadie más puede abrir sus notas, tampoco los administradores.
- No se pueden mostrar a clientes.
- Las menciones en Mis notas no envían notificaciones.
- Los usuarios de cliente no tienen Mis notas.

## Importar sus notas antiguas

Con las Notas activadas, **Mis notas** ocupa el lugar de la antigua entrada **Notes** del menú. Si escribió en las notas antiguas, aparecen dos opciones en Mis notas:

- El icono **Notas antiguas** del encabezado abre las notas antiguas, tal como estaban.
- **Importar mis notas antiguas** copia el texto antiguo en bloques. Está disponible mientras Mis notas esté vacía.

<figure>

![img-box-shadow](/img/notes/my-notes-import-old-notes.png)
<figcaption>Importar mis notas antiguas, en Mis notas vacía.</figcaption>

</figure>

La importación mantiene párrafos, encabezados, listas, listas de verificación, citas y código. Una tabla se convierte en una línea por fila, con las celdas separadas por una barra. Las imágenes no se importan, y un mensaje avisa cuando alguna quedó fuera. Las notas antiguas no cambian.

<figure>

![img-box-shadow](/img/notes/my-notes-imported-old-notes.png)
<figcaption>Mis notas después de la importación. La tabla se convirtió en una línea por fila.</figcaption>

</figure>

## Configuración

Las Notas están desactivadas por defecto. Para activarlas:

1. Vaya a **Maintenance → Configuration** y abra la pestaña **System**.
2. En **System configuration**, abra **Preview** y seleccione **Enable document notes**.
3. Active el ajuste y guarde la configuración.

<figure>

![img-box-shadow](/img/notes/enable-document-notes.png)
<figcaption>Enable document notes en Preview, en System configuration.</figcaption>

</figure>

El ajuste se aplica a todo el tenant. Desactivado, la pestaña **Notas** y **Mis notas** quedan ocultas, y las notas ya escritas permanecen en los archivos de los documentos.

## Artículos relacionados

- [Uso del Feed](/docs/product/files-and-collaboration/using-feed)
- [Archivos](/docs/product/files-and-collaboration/files)
- [Roles y Perfiles](/docs/administration/system-roles-profiles)
