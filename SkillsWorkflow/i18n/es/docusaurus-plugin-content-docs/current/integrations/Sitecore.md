---
id: sitecore
title: 'Sitecore'
description: "Assets & Orders y Content Library son dos workspaces del Request para especificar pedidos publicitarios y añadir recursos aprobados como líneas de pedido."
sidebar_label: Sitecore
---

### Descripción {#description}

**Assets & Orders** y **Content Library** son dos workspaces de `Skills Workflow`.

No son un intercambio de datos en segundo plano: son dos pantallas de trabajo integradas en el propio Request, para equipos cuya tarea es colocar pedidos publicitarios en publicaciones y reutilizar recursos aprobados para hacerlo.

- **Assets & Orders** es donde se especifica un pedido publicitario: el tipo de pedido (impreso, vídeo, banner digital o recursos maestros), la publicación y la sección en las que se publica, y la especificación de producción exacta que exige esa sección: tamaño del anuncio, sangrado y márgenes de seguridad. También controla cuándo se puede enviar el briefing.
- **Content Library** es donde se encuentran los recursos para cumplir ese pedido: una biblioteca de los recursos aprobados de la organización, con búsqueda y filtros, que se recorre en cuadrícula o en lista, se reúne en un carrito y se añade al Request como líneas de pedido.

El valor está en que todo el pedido se especifica en un solo lugar. Tradicionalmente, la especificación está en la hoja de especificaciones de una publicación, los recursos están en un sistema de gestión de recursos digitales y el pedido está en un tercer sitio, por lo que producir un pedido implica tres herramientas y mucho copiar. Aquí la especificación, la selección de recursos y el pedido son la misma pantalla, y lo que se selecciona se convierte directamente en las líneas del propio Request.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

Los dos workspaces son **paneles interactivos dentro del Request**: se ejecutan cuando alguien abre el Request, no según una programación.

El panel **Assets & Orders** se alimenta por completo de los datos propios de Skills Workflow: publicaciones, secciones, especificaciones y las líneas del propio Request.

El panel **Content Library** se conecta a la biblioteca de recursos de la organización para buscar, obtener los filtros disponibles y resolver los usuarios. Los recursos seleccionados allí se escriben de vuelta como líneas del Request a través de la API propia de Skills Workflow.

---

### Qué Ve el Usuario {#what-the-user-sees}

**Assets & Orders**

- Elegir el tipo de pedido: Print, Video, Digital Banner, Master Assets, o verlos todos.
- Ver los datos de entrega de la publicación y la especificación de producción de la sección (tamaño del anuncio, alto y ancho del sangrado, alto y ancho de seguridad).
- Añadir pedidos al briefing y enviarlo.

El control **Submit** solo está habilitado cuando hay algo nuevo que enviar: compara cuándo se modificó el Request por última vez con cuándo cambió su estado por última vez, por lo que un briefing no se puede enviar dos veces sin que haya cambiado nada entre medias.

**Content Library**

- Buscar en la biblioteca de recursos por texto libre y acotar con filtros, incluidos el mercado y el idioma.
- Cambiar entre una vista de mosaico y una vista de lista, ordenar y pasar las páginas de resultados.
- Añadir recursos a un carrito y después añadir el contenido del carrito al Request como líneas de pedido.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Una conexión con la biblioteca de recursos de la organización**, configurada para que se pueda buscar en la biblioteca y listar sus filtros.
- **Publicaciones y secciones** registradas en Skills Workflow con sus especificaciones de producción, ya que la pantalla de pedidos las presenta.
- **Los tipos de pedido** que usa la agencia, asignados a las opciones del panel.

---

### A Tener en Cuenta {#good-to-know}

- **Son pantallas, no una sincronización.** No ocurre nada en segundo plano; los paneles actúan cuando alguien los usa.
- **Lo que se selecciona se convierte en líneas del Request.** Quitar un recurso del carrito elimina la línea correspondiente.
- **El control Submit es deliberadamente condicional**: si aparece deshabilitado, normalmente significa que no ha cambiado nada desde el último envío.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| Assets & Orders | Workspace | 43 | Activo | Panel de selección del tipo de pedido y de envío del briefing de un Request, basado por completo en la base de datos propia de Skills Workflow |
| Content Library | Workspace | 2 | Activo | Panel de búsqueda, exploración y carrito de recursos integrado en un Request |

Origen: `[Sitecore] [Integrations] Assets & Orders v43 (Workspace) {Active}.json`, `[Sitecore] [Integrations] Content Library v2 (Workspace) {Active}.json`.

#### Cómo Funciona {#how-it-works}

**Assets & Orders**: todas las fuentes de datos son SQL directo sobre las tablas propias de Skills Workflow, sin llamadas externas:
- `request-items` / `request-detail`: las líneas del Request y los detalles del pedido (idioma, mercado, tamaños, fechas), incluidos los campos personalizados `Zonza Reference` / `Zonza 5 ID`.
- `submit-button-status`: compara la última hora de modificación del Request/RequestDetail con el último `Post` de cambio de estado, para decidir si el botón Submit debe estar habilitado (hay cambios sin enviar desde el último envío).
- `publication-data` / `section-data`: los datos de entrega de la publicación y las especificaciones de la sección (tamaños de sangrado y de seguridad, tamaño del anuncio) que se usan para componer el pedido.
- `deliverable-userfields`: los valores de "Media Type" permitidos para un Deliverable.

**Content Library**: un dashboard de 12 componentes de interfaz (búsqueda, filtros, vistas de mosaico y de lista, carrito) cuyas fuentes de datos `assets`, `filters` y `users` son JavaScript en línea que llama por id a tres automatizaciones integration-workflow de Skills Workflow (ninguna incluida en esta exportación):
- `integration-workflows/7f03ffb3-8a37-45b4-951a-f8369e98ad50/execute`: búsqueda de recursos.
- `integration-workflows/24737319-db17-4145-b9db-a01013f1e5fa/execute`: lista de filtros.
- `integration-workflows/352a1423-6d00-4ac1-9045-ecf20d510763/execute`: lista de usuarios; su JavaScript llama `zonzaResult` a la variable de la respuesta.

Añadir y quitar líneas usa la API propia de Skills Workflow (`POST`/`DELETE v3/request-items`), el mismo patrón que la Content Library de [Swivle](./swivle).

#### Puntos de Contacto con el Sistema Externo {#external-system-contact-points}

- Tres automatizaciones integration-workflow de Skills Workflow (los ids anteriores) son el puente real con la biblioteca de recursos externa. **Ninguna está incluida en esta exportación.**
- API propia de Skills Workflow: `POST /v3/request-items`, `DELETE /v3/request-items`.

#### Configuración {#configuration}

- No se puede determinar a partir de la exportación: el endpoint, las credenciales y la correspondencia de campos de la biblioteca de recursos están dentro de las tres automatizaciones referenciadas, ninguna de las cuales forma parte de esta exportación.

#### Preguntas Abiertas {#open-questions}

- **Este Workspace es funcionalmente idéntico al Workspace `Content Library` de [Swivle](./swivle)**: ambos llaman a los mismos ids de automatización `7f03ffb3-8a37-45b4-951a-f8369e98ad50` y `24737319-db17-4145-b9db-a01013f1e5fa`, y esta versión llama además a `352a1423-6d00-4ac1-9045-ecf20d510763` para obtener una lista de usuarios.
- Nada en ninguno de los dos archivos exportados hace referencia al producto CMS Sitecore (ninguna URL del dominio `sitecore`, ninguna API ni ningún campo). Lo más probable es que "Sitecore" sea aquí el nombre de un cliente o de un tenant y no el producto CMS; no se puede determinar a partir de la exportación.
- Las tres automatizaciones integration-workflow que hacen el trabajo real no forman parte de esta exportación, por lo que no se pueden determinar su autenticación ni el sistema o los sistemas externos a los que llaman.
