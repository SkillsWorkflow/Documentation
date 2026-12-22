---
id: vbs-timesheet
title: 'VBS Timesheet'
description: "Esta integración es independiente de la integración de empleados de VBS."
sidebar_label: VBS Timesheet
---

### Descripción {#description}

Esta integración es independiente de la integración de empleados de [VBS](vbs). Mientras que aquella trae personas a Skills Workflow, esta envía **tiempo** de vuelta: las horas y las ausencias que las personas registran en Skills Workflow se envían a VBS, de modo que los procesos de costes, facturación y nóminas de la agencia funcionan con los mismos datos de tiempo que los equipos introdujeron realmente.

Se ocupa del ciclo de vida completo de una entrada de tiempo, no solo de la creación:

- Las entradas de tiempo y las ausencias creadas en Skills Workflow se envían a VBS.
- Las entradas modificadas en Skills Workflow se actualizan en VBS.
- Las entradas eliminadas en Skills Workflow se eliminan en VBS.
- El estado que VBS devuelve para una entrada se escribe en la entrada de Skills Workflow.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

La integración llama directamente a la API de timesheets de VBS, usando la dirección y las cabeceras de autenticación configuradas por la agencia. No se necesitan archivos, ni servidores FTP, ni ninguna aplicación instalada localmente.

La integración se ejecuta de forma programada, empresa por empresa, y solo dentro de la ventana de trabajo que define la agencia. Cada empresa puede decidir:

- si la integración se ejecuta el **sábado** y el **domingo**
- la hora de trabajo **inicial** y **final** entre las que se le permite ejecutarse

Fuera de esa ventana, la empresa simplemente se omite. Esto mantiene el tráfico hacia VBS dentro de las horas en que la agencia quiere que se produzca.

Solo se tiene en cuenta el tiempo registrado a partir de la fecha configurada en **Timesheet Period From**, de modo que activar la integración no envía a VBS años de tiempo histórico.

---

### Intercambio de Datos (Desde Skills Workflow) {#data-exchange-from-skills-workflow}

**Entradas de tiempo y ausencias**

El tiempo registrado en Skills Workflow se envía a VBS con el empleado, la fecha, la duración, el cliente, el proyecto y el tipo de trabajo. Las ausencias se envían de la misma forma, marcadas como ausencia y no como tiempo trabajado. Se tienen en cuenta los días festivos registrados en Skills Workflow.

El tiempo se puede enviar detallado o agrupado, según cómo quiera la agencia que lo vea VBS:

| Ajuste | Efecto |
| --- | --- |
| Timesheet Group By Client | Las entradas se agrupan por cliente antes de enviarse |
| Timesheet Group By Project | Las entradas se agrupan por proyecto antes de enviarse |

Una vez aceptada una entrada, VBS devuelve su propio identificador, que se almacena en la entrada de Skills Workflow. Ese identificador es lo que vincula los dos registros a partir de entonces.

**Cambios y eliminaciones**

Cuando una entrada que ya se había enviado se modifica en Skills Workflow, la entrada correspondiente se actualiza en VBS. Cuando se elimina, se elimina también en VBS y el vínculo entre los dos sistemas se borra, de modo que el tiempo no se queda en VBS después de haberse eliminado de Skills Workflow.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

Después de enviar, la integración vuelve a leer las entradas de VBS y actualiza el **estado** del timesheet o de la ausencia correspondiente en Skills Workflow. Esto significa que los equipos pueden ver en Skills Workflow si su tiempo ha sido aceptado aguas abajo, sin tener que abrir VBS.

---

### Ajustes que Controla la Agencia {#settings-the-agency-controls}

La integración se configura por empresa, desde el área de ajustes de integración de Skills Workflow:

| Ajuste | Qué hace |
| --- | --- |
| Api Link | Dirección de la API de timesheets de VBS de la agencia |
| Authorization Header | Token de autenticación enviado con cada solicitud |
| Id External System Header | Identificador de Skills Workflow como sistema externo en VBS |
| User Login | Usuario con el que opera la integración |
| Code | Código de la empresa en VBS |
| Timesheet Period From | Fecha más antigua a partir de la cual se exporta el tiempo |
| Timesheet Group By Client | Agrupa las entradas por cliente antes de enviarlas |
| Timesheet Group By Project | Agrupa las entradas por proyecto antes de enviarlas |
| Run On Saturday / Run On Sunday | Si la integración se ejecuta el fin de semana |
| Start Work Hour / Final Work Hour | Horas entre las que se permite ejecutar la integración |
| Check Duplicity | Comprueba en VBS si existe una entrada antes de crear una nueva, para evitar duplicados |
| Administrator Mail | Dirección que recibe las notificaciones de error de esta empresa |
| Log Level Type | Cuánto detalle se escribe en el registro de la integración |

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- La dirección de la API de timesheets de VBS, más el token de autorización, el identificador de sistema externo y el usuario con el que debe operar la integración.
- El código de la empresa en VBS.
- La fecha a partir de la cual debe empezar a exportarse el tiempo.
- La ventana de trabajo y las reglas de agrupación que la agencia quiere aplicar.
- Una dirección de correo electrónico de administrador para recibir las notificaciones de la integración.

---

### Supervisión y Gestión de Errores {#monitoring-and-error-handling}

Cada ejecución escribe en el registro de la integración dentro de Skills Workflow, con el nivel de detalle elegido en **Log Level Type**. El registro se vacía al inicio de cada ejecución.

Una entrada que VBS rechaza se registra con el motivo que dio VBS, y se envía un correo electrónico de resumen a la dirección configurada en **Administrator Mail**. Las entradas rechazadas no detienen la ejecución (las entradas restantes se envían igualmente) y se reintentan en la ejecución siguiente, de modo que un problema transitorio en VBS se resuelve solo cuando vuelve la conexión.

---

### Exportación del Marketplace: Workspace de Centros de Coste {#marketplace-export-cost-centre-workspace}

Un componente aparte del Marketplace, **`VBS Time Sheet Cost Centre`** (Workspace, v3, Active; `[VBS] [Integrations] VBS Time Sheet Cost Centre v3 (Workspace) {Active} - Workspace.json`), implementa un mecanismo distinto del envío basado en ajustes descrito más arriba: una vista de consulta dentro de la aplicación que genera una fila de exportación lista para VBS por cada entrada de timesheet, aparentemente para una entrega manual o basada en Excel y no para el envío automático por API. Su propia descripción (almacenada en el componente, en portugués) lo presenta como «Reglas de negocio para la integración de VBS por Excel».

- La consulta calcula, por cada entrada de timesheet: los ids externos del usuario y del cliente, los códigos de **Company** y **Division** de destino y un **CostCenter**, usando las tablas de búsqueda `LineofBusiness` y `DestinationCostCenter`.
- El enrutamiento por centro de coste sigue la disciplina (tipo de departamento) y la línea de negocio del proyecto, con excepciones: las divisiones marcadas como "Don't Use Line of Business" (p. ej., una división central de producción) y los clientes clasificados como `InterCompany` usan en su lugar el centro de coste y la sucursal propios del usuario; si un proyecto no tiene línea de negocio, se usa la del cliente.
- Los usuarios de tipo freelancer quedan excluidos.
- Solo se incluyen las horas aprobadas (`Aprovado = 'S'`), y la fila lleva un `cod_system = '24'` y un `TypeHour = 'D'` fijos.

Esto parece una personalización específica de un cliente, superpuesta a la integración nativa de VBS Timesheet descrita en el resto de esta página o alternativa a ella; a partir de la exportación no es posible determinar cómo se relacionan operativamente las dos (p. ej., si este Workspace se usa en lugar del envío por API para este cliente, o como vista manual de conciliación o auditoría).

---

### Conviene Saber {#good-to-know}

- Las entradas se emparejan por el identificador de VBS almacenado en el timesheet o en la ausencia de Skills Workflow. No debe editarse manualmente.
- **Check Duplicity** es la red de seguridad para los casos en que una entrada puede haber llegado a VBS pero la confirmación no llegó a Skills Workflow. Con él habilitado, la integración comprueba primero VBS y no crea una segunda entrada.
- Los proyectos deben llevar su referencia de VBS para que el tiempo detallado (sin agrupar) se exporte contra el job correcto.
- Como la integración también lee los estados de vuelta, ejecutarla con más frecuencia significa que los equipos ven antes el estado aguas abajo.
