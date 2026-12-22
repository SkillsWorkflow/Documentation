---
id: granatum
title: 'Granatum'
description: "Integración con Granatum: entran clientes, proveedores y centros de coste/beneficio, y salen las facturas y órdenes de compra aprobadas como asientos."
sidebar_label: Granatum
---

### Descripción {#description}

Granatum es la plataforma de gestión financiera de la agencia: donde se planifica el flujo de caja y donde las entradas y salidas de dinero se registran en centros de coste y de beneficio. Skills Workflow es donde se gestiona el trabajo que genera ese dinero.

La integración mantiene los dos alineados para que los equipos comerciales trabajen en Skills Workflow y el equipo financiero siga trabajando en Granatum, sin que nadie tenga que escribir dos veces el mismo cliente, proveedor o documento.

En la práctica se ocupa de dos tareas:

- **Traer los datos maestros**: los clientes, proveedores y centros de coste/beneficio que ya existen en Granatum se crean y se mantienen actualizados en Skills Workflow, de modo que los documentos se emiten sobre los registros que finanzas usa realmente.
- **Enviar los datos financieros**: una vez aprobada una factura o una orden de compra, se escribe en Granatum como un asiento financiero (*lançamento*) y la referencia que asigna Granatum se guarda en el documento.

El resultado es que aprobar equivale a contabilizar. Finanzas deja de volver a teclear los documentos aprobados y cada documento de Skills Workflow lleva el asiento de Granatum que produjo, de modo que cualquiera puede rastrear uno a partir del otro sin abrir los dos sistemas.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El intercambio se realiza a través de la API web de Granatum, con una dirección y un token de acceso configurados por la agencia. No se necesitan archivos ni ninguna aplicación instalada localmente.

Los dos sentidos funcionan de forma distinta:

- **El envío de documentos está basado en eventos**: se dispara cuando el documento llega a la etapa que significa que está listo.
- **La extracción de datos maestros es un lote bajo demanda**, que se ejecuta cuando la agencia necesita actualizarlos.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

| Recibido de Granatum | Se convierte en Skills Workflow en |
| --- | --- |
| Clientes | Clientes comerciales y clientes de facturación, con el enlace a su empresa |
| Proveedores | Proveedores |
| Centros de coste y de beneficio | Productos comerciales |

Los registros ya importados conservan su identificador de Granatum, por lo que las ejecuciones posteriores actualizan el registro existente y no crean un duplicado.

---

### Intercambio de Datos (Desde Skills Workflow) {#data-exchange-from-skills-workflow}

**Facturas y Órdenes de Compra → Lançamentos (asientos financieros)**

Cuando una factura o una orden de compra cambia de etapa, se envía a Granatum como un asiento financiero y el resultado se escribe de vuelta en el documento.

El mismo mecanismo sirve para los dos tipos de documento, de modo que el dinero que se debe a la agencia y el dinero que la agencia debe se contabilizan de la misma forma.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Una cuenta de Granatum con acceso a la API**, además de la dirección y el token de acceso para Skills Workflow.
- **Códigos de centro de coste y de beneficio** en los registros de cliente que deban corresponder a los de Granatum.
- **La etapa** de los tipos de documento Bill y Purchase Order que significa "listo para contabilizar", ya que llegar a ella es lo que dispara el envío.

---

### A Tener en Cuenta {#good-to-know}

- **Los datos maestros entran y los documentos salen.** Granatum es el propietario de las listas de clientes, proveedores y centros de coste; Skills Workflow es el propietario de los documentos.
- **Los documentos quedan enlazados por la referencia del asiento de Granatum** almacenada en ellos tras un envío correcto.
- La actualización de los datos maestros se ejecuta bajo demanda y no según una programación fija, por lo que conviene volver a ejecutarla después de dar de alta un lote de nuevos clientes o proveedores en Granatum.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| Granatum-Lancamentos | Automatización | 1 | Activa | Envía una Bill o una Purchase Order a Granatum como asiento financiero y la enlaza de vuelta |
| Granatum-Bill-Stage | Webhook | 1 | Activo | Dispara `Granatum-Lancamentos` cuando cambia la etapa de una Bill |
| Granatum-PurchaseOrder-Stage | Webhook | 1 | Activo | Dispara `Granatum-Lancamentos` cuando cambia la etapa de una Purchase Order |
| Granatum-Clients | Automatización | 1 | Activa | Extrae los clientes de Granatum y crea o actualiza los clientes comerciales y de facturación correspondientes |
| Granatum-Suppliers | Automatización | 1 | Activa | Extrae los proveedores de Granatum |
| Granatum-Products | Automatización | 1 | Activa | Extrae los centros de coste/beneficio de Granatum como productos comerciales |
| Granatum-Client | Consulta | 1 | Activa | Resuelve un cliente existente para la sincronización de Clients |
| Granatum-Supplier | Consulta | 1 | Activa | Resuelve un proveedor existente para la sincronización de Suppliers |
| Granatum-CentroCustosLucro | Consulta | 1 | Activa | Lista los códigos de centro de coste/beneficio de los clientes para resolverlos en Granatum |
| Granatum-GetLancamentoById | Consulta | 1 | Activa | Construye los datos del asiento financiero de una Bill o una Purchase Order |
| Granatum-GetBillItemById | Consulta | 1 | Activa | Resuelve los datos de una línea de factura (artículo, IVA); ninguna automatización de esta exportación la llama |

Origen: `[Granatum] [Integrations] Lancamentos v1 (Automation) {Active}.json`, `[Granatum] [Integrations] Bill Stage v1 (Webhook) {Active}.json`, `[Granatum] [Integrations] Purchase Order Stage v1 (Webhook) {Active}.json`, `[Granatum] [Integrations] Clients v1 (Automation) {Active}.json`, `[Granatum] [Integrations] Suppliers v1 (Automation) {Active}.json`, `[Granatum] [Integrations] Products v1 (Automation) {Active}.json`, y las consultas con nombre anteriores.

#### Cómo Funciona {#how-it-works}

**Envío de un asiento financiero** (disparado por webhook, confirmado por la coincidencia del id de automatización `60d2e209-40d5-4309-a7e2-286c93628daf`): cualquiera de los dos webhooks dispara `Granatum-Lancamentos` con un evento `StageUpdated` de una `Bill` o una `PurchaseOrder`. La automatización ejecuta `Granatum-GetLancamentoById` para construir el asiento, lo envía con `POST` a Granatum (`{host}/v1/lancamentos?access_token=...`) y modifica el documento de origen con el resultado (`PATCH /api/bill/{id}` o `PATCH /api/purchase-orders/{id}`, según cuál lo haya disparado).

**Sincronización de los datos maestros** (todas bajo demanda: ningún programador ni webhook de esta exportación las dispara):
- `Granatum-Clients`: `GET {host}/v1/clientes` de Granatum, resuelve cada uno con `Granatum-Client` y crea o actualiza el cliente comercial, el cliente de facturación y su enlace con la empresa (`POST /api/v3/commercial-clients`, `POST /api/v3/billing-clients`, `POST /api/v3/commercial-client-companies`, o los `PATCH` correspondientes en la actualización).
- `Granatum-Suppliers`: `GET {host}/v1/fornecedores`, resuelto con `Granatum-Supplier`, `POST /api/v3/suppliers`.
- `Granatum-Products`: resuelve el código de centro de coste/beneficio de cada cliente (`Granatum-CentroCustosLucro`), lo obtiene de Granatum (`GET {host}/v1/centros_custo_lucro/{code}`) y lo crea como producto comercial (`POST /api/v3/commercial-products`).

#### Puntos de Contacto con el Sistema Externo {#external-system-contact-points}

- API de Granatum (`{host}` procedente de la clave de configuración `Config`, con el token como parámetro de consulta `access_token`): `GET /v1/clientes`, `GET /v1/fornecedores`, `GET /v1/centros_custo_lucro/{id}`, `POST /v1/lancamentos`.
- API y analíticas propias de Skills Workflow: consultas con nombre `Granatum-Client`, `Granatum-Supplier`, `Granatum-CentroCustosLucro`, `Granatum-GetLancamentoById`; `POST /api/v3/commercial-clients`, `POST /api/v3/billing-clients`, `POST /api/v3/commercial-client-companies`, `POST /api/v3/suppliers`, `POST /api/v3/commercial-products`, `PATCH /api/bill/{id}`, `PATCH /api/purchase-orders/{id}`.

#### Configuración {#configuration}

- Una clave de configuración `Config` (nombre exacto no confirmado más allá del alias `Config` usado en las automatizaciones): contiene el `host` y el `access_token` de Granatum. Los valores no forman parte de la exportación.

#### Preguntas Abiertas {#open-questions}

- A partir de la exportación no se puede determinar qué dispara `Granatum-Clients`, `Granatum-Suppliers` y `Granatum-Products` (una programación configurada fuera del JSON exportado o una acción manual).
- Ninguna automatización exportada llama a `Granatum-GetBillItemById`; no se puede determinar si la usa un componente ajeno a esta exportación o si no se usa.
