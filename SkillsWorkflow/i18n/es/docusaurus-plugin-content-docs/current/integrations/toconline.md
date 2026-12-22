---
title: 'TOConline'
description: "TOConline es la plataforma online certificada de contabilidad y facturación que usan muchas agencias en Portugal."
sidebar_label: TOConline
---

:::caution Alcance corregido a partir de la exportación del Marketplace
Esta página describía antes un único flujo de bill a factura. El paquete exportado (Module `TOC Online`, 32 archivos / 30 componentes distintos) es considerablemente mayor: también emite **notas de crédito de cliente** y **facturas de proveedor** en TOConline, y ejecuta una **sincronización diaria de datos maestros** de clientes, proveedores, servicios e impuestos. El flujo de bills que aparece más abajo es correcto y no ha cambiado; «Contenido del Paquete» y dos secciones nuevas cubren el resto.
:::

### Descripción {#description}

TOConline es la plataforma online certificada de contabilidad y facturación que usan muchas agencias en Portugal. Esta integración cierra el último paso manual del ciclo de facturación: una vez aprobado un bill en Skills Workflow, se emite automáticamente como factura en TOConline, y el número de factura vuelve directamente al bill.

Sin ella, alguien vuelve a teclear cada bill aprobado en la plataforma de contabilidad, lo que es lento, propenso a errores y deja a los dos sistemas en desacuerdo sobre lo que realmente se ha facturado. Con ella, aprobar *es* facturar, y cada bill de Skills Workflow lleva el número de documento de TOConline que le corresponde.

El mismo patrón de aprobar y enviar se aplica también a las notas de crédito de cliente y a las facturas de proveedor, y los clientes, los proveedores, los servicios y los tipos impositivos se mantienen sincronizados con TOConline en segundo plano para que los códigos a los que hacen referencia los bills sigan vigentes.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

La integración se entrega como un **paquete del Marketplace**, no como un job programado. Está basada en eventos y se ejecuta en el momento en que se aprueba un bill.

Skills Workflow se autentica en TOConline mediante **OAuth2**, con las credenciales de aplicación de la propia agencia. Las credenciales se guardan en una clave de configuración de Skills Workflow, nunca dentro de la propia automatización.

---

### Qué la Dispara {#what-triggers-it}

La integración se dispara con una única condición, deliberadamente estrecha: un bill que pasa:

| De la etapa | A la etapa |
| --- | --- |
| Under Approval | Integrated |

Cualquier otro cambio de etapa en un bill se ignora. Esto significa que un bill solo se emite una vez superada la aprobación, y que mover un bill entre otras etapas nunca lo facturará por accidente.

---

### Qué Ocurre en Cada Ejecución {#what-happens-on-each-run}

1. El cambio de etapa del bill dispara el webhook.
2. Skills Workflow se autentica en TOConline.
3. La cabecera del bill y sus líneas se leen de Skills Workflow.
4. El cliente se lee de TOConline, para recoger el número fiscal y la razón social oficiales que constan allí.
5. La factura se crea en TOConline.
6. El número de documento que devuelve TOConline se escribe en el bill de Skills Workflow, en el campo **External**.

El paso 6 es lo que hace auditable la integración: desde el bill en Skills Workflow, cualquiera puede ver la factura exacta que generó.

---

### Qué se Envía {#what-is-sent}

**Cabecera de la factura**

| Enviado a TOConline | Tomado de |
| --- | --- |
| Tipo de documento | Siempre se emite como factura (*FT*) |
| Fecha | La fecha en que se integra el bill |
| Cliente | El **TocOnlineClientCode** del cliente |
| Número fiscal del cliente | El registro del cliente en TOConline |
| Razón social del cliente | El registro del cliente en TOConline |
| Fecha de vencimiento | La fecha de vencimiento del bill |
| Notas | El número del bill, seguido del brief más reciente del documento |
| Referencia externa | El campo *Your Reference* del bill |

**Líneas de la factura**

| Enviado a TOConline | Tomado de |
| --- | --- |
| Código del ítem | El **TocOnlineServiceCode** del artículo |
| Descripción | La descripción del ítem del bill |
| Cantidad | La cantidad del ítem del bill |
| Precio unitario | El precio unitario del ítem del bill |
| Tipo de ítem | Siempre se envía como *Service* |

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

**Una aplicación de TOConline**: client id, client secret, URL base, scope y URL de callback, para que Skills Workflow pueda autenticarse. Se almacenan en una clave de configuración de Skills Workflow.

**Dos campos de usuario, rellenados:**

| Campo | En | Contiene |
| --- | --- | --- |
| `TocOnlineClientCode` | Client | El id de cliente del cliente en TOConline |
| `TocOnlineServiceCode` | Article | El código de ítem del artículo en TOConline |

Estos campos son el vínculo entre los dos sistemas. Un bill de un cliente sin `TocOnlineClientCode`, o que contenga un artículo sin `TocOnlineServiceCode`, no se puede emitir. Es la causa más habitual de fallos en esta integración, y conviene comprobar que ambos están rellenados antes de la puesta en producción.

**Dos etapas de workflow en el tipo de documento Bill**, llamadas **Under Approval** e **Integrated**, ya que el disparador se basa en esas etapas.

---

### Contenido del Paquete {#package-contents}

Instale el paquete desde el Marketplace. Tal como se exportó, contiene tres flujos de documentos financieros (Bill, Client Credit Note, Supplier Invoice), una sincronización diaria de datos maestros y 21 consultas con nombre de apoyo, no solo el flujo de bills.

| Flujo | Webhook | Automatización | Consultas clave |
| --- | --- | --- | --- |
| Bill → Factura | Toc Online - On Bill StageChanged (v2) | TocOnline - Integrate Bill (v4) | TocOnline-GetBillById, TocOnline-GetBillItemsById |
| Client Credit Note | Toc Online - On Client Credit Note Stage Changed (v2) | TocOnline- Integrate Credit Note (v3) | TocOnline-GetClientCreditNoteById, -ItemsById |
| Supplier Invoice | Toc Online - On Supplier Invoice Stage Changed (v1) | Toconline - Integrate Supplier Invoice (v2) | TocOnline-GetSupplierInvoiceById, -ItemsById |
| Datos maestros (diario) | — (`TocOnline - Scheduler`, diario) | TocOnline - Clients (v2), Services (v1), Suppliers (v1) | TocOnline-GetBillingClient, -GetCommercialClient, -GetClient, -GetCommercialClientCompany, -GetLastTocOnlineClientCode, -GetArticle, -GetLastTocOnlineServiceCode, -GetSupplier, -GetLastTocOnlineSupplierCode |
| Impuestos (bajo demanda) | — | TocOnline - Taxes (v3) | TocOnline-GetTaxByExternalIdAndCompany, -GetCompanyByCode |
| Tipos de ítem de gasto (bajo demanda) | — | TocOnline - Expense Item Types (v2) | TocOnline-GetExpenseItemType, -GetLastTocOnlineExpenseItemCode |

Además, la clave de configuración que contiene las credenciales de TOConline (con el alias `Config` en las automatizaciones, y que contiene al menos una URL base `api`).

---

### Notas de Crédito de Cliente y Facturas de Proveedor {#client-credit-notes-and-supplier-invoices}

El mismo patrón «aprobar → integrar» que se usa para los bills se aplica a otros dos tipos de documento:

- **Notas de crédito de cliente**: `Toc Online - On Client Credit Note Stage Changed` se dispara con la misma transición New → Integrated que los bills. `TocOnline- Integrate Credit Note` construye la nota de crédito y sus líneas (`TocOnline-GetClientCreditNoteById`, `-ItemsById`) y las envía a TOConline (`POST {api}/api/commercial_sales_documents`, y después `POST {api}/api/commercial_sales_document_lines` para las líneas, con una variante `PATCH` también presente para las actualizaciones), y escribe el resultado de vuelta (`PATCH /api/client-credit-notes/{id}`).
- **Facturas de proveedor**: `Toconline - Integrate Supplier Invoice` construye la factura (`TocOnline-GetSupplierInvoiceById`, `-ItemsById`) y la envía al endpoint de compras de TOConline (`POST {api}/api/v1/commercial_purchases_documents`, y después la vuelve a obtener por id), y escribe el resultado de vuelta (`PATCH /api/supplier-invoices/{id}`).

:::caution El filtro del webhook de Supplier Invoice parece estar roto
Las dos condiciones del filtro de `Toc Online - On Supplier Invoice Stage Changed` comprueban **ambas** `fromWorkflowStageName` (una contra `"Novo"`, otra contra `"Integrado"`), unidas con `AND`. Un mismo evento no puede tener su `fromWorkflowStageName` igual a dos valores distintos a la vez, de modo que, tal como está escrito, este filtro nunca puede coincidir con nada. Lo más probable es que la segunda condición debiera comprobar `toWorkflowStageName`. Hasta que eso se corrija, es probable que este webhook no se dispare nunca.
:::

### Sincronización de Datos Maestros {#master-data-sync}

`TocOnline - Clients`, `- Suppliers` y `- Services` obtienen cada una su lista respectiva de TOConline (`GET {api}/api/customers`, `/api/suppliers`, `/api/services`), resuelven cada registro contra Skills Workflow (asignando el siguiente `TocOnlineClientCode` / `TocOnlineSupplierCode` / `TocOnlineServiceCode` mediante la consulta `GetLastTocOnline...Code` correspondiente cuando crean uno) y crean o actualizan el billing client, el commercial client, el supplier o el service correspondiente, escribiendo el código asignado de vuelta mediante `PUT /api/v3/documentUserFieldValues`.

`TocOnline - Scheduler` se ejecuta a diario y pone en cola `Clients`, `Suppliers` y `Services` como trabajo en segundo plano (confirmado por la coincidencia de los ids de las automatizaciones). Además, `Clients` se exporta con su propio programador diario activo, por lo que actualmente se ejecuta tanto con su propia programación como a través del orquestador; probablemente es redundante más que perjudicial, ya que busca los registros existentes antes de crear.

`TocOnline - Taxes` (obtiene `GET {api}/api/taxes`, empareja por id externo y empresa, crea o actualiza `/api/v3/vats`) y `TocOnline - Expense Item Types` (obtiene `GET {api}/api/expense_categories`) son bajo demanda y no forman parte de la cadena del programador diario.

---

### Supervisión y Gestión de Errores {#monitoring-and-error-handling}

Cada ejecución queda registrada en el registro de la automatización dentro de Skills Workflow, incluido si se completó correctamente.

Si TOConline rechaza la factura, el bill conserva su etapa y no se escribe ningún número de documento de vuelta. Así, un fallo se ve como un bill que llegó a *Integrated* sin referencia External, y no como un bill que aparentemente se facturó sin que fuera así.

---

### Conviene Saber {#good-to-know}

- **La fecha de la factura es la fecha en que se integra el bill**, no la fecha propia del bill. Aprobar un bill tarde significa que la factura lleva la fecha posterior.
- **Cada línea se emite como un servicio.** Si la agencia factura bienes además de servicios, estos llegarán igualmente a TOConline como líneas de servicio.
- **Solo se emiten facturas.** Las notas de crédito y los documentos de proveedor no están cubiertos por este paquete.
- La integración es unidireccional. Cambiar una factura en TOConline no actualiza el bill en Skills Workflow, y volver a aprobar un bill no lo vuelve a emitir.
