---
id: swivle
title: 'Swivle'
description: "Swivle es el sistema de gestión de recursos digitales de la agencia: la biblioteca de los recursos creativos aprobados, con sus metadatos."
sidebar_label: Swivle
---

### Descripción {#description}

Swivle es el sistema de gestión de recursos digitales (Digital Asset Management) de la agencia: la biblioteca donde viven los recursos creativos aprobados, con los metadatos que permiten encontrarlos. Skills Workflow es donde se solicita y se entrega el trabajo que usa esos recursos.

Esta integración lleva la biblioteca **dentro del Request**. No es una sincronización en segundo plano, sino una pantalla de trabajo: quien abre o atiende una solicitud busca en Swivle, filtra, elige los recursos que necesita y los añade al Request como líneas, sin salir de Skills Workflow y sin descargar ni volver a subir nada.

El valor está en que el recurso nunca tiene que copiarse para usarse. La biblioteca sigue siendo la única fuente del recurso y de sus metadatos; Skills Workflow lo referencia. Eso significa que no hay una segunda copia que se quede desactualizada, ni ambigüedad sobre qué versión se usó, ni cambios de contexto para la persona que hace el trabajo.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

La Content Library es un **panel interactivo dentro del Request**: se ejecuta cuando alguien abre el Request, no según una programación.

Cuando se busca o se filtra, Skills Workflow consulta Swivle en directo y presenta los resultados. Los recursos seleccionados se escriben de vuelta como líneas del Request a través de la API propia de Skills Workflow. No se copia nada en Skills Workflow más allá de la referencia y de los metadatos necesarios para mostrarla.

---

### Qué Ve el Usuario {#what-the-user-sees}

- **Buscar** en la biblioteca por texto libre y acotar los resultados con filtros tomados de los metadatos propios de Swivle, incluidos el mercado y el idioma.
- **Explorar** los resultados en mosaico o en lista, ordenarlos y pasar sus páginas.
- **Inspeccionar** los detalles de cada recurso: tipo de recurso, nombre y formato del archivo, fecha de creación, dimensiones, resolución, orientación, punto de contacto, canal, estado, minorista, marca y referencia, además de quién lo importó y quién lo modificó por última vez.
- **Reunir** recursos en un carrito y después añadir el contenido del carrito al Request como líneas.

Los archivos de apoyo están ocultos por defecto, por lo que los resultados muestran los recursos que las personas realmente buscan y no todos los archivos que hay detrás de ellos.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Una cuenta de Swivle con acceso a la API** y la conexión configurada en Skills Workflow.
- **Un acuerdo sobre qué campos de metadatos de Swivle** deben mostrarse como columnas y ofrecerse como filtros.

---

### A Tener en Cuenta {#good-to-know}

- **Es una pantalla, no una sincronización.** No se importa ningún recurso a Skills Workflow en segundo plano; la biblioteca se consulta en directo cuando alguien la usa.
- **Añadir un recurso crea una línea del Request**, que es lo que lleva la referencia al trabajo.
- **La biblioteca es la fuente de verdad del recurso.** Los metadatos que se muestran en Skills Workflow reflejan lo que hay en Swivle en ese momento.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| Content Library | Workspace | 3 | Activo | Panel de dashboard integrado en un Request: busca y explora los recursos de Swivle y los añade como líneas del request |

Origen: `[Swivle] [Integrations] Content Library v3 (Workspace) {Active}.json`.

#### Cómo Funciona {#how-it-works}

El Workspace es un dashboard de 12 componentes de interfaz (cuadro de búsqueda, filtros, vistas de mosaico y de lista, carrito, ordenación, paginación, etc.) vinculado a una `DataSourceConfiguration` con cinco fuentes de datos:

- **`assets`**: la propia búsqueda en el DAM. Su fuente de datos `main` es JavaScript en línea que llama a `SW.executeAPI('POST', 'integration-workflows/7f03ffb3-8a37-45b4-951a-f8369e98ad50/execute', ...)`, pasando la búsqueda de texto libre, la paginación y los filtros elegidos, y convierte los metadatos brutos de los recursos del DAM (campos como `cf_assetType`, `filename`, `dimension`, `cf_touchPoint`, `cf_channels`, `status`, `cf_retailers`, `cf_brand`, `thumbnailUrl`, `previewUrl`, `originalUrl`) en las columnas de la cuadrícula.
- **`filters`**: rellena la lista de filtros mediante una segunda automatización, `integration-workflows/24737319-db17-4145-b9db-a01013f1e5fa/execute` (llamada con el cuerpo `"GetFilters"`).
- **`request-items`**: SQL sobre la base de datos propia de Skills Workflow (`RequestItem` / `RequestItem_Userfields`) para mostrar lo que ya se ha añadido al Request actual, incluidos los campos `Zonza 4 ID`, `Zonza 5 ID` y `Zonza Reference`.
- **`markets`** / **`languages`**: búsquedas SQL directas (tablas `Market`, `Idiom`).
- Añadir y quitar elementos del carrito llama directamente a la API propia de Skills Workflow: `POST v3/request-items` para añadir, `DELETE v3/request-items` (en bloque o de uno en uno) para quitar.

#### Puntos de Contacto con el Sistema Externo {#external-system-contact-points}

- Dos **automatizaciones integration-workflow** de Skills Workflow (ids `7f03ffb3-8a37-45b4-951a-f8369e98ad50` para la búsqueda de recursos y `24737319-db17-4145-b9db-a01013f1e5fa` para los filtros) son el puente real con Swivle. **Ninguna de las dos está incluida en esta exportación**: este archivo de Workspace solo muestra que el dashboard las llama por id; a partir de la exportación no se puede determinar cómo se autentican en Swivle ni cómo construyen la solicitud.
- API propia de Skills Workflow: `POST /v3/request-items`, `DELETE /v3/request-items`.

#### Configuración {#configuration}

- No se puede determinar a partir de la exportación: el endpoint del DAM, las credenciales y la correspondencia de campos de los recursos están dentro de las dos automatizaciones referenciadas, que no forman parte de esta exportación.

#### Preguntas Abiertas {#open-questions}

- Las dos automatizaciones de las que depende el Workspace (`7f03ffb3-8a37-45b4-951a-f8369e98ad50`, `24737319-db17-4145-b9db-a01013f1e5fa`) no formaban parte de esta exportación, por lo que no se pueden determinar las llamadas reales a la API de Swivle, la autenticación ni la gestión de errores.
- **Este Workspace es funcionalmente idéntico al Workspace `Content Library` de [Sitecore](./sitecore)**: ambos llaman a los mismos dos ids de automatización anteriores. La versión de Sitecore llama además a una tercera automatización (`352a1423-6d00-4ac1-9045-ecf20d510763`).
