---
id: jasmin
title: 'Jasmin'
description: "Integración con Jasmin: entran los datos maestros contables y se crean en Jasmin las facturas, órdenes de compra y facturas de proveedor aprobadas."
sidebar_label: Jasmin
---

### Descripción {#description}

Jasmin es la plataforma de contabilidad en la nube de Primavera BSS: el ERP de la agencia, donde se lleva la contabilidad y donde se emiten legalmente las facturas, las notas de crédito y los documentos de compra. Skills Workflow es donde se planifica, se entrega y se aprueba el trabajo al que corresponden esos documentos.

Es una de las integraciones financieras más amplias de la plataforma. Cubre el ciclo completo de los documentos en ambos sentidos, de modo que los equipos operativos trabajan en Skills Workflow y finanzas sigue trabajando en Jasmin, sin que ninguna de las partes vuelva a escribir los datos de la otra.

En la práctica se ocupa de dos tareas:

- **Traer la base contable**: los clientes, proveedores, monedas, condiciones de pago, impuestos, países, artículos de venta y artículos de compra se extraen de Jasmin, de modo que todo lo que se emite en Skills Workflow usa los mismos códigos con los que finanzas contabilizará.
- **Emitir los documentos**: las facturas, órdenes de compra y facturas de proveedor aprobadas se crean en Jasmin, y la referencia que asigna Jasmin se escribe de vuelta en el documento de Skills Workflow.

Este último punto es lo que hace que el ciclo sea auditable: desde cualquier documento de Skills Workflow, cualquiera puede ver exactamente qué documento de Jasmin produjo, sin abrir el ERP.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El intercambio se realiza a través de la API web de Jasmin. Skills Workflow se autentica con las credenciales de aplicación propias de la agencia y después llama directamente a Jasmin. No se necesitan archivos ni ninguna aplicación instalada localmente.

La integración **admite varias empresas**: una empresa de Skills Workflow corresponde a una cuenta y una suscripción concretas de Jasmin, por lo que un grupo con varias empresas puede contabilizar los documentos de cada una en su propia contabilidad.

Los dos sentidos funcionan de forma distinta:

- **Los clientes y los proveedores se extraen a diario**, recogiendo lo que se haya creado en Jasmin desde el día anterior.
- **El resto de los datos de referencia** (países, monedas, condiciones de pago, impuestos, artículos de venta y de compra, motivos de nota de crédito) se actualiza bajo demanda.
- **Los documentos se emiten a medida que se aprueban**, por eventos y no según una programación.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

| Recibido de Jasmin | Se convierte en Skills Workflow en |
| --- | --- |
| Clientes | Clientes de facturación y clientes comerciales, con su enlace a la empresa |
| Proveedores | Proveedores |
| Países, monedas, condiciones de pago | Los registros de referencia correspondientes |
| Impuestos | Tipos de IVA |
| Artículos de venta | Servicios |
| Artículos de compra | Tipos de partida de gasto |
| Motivos de nota | Motivos de anulación de notas de crédito |

---

### Intercambio de Datos (Desde Skills Workflow) {#data-exchange-from-skills-workflow}

| Documento | Se envía a Jasmin como | Cuándo |
| --- | --- | --- |
| **Bill** | Factura | La factura pasa de *Under Approval* a *Integrada* |
| **Supplier Invoice** | Factura de compra | La factura de proveedor pasa de *Novo* a *Integrado* |
| **Purchase Order** | Orden de compra | Se crea la orden de compra |
| **Client Credit Note** | Nota de crédito | *Actualmente desactivado; véase más abajo* |

Cada documento se confirma volviendo a leerlo en Jasmin después de crearlo, y la referencia resultante se guarda en el documento de Skills Workflow.

:::caution Las notas de crédito de cliente no se están enviando actualmente
El flujo de notas de crédito está completamente construido, pero el disparador que lo activa está desactivado en esta configuración, por lo que hoy las notas de crédito de cliente aprobadas no llegan a Jasmin. Todo lo demás no se ve afectado.
:::

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Una suscripción de Jasmin con acceso a la API**, además de las credenciales de aplicación con las que Skills Workflow se autentica.
- **La cuenta y la suscripción de Jasmin** en las que debe contabilizar cada empresa de Skills Workflow.
- **Las etapas de aprobación** indicadas arriba en los tipos de documento Bill y Supplier Invoice, ya que llegar a ellas es lo que emite el documento.

---

### A Tener en Cuenta {#good-to-know}

- **Los documentos solo se emiten una vez que han superado la aprobación.** Mover un documento entre otras etapas nunca lo emite por accidente.
- **Los datos de referencia tienen que entrar antes de que salgan los documentos**: una factura solo se puede emitir con clientes, impuestos y artículos que Jasmin ya conoce.
- **Cada empresa contabiliza en su propia contabilidad de Jasmin**, por lo que el mismo tenant puede dar servicio a varias entidades legales.
- La integración es unidireccional para cada documento: cambiar una factura en Jasmin no actualiza la factura en Skills Workflow.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

| Flujo | Webhook | Automatización | Consultas principales |
| --- | --- | --- | --- |
| Bill → Invoice | Jasmin-OnInvoiceStageUpdated (v3, Activo) | Jasmin-Integrate Invoice (v14) | Jasmin-GetBill, Jasmin-GetBillItems |
| Client Credit Note | Jasmin-OnCreditNoteCreated (v4, **Desactivado**) | Jasmin-IntegrateCreditNote (v9) | Jasmin-GetCreditNote, -Items |
| Supplier Invoice | Jasmin-OnSupplierInvoiceUpdated (v1, Activo) | Jasmin-Integrate Supplier Invoice (v4) | Jasmin-GetSupplierInvoice, -Items |
| Purchase Order | Jasmin-OnPurchaseOrderCreated (v3, Activo) | Jasmin-Integrate Purchase Order (v4) | Jasmin-GetPurchaseOrder, -Items |

| Datos maestros | Disparador | Automatización | Consultas principales |
| --- | --- | --- | --- |
| Customers | Diario | Jasmin - Customers (v6) | Jasmin-GetCompanies, -GetBillingClient, -GetCommercialClient, -GetClient |
| Suppliers | Diario | Jasmin - Suppliers (v8) | Jasmin-GetSuppliers |
| Countries | Bajo demanda | Jasmin - Countries (v2) | — |
| Currencies / Payment Conditions / Taxes | Bajo demanda | Jasmin- Currency PaymentCondition Tax (v5) | Jasmin-GetCurrencies, -GetPaymentConditions, -GetTaxes |
| Sales Items (servicios) | Bajo demanda | Jasmin - SalesItems (v4) | Jasmin-GetSalesItems |
| Purchase Items (tipos de gasto) | Bajo demanda | Jasmin - PurchaseItems (v2) | Jasmin-GetPurchaseItems, tabla personalizada `JasminTaxSchema` |
| Reversal Reasons | Bajo demanda | Jasmin - ReversalReason (v2) | Jasmin-GetMemoReasons |

Además de los **componentes de preparación e infraestructura**: `Jasmin - Initial Configuration` (crea los campos personalizados que necesita este paquete, `POST /api/v3/document-user-fields`), `Jasmin-CreateTaxSchemaCustomTable` (crea la tabla personalizada `JasminTaxSchema`), `Jasmin-OauthClientCredentials` (auxiliar compartido para el token de credenciales de cliente de OAuth2), `Jasmin-WebhookEndpoint` y `Jasmin - Webhook Received` (respectivamente, un componente vacío que no hace nada y un distribuidor genérico por tipo de evento; ninguno está conectado a un webhook en esta exportación) y la consulta con nombre `Jasmin-DocumentsNotSettled` (lista las facturas, los gastos y las facturas de proveedor todavía no liquidados; ninguna automatización exportada la llama).

Origen: archivos bajo `[Jasmin] [Integrations] ...` en la exportación del Marketplace (43 archivos, 42 componentes distintos tras eliminar un par de archivos adjuntos duplicado).

:::caution La integración de Client Credit Note está desactivada
`Jasmin-OnCreditNoteCreated` se exporta con `"active": false`: su automatización de destino, `Jasmin-IntegrateCreditNote`, existe y está Activa, pero actualmente nada la dispara (confirmado: el `automationId` del webhook coincide exactamente con el id de `Jasmin-IntegrateCreditNote`). Tal como se exportó, las notas de crédito de cliente no se envían a Jasmin.
:::

#### Cómo Funciona {#how-it-works}

Cada automatización que llama a Jasmin obtiene primero un token de credenciales de cliente de OAuth2 (`POST https://identity.primaverabss.com/connect/token`) antes de llamar a la API de Jasmin en `{Config.host}/{account}/{subscription}/...` (la cuenta y la suscripción se resuelven para cada documento a partir de los resultados de la consulta, ya que una empresa puede corresponder a una cuenta o una suscripción de Jasmin distinta).

**Documentos financieros** (los cuatro siguen la misma forma): el webhook se dispara en la transición de aprobación (Bill: Under Approval → "Integrada"; Supplier Invoice: "Novo" → "Integrado"; Credit Note y Purchase Order: al crearse) y llama a la automatización `Jasmin-Integrate ...` correspondiente, que construye el documento y sus líneas a partir de dos consultas con nombre, lo envía con `POST` al endpoint de Jasmin que corresponda (`billing/invoices`, `billing/memos`, `invoiceReceipt/invoices`, `purchases/orders`), lo vuelve a obtener por el id devuelto para confirmarlo y modifica el documento de Skills Workflow con la referencia de Jasmin (`PATCH /api/bills/{id}`, `/api/client-credit-notes/{id}`, `/api/supplier-invoices/{id}`, `/api/purchase-orders/{id}`).

**Datos maestros**: `Jasmin - Customers` y `Jasmin - Suppliers` se ejecutan a diario y extraen de Jasmin todo lo creado desde ayer (`salesCore/customerParties/odata`, `purchasesCore/supplierParties/odata`, ambos con `$filter` por `CreatedOn` e iterados por empresa mediante `Jasmin-GetCompanies`), resolviendo y creando o actualizando el cliente de facturación, el cliente comercial (más el enlace a la empresa) o el proveedor correspondiente. Las demás automatizaciones de datos maestros (`Countries`, `Currency PaymentCondition Tax`, `SalesItems`, `PurchaseItems`, `ReversalReason`) son extracciones bajo demanda de los datos de referencia de Jasmin (`corePatterns/countries`, `corePatterns/currencies`, `financialCore/paymentTerms`, `taxesCore/taxTypeCodes`, `salesCore/salesItems`, `purchasesCore/purchasesItems`, `logisticsCore/memoReasons`, todas mediante OData), cada una resuelta y creada en Skills Workflow (`/api/v3/countries`, `/api/v3/currencies`, `/api/v3/payment-conditions`, `/api/vats`, `/api/v3/services`, `/api/expense-item-types`, `/api/reversal-reasons`).

#### Puntos de Contacto con el Sistema Externo {#external-system-contact-points}

- Identidad de Jasmin: `POST https://identity.primaverabss.com/connect/token` (credenciales de cliente de OAuth2).
- API de Jasmin (`{Config.host}/{account}/{subscription}/...`): `salesCore/customerParties/odata`, `purchasesCore/supplierParties/odata`, `corePatterns/countries/odata`, `corePatterns/currencies/odata`, `financialCore/paymentTerms/odata`, `taxesCore/taxTypeCodes/odata`, `salesCore/salesItems/odata`, `purchasesCore/purchasesItems/odata`, `taxesCore/itemTaxSchemas/{id}`, `logisticsCore/memoReasons/odata`, `billing/invoices`, `billing/memos`, `invoiceReceipt/invoices`, `purchases/orders`.
- API y analíticas propias de Skills Workflow: las consultas con nombre indicadas arriba; `POST /api/v3/billing-clients`, `/api/v3/commercial-clients`, `/api/v3/commercial-client-companies`, `/api/v3/suppliers`, `/api/v3/countries`, `/api/v3/currencies`, `/api/v3/payment-conditions`, `/api/vats`, `/api/v3/services`, `/api/expense-item-types`, `/api/reversal-reasons`, `/api/v3/document-user-fields`, `/api/v3/custom-tables/...`.

#### Configuración {#configuration}

- Una clave de configuración `Config`: contiene el `host` y las credenciales de cliente de OAuth de Jasmin. Los valores no forman parte de la exportación.
- Tabla personalizada **`JasminTaxSchema`**: guarda en caché las búsquedas de esquemas de impuestos de Jasmin que se usan al resolver los impuestos de los artículos de compra.

#### Preguntas Abiertas {#open-questions}

- A partir de la exportación no se puede determinar si la desactivación del webhook de Credit Note fue intencionada (por ejemplo, porque las notas de crédito se gestionan de otra forma) o un descuido.
- `Jasmin-WebhookEndpoint` no hace nada (Start → Exit sin nada entre medias) y `Jasmin - Webhook Received` es un distribuidor genérico; ninguno tiene un archivo de webhook correspondiente en esta exportación, por lo que no se puede determinar qué los llama actualmente, si es que algo lo hace.
- Ninguna automatización exportada llama a `Jasmin-DocumentsNotSettled`.
