---
id: vbs
title: 'VBS'
description: "La integración entre VBS y Skills Workflow: qué cubre y cómo se configura."
sidebar_label: VBS
---

### Descripción {#description}

VBS es el ERP de la agencia. Esta es la integración más amplia de la plataforma: cubre el ciclo comercial y financiero completo en ambos sentidos, de modo que los equipos operativos trabajan en Skills Workflow y finanzas sigue trabajando en VBS, sin que ninguna de las dos partes vuelva a teclear los datos de la otra.

La integración es modular: cada flujo se puede activar o desactivar por empresa, de modo que una agencia puede empezar solo con clientes y jobs y añadir los documentos financieros más adelante.

Para la integración independiente que envía **tiempo** a VBS, consulte [VBS Timesheet](vbs-timesheet).

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

La integración llama directamente a la API de VBS, usando la dirección y las cabeceras de autenticación configuradas por la agencia. No se necesitan archivos, ni servidores FTP, ni ninguna aplicación instalada localmente.

Se ejecuta de forma programada, empresa por empresa, y solo dentro de la ventana de trabajo que define la agencia: cada empresa elige si se ejecuta el **sábado** y el **domingo**, y entre qué hora de trabajo **inicial** y **final**. Fuera de esa ventana la empresa se omite, lo que mantiene la carga sobre VBS dentro de las horas que quiere la agencia.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

| Qué se recibe | Notas |
| --- | --- |
| Clientes | Se crean y actualizan como Billing Clients y Commercial Clients. Los clientes desactivados en VBS se mueven a la etapa definida en **Commercial Client Cancel Stage**. Los clientes de rappel se pueden excluir. |
| Productos | Se importan con su propia cadencia, controlada por **Product Import Run Times**. Se pueden dejar inactivos al llegar para que alguien los revise antes. |
| Proyectos | Opcional. Se importan con la naturaleza y el estado configurados para la empresa. |
| Proveedores | Opcional. Limitados al tipo de proveedor configurado para la empresa. |
| Usuarios | Opcional. Los empleados nuevos de VBS se convierten en Users y Employees en Skills Workflow, con los roles indicados en **Default User Profile**. |

**Campos del empleado recibidos**

Cuando la importación de usuarios está habilitada, se rellenan los siguientes: Name, UserName, Company, Company Code, Department, Typology, E-mail, Phone, Hire Date, IsActive y SSO Username.

El estado activo que llega de VBS se escribe en el campo **User Active Status**, de modo que se puede distinguir a una persona de baja de una activa. Los empleados que han causado baja definitiva se inactivan automáticamente. SSO Username se rellena con el correo electrónico que llega de VBS, y External ID se define a partir del correo electrónico solo en la creación.

Si **Department External Id** y **Typology External Id** están rellenados, todos los empleados importados reciben ese departamento y esa tipología, independientemente de lo que diga el origen; es útil cuando la agencia no quiere reproducir la estructura de VBS en Skills Workflow.

---

### Intercambio de Datos (Desde Skills Workflow) {#data-exchange-from-skills-workflow}

| Qué se envía | Notas |
| --- | --- |
| Productos | Opcional, controlado por **Product Export** |
| Proyectos | El nombre enviado puede ser solo el nombre del proyecto o un nombre compuesto, según **Project Name Type** |
| Jobs | Se envían contra el proyecto exportado |
| Contratos | Pueden llevar un centro de coste |
| Presupuestos | Pueden llevar un centro de coste |
| Facturas | Opcional, controlado por **Bill Send**. Las facturas ya exportadas se pueden volver a enviar cuando cambian, si **Update Exported Bills** está habilitado. Una factura se puede remitir contra el contrato de su proyecto o contra su presupuesto. |
| Notas de crédito de cliente | Se envían con las mismas reglas que las facturas |
| Facturas de proveedor | Se envían como órdenes de compra |

Los centros de coste son opcionales y se pueden habilitar de forma independiente para proyectos, jobs, contratos y presupuestos.

---

### Ajustes que Controla la Agencia {#settings-the-agency-controls}

La integración se configura por empresa, desde el área de ajustes de integración de Skills Workflow. Los ajustes se dividen en cinco grupos:

**Conexión**: Api Link, Authorization Header, Id External System Header, System Code, User Login, Code, Id

**Qué flujos están activos**: Product Export, Project Import, Import Users, Import Suppliers, Bill Send

**Cómo se construyen los registros**: Project Name Type, Send Only Project Name, Project Nature, Project Status, Supplier Type, Default User Profile, Commercial Client Cancel Stage, Activate Product Manually, Exclude Rappel Clients, On Client Import Reload Product, On Project Apply Client Division

**Centros de coste y remisión**: Send Project Cost Center, Send Job Cost Center, Send Contract Cost Center, Send Estimate Cost Center, Bill Project Contract Forward, Bill Estimate Forward, Update Exported Bills

**Cuándo se ejecuta**: Run On Saturday, Run On Sunday, Start Work Hour, Final Work Hour, Product Import Run Times

Además de **Administrator Mail** y **Log Level Type**, que controlan las notificaciones y el registro.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- La dirección de la API de VBS, más el token de autorización, el identificador de sistema externo y el usuario con el que debe operar la integración.
- El código y el identificador de la empresa en VBS.
- Una decisión sobre qué flujos habilitar, y la ventana de trabajo que debe respetar la integración.
- Una dirección de correo electrónico de administrador para recibir las notificaciones de la integración.

---

### Supervisión y Gestión de Errores {#monitoring-and-error-handling}

Cada ejecución escribe en el registro de la integración dentro de Skills Workflow, con el nivel de detalle elegido en **Log Level Type**. El registro se vacía al inicio de cada ejecución.

Un registro que VBS rechaza se anota con el motivo que dio VBS, y se envía un correo electrónico de resumen a la dirección configurada en **Administrator Mail**. Un fallo en un registro no detiene la ejecución: los registros restantes se procesan igualmente y todo lo que ha fallado se comunica al final.

---

### Conviene Saber {#good-to-know}

- Los registros se emparejan por su identificador de VBS, almacenado en el registro de Skills Workflow. No debe editarse manualmente.
- Como los flujos son independientes, activar uno más adelante no carga el historial: empieza desde el momento en que se habilita.
- Los documentos se exportan una sola vez. **Update Exported Bills** es la excepción: vuelve a enviar deliberadamente las facturas que cambiaron después de la exportación.
