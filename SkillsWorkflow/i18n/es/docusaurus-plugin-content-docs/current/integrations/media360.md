---
id: media360
title: 'Media360'
description: "Media360 es el back office de medios y financiero de la agencia."
sidebar_label: Media360
---

### Descripción {#description}

Media360 es el back office de medios y financiero de la agencia. Esta integración es la más amplia de las integraciones financieras: mantiene alineada la base de clientes y proveedores en ambos sistemas, y envía a Media360 todo el ciclo comercial y de facturación producido en Skills Workflow (proyectos, contratos, facturas, notas de crédito, facturas de proveedor y notas de proveedor), de modo que finanzas nunca tiene que volver a introducir un documento que ya aprobaron los equipos operativos.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

La integración se conecta directamente a la base de datos de Media360. No hay intercambio de archivos ni ninguna aplicación adicional que instalar en el lado de la agencia; Skills Workflow configura la conexión una sola vez, en el despliegue.

La integración se ejecuta de forma programada, empresa por empresa. Cada empresa configurada en el tenant tiene su propia identificación de Media360 y su propio mapeo de tipos de documento.

Cada documento exportado conserva su identificador de Media360 en Skills Workflow. Ese identificador es lo que permite a la integración distinguir un documento ya exportado de uno nuevo, y enviar actualizaciones de los documentos que cambiaron después de su primera exportación.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

De Media360 se reciben los siguientes datos maestros:

**Clientes**: se crean y actualizan en Skills Workflow como Billing Clients y Commercial Clients, con los vínculos de empresa, la identificación, la dirección, la ciudad y el país que constan en Media360. Los clientes que Media360 desactiva se mueven a la etapa configurada en **Commercial Client Cancel Stage**.

**Proveedores**: se crean y actualizan en Skills Workflow como Suppliers.

---

### Intercambio de Datos (Desde Skills Workflow) {#data-exchange-from-skills-workflow}

A Media360 se envía lo siguiente:

| Documento | Qué se envía |
| --- | --- |
| Servicios | El catálogo de servicios mantenido en Skills Workflow |
| Proyectos | Los proyectos abiertos en Skills Workflow, con el código construido a partir del **Code** y la **Code Letter** de la empresa |
| Contratos | Los contratos asociados a esos proyectos |
| Facturas | Las facturas del tipo configurado en **Bill Document Type**, con sus ítems |
| Notas de crédito de cliente | Las notas de crédito del tipo configurado en **Client Credit Note Document Type**, con sus ítems |
| Facturas de proveedor | Las facturas de proveedor del tipo configurado en **Supplier Invoice Document Type**, con sus ítems |
| Notas de proveedor | Las notas de proveedor del tipo configurado en **Supplier Note Document Type**, con sus ítems |

Después de la primera pasada de exportación, la integración hace una segunda pasada sobre facturas, notas de crédito de cliente, facturas de proveedor y notas de proveedor para enviar los **cambios** hechos en documentos que ya se habían exportado. Esto significa que un documento corregido en Skills Workflow después de enviarse no tiene que corregirse también manualmente en Media360.

El estado de workflow de los documentos exportados también se mantiene alineado, de modo que el estado financiero visible en Skills Workflow refleja lo que ocurrió con el documento aguas abajo.

---

### Ajustes que Controla la Agencia {#settings-the-agency-controls}

La integración se configura por empresa, desde el área de ajustes de integración de Skills Workflow:

| Ajuste | Qué hace |
| --- | --- |
| Id | Identificador de esta empresa en Media360 |
| Code | Código de empresa usado al construir los códigos de documento |
| Code Letter | Letra usada junto con el código |
| Commercial Client Cancel Stage | Etapa aplicada a los clientes comerciales que Media360 desactiva |
| Bill Document Type | Qué tipo de documento de Skills Workflow se exporta como factura |
| Client Credit Note Document Type | Qué tipo de documento se exporta como nota de crédito de cliente |
| Supplier Invoice Document Type | Qué tipo de documento se exporta como factura de proveedor |
| Supplier Note Document Type | Qué tipo de documento se exporta como nota de proveedor |
| Administrator Mail | Dirección que recibe las notificaciones de error de esta empresa |
| Log Level Type | Cuánto detalle se escribe en el registro de la integración |

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- Acceso a la base de datos de Media360, con un usuario dedicado para Skills Workflow.
- El identificador, el código y la letra de código de Media360 de cada empresa.
- Confirmación de qué tipos de documento de Skills Workflow corresponden a facturas, notas de crédito de cliente, facturas de proveedor y notas de proveedor.
- Una dirección de correo electrónico de administrador para recibir las notificaciones de la integración.

---

### Supervisión y Gestión de Errores {#monitoring-and-error-handling}

Cada ejecución escribe en el registro de la integración dentro de Skills Workflow, con el nivel de detalle elegido en **Log Level Type**. El registro se vacía al inicio de cada ejecución y recoge tanto los documentos procesados como los que fallaron.

Se envía un correo electrónico de resumen a la dirección configurada en **Administrator Mail**. Un documento que falla no detiene la ejecución; la integración continúa con los documentos restantes y lo comunica todo al final.

---

### Conviene Saber {#good-to-know}

- Los documentos se emparejan por su identificador de Media360. Se almacena en el documento de Skills Workflow y no debe editarse manualmente.
- Solo se exportan los documentos de los tipos configurados. Si se introduce un nuevo tipo de documento, hay que actualizar el mapeo para que se recoja.
- Los datos maestros fluyen solo de Media360 a Skills Workflow; los documentos fluyen solo de Skills Workflow a Media360.
