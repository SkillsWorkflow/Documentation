---
id:  google-drive
title: Google Drive
description: "La integración le permite: --- Cuando se sube un archivo a Google Drive, queda disponible automáticamente en Skills Workflow."
sidebar_label: Google Drive
---

### Descripción {#description}

La integración le permite:

- Crear automáticamente y organizar una estructura de archivos en Google Drive
- Acceder a las carpetas y los archivos disponibles en Google Drive
- Dar a su equipo un acceso rápido y fácil a los archivos
- Compartir el enlace directo a los archivos

---

### Archivos {#files}

Cuando se sube un archivo a Google Drive, queda disponible automáticamente en Skills Workflow.

- Puede compartir su archivo entrando en su documento y seleccionándolo fácilmente
- Estará disponible para añadirlo a la descripción del documento
- O para publicarlo en el feed del documento

<figure>

![img-box-shadow](/img/integrations/box1.png)
<figcaption>Publicación del enlace del archivo en el feed del Proyecto</figcaption>
</figure>

---

### Carpetas {#folders}

No todas las carpetas se sincronizan entre los dos sistemas:
- Para abrir Google Drive, haga clic en el icono de la Nube

<figure>

![img-box-shadow](/img/integrations/box2.png)
<figcaption>Botón de la nube para abrir Google Drive</figcaption>
</figure>

- Hay una carpeta raíz configurada en Skills Workflow y en Google Drive

<figure>

![img-box-shadow](/img/integrations/box3.png)
<figcaption>Carpeta raíz en Google Drive</figcaption>
</figure>

- Los proyectos deben estar activos y marcados como "Deliverable" en la pestaña "Info"

<figure>

![img-box-shadow](/img/integrations/box4.png)
<figcaption>Marcar como Deliverable en la opción disponible en la pestaña "Info"</figcaption>
</figure>

- Los jobs deben estar activos y marcados como "Deliverable", y su elemento superior también
- Para crear automáticamente las Subcarpetas de la Plantilla, es necesario marcar las dos opciones en la pestaña Additional Information del Job

<figure>

![img-box-shadow](/img/integrations/google-drive-userfields.png)
<figcaption>Automatizar la creación de la carpeta del job en Google Drive</figcaption>
</figure>


El campo Google Drive Folder, disponible en la pestaña Additional Information de cada documento:
- Le permitirá asociarlo al nombre de una carpeta existente
- O cambiar el nombre de la carpeta correspondiente

Cada vez que se crea un documento en Skills Workflow, se crea una carpeta dentro de la carpeta de su documento superior. La estructura de las carpetas en Skills Workflow es:

- Root
    - Client
    -   Project
        -   Jobs
        -   Sub-Jobs template
    -   Estimate
    -   Expense
-   User
    
<figure>

![img-box-shadow](/img/integrations/box7.png)
<figcaption>La estructura de archivos se crea automáticamente</figcaption>
</figure>

Cuando se crea una carpeta en Skills Workflow, se crea automáticamente en Google Drive.

<figure>

![img-box-shadow](/img/integrations/google-drive-folder-structure.png)
<figcaption>Estructura de carpetas en Google Drive</figcaption>
</figure>

---

### Sincronización {#synching}
La sincronización la realiza un proceso en segundo plano. Cada vez que se crea un documento o se cambia el nombre de su carpeta en Skills Workflow, el proceso lo replica en Google Drive.

- El proceso de sincronización es bidireccional
- Skills Workflow tiene una referencia del ID de los archivos y las carpetas en Google Drive
- Los usuarios verán la misma estructura de archivos (a partir de la raíz) en ambos sistemas
