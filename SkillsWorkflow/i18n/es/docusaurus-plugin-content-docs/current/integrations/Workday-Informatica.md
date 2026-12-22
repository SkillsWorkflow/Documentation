---
id: workday-informatica
title: 'Workday Informatica'
description: "Workday es el sistema de referencia de RR. HH.: donde los empleados solicitan sus ausencias y donde se aprueban."
sidebar_label: Workday Informatica
---

### Descripción {#description}

Workday es el sistema de referencia de RR. HH.: donde los empleados solicitan sus ausencias y donde se aprueban. Skills Workflow es donde se notan las consecuencias de esas ausencias: resourcing, la planificación, la capacidad, el FTE y los timesheets dependen de saber quién está realmente disponible.

Esta integración saca las ausencias de RR. HH. y las lleva a la planificación. Si las ausencias solo existen en Workday, todas las vistas de resourcing de Skills Workflow son incorrectas sin que nadie lo note: alguien aparece como disponible una semana en la que está de vacaciones y el plan se construye sobre eso. Aquí, las ausencias aprobadas aparecen automáticamente en la persona y vuelven a desaparecer si se cancelan.

Cubre las dos formas de ausencia:

- **Ausencias individuales**: días sueltos y periodos cortos.
- **Periodos de ausencia**: bloques de ausencia más largos y estructurados.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El intercambio se realiza a través de una **capa de integración de Informatica situada delante de Workday**, sin llamar directamente a Workday. Skills Workflow se autentica en esa capa y solicita los datos de ausencias publicados para él.

Las dos sincronizaciones son **programadas**:

| Sincronización | Se ejecuta |
| --- | --- |
| Ausencias | Una vez al día |
| Periodos de ausencia | Cada 6 horas |

El intercambio es **unidireccional**: Workday es la fuente de verdad y Skills Workflow lo sigue.

La integración se limita a un conjunto definido de empresas, por lo que solo se procesan las entidades que le corresponden.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

**Ausencias y periodos de ausencia → Leave**

Cada registro de ausencia se comprueba en Skills Workflow antes de aplicar nada, y después ocurre una de las siguientes cosas:

| Situación | Resultado |
| --- | --- |
| La ausencia es nueva | Se crea la ausencia en el empleado, registrada como si la hubiera introducido él |
| La ausencia se canceló en Workday | Se elimina la ausencia correspondiente |
| La ausencia ya existe sin cambios | Nada: se omite y no se vuelve a crear |
| El empleado no está incluido en el alcance | Se omite |

Como se gestionan tanto las cancelaciones como las aprobaciones, unas vacaciones que se retiran más tarde en Workday dejan de bloquear el calendario en Skills Workflow y no quedan como una ausencia fantasma.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Acceso a los endpoints de integración de Workday** publicados a través de Informatica, además de las credenciales para Skills Workflow.
- **Empleados presentes en Skills Workflow** y emparejados con su registro de Workday.
- **Tipos de ausencia en Skills Workflow** que correspondan a los tipos de ausencia que envía Workday.
- **Las empresas incluidas en el alcance** de la integración.

---

### Supervisión y Gestión de Errores {#monitoring-and-error-handling}

La integración no hace suposiciones cuando un registro no se puede ubicar. Una ausencia se comunica y no se aplica cuando no se puede emparejar al empleado, cuando el tipo de ausencia no existe en Skills Workflow, cuando no se puede resolver el año de la ausencia o cuando una cancelación se refiere a una ausencia que no existe.

En cada caso ocurren dos cosas: se envía una **notificación por correo electrónico** y el intento queda **registrado en el registro de integración de la empresa**, de modo que hay un registro duradero que revisar y no solo un mensaje en la bandeja de entrada de alguien. Un problema con un registro no detiene la ejecución.

---

### A Tener en Cuenta {#good-to-know}

- **Workday es la fuente de verdad de las ausencias.** Una ausencia introducida a mano en Skills Workflow para un empleado sincronizado será sobrescrita o eliminada en la siguiente ejecución.
- **Los tipos de ausencia tienen que existir primero.** Un nuevo tipo de ausencia introducido en Workday necesita un tipo de ausencia correspondiente en Skills Workflow antes de poder importarse.
- **La ausencia se registra en el empleado**, por lo que aparece en resourcing y en la planificación como si la hubiera introducido él mismo.
- Las dos sincronizaciones se ejecutan con frecuencias distintas, por lo que un periodo de ausencia largo puede aparecer con una cadencia diferente a la de la ausencia de un solo día.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| Workday - Absence | Automatización | 3 | Activa | Sincronización diaria de las ausencias de un solo día de Workday con las ausencias de Skills Workflow |
| Workday - CCW | Automatización | 2 | Activa | Sincronización cada 6 horas de los periodos de ausencia de Workday con los periodos de ausencia de Skills Workflow |
| Workday-Absence-Validate-Get | Consulta | 3 | Activa | Valida un registro de ausencia de Workday y decide entre crear, eliminar o error |
| Workday-CCWAbsence-Validate-Get | Consulta | 3 | Activa | La misma validación para los registros de periodos de ausencia (CCW) |
| Workday-Companies-Get | Consulta | 2 | Activa | Lista las empresas (por un filtro de nombre de empresa, excluidas algunas) a las que se aplica esta integración |

Origen: `[Workday Informatica] [Integrations] Workday - Absence v3 (Automation) {Active}.json`, `[Workday Informatica] [Integrations] Workday - CCW v2 (Automation) {Active}.json`, `[Workday Informatica] [Integrations] Workday-Absence-Validate-Get v3 (Query) {Active}.json`, `[Workday Informatica] [Integrations] Workday-CCWAbsence-Validate-Get v3 (Query) {Active}.json`, `[Workday Informatica] [Integrations] Workday-Companies-Get v2 (Query) {Active}.json`.

#### Cómo Funciona {#how-it-works}

Las dos automatizaciones siguen la misma forma y llaman a los endpoints de integración de Workday alojados en Informatica:

1. Autenticación: `POST {AuthUrl}` con autenticación Basic (credenciales de la clave de configuración `workday-informatica`), esperando como respuesta un `access_token` bearer. Una respuesta distinta de 200 termina con "Authentication Failure".
2. Extracción de datos:
   - **Absence**: `POST {BaseUrl}/Workday_Absence_<Customer>_SubscriptionProcess100/v1/Workday_Absence_<Customer>_SubscriptionProcess`.
   - **CCW**: el endpoint equivalente `Workday_Ccw_<Customer>_SubscriptionProcess100`.
   Ambas normalizan la respuesta (un único objeto o un array) en una lista y recorren cada registro.
3. Para cada registro, una consulta con nombre (`Workday-Absence-Validate-Get` / `Workday-CCWAbsence-Validate-Get`) comprueba el empleado, el tipo de vacaciones y el año en Skills Workflow y devuelve una `action`:
   - `Create` → se crea la ausencia o el periodo de ausencia (`POST /api/leaves` para Absence; `POST /api/v3/leave-periods` y después `PUT /api/leaves/status` / `PUT /api/v3/leave-periods/{id}` para CCW), actuando en nombre del empleado mediante `X-AppUser`.
   - `delete` → se elimina la ausencia existente (`DELETE /api/leaves?forceDelete=true`).
   - `user` / `create-exists` → se omiten en silencio (ya está actualizado o el usuario no es aplicable).
   - `vacationType`, `year`, `delete-missing` → se tratan como errores: se envía un correo electrónico HTML al equipo de integraciones de Skills Workflow y a un buzón del cliente, y el intento se registra mediante `POST /api/v3/company-integration-logs` (documentType `Leave`, `documentName: WorkdayLeave`).
4. Una llamada de creación o actualización que falla por sí misma (distinta de 200) también envía por correo la misma notificación de error antes de registrarla.

`Workday-Companies-Get` limita la integración a las empresas cuyo nombre coincide con un filtro de nombre específico del cliente (con algunas exclusiones en su cláusula `WHERE`): es una integración específica de un cliente.

#### Puntos de Contacto con el Sistema Externo {#external-system-contact-points}

- Workday (mediante una capa de integración alojada en Informatica): `POST {AuthUrl}` (autenticación Basic), `POST {BaseUrl}/Workday_Absence_<Customer>_SubscriptionProcess100/v1/...` y `.../Workday_Ccw_<Customer>_SubscriptionProcess100/v1/...` (autenticación Bearer).
- API propia de Skills Workflow: `POST /api/leaves`, `DELETE /api/leaves`, `POST /api/v3/leave-periods`, `PUT /api/leaves/status`, `PUT /api/v3/leave-periods/{id}`, `POST /api/v3/company-integration-logs`, consultas con nombre `Workday-Absence-Validate-Get`, `Workday-CCWAbsence-Validate-Get`, `Workday-Companies-Get`.

#### Configuración {#configuration}

- Clave de configuración **`workday-informatica`**: contiene `AuthUrl`, `AuthorizationHeader` (credenciales de autenticación Basic) y `BaseUrl`. Los valores no forman parte de la exportación.
- Programador: Absence se ejecuta a diario; CCW se ejecuta cada 6 horas.
- Los destinatarios de los errores y las notificaciones están escritos en el cuerpo de las automatizaciones (el equipo de integraciones de Skills Workflow y un buzón del cliente) y no configurados.

#### Preguntas Abiertas {#open-questions}

- "CCW" no se explica en ninguna parte de la exportación; su significado exacto (una categoría de periodo de ausencia de Workday) no se puede determinar.
- Las reglas de validación precisas de `Workday-Absence-Validate-Get` / `Workday-CCWAbsence-Validate-Get` (cómo se producen los errores `vacationType`, `year` y `delete-missing`) dependen de su SQL completo, que combina varias tablas internas de vacaciones y tipologías que aquí no se han explorado por completo.
