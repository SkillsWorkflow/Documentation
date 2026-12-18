---
id: branding
title: Marca
description: "Da a Skills Workflow la imagen de tu agencia en el workspace Ambiente: un tema de colores, logotipos, una imagen de fondo, un favicon y tus propios textos, guardados por dominio."
sidebar_label: Marca
---

La marca da a Skills Workflow la imagen de tu agencia. En el workspace **Ambiente** eliges un tema de colores, añades tus logotipos, un fondo para el inicio de sesión y un favicon, y cambias textos de la aplicación. La página de inicio de sesión y todas las pantallas de la aplicación abiertas en ese dominio muestran el resultado.

<figure>

![img-box-shadow](/img/administration/branding/login-page-branded.png)
<figcaption>La página de inicio de sesión con el tema Forest.</figcaption>

</figure>

## Requisitos previos

- Para abrir el workspace **Ambiente**, tu perfil necesita los roles **MaintenanceNavigate** y **EnvironmentNavigate**.
- Para ver la marca guardada necesitas **BrandingRead**. Para guardar la primera marca de un dominio necesitas **BrandingCreate** y, para cambiarla o borrarla, **BrandingWrite**.

Consulta [Roles and Profiles](/docs/administration/system-roles-profiles) para añadir roles a un perfil.

## Cómo funciona la marca

La marca se guarda por dominio. El campo **Dominio**, en la parte superior del workspace, lista las direcciones de tu tenant y se abre en la que estás usando. Todo lo que cambies se aplica solo al dominio seleccionado.

La página de inicio de sesión muestra la nueva marca la próxima vez que se abre. Los usuarios que ya han iniciado sesión la ven después de recargar la aplicación.

Un tenant puede tener todavía una marca guardada antes de que existiera la marca por dominio. Los dominios sin marca propia muestran esa, y el workspace **Ambiente** la abre para el dominio principal.

## Abrir el workspace Ambiente

1. Haz clic en tu avatar, en la esquina superior derecha, y selecciona **Mantenimiento**. Mantenimiento se abre en una nueva pestaña.
2. Escribe **Environment** en **Search all Maintenance entries**, o selecciona **System & integrations** en **Browse by area**.
3. Selecciona **Environment**.

<figure>

![img-box-shadow](/img/administration/branding/maintenance-search-environment.png)
<figcaption>Environment encontrado con Search all Maintenance entries.</figcaption>

</figure>

El workspace tiene el campo **Dominio** y dos paneles: **Marca**, con las pestañas **Colores**, **Imágenes** y **Móvil**, y **Traducciones**. El icono **Guardar** y el menú **⋮** están a la derecha del campo **Dominio**.

<figure>

![img-box-shadow](/img/administration/branding/environment-workspace.png)
<figcaption>El workspace Ambiente para el dominio demo-agency.skillsworkflow.com, todavía con el tema Skills Workflow.</figcaption>

</figure>

## Elegir un tema

1. Comprueba el **Dominio**.
2. En la pestaña **Colores**, selecciona un tema en **Tema**. El tema define los colores de la página de inicio de sesión y del área de escritorio, el menú y el fondo alrededor de tu trabajo.
3. Para usar el color del tema también en botones, pestañas y elementos destacados, selecciona **Also apply to the main color**.
4. Comprueba el resultado en **Preview**, que muestra la página de inicio de sesión y el área de escritorio una al lado de la otra.
5. Selecciona el icono **Guardar**.

Hay 13 temas: Cherry, Coral, Amber, Sand, Olive, Forest, Teal, Skills Workflow, Indigo, Lavender, Raspberry, Graphite y Midnight. Skills Workflow es el aspecto predeterminado.

Para partir del color de tu marca, selecciona **Personalizado** y elige el color. El tema se construye a partir de él. El color principal se oscurece cuando hace falta para seguir siendo legible sobre blanco.

<figure>

![img-box-shadow](/img/administration/branding/theme-gallery.png)
<figcaption>El tema Forest seleccionado, aplicado también al color principal, con la vista previa debajo.</figcaption>

</figure>

## Dar colores propios a la página de inicio de sesión o al área de escritorio

Debajo de la vista previa, **Página de inicio de sesión**, **Área de escritorio** y **Color principal** muestran lo que usa cada parte, por ejemplo **Same as theme: Forest**. Selecciona una para abrirla.

- En **Página de inicio de sesión** y **Área de escritorio**, selecciona otro tema solo para esa parte. El tema elegido en la galería lleva la marca **Main theme**, para volver a él.
- Abre **Colores avanzados** para definir colores uno a uno. En la página de inicio de sesión son **Fondo**, **Color principal de la caja**, **Fondo del cuadro** y **Cuadro con efecto esmerilado**. En el área de escritorio, **Fondo**, **Texto**, **Fondo al pasar el ratón** y **Texto al pasar el ratón**.
- **Color principal** define el color de los botones, las pestañas y los elementos destacados en toda la aplicación. Muestra **Automatic** mientras sigue el valor predeterminado.

Los colores vacíos se definen automáticamente. Deja un color vacío salvo que necesites un valor exacto.

<figure>

![img-box-shadow](/img/administration/branding/login-page-colors.png)
<figcaption>Página de inicio de sesión abierta, con sus temas y los Colores avanzados.</figcaption>

</figure>

Un consultor puede activar el parámetro de workspace **ShowAllColors** para añadir a **Colores avanzados** los colores poco usados: el texto del inicio de sesión, los botones y enlaces, la barra superior de la configuración y la barra de confirmación de los popups.

## Añadir logotipos, una imagen de fondo y un favicon

La pestaña **Imágenes** tiene cuatro imágenes. Cada una muestra una vista previa y el tamaño recomendado.

| Imagen | Dónde aparece | Tamaño recomendado |
|---|---|---|
| **Logotipo · Página de inicio de sesión** | En la caja de inicio de sesión | 800 × 200 |
| **Imagen de fondo · Página de inicio de sesión** | Detrás de la caja de inicio de sesión, sobre el color de fondo del tema | 1500 × 800 |
| **Logotipo · Área de escritorio** | Esquina superior izquierda de la aplicación | 100 × 100 |
| **Favicon** | Pestaña del navegador | PNG, ICO o SVG cuadrado |

Para cada imagen:

1. Pega un enlace en **URL de la imagen**, o selecciona **Subir** y elige un archivo de hasta 1 MB.
2. Comprueba la vista previa.
3. Para cambiar el tamaño o la posición, abre **Advanced style** y escribe CSS para la imagen.

Sin logotipo, aparece el logotipo de Skills Workflow en el color del tema.

**Subir** está disponible cuando el tenant usa el sistema de archivos v3. Si no, queda de solo lectura y pegas un enlace.

<figure>

![img-box-shadow](/img/administration/branding/images-tab.png)
<figcaption>La pestaña Imágenes. Sin logotipo, las vistas previas muestran el logotipo de Skills Workflow en el color Forest.</figcaption>

</figure>

La pestaña **Móvil** tiene el logotipo y la imagen de fondo de la página de inicio de sesión de la aplicación móvil, con los mismos campos **URL de la imagen**, **Subir** y **Advanced style**.

<figure>

![img-box-shadow](/img/administration/branding/mobile-tab.png)
<figcaption>La pestaña Móvil.</figcaption>

</figure>

## Cambiar textos con Traducciones

El panel **Traducciones** sustituye un texto de la aplicación por tus propias palabras, por idioma.

1. Selecciona **+** en **Traducciones**.
2. En **Idioma**, elige English, Español, Português (Brasil) o Português (Portugal).
3. En **Originales**, escribe el texto como lo conoce la aplicación. Para la mayoría de los textos es la redacción en inglés, tal como aparece en la versión inglesa de la aplicación.
4. En **Translation**, escribe el texto que se mostrará.
5. Selecciona **OK** y después el icono **Guardar**.

Los usuarios ven el nuevo texto en el idioma que elegiste. Añade una fila por idioma.

<figure>

![img-box-shadow](/img/administration/branding/translations-add.png)
<figcaption>Una traducción que cambia Maintenance por Administration en inglés.</figcaption>

</figure>

<figure>

![img-box-shadow](/img/administration/branding/user-menu-translation.png)
<figcaption>Después de guardar y recargar, el menú de usuario muestra Administration.</figcaption>

</figure>

## Guardar, exportar, importar y borrar una marca

Selecciona el icono **Guardar** para guardar colores, imágenes y traducciones a la vez. Si no hay ningún dominio seleccionado, se te pide que selecciones uno primero.

<figure>

![img-box-shadow](/img/administration/branding/more-menu.png)
<figcaption>El menú ⋮ junto al icono Guardar.</figcaption>

</figure>

El menú **⋮** tiene tres opciones:

- **Exportar** descarga la marca que está en el formulario, en un archivo llamado `<dominio> - Branding Configuration.json`.
- **Importación** rellena el formulario a partir de un archivo exportado. Revísalo y selecciona el icono **Guardar** para conservarlo. Un archivo que no sea una marca se rechaza con **Archivo de branding no válido.**
- **Borrar** elimina la marca del dominio seleccionado, después de que confirmes. El dominio vuelve al aspecto predeterminado, o a la marca antigua cuando el tenant tiene una.

Exportar e importar copian una marca de un dominio a otro, o de un tenant a otro.

## El resultado

Después de guardar, la página de inicio de sesión y la aplicación toman el tema, las imágenes y los textos del dominio.

<figure>

![img-box-shadow](/img/administration/branding/desktop-branded.png)
<figcaption>El área de escritorio con el tema Forest y el color principal aplicado.</figcaption>

</figure>

## Diseño clásico

En los tenants con el diseño clásico, el panel **Marca** no tiene galería de temas ni favicon. Muestra los **Colores avanzados** en las pestañas **Página de inicio de sesión**, **Barra superior**, **Barra lateral** y **Otros**, y las **Imágenes** en las pestañas **Web** y **Móvil**. Cada color se define uno a uno. Guardar, las traducciones, exportar e importar funcionan como se describe arriba.

## Artículos relacionados

- [Maintenance](/docs/administration/maintenance)
- [Roles and Profiles](/docs/administration/system-roles-profiles)
- [Estilo personalizado](/docs/administration/system/customstyle), para el color y el icono de un tipo de documento
- [SDK Branding](/docs/build-and-extend/sdk/branding), para leer o definir la marca desde código
