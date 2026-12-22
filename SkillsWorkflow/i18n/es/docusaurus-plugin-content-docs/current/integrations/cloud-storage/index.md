---
id: cloud-storage
title: Almacenamiento en la Nube
description: "Skills Workflow se integra con Box, Google Drive y Microsoft SharePoint para acceder, previsualizar y adjuntar documentos dentro de la plataforma."
sidebar_label: Almacenamiento en la Nube
---

Skills Workflow admite integraciones con varias plataformas de almacenamiento de archivos en la nube, lo que permite a los usuarios acceder, previsualizar y adjuntar documentos directamente dentro de la plataforma.

Estas integraciones buscan agilizar los procesos de gestión documental, permitiendo el acceso en tiempo real a archivos almacenados externamente y manteniendo los permisos y el control de acceso gestionados por su proveedor de identidad.

Los proveedores admitidos actualmente son:

- [Box](box)
- [Google Drive](google-drive)
- [Microsoft SharePoint](microsoft-sharepoint)

---
### Pautas Generales de Configuración {#general-configuration-guidelines}

1. El equipo de soporte de Skills Workflow debe activar la integración para su tenant.
2. Puede ser necesario registrar una aplicación (cliente) en la plataforma correspondiente (por ejemplo, Box, Google Drive o Microsoft SharePoint).
3. Hay que proporcionar al sistema las credenciales de acceso (client ID, client secret o token), según el proveedor.
4. Los permisos deben configurarse para permitir el acceso a los archivos, de solo lectura o de lectura y escritura según el uso previsto.
5. Los usuarios deben estar autenticados en el proveedor de identidad que concede el acceso al almacenamiento de archivos externo.

<figure>

![img-box-shadow](/img/integrations/cloudstorage.png)
<figcaption>Selector de archivos externo integrado en Skills Workflow</figcaption>
</figure>

:::info
Skills Workflow no almacena archivos externos. Todos los documentos permanecen almacenados y protegidos en su proveedor de nube y solo se referencian dentro de la plataforma.
:::

:::tip
Puede controlar qué usuarios tienen acceso a cada proveedor de almacenamiento mediante permisos basados en roles o reglas personalizadas en su proveedor de identidad.
:::

---
### Requisitos {#requirements}

- Acceso a Internet a los endpoints de la API del proveedor de almacenamiento
- Credenciales válidas (OAuth o basadas en token)
- Correspondencia de usuarios entre Skills Workflow y el proveedor (normalmente mediante el correo electrónico o el UPN)

---
### Soporte {#support}

Si necesita ayuda con la configuración o quiere activar alguna de estas integraciones, póngase en contacto con el equipo de soporte de Skills Workflow o con su technical account manager.
