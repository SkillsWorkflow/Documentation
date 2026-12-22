---
id: cs
title: 'CS (Career Settings)'
description: "Career Settings es el sistema de referencia de RR. HH."
sidebar_label: CS
---

### Descripción {#description}

CS (Career Settings) es el sistema de referencia de RR. HH. Esta integración se ocupa de la parte de personas de la plataforma: se asegura de que cada empleado que existe en RR. HH. exista también en Skills Workflow, con la empresa, el departamento, la tipología de puesto, el responsable y el perfil correctos, y de que todo el que deja la organización se desactive a tiempo, sin que RR. HH. ni IT tengan que tocar Skills Workflow en absoluto.

Cubre dos flujos distintos:

- **El archivo de personas**: la exportación periódica de los empleados activos.
- **El archivo de bajas**: la exportación de las personas que se van, que se usa para desactivar usuarios.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

Career Settings deja archivos CSV en un servidor SFTP. Skills Workflow se conecta a ese servidor según una programación, con autenticación basada en clave, y procesa los archivos nuevos que encuentra.

Los archivos se identifican por lo que contiene su nombre:

| Flujo | El nombre del archivo contiene | Formato |
| --- | --- | --- |
| Personas | `PDRNon-Confidential-Skills` | `.CSV` |
| Bajas | `TerminationDetailsReport` | `.CSV` |

Los archivos se procesan en orden, empezando por el más antiguo. Una vez gestionado un archivo, se mueve fuera de la carpeta de trabajo a una subcarpeta **Success** o **Failure**, de modo que nunca se procesa dos veces y la agencia siempre puede ver qué ocurrió con una entrega determinada.

El flujo de bajas solo se procesa para las empresas en las que el ajuste **Import Termination Files** está activado.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

**Información de empleados recibida**

El archivo de personas contiene la siguiente información de cada empleado:

- Career Settings ID
- Preferred Name
- Business Title
- Employee Class
- Legal Entity, y Legal Entity ID
- BU Name, y Business Unit ID
- Department, y Department ID
- LOB1 y LOB2
- Most Recent Hire Date
- Email Address
- HFM Code
- Supervisor, y Supervisor Career Settings ID
- LLID

**Qué crea y mantiene la integración**

A partir de ese archivo, Skills Workflow mantiene actualizado lo siguiente:

- **Employees y Users**: las nuevas incorporaciones se crean automáticamente; las personas existentes se actualizan.
- **Typologies y Typology Groups**: se crean cuando todavía no existen y se enlazan con las empresas y los departamentos correctos.
- **Responsible (responsable)**: se establece a partir del supervisor del empleado, de modo que la cadena de aprobación refleja la jerarquía de RR. HH.
- **Perfiles**: los roles indicados en **Default User Profile** se asignan a cada nuevo usuario.
- **Derechos de ausencia**: los tipos de ausencia configurados para la empresa se asocian a cada nuevo usuario.
- **Delegado**: cuando hay configurado un nombre de usuario delegado, a los nuevos usuarios se les asigna ese delegado automáticamente.
- **Obligación de timesheets**: los usuarios cuyo tipo aparece en **User Types With Required Timesheets** se marcan como obligados a rellenar timesheets.

**Bajas**

El archivo de bajas desactiva usuarios. La fecha de baja registrada en Skills Workflow es el día anterior a la fecha indicada por RR. HH. Las bajas con fecha futura se dejan deliberadamente sin tocar y se aplicarán en una ejecución posterior, una vez pasada la fecha, de modo que alguien que se va el mes que viene sigue trabajando con normalidad hasta que se va realmente. Cuando se desactiva un usuario, se crea un post para que el cambio sea visible en la plataforma.

---

### Ajustes que Controla la Agencia {#settings-the-agency-controls}

La integración se configura por empresa, desde el área de ajustes de integración de Skills Workflow:

| Ajuste | Qué hace |
| --- | --- |
| Ftp Host Ip / Ftp Host Port | Dirección del servidor SFTP |
| Ftp Username | Usuario con el que se conecta la integración |
| Ftp Directory | Carpeta que se vigila en busca de archivos nuevos |
| Ftp Key File Content | Clave privada que se usa para autenticarse |
| Default User Profile | Roles asignados a cada nuevo usuario, separados por `;` |
| User Updatable | Si los usuarios existentes se actualizan con los archivos posteriores o solo se crean una vez |
| Disable Responsible Update | Impide que el flujo de RR. HH. sobrescriba al responsable |
| Link Company Codes | Códigos de empresa, separados por `;`, que deben enlazarse entre sí |
| Delegate UserName | Usuario que se establece automáticamente como delegado de los nuevos usuarios |
| Timesheets ToApprove Block Enabled | Si el bloqueo por aprobación de timesheets se aplica a los usuarios importados |
| User Types With Required Timesheets | Tipos de usuario para los que los timesheets son obligatorios |
| Import Termination Files | Activa el flujo de bajas para esta empresa |
| Administrator Mail | Dirección que recibe las notificaciones de error de esta empresa |
| Log Level Type | Cuánto detalle se escribe en el registro de la integración |

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- Un servidor SFTP, la carpeta que hay que vigilar, un usuario dedicado y la clave privada de ese usuario.
- Las exportaciones periódicas de Career Settings entregadas en esa carpeta, con los nombres de archivo esperados.
- Las decisiones sobre el perfil por defecto, el delegado y las tipologías indicadas arriba.
- Una dirección de correo electrónico de administrador para recibir las notificaciones de la integración.

---

### Supervisión y Gestión de Errores {#monitoring-and-error-handling}

Cada ejecución escribe en el registro de la integración dentro de Skills Workflow, con el nivel de detalle elegido en **Log Level Type**. El registro se borra al inicio de cada ejecución.

Los problemas se comunican tanto a nivel de archivo como a nivel de registro, por lo que se puede ver que un archivo falló y qué filas concretas lo provocaron. Se envía un correo electrónico de resumen a la dirección configurada en **Administrator Mail**.

Un archivo que no se ha podido importar por completo se mueve a la carpeta **Failure** y se puede volver a entregar una vez resuelto el problema de fondo.

---

### A Tener en Cuenta {#good-to-know}

- Los empleados se emparejan por su Career Settings ID. Ese identificador es lo que une el registro de RR. HH. con el usuario de Skills Workflow.
- **User Updatable** controla si el flujo de RR. HH. sigue prevaleciendo después de la creación. Con este ajuste desactivado, los archivos posteriores no sobrescribirán los cambios manuales hechos en Skills Workflow.
- **Disable Responsible Update** es útil cuando la línea jerárquica en Skills Workflow es intencionadamente distinta de la jerarquía de RR. HH.
- No se elimina nada. Las personas que se van se desactivan y conservan su historial.
