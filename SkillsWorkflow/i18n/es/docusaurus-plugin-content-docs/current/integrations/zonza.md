---
id:  zonza
title: 'Zonza'
description: "Página no publicada. El contenido de la integración con Zonza no está verificado y se conserva solo como historial."
sidebar_label: Zonza
unlisted: true
---

:::caution No publicada: contenido no verificado
Esta página está oculta en el sitio.

No se encontró ninguna integración con Zonza en la plataforma. El único rastro de Zonza en el código es un
botón en un dashboard de inicio específico de un cliente que abre `https://skills.zonza.tv/upload/`
en una pestaña nueva: un enlace directo, no un intercambio de datos.

El contenido que aparece más abajo se copió de la página de HR-Link y describe un feed de empleados que esta
integración no proporciona. Se conserva solo como historial. Sustitúyalo por el comportamiento
real o elimine el archivo.

**Nueva pista (2026-08-11):** los Workspaces `Sitecore` y `Swivle` exportados del Marketplace (`Content Library`,
`[Sitecore] [Integrations] Content Library v2 (Workspace) {Active}.json` y
`[Swivle] [Integrations] Content Library v3 (Workspace) {Active}.json`) llaman ambos a las mismas tres automatizaciones
de integration-workflow de Skills Workflow por id (`7f03ffb3-8a37-45b4-951a-f8369e98ad50`,
`24737319-db17-4145-b9db-a01013f1e5fa` y, solo en la versión de Sitecore, `352a1423-6d00-4ac1-9045-ecf20d510763`)
para buscar en un DAM, listar filtros y listar usuarios. El JavaScript de la lista de usuarios de la versión de Sitecore llama a su variable
de respuesta `zonzaResult`, y ambos workspaces consultan campos personalizados llamados `Zonza Reference` / `Zonza 4 ID` / `Zonza 5 ID`.
Ninguna de las tres automatizaciones se incluyó en esa exportación, por lo que esto no confirma a qué llaman, pero es
una pista concreta de que existe una conexión real con Zonza detrás de esos Workspaces, lo que contradice «no se encontró
ninguna integración con Zonza». Consulte [Sitecore](./sitecore) y [Swivle](./swivle) para ver qué se exporta.
:::

### Descripción {#description}

Esta es la documentación de cómo funciona la integración entre Zonza y `Skills Workflow`. Esta documentación corresponde a Skills Workflow alojado en la nube.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

En Skills Workflow solo se recibirán los empleados de una empresa, en función del código de la empresa.
Debe instalarse localmente una aplicación adicional para permitir el intercambio de información.
El alcance de los datos intercambiados en esta integración son los datos del usuario.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

Los datos se intercambian mediante vistas disponibles en el sistema.


**Se pueden mapear los siguientes campos de empleado:** <br />

Skills Workflow recibe los `Employees`. 

Los empleados nuevos creados en Zonza se crean automáticamente en Skills Workflow.
Después de la creación, los únicos campos que se actualizan son "IsActive" y "Termination Date".
Datos de empleados intercambiados

Los campos que se rellenan en Skills Workflow:

- Name
- UserName
- Company
- Company Code
- Department
- Typology
- E-mail
- Phone
- Hire Date
- IsActive
- SSO Username

Además, en los External Settings, si los campos:

- Department External Id
- Typology External Id

están rellenados, todos los empleados tendrán por defecto el mismo departamento y la misma tipología, aunque en el archivo venga uno distinto.

Todos los estados activos que llegan de HRLink deben rellenarse en el campo "User Active Status"; es decir, el estado de baja como "L" y el activo como "A".

Los empleados que han causado baja definitiva se inactivarán automáticamente en Skills Workflow.
SSO Username se rellenará con el correo electrónico que llega de Zonza.
External ID se rellena con el correo electrónico del usuario solo en la creación.

---

### Conclusión {#conclusion}

El contenido de este documento sienta las bases de la metodología de comunicación de datos y procesos entre Skills Workflow y las Agencias. Las transferencias de datos y de procesos conocidas actualmente están recogidas en este documento, pero pueden crearse más a medida que se descubran necesidades adicionales de datos y de procesos.
