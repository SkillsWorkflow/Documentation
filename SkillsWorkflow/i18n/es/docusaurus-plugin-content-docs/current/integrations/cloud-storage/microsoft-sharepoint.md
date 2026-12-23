---
id: microsoft-sharepoint
title: Microsoft Sharepoint
description: "Skills Workflow se integra con Sharepoint."
sidebar_label: Microsoft Sharepoint
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Skills Workflow se integra con Sharepoint.

La integración le permite:

- Crear automáticamente y organizar una estructura de archivos en SharePoint
- Acceder a las carpetas y los archivos disponibles en SharePoint
- Dar a su equipo un acceso rápido y fácil a los archivos de Sharepoint
- Compartir en los comentarios el enlace directo a los archivos de Sharepoint

<Tabs
groupId="actions"
defaultValue="process"
values={[
{label: 'Proceso', value: 'process'},
{label: 'Configuración', value: 'configuration'},
]
}>

<TabItem value="process">

<h4>Archivos</h4>

Cuando se sube un archivo a SharePoint, queda disponible automáticamente en Skills Workflow.

- Puede compartir su archivo entrando en su documento y seleccionándolo fácilmente
- Estará disponible para añadirlo a la descripción del documento
- O para publicarlo en el feed del documento
  Cuando se sube un archivo en un comentario desde el Disco Duro:

- El archivo se sube a SharePoint
- Se crea un enlace y se publica en el comentario
- También habrá una miniatura disponible en el comentario

---

<h4>Correspondencias</h4>

La integración con Sharepoint requiere correspondencias entre:

- Cliente y Sitio de Sharepoint
- Proyecto y Subsitio de Sharepoint
- Etiqueta del archivo y Categoría

<figure>

![img-box-shadow](/img/integrations/microsoftsharepoint1.png)

<figcaption>Correspondencia del cliente con el Sitio de Sharepoint</figcaption>
</figure>

<figure>

![img-box-shadow](/img/integrations/microsoftsharepoint2.png)

<figcaption>Correspondencia del Proyecto con el Subsitio de Sharepoint</figcaption>
</figure>

---

<h4>Archivos</h4>

Cuando se sube un archivo en Skills Workflow, estará disponible en el Subsitio de Sharepoint correspondiente.

<figure>

![img-box-shadow](/img/integrations/microsoftsharepoint3.png)

<figcaption>Publicación del enlace del archivo en el feed del Proyecto</figcaption>
</figure>

<figure>

![img-box-shadow](/img/integrations/microsoftsharepoint4.png)

<figcaption>Imagen subida al Subsitio de Sharepoint</figcaption>
</figure>

Cada vez que se crea un documento en Skills Workflow, se crea una carpeta dentro de la carpeta de su documento superior. La estructura de las carpetas en Skills Workflow es:

- Root
  - Client (Sitio de Sharepoint)
  - Project (Subsitio de Sharepoint)

<figure>

![img-box-shadow](/img/integrations/microsoftsharepoint5.png)

<figcaption>La estructura de archivos se crea automáticamente</figcaption>
</figure>

<figure>

![img-box-shadow](/img/integrations/microsoftsharepoint6.png)

<figcaption>Acceso a Sharepoint/One Drive</figcaption>
</figure>

---

<h4>Sincronización</h4>

La sincronización la realiza un proceso en segundo plano. Cada vez que se crea un documento o se cambia el nombre de su carpeta en Skills Workflow, el proceso lo replica en Sharepoint.

- El proceso de sincronización va de Skills Workflow a Sharepoint
- Skills Workflow tiene una referencia del ID de los archivos y las carpetas en SharePoint
- Los usuarios verán la misma estructura de archivos (a partir de la raíz) en ambos sistemas

</TabItem>

<TabItem value="configuration">

<h4>Autenticación</h4>

La integración con SharePoint requiere:

- Un registro de aplicación en Azure Active Directory
  - Application (client) ID
  - Directory (tenant) ID
  - Client secret
- Permiso de API para Sharepoint
  Consulte a continuación, paso a paso, cómo configurar una App:

1. Acceda a Azure AD y cree una nueva App con los siguientes datos

<figure>

![img-box-shadow](/img/integrations/msharepoint1.jpg)

<figcaption> Registrar la App SharePoint Skills Workflow</figcaption>
</figure>

2. Cree el client secret

<figure>

![img-box-shadow](/img/integrations/msharepoint2.png)

<figcaption>Creación del Client secret para la App SharePoint Skills Workflow</figcaption>
</figure>

3. Añada a la App el permiso de API para gestionar su SharePoint

<figure>

![img-box-shadow](/img/integrations/msharepoint3.jpg)

<figcaption>Añadir el permiso de API para SharePoint</figcaption>
</figure>

<figure>

![img-box-shadow](/img/integrations/msharepoint4.png)

<figcaption>Seleccione los permisos que tendrá la App al gestionar los datos</figcaption>
</figure>
</TabItem>
</Tabs>
