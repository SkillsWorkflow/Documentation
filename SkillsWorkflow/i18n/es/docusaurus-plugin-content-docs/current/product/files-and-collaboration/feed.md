---
id: using-feed
title: Uso del Feed
description: "Use el Feed para consultar el contexto del documento, colaborar con el equipo y controlar lo que pueden ver los usuarios cliente."
sidebar_label: Uso del Feed
sidebar_position: 1
---

El Feed es el área de colaboración de un documento. Reúne en un único lugar el contexto del documento, los mensajes, la actividad del workflow, los archivos, las notificaciones y las conversaciones.

## Consultar el contexto del documento

<figure>

![img-box-shadow-feed](/img/university/feed/feed-document-context.png)
<figcaption>Contexto del documento en el Feed.</figcaption>

</figure>

En la parte superior del Feed puede consultar la descripción del documento y su información de apoyo antes de revisar la actividad que aparece debajo. Según el tipo y la configuración del documento, esta área también puede mostrar otros campos descriptivos y archivos adjuntos al documento.

Use esta información para comprender la solicitud o el brief antes de crear una publicación. El contexto del documento está separado de la cronología del Feed: actualice la descripción cuando cambie la información principal del documento y use las publicaciones para registrar la colaboración y las decisiones.

## Añadir una publicación o una acción de workflow

<figure>

![img-box-shadow-feed](/img/university/feed/feed-composer.png)
<figcaption>Compositor y acciones del Feed.</figcaption>

</figure>

Use el compositor situado debajo del contexto del documento para escribir un mensaje. También puede usar las acciones disponibles para añadir archivos, asignar o notificar a personas y avanzar el documento en su workflow.

Al publicar, el Feed registra la publicación junto con las acciones realizadas. Por ejemplo, una sola entrada del Feed puede incluir un mensaje, archivos, un cambio de etapa del workflow y personas notificadas o mencionadas. Las acciones disponibles dependen del documento, el workflow y sus permisos.

## Usar acciones del Feed

<figure>

![img-box-shadow-feed](/img/university/feed/feed-actions.jpeg)
<figcaption>Acciones disponibles debajo del compositor del Feed.</figcaption>

</figure>

Seleccione una acción debajo del compositor, complete la información solicitada y publique la entrada para registrar el cambio en el Feed. Las siguientes acciones estaban disponibles en la WebApp actual:

| Acción | Qué hace |
| --- | --- |
| **Move stage** | Selecciona una transición de workflow disponible y mueve el documento a su etapa de destino. Las transiciones mostradas dependen de la etapa actual y del workflow del documento. |
| **Items** | Crea un elemento desde el Feed. Introduzca su nombre, seleccione su tipo y establezca su fecha. Los tipos de elemento disponibles dependen de la configuración. |
| **Add file** | Adjunta un archivo a la publicación. También puede arrastrar un archivo al compositor. |
| **Add assignment** | Abre las asignaciones de equipo del documento, agrupadas por tipo de asignación. Use los controles disponibles para añadir, actualizar o eliminar una asignación. |
| **Change end date** | Cambia la fecha y hora de finalización del documento. |
| **Additional information** | Abre los campos adicionales configurados para el documento para que puedan completarse o actualizarse. Los campos varían según el tipo y la configuración del documento. |
| **Notifications** | Permite elegir un usuario al que notificar cuando se publique la entrada. |

:::caution
No use Notifications para incluir usuarios cliente en una conversación interna. Notificar o hacer `@mention` a un cliente puede hacer que una publicación sea visible para ese cliente.
:::

## Comprobar el estado de una persona antes de asignarla

<figure>

![img-box-shadow-feed](/img/university/feed/feed-avatar-status.png)
<figcaption>Indicador de estado y tarjeta de perfil en un avatar de Add assignment.</figcaption>

</figure>

Todos los avatares mostrados en **Add assignment**, y en el panel Team del documento, tienen un indicador de estado para online, offline o en permiso. Un usuario sin cliente de chat aparece como offline.

Pase el cursor sobre un avatar para abrir una tarjeta de perfil con el departamento de la persona, el responsable, el correo electrónico, la carga de trabajo y una línea de tiempo de permisos de 14 días. El permiso aprobado previsto para las próximas dos semanas aparece en esa línea de tiempo.

## Los usuarios desactivados siempre aparecen como inactivos

<figure>

![img-box-shadow-feed](/img/university/feed/feed-avatar-inactive.png)
<figcaption>Indicador de inactivo en la tarjeta de perfil de un usuario desactivado.</figcaption>

</figure>

El avatar de un usuario desactivado muestra el indicador de inactivo. Este indicador tiene prioridad sobre los estados online, offline y en permiso.

## Seguir la actividad y las conversaciones

<figure>

![img-box-shadow-feed](/img/university/feed/feed-activity-timeline.png)
<figcaption>Actividad y conversaciones en la cronología del Feed.</figcaption>

</figure>

La cronología muestra primero la actividad más reciente. Cada entrada puede incluir el autor, la fecha y hora de publicación, el mensaje, los archivos, la actividad del workflow y las personas notificadas o mencionadas. Use comentarios y respuestas en una publicación para mantener juntas la conversación y su contexto.

Use la búsqueda del Feed para encontrar actividad anterior cuando esté disponible en su workspace.

## Mencionar personas y equipos {#mention-people-and-teams}

Escriba `@` y al menos dos caracteres en una publicación o en una respuesta. La lista muestra los usuarios que coinciden, seguidos de los equipos del documento y **Todos los equipos**. Haga clic en una entrada o pulse Enter sobre la que está resaltada.

- Un usuario mencionado recibe la notificación cuando usted publica.
- Un equipo mencionado notifica a todas las personas asignadas a ese equipo en el documento. **Todos los equipos** notifica a todas las personas asignadas al documento.
- Un documento sin nadie asignado solo ofrece usuarios.
- La publicación indica las personas a las que notificó.

Un administrador puede cambiar los usuarios que ofrece la lista con una [consulta de menciones](/docs/administration/system/queryMentions).

## Reaccionar a una publicación o a una respuesta {#react-to-a-post-or-a-reply}

1. Pase el cursor sobre la publicación o la respuesta.
2. Haga clic en el icono de reacción. Su tooltip dice **Cómo se siente acerca de esto?**
3. Haga clic en una de las siete reacciones.

Las reacciones usadas aparecen debajo de la publicación, cada una con el número de personas que la eligieron. Pase el cursor sobre una para ver sus nombres. Para quitar su reacción, abra de nuevo la lista y haga clic en la reacción que eligió.

## Leer una versión anterior de la descripción {#read-an-earlier-version-of-the-description}

Una transición de workflow con la acción `CreateVersion` crea una nueva versión de un job, un presupuesto o una solicitud. A partir de la versión 2:

- Pase el cursor sobre el autor y la fecha, arriba a la derecha de la descripción. Aparecen dos flechas con el número de versión entre ellas. Haga clic en la flecha izquierda para leer la descripción de una versión anterior y en la derecha para volver.
- La descripción solo se puede editar mientras se muestra la última versión.
- Una publicación hecha en la versión 2 o posterior muestra ese número de versión junto a su autor y hora. El tooltip dice **Versión**.

## Visibilidad para usuarios cliente

<figure>

![img-box-shadow-feed](/img/university/feed/feed-client-visibility.png)
<figcaption>Publicaciones visibles para clientes y publicaciones internas.</figcaption>

</figure>

Un usuario se considera cliente cuando tiene activa la marca `IsClient`. La visibilidad de una conversación se define en la publicación principal mediante `IsVisibleToClient`; no se configura por separado en un comentario o una respuesta.

Cuando se crea una publicación, el sistema define automáticamente su visibilidad a partir del workflow: la configuración `IsVisibleToClient` de la etapa actual o de la etapa de destino determina si la publicación es visible para los clientes. Los comentarios y las respuestas de una publicación que no es visible para clientes son internos, porque el cliente no ve esa publicación principal en el Feed normal.

### Crear una conversación interna

Para mantener una conversación interna:

1. Confirme que el usuario externo está marcado como cliente (`IsClient`).
2. Cree la publicación mientras el documento esté en una etapa del workflow que no sea visible para los clientes.
3. Añada los comentarios y las respuestas a esa publicación.
4. No incluya clientes en las notificaciones ni haga `@mention` a clientes, ya que esto puede hacer que la publicación sea visible para el cliente.

## Buenas prácticas

- Consulte la descripción y la información de apoyo antes de publicar, para mantener la conversación alineada con el contexto del documento.
- Mantenga los mensajes, decisiones y seguimientos relacionados en la misma publicación y sus respuestas.
- Use una etapa del workflow que no sea visible para los clientes antes de iniciar una conversación interna.
- Valide una publicación como usuario interno: una publicación visible para los clientes muestra el indicador **Está visible al cliente**. Si el indicador no aparece, la publicación no es visible para los clientes.

## Limitaciones y aspectos a tener en cuenta

- Un cliente sigue viendo las publicaciones que ha creado. No use una publicación creada por un cliente para una conversación interna.
- Solo el autor de una publicación puede cambiar su visibilidad después de crearla, y solo si el autor no es un usuario cliente. Haga clic en **Editar** en la publicación, elija **Solo equipo interno** o **Cliente y equipo** en el selector situado junto al botón de guardar y haga clic en **Guardar**. Los demás usuarios no pueden cambiar la visibilidad de esa publicación.
- Los campos, las acciones y las opciones que se muestran en el Feed pueden variar según el tipo de documento, la configuración del workflow y los permisos del usuario.

## Artículos relacionados

- [Anotaciones](/docs/product/files-and-collaboration/annotations)
- [Cómo crear Jobs?](/docs/product/projects-and-jobs/create-jobs)
- [Etiquetas](/docs/product/files-and-collaboration/tags)
- [Listas de verificación](/docs/product/projects-and-jobs/checklists)
- [Recibir y gestionar notificaciones](/docs/product/notifications/receive-and-manage-notifications)
