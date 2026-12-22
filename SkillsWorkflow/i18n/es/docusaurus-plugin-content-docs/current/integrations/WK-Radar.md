---
id: wk-radar
title: 'WK Radar'
description: "WK Radar es el ERP de la agencia: donde están las cuentas de clientes y proveedores y donde se procesan los pedidos de venta y de compra."
sidebar_label: WK Radar
---

### Descripción {#description}

WK Radar es el ERP de la agencia: donde están las cuentas de clientes y proveedores y donde se procesan los pedidos de venta y las órdenes de compra. Skills Workflow es donde se gestiona el trabajo y donde se originan los documentos.

La integración mantiene los dos alineados para que los equipos comerciales trabajen en Skills Workflow y finanzas siga trabajando en WK Radar, sin que ninguna de las partes mantenga las listas de la otra.

Se ocupa de dos tareas:

- **Traer los datos maestros**: los clientes, proveedores y servicios activos registrados en WK Radar se crean y se mantienen actualizados en Skills Workflow cada día, de modo que los documentos se emiten sobre registros que finanzas reconoce.
- **Enviar los documentos**: las facturas y las facturas de proveedor se registran en WK Radar como pedidos de venta y órdenes de compra, y la referencia que asigna WK Radar se escribe de vuelta en el documento.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El intercambio se realiza a través de la API web de WK Radar. Skills Workflow se autentica para obtener un token y después llama directamente a WK Radar. No se necesitan archivos ni ninguna aplicación instalada localmente.

Los datos maestros se actualizan con una **programación diaria**, que extrae en secuencia los proveedores, los clientes y los servicios. Para no perder las ediciones tardías, cada ejecución mira más atrás de un solo día y no solo las 24 horas anteriores.

Los documentos se envían **a medida que se aprueban**, no según una programación.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

| Recibido de WK Radar | Se convierte en Skills Workflow en |
| --- | --- |
| Clientes activos | Clientes de facturación |
| Proveedores activos | Proveedores |
| Servicios | Servicios |

Solo se importan los registros marcados como activos en WK Radar, por lo que los clientes y proveedores dados de baja no vuelven a aparecer.

---

### Intercambio de Datos (Desde Skills Workflow) {#data-exchange-from-skills-workflow}

| Documento | Se envía a WK Radar como |
| --- | --- |
| **Bill** | Pedido de venta (*pedido*) |
| **Supplier Invoice** | Orden de compra (*ordem de compra*) |

La referencia que devuelve WK Radar se guarda en el documento de Skills Workflow.

:::caution El envío de facturas no está activo actualmente
El flujo de facturas está completamente construido, pero el disparador que lo activa está desactivado en esta configuración, por lo que actualmente las facturas aprobadas no llegan a WK Radar por sí solas. El flujo de facturas de proveedor y la actualización diaria de los datos maestros no se ven afectados.
:::

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Una cuenta de WK Radar con acceso a la API**, además de la dirección y las credenciales para Skills Workflow.
- **Las etapas** de los tipos de documento Bill y Supplier Invoice que significan "aprobado y listo para registrar".
- **Registros de cliente y de proveedor con sus identificadores de WK Radar**, para que los documentos se resuelvan a las cuentas correctas.

---

### A Tener en Cuenta {#good-to-know}

- **La actualización diaria mira más de un día atrás**, por lo que un registro editado en WK Radar después de que la ejecución de ese día haya terminado se recoge igualmente.
- **Solo se importan los registros activos**: los clientes y proveedores inactivos de WK Radar se dejan fuera por diseño.
- **Los documentos se emparejan por su referencia de WK Radar**, almacenada en el documento de Skills Workflow tras un registro correcto.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| WKRadar-ScheduledUpdate | Automatización | 2 | Activa | Diaria: pone en cola las actualizaciones de Suppliers/Clients/Services |
| WKRadar-Authenticate | Automatización | 2 | Activa | Auxiliar compartido: obtiene un token de la API de WK Radar |
| WKRadar-Clients | Automatización | 2 | Activa | Extrae de WK Radar los clientes activos modificados desde una fecha determinada |
| WKRadar-Suppliers | Automatización | 2 | Activa | Extrae los proveedores activos modificados desde una fecha determinada |
| WKRadar-Services | Automatización | 2 | Activa | Extrae los servicios de WK Radar |
| WKRadar-IntegrateBill | Automatización | 2 | Activa | Envía una factura a WK Radar como pedido de venta ("Pedido") |
| WKRadar-BillStageChanged | Webhook | 1 | **Desactivado** (`active: false`) | Dispararía `WKRadar-IntegrateBill` cuando una Bill llega a "Integrated"; actualmente está apagado y su URL apunta a un tenant `playground-dev` |
| WKRadar-IntegrateSupplierInvoice | Automatización | 1 | Activa | Envía una factura de proveedor a WK Radar como orden de compra |
| WKRadar-GetClient | Consulta | 2 | Activa | Resuelve un cliente existente para la sincronización de Clients |
| WKRadar-GetSupplier | Consulta | 2 | Activa | Resuelve un proveedor existente para la sincronización de Suppliers |
| WKRadar-GetService | Consulta | 2 | Activa | Resuelve un servicio existente para la sincronización de Services |
| WKRadar-GetBillById | Consulta | 3 | Activa | Construye los datos de salida de una factura |
| WKRadar-GetSupplierInvoiceById | Consulta | 1 | Activa | Construye los datos de salida de una factura de proveedor |

Origen: `[WK Radar] [Integrations] WKRadar-ScheduledUpdate v2 (Automation) {Active}.json`, `[WK Radar] [Integrations] WKRadar-Authenticate v2 (Automation) {Active}.json`, `[WK Radar] [Integrations] WKRadar-Clients v2 (Automation) {Active}.json`, `[WK Radar] [Integrations] WKRadar-Suppliers v2 (Automation) {Active}.json`, `[WK Radar] [Integrations] WKRadar-Services v2 (Automation) {Active}.json`, `[WK Radar] [Integrations] WKRadar-IntegrateBill v2 (Automation) {Active}.json`, `[WK Radar] [Integrations] WKRadar-BillStageChanged v1 (Webhook) {Active}.json`, `[WK Radar] [Integrations] WKRadar-IntegrateSupplierInvoice v1 (Automation) {Active}.json`, y las consultas con nombre anteriores.

#### Cómo Funciona {#how-it-works}

1. `WKRadar-ScheduledUpdate` se ejecuta a diario, calcula una fecha 10 días anterior a ayer y pone en cola `WKRadar-Suppliers`, `WKRadar-Clients` y `WKRadar-Services` como trabajo en segundo plano con esa fecha.
2. Cada extracción se autentica mediante `WKRadar-Authenticate` (`POST {host}/wk.api/api/v1/token`), llama al endpoint correspondiente de WK Radar (`GET /wk.api/api/empresarial/v1/cliente|fornecedor|servico`, filtrado por fecha de modificación y por `Situacao=Ativo` para clientes y proveedores), resuelve cada registro en Skills Workflow (`WKRadar-GetClient` / `WKRadar-GetSupplier` / `WKRadar-GetService`) y lo crea o lo actualiza.
3. `WKRadar-IntegrateBill` ejecuta `WKRadar-GetBillById`, después `POST {host}/RadarWebWebServices/Areas/comercial/Comercial.svc/json/GravarPedido` para registrar el pedido de venta, y modifica la factura (`PATCH /api/bills/{id}`) con el resultado. Está diseñada para dispararse por webhook (la forma de su cuerpo espera `event.documentId.id`), pero el único webhook correspondiente de la exportación, `WKRadar-BillStageChanged`, está desactivado.
4. `WKRadar-IntegrateSupplierInvoice` sigue el mismo patrón para las órdenes de compra (`WKRadar-GetSupplierInvoiceById`, `POST {host}/api/compras/v1/ordem-compra`, `PATCH /api/supplier-invoices/{id}`); en esta exportación no se incluye ningún webhook para ella.

#### Puntos de Contacto con el Sistema Externo {#external-system-contact-points}

- API de WK Radar (`{host}` procedente de una clave de configuración `Config`): `POST /wk.api/api/v1/token`, `GET /wk.api/api/empresarial/v1/cliente`, `.../fornecedor`, `.../servico`, `POST /RadarWebWebServices/.../GravarPedido`, `POST /api/compras/v1/ordem-compra`.
- API y analíticas propias de Skills Workflow: las consultas con nombre anteriores; `POST /api/v3/billing-clients`, `POST /api/v3/suppliers`, `POST /api/v3/services`, `PATCH /api/bills/{id}`, `PATCH /api/supplier-invoices/{id}`.

#### Configuración {#configuration}

- Una clave de configuración `Config`: contiene el host y las credenciales de WK Radar. Los valores no forman parte de la exportación.

#### Preguntas Abiertas {#open-questions}

- `WKRadar-BillStageChanged` está desactivado y apunta a la URL de un tenant `playground-dev`; a partir de la exportación no se puede determinar si la integración de facturas debe reactivarse con un webhook de producción o si fue sustituida por otra cosa.
- En esta exportación no se incluye ningún webhook para `WKRadar-IntegrateSupplierInvoice`; no se puede determinar qué la dispara actualmente, si es que algo lo hace.
