---
id: box
title: Box
description: "Box es donde están los archivos de la organización, con sus propios controles de uso compartido, permisos, versiones y cumplimiento."
sidebar_label: Box
---

### Descripción {#description}

Box es donde están los archivos de la organización, con sus propios controles de uso compartido, permisos, versiones y cumplimiento. Skills Workflow es donde se gestiona el trabajo al que pertenecen esos archivos.

La integración permite no renunciar a ninguno de los dos. Los archivos se quedan en Box, gobernados por la seguridad de Box y accesibles para todos los que ya trabajan allí, mientras que las personas que entregan el trabajo los suben, los previsualizan y los encuentran desde dentro del job en Skills Workflow, sin cambiar de herramienta ni buscar la carpeta correcta.

Dos cosas lo hacen posible:

- **La estructura de carpetas se construye sola.** Crear un cliente, un proyecto o un job en Skills Workflow crea la carpeta correspondiente en Box, anidada correctamente, siguiendo la plantilla propia de la agencia. Nadie crea carpetas a mano y nadie tiene que recordar la convención de nombres.
- **A los archivos se accede como la persona, no como el sistema.** Las subidas y las previsualizaciones se ejecutan con los permisos de Box del propio usuario, por lo que lo que alguien puede ver en Skills Workflow es exactamente lo que tiene derecho a ver en Box.

El resultado es que el archivo está en un solo lugar, una sola vez, con un solo conjunto de permisos, y se puede acceder a él desde el job sin que nadie mantenga un árbol de carpetas paralelo.

---

### Qué Ve el Usuario {#what-the-user-sees}

- **Las carpetas aparecen automáticamente** a medida que se crean clientes, proyectos y jobs, siguiendo la jerarquía Cliente → Proyecto → Job → la plantilla de carpetas de job de la agencia.
- **Los archivos se suben desde dentro de Skills Workflow**, directamente a la carpeta de Box asociada.
- **Los archivos se previsualizan en el mismo lugar**, sin descargarlos ni abrir Box.
- Se pueden hacer **comentarios y anotaciones** sobre el archivo, cuando está activado.
- **Los enlaces compartidos se mantienen coherentes** entre los dos sistemas.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Una cuenta de Box y una Box App personalizada**, configurada como se describe más abajo, con el client id y el secret guardados en Skills Workflow.
- **Una plantilla de carpetas de job** que defina las carpetas que debe recibir cada nuevo job.
- **Direcciones de correo electrónico coincidentes** entre Skills Workflow y Box, ya que así es como se identifica a un usuario para actuar con sus propios permisos.

---

### A Tener en Cuenta {#good-to-know}

- **Los permisos vienen de Box.** Skills Workflow no concede acceso a los archivos; un usuario ve lo que permite su cuenta de Box.
- **Cada registro guarda la referencia de su carpeta de Box**, que es lo que enlaza los dos; consulte el campo *Box Folder* más abajo.
- **La creación de carpetas de cliente está actualmente desactivada** en esta configuración; las carpetas de proyecto y de job no se ven afectadas. Consulte la referencia de la exportación al final de esta página.

---

## 1. Visión General {#1-overview}
La **integración con Box** permite la gestión automática de carpetas y archivos directamente desde la plataforma Skills Workflow, manteniendo una jerarquía sincronizada de clientes, proyectos y jobs con el entorno de Box de la organización.  
El objetivo es centralizar la gestión de documentos y archivos dentro de Skills Workflow conservando las funciones de colaboración y seguridad de Box.

<!-- image: general integration diagram -->

---

## 2. Autenticación {#2-authentication}
La integración usa el flujo **OAuth2 Client Credentials** configurado en una **Box App** personalizada.

**Configuración necesaria en la Box App:**
- Active las siguientes opciones:
  - “Allow as-user header”
  - “Generate user access token”

**Claves y tokens:**
- El `Client ID` y el `Client Secret` se obtienen de la Box App y se configuran en los **System Parameters** de Skills Workflow.
- Los tokens de acceso se generan mediante un **automation workflow** en Skills Workflow.
  - Los tokens de aplicación se usan para crear carpetas globales.
  - Los tokens de usuario se usan para subir archivos y acceder a ellos según los permisos del usuario.
- El backend gestiona automáticamente el **refresh token** mediante un automation workflow.

<!-- image: Box app configuration with enabled options -->

---

## 3. Flujos Admitidos {#3-supported-flows}
- Creación automática de carpetas basada en la estructura de Skills:
- Cliente > Proyecto > Job > Plantilla de carpetas de job (las plantillas de carpetas de job se definen en los System Parameters.)
- Las subidas de archivos se realizan directamente en Skills mediante el **widget de Box** integrado, respetando la carpeta de Box asociada.
- Previsualización de archivos directamente dentro de Skills.
- Sincronización de los enlaces compartidos entre Box y Skills.
- Creación automática de carpetas cuando se crean nuevos objetos (Clientes, Proyectos, Jobs) en Skills.

<!-- image: folder structure example (Skills > Box) -->

---

## 4. Configuración de Carpetas (User Field) {#4-folder-configuration-user-field}
Cada **Job** o **Document** incluye un *User Field* llamado `Box Folder` que guarda el **Box Folder ID**.  
El cargador de Box usa este ID para asociar los archivos subidos a la carpeta correcta.

<!-- image: example of user field "Box Folder" -->

---

## 5. Webhooks {#5-webhooks}
Los webhooks se configuran dentro de **Skills Workflow** para disparar la **creación de carpetas en Box** cuando se crean documentos o jobs.  
Estos webhooks son internos de Skills Workflow y se conectan directamente a los automation workflows responsables de la gestión de carpetas.

<!-- image: webhook configuration example -->

---

## 6. Automation Workflows {#6-automation-workflows}
Los **automation workflows** pueden crear y asociar carpetas de Box automáticamente.

**Ejemplo:**
- **Disparador:** `Job Created`
- **Acciones:**
1. `Create Box Folder`
2. Actualizar el user field `Box Folder` en el Job.

Esto garantiza que cada nuevo job quede asociado de inmediato a su carpeta de Box correspondiente, siguiendo la jerarquía definida.

<!-- image: automation workflow example -->

---

## 7. Configuración de Skills Workflow {#7-skills-workflow-configuration}

### Activación Global {#global-activation}
Vaya a:  
`Maintenance > Configurations > System > Preview > Box Integration`  
Active la opción: **Enabled**

### Opciones Adicionales {#additional-options}
- Active **Box Annotations** para permitir comentar directamente en Box.  
- Defina los **niveles de acceso** a los archivos según los roles de usuario.  
- A nivel de documento:  
`Document > Configurations > FileSystem > Enable Box`

### Correspondencia de Usuarios {#user-mapping}
- La correspondencia de usuarios se basa en la **dirección de correo electrónico** del perfil del usuario en Skills.  
- El mismo correo electrónico debe existir en Box.  
- El Box App User debe tener acceso a estos usuarios para obtener su **Box User ID** y realizar operaciones con archivos con sus permisos.

<!-- image: configuration screen showing Enable Box and user mapping -->

---

## 8. Errores Comunes y Depuración {#8-common-errors-and-debugging}

| Problema | Causa Probable | Solución |
|--------|----------------|-----------|
| “BoxNoFolderConfigured” | Falta el valor del campo *Box Folder* | Verifique si el automation workflow creó la carpeta correctamente |
| Token caducado | Sesión caducada o error del refresh token | Inicie una nueva autenticación OAuth2 |
| La subida no se ve en Box | Falló la automatización de creación de carpetas | Revise los registros del automation workflow |
| El usuario no puede acceder al archivo | Correspondencia de correo electrónico incorrecta | Confirme que el correo electrónico del usuario en Box coincide con el del perfil de Skills |
| El webhook no se dispara | Configuración incorrecta | Revise la configuración del webhook o del disparador de la automatización |

<!-- image: example of automation or integration log output -->

---

## 9. Referencia de la Exportación del Marketplace {#9-marketplace-export-reference}

### Componentes {#components}

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| Box - Create client folder | Webhook | 1 | Activo | Se dispara al crearse un Commercial Client |
| Box - Create client folder | Automatización | 2 | **Desactivada** (`active: false` en la exportación) | Crearía la carpeta de Box del cliente; actualmente está apagada |
| Box - Create job folder | Webhook | 1 | Activo | Se dispara al crearse un Deliverable (job) |
| Box - Create job folder | Automatización | 3 | Activa | Crea la carpeta de Box del job |
| Box - Create project folder | Webhook | 1 | Activo | Se dispara al crearse un Project |
| Box - Create project folder | Automatización | 4 | Activa | Crea la carpeta de Box del proyecto |
| Box - Get access token | Automatización | 5 | Activa | Auxiliar compartido: obtiene un token de acceso de Box de empresa (de la aplicación) o por usuario |
| Box - Ziflow - Create temporary shared link | Automatización | 1 | Activa | Crea enlaces compartidos temporales de Box para una lista de archivos, para su uso por [Ziflow](../ziflow) |
| Box | Parámetro de Sistema | 1 | Activo | Credenciales de la aplicación de Box (Developer Token, Client Id/Secret, Box Subject Id/Type, Grant Type, Root Folder) |
| Box | Workspace | 1 (Job) / 2 (Project) / 2 (Commercial Client) | Activo | El panel de Box integrado que se muestra en los registros de Job, Project y Commercial Client |
| GetParentBoxFolderId | Consulta | 1 | Activa | Busca el id de la carpeta superior de un Deliverable, para anidar la carpeta de un job dentro de la de su proyecto |

Origen: `[Box] [Integrations] Box - Create client folder v1 (Webhook) {Active}.json`, `[Box] [Integrations] Box - Create client folder v2 (Automation) {Active}.json`, `[Box] [Integrations] Box - Create job folder v1 (Webhook) {Active}.json`, `[Box] [Integrations] Box - Create job folder v3 (Automation) {Active}.json`, `[Box] [Integrations] Box - Create project folder v1 (Webhook) {Active}.json`, `[Box] [Integrations] Box - Create project folder v4 (Automation) {Active}.json` (exportado 3 veces, con el mismo contenido), `[Box] [Integrations] Box - Get access token v5 (Automation) {Active}.json`, `[Box] [Integrations] Box - Ziflow - Create temporary shared link v1 (Automation) {Active}.json`, `[Box] [Integrations] Box v1 (System Parameter) {Active}.json`, `[Box] [Integrations] Box v1 (Workspace) {Active}.json`, `[Box] [Integrations] Box v2 (Workspace) {Active}.json` (variantes de job, proyecto y cliente), `[Box] [Integrations] GetParentBoxFolderId v1 (Query) {Active}.json`.

:::caution La creación de carpetas de cliente está desactivada
A diferencia de las automatizaciones de carpetas de job y de proyecto, `Box - Create client folder` (v2) se exporta con `"active": false`: su webhook sigue Activo y se disparará, pero la automatización a la que llama no creará ninguna carpeta. Tal como se exportó, los nuevos clientes no reciben una carpeta de Box automática; solo los proyectos y los jobs.
:::

### Cómo Funciona {#how-it-works}

- Cada una de las tres automatizaciones "Create ... folder" llama a `Box - Get access token` (mediante `ExecuteIntegrationWorkflow`) para obtener un token a nivel de aplicación, después a `POST https://api.box.com/2.0/folders` para crear la carpeta (las carpetas de job buscan el id de la carpeta de su proyecto superior mediante `GetParentBoxFolderId` para anidarse correctamente) y escribe el id de la nueva carpeta en el campo personalizado `Box Folder` del registro (`PUT /api/v3/documentUserFieldValues`).
- `Box - Get access token` intercambia las credenciales de la aplicación del Parámetro de Sistema `Box` por un token de acceso de empresa (`POST https://api.box.com/oauth2/token`, con el `grant_type` del parámetro). Si quien llama pasa una cabecera `x-userid`, busca además el correo electrónico de ese usuario de Skills Workflow y resuelve el usuario de Box correspondiente (`GET https://api.box.com/2.0/users?filter_term=`), para las operaciones que deben ejecutarse como esa persona y no como la aplicación.
- `Box - Ziflow - Create temporary shared link` obtiene un token de acceso de la misma forma y después recorre una lista de archivos y crea un enlace compartido temporal para cada uno (`PUT https://api.box.com/2.0/files/{id}?fields=shared_link`); esto es lo que lleva las previsualizaciones de archivos de Box a las pruebas de [Ziflow](../ziflow).

### Configuración {#configuration}

- Parámetro de Sistema **`Box`**: `DeveloperAccessToken`, `ClientId`, `ClientSecret`, `BoxSubjectId`, `BoxSubjectType`, `GrantType`, `RootFolder`. Los valores están ocultos en la exportación.
- Campo personalizado **`Box Folder`** en Job/Project/Commercial Client: guarda el id de la carpeta de Box.

### Preguntas Abiertas {#open-questions}

- A partir de la exportación no se puede determinar si es intencionado que la creación automática de carpetas de cliente esté desactivada (por ejemplo, porque las carpetas de cliente se crean de otra forma) o si es un descuido.
