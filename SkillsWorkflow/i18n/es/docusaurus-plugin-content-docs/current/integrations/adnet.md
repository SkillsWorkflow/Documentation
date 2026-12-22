---
id: adnet
title: 'AdnNet'
description: "AdnNet es el back office administrativo y financiero de la agencia."
sidebar_label: AdnNet
---

### Descripción {#description}

AdnNet es el back office administrativo y financiero de la agencia. La integración mantiene los dos sistemas alineados para que los equipos comerciales trabajen en Skills Workflow y los equipos financieros sigan trabajando en AdnNet, sin que nadie tenga que escribir dos veces el mismo cliente, proveedor, job o factura.

En la práctica, la integración se ocupa de dos tareas:

- **Traer los datos maestros**: los clientes y proveedores que ya existen en AdnNet se crean y se mantienen actualizados en Skills Workflow.
- **Enviar la operación**: los jobs, las facturas y las facturas de proveedor aprobados en Skills Workflow se envían a AdnNet para que finanzas pueda facturar y pagar a partir de ellos.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El intercambio se realiza a través de la API web de AdnNet. Skills Workflow se autentica con un usuario y una clave de API configurados por la agencia y después llama directamente a AdnNet. No se necesitan archivos, servidores FTP ni ninguna aplicación instalada localmente.

La integración se ejecuta según una programación, empresa por empresa. Cada empresa configurada en el tenant de la agencia se procesa de forma independiente, con sus propias credenciales de AdnNet y su propia configuración.

En la primera ejecución de una empresa, la integración extrae de AdnNet el último mes de datos de clientes y proveedores. A partir de entonces solo recoge lo que ha cambiado desde la ejecución correcta anterior.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

Se reciben de AdnNet los siguientes registros:

**Clientes**

Los clientes registrados en AdnNet se crean y se actualizan en Skills Workflow como:

- Billing Clients
- Commercial Clients, solo cuando el ajuste **Create Commercial Client** está activado
- El enlace entre un Commercial Client y la empresa a la que pertenece

Los registros de cliente incluyen la razón social y el nombre comercial, la identificación fiscal, las direcciones (tanto la dirección principal como la de facturación), la ciudad, el estado, el código postal, el país, el correo electrónico y el estado activo/inactivo que figura en AdnNet. Las ciudades y los países se emparejan con los que ya están registrados en Skills Workflow.

**Proveedores**

Los proveedores registrados en AdnNet se crean y se actualizan en Skills Workflow como Suppliers, con la misma información de identificación y de dirección.

Los registros ya importados conservan su identificador de AdnNet, por lo que las ejecuciones posteriores actualizan el registro existente y no crean un duplicado.

---

### Intercambio de Datos (Desde Skills Workflow) {#data-exchange-from-skills-workflow}

Se envían a AdnNet los siguientes documentos:

**Proyectos → Jobs**

Los proyectos creados en Skills Workflow se abren como jobs en AdnNet. El número de job que devuelve AdnNet se escribe de vuelta en el proyecto en Skills Workflow, de modo que los dos sistemas comparten la misma referencia.

**Facturas → Órdenes de facturación**

Las facturas emitidas en Skills Workflow se envían a AdnNet como órdenes de facturación, asociadas al job creado en el paso anterior. Solo se exportan las facturas del tipo de documento configurado en **Bill Document Type**.

**Facturas de proveedor → Checkings**

Las facturas de proveedor registradas en Skills Workflow se envían a AdnNet. Solo se exportan las facturas de proveedor del tipo de documento configurado en **Supplier Invoice Document Type**.

Cada documento exportado correctamente se marca como sincronizado, por lo que no se vuelve a enviar en la siguiente ejecución.

---

### Ajustes que Controla la Agencia {#settings-the-agency-controls}

La integración se configura por empresa, desde el área de ajustes de integración de Skills Workflow:

| Ajuste | Qué hace |
| --- | --- |
| Url | Dirección de la API de AdnNet de la agencia |
| Login | Usuario con el que la integración se autentica en AdnNet |
| Api Key | Clave que se usa junto con el usuario |
| Create Commercial Client | Si los clientes importados de AdnNet deben crearse también como Commercial Clients |
| Bill Document Type | Qué tipo de documento de Skills Workflow se trata como factura para la exportación |
| Supplier Invoice Document Type | Qué tipo de documento de Skills Workflow se trata como factura de proveedor para la exportación |
| Administrator Mail | Dirección que recibe las notificaciones de error de esta empresa |
| Log Level Type | Cuánto detalle se escribe en el registro de la integración |

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- Una dirección de la API de AdnNet accesible, además de un usuario y una clave de API dedicados para Skills Workflow.
- Confirmación de qué tipos de documento de Skills Workflow corresponden a las facturas y a las facturas de proveedor.
- Una dirección de correo electrónico de administrador para recibir las notificaciones de la integración.

---

### Supervisión y Gestión de Errores {#monitoring-and-error-handling}

Cada ejecución escribe en el registro de la integración dentro de Skills Workflow, con el nivel de detalle elegido en **Log Level Type**. El registro se borra al inicio de cada ejecución, por lo que siempre refleja la ejecución más reciente.

Si algo falla (un registro que no se pudo crear, un documento que AdnNet rechazó o un problema de conectividad), se envía un correo electrónico de resumen a la dirección configurada en **Administrator Mail**. Un fallo en un registro no detiene el resto de la ejecución: la integración continúa y al final comunica todo lo que ha ido mal.

---

### A Tener en Cuenta {#good-to-know}

- Los registros se emparejan por su identificador de AdnNet, que se guarda en el registro de Skills Workflow. Cambiar ese identificador manualmente provocará duplicados.
- Los documentos solo se exportan una vez. Si hay que volver a enviar un documento, primero hay que borrar la marca de sincronización.
- Cada empresa se ejecuta con sus propias credenciales y su propia configuración, por lo que distintas empresas del mismo tenant pueden apuntar a distintos entornos de AdnNet.
