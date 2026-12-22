---
id: kamul
title: 'Kamul'
description: "Kamul es el ERP de la agencia: donde se llevan las cuentas de clientes y proveedores y donde se procesan las facturas y las órdenes de compra."
sidebar_label: Kamul
---

### Descripción {#description}

Kamul es el ERP de la agencia: donde se llevan las cuentas de clientes y proveedores y donde se procesan las facturas y las órdenes de compra. Skills Workflow es donde se gestiona el trabajo y donde se originan los documentos.

La integración mantiene los dos alineados para que los equipos comerciales trabajen en Skills Workflow y finanzas siga trabajando en Kamul, sin que nadie mantenga dos veces la misma lista de marcas, clientes, productos o proveedores.

Se ocupa de dos tareas:

- **Traer los datos maestros**: las marcas, clientes, productos y proveedores registrados en Kamul se crean y se mantienen actualizados en Skills Workflow cada día.
- **Enviar los documentos**: las facturas y las órdenes de compra se envían a Kamul y la referencia que asigna Kamul se escribe de vuelta en el documento.

También hace algo que las demás integraciones financieras no hacen: como Kamul no siempre responde de inmediato, la integración **sigue comprobando** los documentos que ha enviado y sobre los que todavía no hay una decisión, y los actualiza una vez que Kamul los ha procesado. Nada queda en un estado indefinido a la espera de que alguien se dé cuenta.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El intercambio se realiza a través de la API web de Kamul, con direcciones y credenciales configuradas por la agencia. No se necesitan archivos ni ninguna aplicación instalada localmente.

La integración se ejecuta con una **programación diaria** para los datos maestros. Una sola ejecución programada dirige las cuatro extracciones en secuencia (marcas, clientes, productos y proveedores), y cada una recoge lo que ha cambiado desde el día anterior.

Los documentos se envían **a medida que están listos**, y la comprobación de seguimiento de los documentos pendientes se ejecuta por separado.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

| Recibido de Kamul | Se convierte en Skills Workflow en |
| --- | --- |
| Marcas | Marcas |
| Clientes | Clientes comerciales y clientes de facturación, con su enlace a la empresa |
| Productos | Productos comerciales y de facturación, con su enlace a la empresa |
| Proveedores | Proveedores |

Los nuevos clientes pasan además a su etapa de apertura correcta en el momento de crearse, de modo que llegan listos para usarse y no en borrador.

---

### Intercambio de Datos (Desde Skills Workflow) {#data-exchange-from-skills-workflow}

| Documento | Se envía a Kamul como |
| --- | --- |
| **Bill** | Factura (*factura*) |
| **Purchase Order** | Orden de compra (*orden de compra*) |

A partir de entonces, cada documento enviado lleva una referencia de Kamul. Los documentos que siguen a la espera de respuesta se vuelven a comprobar en Kamul y se actualizan una vez que existe una decisión.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Una cuenta de Kamul con acceso a la API**, además de la dirección y las credenciales para Skills Workflow.
- **Confirmación de la etapa de apertura** a la que deben pasar los nuevos clientes cuando se importan.
- **Los tipos de documento** de Skills Workflow que corresponden a las facturas y a las órdenes de compra que se exportan.

---

### A Tener en Cuenta {#good-to-know}

- **La actualización de los datos maestros se ejecuta una vez al día**, por lo que un cliente o un proveedor creado en Kamul aparece en Skills Workflow en la siguiente ejecución y no de inmediato.
- **Los registros se emparejan por su identificador de Kamul**, almacenado en el registro de Skills Workflow.
- **Los documentos enviados no se dan por terminados al enviarlos**: la comprobación de pendientes es lo que cierra el ciclo, por lo que un documento que todavía no tiene referencia no está necesariamente perdido.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| Kamul-Integration Schedule | Automatización | 2 | Activa | Diaria: pone en cola las actualizaciones de Brands/Clients/Products/Suppliers |
| Kamul-Brands | Automatización | 2 | Activa (programador propio desactivado; véase más abajo) | Extrae las marcas modificadas en Kamul |
| Kamul-Clients | Automatización | 3 | Activa (programador propio desactivado; véase más abajo) | Extrae los clientes modificados en Kamul y mueve los nuevos a la etapa correcta |
| Kamul-Products | Automatización | 3 | Activa (programador propio desactivado; véase más abajo) | Extrae los productos modificados en Kamul |
| Kamul-Suppliers | Automatización | 3 | Activa (programador propio desactivado; véase más abajo) | Extrae los proveedores modificados en Kamul |
| Kamul-Bill | Automatización | 3 | Activa | Envía una factura a Kamul como factura ("factura") |
| Kamul-PurchaseOrder | Automatización | 2 | Activa | Envía una orden de compra a Kamul ("ordencompra") |
| Kamul-UpdatePendingDocuments | Automatización | 1 | Activa | Comprueba en Kamul el estado de las facturas y órdenes de compra todavía pendientes y las modifica |
| Kamul-GetBrand, Kamul-GetClient, Kamul-GetProduct, Kamul-GetSupplier | Consulta | 1–3 | Activa | Resuelven los registros existentes en cada sincronización de datos maestros |
| Kamul-GetClientTransitionByName | Consulta | 1 | Activa | Resuelve la transición de workflow que se aplica a un cliente recién creado |
| Kamul-GetStageByName | Consulta | 1 | Activa | Resuelve una etapa de workflow por nombre; ninguna automatización de esta exportación la llama |
| Kamul-BillById | Consulta | 5 | Activa | Construye los datos de salida de una factura |
| Kamul-PurchaseOrderById | Consulta | 2 | Activa | Construye los datos de salida de una orden de compra |
| Kamul-DocumentsPending | Consulta | 1 | Activa | Lista las facturas y órdenes de compra que siguen a la espera de una respuesta de Kamul |

Origen: `[Kamul] [Integrations] Integration Schedule v2 (Automation) {Active}.json`, `[Kamul] [Integrations] Brands v2 (Automation) {Active}.json`, `[Kamul] [Integrations] Clients v3 (Automation) {Active}.json`, `[Kamul] [Integrations] Products v3 (Automation) {Active}.json`, `[Kamul] [Integrations] Suppliers v3 (Automation) {Active}.json`, `[Kamul] [Integrations] Bill v3 (Automation) {Active}.json`, `[Kamul] [Integrations] Purchase Order v2 (Automation) {Active}.json`, `[Kamul] [Integrations] Update Pending Documents v1 (Automation) {Active}.json`, y las consultas con nombre anteriores.

:::info Los programadores individuales están desactivados, pero la sincronización diaria sigue ejecutándose
`Kamul-Brands`, `Kamul-Clients`, `Kamul-Products` y `Kamul-Suppliers` se exportan cada una con su propio programador con `isActive: false`, pero el programador de `Kamul-Integration Schedule` **sí** está activo, se ejecuta a diario y pone en cola las cuatro directamente por id de automatización con `since: yesterday`. Por tanto, la sincronización diaria de datos maestros está activa; solo está desactivada la programación independiente de cada automatización (ahora redundante), muy probablemente porque se consolidaron bajo el único orquestador.
:::

#### Cómo Funciona {#how-it-works}

1. `Kamul-Integration Schedule` se ejecuta a diario y pone en cola `Kamul-Brands`, `Kamul-Clients`, `Kamul-Products` y `Kamul-Suppliers` como trabajo en segundo plano, cada una con `since: <yesterday>`.
2. Cada extracción llama a un endpoint de exportación de Kamul (`GET {host}/api/exportdata/marcaget|entidadget|productoget?fecha=...`, con las entidades filtradas por `IDTipoEntidad=CLT` para los clientes / `PRV` para los proveedores), resuelve cada registro en Skills Workflow (`Kamul-GetBrand` / `Kamul-GetClient` / `Kamul-GetProduct` / `Kamul-GetSupplier`) y lo crea o lo actualiza. Los nuevos clientes pasan además a la etapa correcta mediante `Kamul-GetClientTransitionByName`.
3. `Kamul-Bill` y `Kamul-PurchaseOrder`, disparadas bajo demanda, construyen los datos de salida (`Kamul-BillById` / `Kamul-PurchaseOrderById`, además de una búsqueda del código ISO de la moneda), los envían a Kamul (`POST {host}/api/integraptos/factura` o `.../ordencompra`) y escriben el resultado de vuelta en el documento.
4. `Kamul-UpdatePendingDocuments`, disparada bajo demanda, ejecuta `Kamul-DocumentsPending` para encontrar las facturas y órdenes de compra que siguen en espera, vuelve a consultar cada una en Kamul por su id externo (`GET .../integraptos/factura?PresupuestoID=...&OrigenDatos=Skills`, `.../ordencompra?OrdenCompraID=...`) y modifica el documento (`PATCH /api/bills/{id}`, `PATCH /api/purchase-orders/{id}`) una vez que Kamul tiene una respuesta.

#### Puntos de Contacto con el Sistema Externo {#external-system-contact-points}

- API de Kamul (`{host}` / `{hostUat}` procedentes de una clave de configuración `Config`; tenga en cuenta que `Kamul-PurchaseOrder` y `Kamul-UpdatePendingDocuments` usan `hostUat`, lo que sugiere que las órdenes de compra y la consulta de estado pueden estar ejecutándose en un entorno de Kamul de UAT o de pruebas y no en producción; véase Preguntas Abiertas): `GET /api/exportdata/marcaget`, `.../entidadget`, `.../productoget`; `POST /api/integraptos/factura`, `.../ordencompra`; `GET /api/integraptos/factura`, `.../ordencompra` (consulta de estado).
- API y analíticas propias de Skills Workflow: las consultas con nombre anteriores; `POST /api/v3/brands`, `POST /api/v3/commercial-clients`, `POST /api/v3/billing-clients`, `POST /api/v3/commercial-client-companies`, `POST /api/v3/commercial-products`, `POST /api/v3/billing-products`, `POST /api/v3/commercial-product-companies`, `POST /api/v3/suppliers`, `PATCH /api/bills/{id}`, `PATCH /api/purchase-orders/{id}`; `GET /api/v3/iso-codes/lookup`.

#### Configuración {#configuration}

- Una clave de configuración `Config`: contiene el `host`, el `hostUat` y las credenciales de Kamul. Los valores no forman parte de la exportación.

#### Preguntas Abiertas {#open-questions}

- `Kamul-PurchaseOrder` y `Kamul-UpdatePendingDocuments` llaman a `Config.hostUat`, mientras que las extracciones de datos maestros y `Kamul-Bill` llaman a `Config.host`. A partir de la exportación no se puede determinar si esto es intencionado (una integración de UAT realmente separada para esos flujos) o un resto de las pruebas.
- Ninguna automatización exportada llama a `Kamul-GetStageByName`.
