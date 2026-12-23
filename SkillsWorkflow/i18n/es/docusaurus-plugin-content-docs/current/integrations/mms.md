---
id: mms
title: 'MMS'
description: "MMS contiene los datos maestros de la agencia: la lista oficial de clientes, productos, proveedores, servicios y personas."
sidebar_label: MMS
---

### Descripción {#description}

MMS contiene los datos maestros de la agencia: la lista oficial de clientes, productos, proveedores, servicios y personas. Esta integración se ocupa de cargar esos datos maestros en Skills Workflow y de mantenerlos alineados, de modo que los equipos siempre planifican y registran el trabajo sobre el mismo catálogo de clientes, productos y servicios que usa el resto del grupo.

Es una integración unidireccional: MMS es la fuente de verdad y Skills Workflow lo sigue.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

MMS publica un archivo de datos maestros en un servidor FTP. Skills Workflow se conecta a ese servidor de forma programada y busca archivos cuyo nombre contenga `_SKILLS`, en formato JSON.

Los archivos se procesan en orden, del más antiguo al más reciente. Cada archivo ya importado queda registrado, por lo que un archivo nunca se procesa dos veces, aunque siga en el servidor. Una vez tratado, un archivo se saca de la carpeta de trabajo.

Los datos de la conexión FTP se toman de la empresa por defecto configurada para la integración; el contenido del archivo se distribuye después entre todas las empresas del tenant.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

Un archivo de datos maestros puede llevar los siguientes bloques:

| Bloque | Qué contiene |
| --- | --- |
| Companies | La lista de empresas a las que hace referencia el resto del archivo |
| Clients | El catálogo de clientes |
| Client Companies | Qué clientes pertenecen a qué empresa |
| Products | El catálogo de productos, con el cliente al que pertenece cada producto |
| Suppliers | El catálogo de proveedores |
| Supplier Companies | Qué proveedores están disponibles para qué empresa |
| Services | El catálogo de servicios |
| Supplier Services | Qué servicios presta cada proveedor |
| Users | El catálogo de personas |
| User Client Companies | Qué usuarios están asignados a qué cliente |

A partir de estos bloques, Skills Workflow crea y mantiene:

- **Billing Clients** y **Commercial Clients**, junto con las empresas a las que están vinculados
- **Billing Products** y **Commercial Products**, junto con las empresas a las que están vinculados
- **Suppliers**
- **Services**, y los proveedores que los prestan
- **Employees y Users**, con sus perfiles
- **Commercial Client Users**: la asignación de personas a clientes

Los registros llevan una fecha de inactivación en el archivo. Cuando esa fecha está rellenada, el registro correspondiente se desactiva en Skills Workflow y no se elimina, por lo que el historial y el reporting se conservan. Los clientes comerciales desactivados se mueven a la etapa configurada en **Commercial Client Cancel Stage**.

Los usuarios nuevos se crean con el departamento, la tipología y el perfil configurados por defecto para la empresa, y con un nombre de usuario SSO construido con el sufijo configurado en **SsoUserName Ends With**.

---

### Ajustes que Controla la Agencia {#settings-the-agency-controls}

La integración se configura por empresa, desde el área de ajustes de integración de Skills Workflow:

| Ajuste | Qué hace |
| --- | --- |
| Ftp Host Ip / Ftp Host Port | Dirección del servidor FTP |
| Ftp Username / Ftp Password | Credenciales con las que se conecta la integración |
| Ftp Directory | Carpeta que se vigila en busca de archivos nuevos |
| Commercial Client Cancel Stage | Etapa aplicada a los clientes comerciales que MMS desactiva |
| Default User Department | Departamento asignado a los usuarios creados por la integración |
| Default User Typology | Tipología asignada a los usuarios creados por la integración |
| Default User Profile | Roles asignados a los usuarios creados por la integración |
| SsoUserName Ends With | Sufijo de dominio usado para construir el nombre de usuario SSO |
| Administrator Mail | Dirección que recibe las notificaciones de error de esta empresa |
| Log Level Type | Cuánto detalle se escribe en el registro de la integración |

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- Un servidor FTP, la carpeta que se vigila y las credenciales correspondientes.
- Las exportaciones de datos maestros de MMS entregadas en esa carpeta, con `_SKILLS` en el nombre del archivo y en formato JSON.
- El departamento, la tipología y el perfil por defecto que se aplican a los usuarios importados, y el sufijo de dominio SSO.
- Una dirección de correo electrónico de administrador para recibir las notificaciones de la integración.

---

### Supervisión y Gestión de Errores {#monitoring-and-error-handling}

Cada ejecución escribe en el registro de la integración dentro de Skills Workflow, con el nivel de detalle elegido en **Log Level Type**. El registro se vacía al inicio de cada ejecución.

Los fallos se comunican tanto a nivel de archivo como a nivel de registro, y se envía un correo electrónico de resumen a la dirección configurada en **Administrator Mail**. Un registro que falla no detiene el archivo: los registros restantes se procesan igualmente y todo lo que ha fallado se comunica al final.

---

### Conviene Saber {#good-to-know}

- MMS es la fuente de verdad de los catálogos que cubre. Los cambios hechos manualmente en Skills Workflow en clientes, productos, proveedores o servicios serán sobrescritos por el siguiente archivo.
- Los archivos se importan una vez y solo una. Para recargar un archivo, hay que entregarlo con un nombre nuevo.
- No se elimina nada. Los registros eliminados de MMS se desactivan en Skills Workflow.
