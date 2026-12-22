---
id: hr-link
title: 'HR-Link'
description: "Integración con HR-Link: los empleados del sistema de RR. HH. se crean y se mantienen actualizados en Skills Workflow. HR-Link es la fuente de verdad."
sidebar_label: HR-Link
---

### Descripción {#description}

HR-Link es el sistema de registro de RR. HH. Esta integración se ocupa de la parte de personas de la plataforma: cada empleado que existe en RR. HH. también existe en Skills Workflow, en la empresa, el departamento y la tipología correctos, y depende del responsable correcto, sin que RR. HH. ni IT tengan que mantener una segunda lista.

Es unidireccional. HR-Link es la fuente de verdad y Skills Workflow lo sigue.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

La integración llama directamente a los servicios web de HR-Link. Skills Workflow se autentica primero en el servicio de tokens de HR-Link con una clave y un secreto proporcionados por la agencia, y después lee dos feeds distintos con el token que recibe:

| Feed | Qué transporta |
| --- | --- |
| Datos personales | Quién es la persona: nombres, datos de contacto, direcciones |
| Datos del puesto | Qué hace la persona: empresa, unidad de negocio, departamento, código de puesto, clase de empleado, ubicación y supervisor |

Los dos feeds se combinan en una única vista de cada empleado antes de escribir nada en Skills Workflow. La integración se ejecuta de forma programada, empresa por empresa, y recoge lo que ha cambiado desde la ejecución correcta anterior.

No se necesitan archivos, ni servidor FTP, ni ninguna aplicación instalada localmente.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

**Qué se crea y se mantiene**

- **Users y Employees**: las nuevas incorporaciones se crean automáticamente; las personas existentes se actualizan.
- **Typologies y Typology Groups**: se crean cuando todavía no existen, de modo que la agencia no tiene que construir la estructura de antemano.
- **Departments**: se emparejan por su identificador externo con los departamentos ya registrados en Skills Workflow.
- **Responsible (responsable)**: se define a partir del supervisor del feed de datos del puesto, de modo que la cadena de aprobación refleja la jerarquía de RR. HH.

**Campos del empleado que se rellenan**

Name, UserName, Company, Company Code, Department, Typology, E-mail, Phone, Hire Date, IsActive y SSO Username.

**Gestión del estado**

El estado activo que llega de HR-Link se escribe en el campo **User Active Status**, de modo que se puede distinguir a alguien de baja de alguien activo. Los empleados que han causado baja definitiva se inactivan automáticamente: no se elimina nada, por lo que el historial y el reporting se conservan.

Después de la creación, los campos que se siguen actualizando desde HR-Link son **IsActive** y **Termination Date**. Todo lo demás se puede ajustar en Skills Workflow sin que la siguiente ejecución lo sobrescriba.

**Sustituir la estructura de RR. HH.**

Si **Department External Id** y **Typology External Id** están rellenados, todos los empleados importados reciben ese departamento y esa tipología, independientemente de lo que envíe HR-Link. Este es el ajuste que hay que usar cuando la agencia no quiere reproducir la estructura completa de RR. HH. en Skills Workflow.

---

### Ajustes que Controla la Agencia {#settings-the-agency-controls}

La integración se configura por empresa, desde el área de ajustes de integración de Skills Workflow:

| Ajuste | Qué hace |
| --- | --- |
| Token Url | Servicio de HR-Link que emite el token de acceso |
| Api Key / Api Secret | Credenciales usadas para obtener ese token |
| Personal Data Url | Feed que suministra los datos personales |
| Job With Compensation Url | Feed que suministra los datos del puesto |
| Code | Código de la empresa en HR-Link |
| Department External Id | Fuerza un único departamento en todos los empleados importados |
| Typology External Id | Fuerza una única tipología en todos los empleados importados |
| User Active Status | Asigna los valores de estado de HR-Link al estado activo de Skills Workflow |
| Administrator Mail | Dirección que recibe las notificaciones de error de esta empresa |
| Log Level Type | Cuánto detalle se escribe en el registro de la integración |
| Log Retention Days | Cuánto tiempo se conserva el registro de la integración |

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- Las direcciones de los servicios de token, de datos personales y de datos del puesto de HR-Link.
- Una clave de API y un secreto dedicados para Skills Workflow.
- El código de la empresa en HR-Link y los valores de estado que deben contar como activo.
- Una dirección de correo electrónico de administrador para recibir las notificaciones de la integración.

---

### Supervisión y Gestión de Errores {#monitoring-and-error-handling}

Cada ejecución escribe en el registro de la integración dentro de Skills Workflow, con el nivel de detalle elegido en **Log Level Type**, y el registro se conserva durante el número de días definido en **Log Retention Days**.

Se envía un correo electrónico de resumen a la dirección configurada en **Administrator Mail**. Un fallo en un empleado no detiene la ejecución; los empleados restantes se procesan igualmente y todo lo que ha fallado se comunica al final.

---

### Conviene Saber {#good-to-know}

- Los empleados se emparejan por su identificador de HR-Link. Ese identificador es lo que vincula el registro de RR. HH. con el usuario de Skills Workflow y no debe editarse manualmente.
- Como HR-Link es la fuente de verdad, una persona eliminada del feed de RR. HH. se inactivará en Skills Workflow en la siguiente ejecución.
- Los departamentos se emparejan, no se crean. Un departamento que existe en HR-Link pero no en Skills Workflow debe crearse primero, o bien deben usarse los ajustes de sustitución.
