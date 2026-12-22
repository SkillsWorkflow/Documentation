---
id: bamboo
title: 'BambooHR'
description: "BambooHR es donde se gestionan las personas de la agencia y sus ausencias."
sidebar_label: BambooHR
---

:::caution Mecanismo corregido, y dos de las tres tareas están actualmente desactivadas
Esta página describía antes la integración como basada en eventos, disparada por un webhook de BambooHR. Los componentes exportados (Module `BambooHR`) muestran en su lugar tres automatizaciones **programadas, con sondeo diario**, independientes entre sí. Cada una llama al endpoint `/v1/employees/changed?since=...&type=...` de BambooHR para obtener lo que ha cambiado desde ayer. No existe ningún archivo de webhook en esta exportación. La sección "Tecnología de Intercambio de Datos" que aparece más abajo se ha corregido en consecuencia.

Más importante: de las tres, **solo `BambooHR - Daily Employee Update` tiene su programador activado** (`isActive: true`). `BambooHR - Daily Create Employee` y `BambooHr - Leaves Update` se exportan ambas con `isActive: false` en su programador. Esto significa que, tal como se han exportado, los nuevos empleados no se crean automáticamente y las ausencias no se sincronizan; solo se sincronizan los cambios en los campos de los usuarios existentes. Si ese no es el estado actual previsto, hay que corregirlo en la plataforma, no en esta página.
:::

### Descripción

BambooHR es donde se gestionan las personas de la agencia y sus ausencias. Esta integración mantiene Skills Workflow alineado con BambooHR en dos frentes:

- **Personas**: los empleados creados en BambooHR pasan a ser usuarios en Skills Workflow.
- **Ausencias**: las ausencias solicitadas y aprobadas en BambooHR aparecen como ausencias en Skills Workflow.

El segundo es el que marca la diferencia en el día a día. Resourcing, la planificación, el FTE y los timesheets dependen de saber quién está realmente disponible; si las ausencias solo existen en BambooHR, todas esas vistas son incorrectas. Con esta integración, las personas reservan sus vacaciones una sola vez, en RR. HH., y toda la plataforma lo sabe.

---

### Tecnología de Intercambio de Datos

La integración se entrega como tres **automatizaciones del Marketplace** independientes, cada una con su propia programación diaria; no está basada en eventos:

| Automatización | Función | Programador (tal como se exportó) |
| --- | --- | --- |
| BambooHR - Daily Create Employee | Nuevos empleados modificados o insertados en BambooHR desde ayer → creados como Users | **Desactivado** (`isActive: false`) |
| BambooHR - Daily Employee Update | Empleados actualizados en BambooHR desde ayer → se actualizan los campos del User correspondiente | **Activo** |
| BambooHr - Leaves Update | Solicitudes de ausencia para el periodo de cierre por vacaciones de la empresa → ausencias creadas, actualizadas o eliminadas en Skills Workflow | **Desactivado** (`isActive: false`) |

Cada ejecución llama al endpoint de "empleados modificados" de BambooHR (`GET /v1/employees/changed?since=<yesterday>&type=...`) y, a continuación, para cada id devuelto obtiene el registro completo de ese empleado (`GET /v1/employees/{id}?fields=...`) y lo aplica. Al leer el estado actual, sin fiarse del contenido del evento o de la lista, una ejecución que llega tarde o que recoge el mismo id dos veces deja igualmente Skills Workflow correcto.

Origen: `[BambooHR] [Integrations] Daily Create Employee v17 (Automation) {Active}.json`, `[BambooHR] [Integrations] Daily Employee Update v15 (Automation) {Active}.json`, `[BambooHR] [Integrations] Leaves Update v17 (Automation) {Active}.json`, más 8 consultas con nombre de apoyo (`BambooHr-GetSkillsInformation`, `BambooHr-GerUserByExternalId`, `BambooHr-UserExists`, `BambooHr-GetSupervisorByExternalId`, `BambooHr-GetsupervisorByEmail`, `BambooHr-GetUserLeaveInformation`, `BambooHr-GetUserLeavesForYear`, `BambooHr-GetCompanyCloseVacationsPeriod`).

---

### Intercambio de Datos (Hacia Skills Workflow)

**Empleados**

Los nuevos empleados de BambooHR se crean como Users en Skills Workflow:

| Campo | Origen |
| --- | --- |
| User | El ID de BambooHR, almacenado en **BambooId** |
| UserName | El correo electrónico del usuario en BambooHR |
| Name | El nombre completo del usuario |
| Typology | Se crea si no existe |
| Typology Group | Se crea si no existe |
| Department | El ID de BambooHR, almacenado en **BambooId** en el departamento |
| Responsible | El supervisor del usuario en BambooHR |
| Required Hours | Las horas de trabajo registradas en BambooHR |
| E-mail | El correo electrónico del usuario |
| Hire Date | La fecha de contratación del usuario |

**Ausencias**

Para cada empleado, la automatización lee sus solicitudes de ausencia en BambooHR en **todos** los estados (aprobada, denegada, solicitada, sustituida y cancelada) y las refleja en Skills Workflow:

- Una solicitud que todavía no existe en Skills Workflow se crea como ausencia y se envía para aprobación.
- Después, la ausencia se aprueba o se rechaza para que su estado coincida con la decisión registrada en BambooHR.

Leer todos los estados, y no solo los aprobados, es lo que permite que unas vacaciones canceladas o denegadas más tarde en BambooHR se corrijan en Skills Workflow y no se queden bloqueando el calendario.

Las ausencias se emparejan por empleado y por día, por lo que volver a ejecutar la automatización no crea duplicados.

---

### Dónde se Utilizan Estos Datos

- **Los datos de usuario** aparecen en el User Profile, y en Resourcing y Contracted Time.
- **Los datos de ausencias** aparecen en las aprobaciones y en la planificación.
- **FTE y Timesheets** utilizan ambos.

---

### Qué Debe Proporcionar la Agencia

- Una cuenta de BambooHR con acceso a la API, el dominio de la empresa y una clave de API (leída a través de una clave de configuración `Config` a la que hacen referencia las tres automatizaciones; su nombre exacto y su valor no forman parte de la exportación).
- Confirmación de a qué tipos de vacaciones de Skills Workflow corresponden los tipos de ausencia de BambooHR.

---

### Contenido del Paquete

Para activar esta integración, instale el paquete desde el Marketplace. Tal como se exportó, contiene tres automatizaciones (`BambooHR - Daily Create Employee`, `BambooHR - Daily Employee Update`, `BambooHr - Leaves Update`) y 8 consultas con nombre de apoyo, no la única automatización y la única consulta documentadas aquí anteriormente.

---

### Seguridad

- Las tres automatizaciones sondean BambooHR con llamadas salientes, de forma programada. En lo exportado no interviene ningún endpoint público o de entrada ni ninguna clave compartida (la descripción anterior, "endpoint público con una clave compartida", no coincide; no es posible determinar si una versión anterior funcionaba así).
- Todos los datos se cifran en tránsito y en reposo.
- Los datos personales (PII), y por tanto el cumplimiento del RGPD respecto a los datos de origen, siguen bajo el control de BambooHR.
- La clave de API de BambooHR se almacena en Skills Workflow como clave de configuración, no dentro de la automatización.

---

### Conviene Saber

- Los usuarios y las ausencias se emparejan por el ID de BambooHR. No debe editarse manualmente.
- La integración es unidireccional. Una ausencia aprobada en Skills Workflow no crea una solicitud en BambooHR; RR. HH. sigue siendo el lugar donde se reservan las ausencias.
- Como está basada en eventos, las ausencias que ya existían antes de activar la integración no se cargan retroactivamente de forma automática.
