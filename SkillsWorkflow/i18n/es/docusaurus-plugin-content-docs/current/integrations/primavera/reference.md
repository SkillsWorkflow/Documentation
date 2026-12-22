---
title: "Primavera: Referencia Técnica"
description: "Especificación de interfaz de la integración con el ERP Primavera: las vistas que intercambian datos maestros y documentos financieros con Skills Workflow."
sidebar_label: Referencia Técnica
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::info Referencia técnica
Esta página es la especificación de interfaz de la integración con Primavera: formatos de archivo, convenciones de nomenclatura y mapeos campo a campo. Está dirigida al equipo que implementa el intercambio.

Para saber qué hace esta integración y cómo se configura, consulte **[Primavera](./)**.
:::

### Descripción {#description}

Esta es la documentación de cómo funciona la integración entre el ERP Primavera y Skills Workflow. Esta documentación corresponde a Skills Workflow alojado en la nube.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

Basada en vistas.

El ERP estará instalado localmente en un servidor.

El alcance de los datos intercambiados en esta integración incluye:

---

### De Primavera a Skills Workflow {#from-primavera-to-skills-workflow}

Datos maestros

- Clientes
- Proveedores
- IVA
- Moneda
- Condiciones de pago
- Artículos
- Motivos de anulación

---

### De Skills Workflow a Primavera {#from-skills-workflow-to-primavera}

Documentos financieros

- Gastos
- Facturas
- Órdenes de compra

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

Los datos se intercambian mediante vistas disponibles en el sistema.

Documentos financieros

- Gastos
- Facturas
- Órdenes de compra

---

### Intercambio de Datos (entrada) {#data-exchange-inbound}

Los datos se intercambian mediante vistas disponibles en el sistema.

<Tabs
groupId="actions"
defaultValue="articles"
values={[
{label: 'Artículos', value: 'articles'},
{label: 'Cliente', value: 'client'},
{label: 'Moneda', value: 'currency'},
{label: 'Empleado', value: 'employee'},
{label: 'Tipo de ítem de gasto', value: 'expenseitemtype'},
{label: 'Motivo de anulación', value: 'reversalreason'},
{label: 'Proveedor', value: 'supplier'},
{label: 'IVA', value: 'vat'}
]
}>
<TabItem value="articles">

#### Skills Workflow recibe los artículos. {#articles-are-received-by-skills-workflow}

- Los artículos nuevos creados en Primavera se crean automáticamente en Skills Workflow.
- Cualquier cambio en los datos de los artículos también se sincroniza con Skills Workflow.
  Datos de artículos intercambiados

#### Los campos que se rellenan en Skills Workflow son: {#fields-that-are-populated-in-skills-workflow-are}

- Id
- Name
- VatDeductiblePercentage
- Action
- Mappings

</TabItem>

<TabItem value="client">

#### Cliente {#client}

Skills Workflow recibe los clientes.

- Los clientes nuevos creados en Primavera se crean automáticamente en Skills Workflow.
- Cualquier cambio en los datos de los clientes también se sincroniza con Skills Workflow.

#### Datos de Clientes Intercambiados {#clients-data-exchanged}

Campos que se rellenan en Skills Workflow:

- Id
- Name
- Street
- Street2
- City
- ZipPostal
- StateProvince
- TaxPayerNumber
- PaymentCondition
- Currency
- Country
- OtherDebtor
- Action

</TabItem>
<TabItem value="currency">

#### Moneda {#currency}

Skills Workflow recibe las monedas.

- Las monedas nuevas creadas en Primavera se crean automáticamente en Skills Workflow.
- Cualquier cambio en los datos de las monedas también se sincroniza con Skills Workflow.

#### Datos de Monedas Intercambiados {#currencies-data-exchanged}

Campos que se rellenan en Skills:

- Id
- Name
- Buy
- Sell
- ValueRound
- VatRound
- PriceRound
- Action

</TabItem>
<TabItem value="employee">

#### Empleado {#employee}

Skills Workflow recibe los empleados.

- Los empleados nuevos creados en Primavera se crean automáticamente en Skills Workflow.
- Cualquier cambio en los datos de los empleados también se sincroniza con Skills Workflow.

#### Datos de Empleados Intercambiados {#employees-data-exchanged}

Los campos que se rellenan en Skills Workflow:

- Id
- Name
- Action

</TabItem>
<TabItem value="expenseitemtype">

#### Tipo de Ítem de Gasto {#expense-item-type}

Skills Workflow recibe los gastos.

- Los ítems de gasto nuevos creados en Primavera se crean automáticamente en Skills Workflow.
- Cualquier cambio en los datos de los ítems de gasto también se sincroniza con Skills Workflow.

#### Datos de Ítems de Gasto Intercambiados {#expense-items-data-exchanged}

Los campos que se rellenarán en CETA:

- Id
- Company
- Name
- Value
- Vat
- VatDeductiblePercentage
- Action

</TabItem>
<TabItem value="expenseitemtype">

#### Tipo de Ítem de Gasto {#expense-item-type-1}

Skills Workflow recibe los gastos.

- Los ítems de gasto nuevos creados en Primavera se crean automáticamente en Skills Workflow.
- Cualquier cambio en los datos de los ítems de gasto también se sincroniza con Skills Workflow.

#### Datos de Ítems de Gasto Intercambiados {#expense-items-data-exchanged-1}

Los campos que se rellenarán en CETA:

- Id
- Company
- Name
- Value
- Vat
- VatDeductiblePercentage
- Action

</TabItem>

<TabItem value="reversalreason">

#### Motivo de Anulación {#reversal-reason}

Skills Workflow recibe los motivos de anulación.

- Los motivos de anulación nuevos creados en Primavera se crean automáticamente en Skills Workflow.
- Cualquier cambio en los datos de los motivos de anulación también se sincroniza con Skills Workflow.

#### Datos de Motivos de Anulación Intercambiados {#reversal-reasons-data-exchanged}

Los campos que se rellenarán en Skills Workflow:

- Id
- Company
- Name
- Action

</TabItem>
<TabItem value="supplier">

#### Proveedor {#supplier}

Skills Workflow recibe los proveedores.

- Los proveedores nuevos creados en Primavera se crean automáticamente en Skills Workflow.
- Cualquier cambio en los datos de los proveedores también se sincroniza con Skills Workflow.

#### Datos de Proveedores Intercambiados {#suppliers-data-exchanged}

Los campos que se rellenarán en Skills Workflow:

- Id
- Name
- Company
- Street
- Street 2
- City
- ZipPostal
- StateProvince
- TaxpayerNumber
- Payment Condition
- Currency
- OtherCreditor
- Action

</TabItem>
<TabItem value="vat">

#### IVA {#vat}

Skills Workflow recibe los valores de IVA.

- Los valores de IVA nuevos creados en Primavera se crean automáticamente en Skills Workflow.
- Cualquier cambio en los datos de IVA también se sincroniza con Skills Workflow.

#### Datos de IVA Intercambiados {#vat-data-exchanged}

Los campos que se rellenarán en Skills Workflow:

- Id
- Company
- Name
- Percentage
- Action

</TabItem>
</Tabs>

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow-1}

Los datos se intercambian mediante vistas disponibles en el sistema.

<Tabs
groupId="actions"
defaultValue="billitem"
values={[
{label: 'Ítem de factura', value: 'billitem'},
{label: 'Ítem de nota de crédito de cliente', value: 'clientcreditnoteitem'},
{label: 'Tipo de ítem de gasto', value: 'expenseitem'},
{label: 'Ítem de orden de compra', value: 'purchaseorderitem'},
{label: 'Ítem de factura de proveedor', value: 'supplierinvoiceitem'},
{label: 'Motivo de ítem de nota de proveedor', value: 'suppliernoteitem'}
]
}>
<TabItem value="billitem">

#### Ítem de Factura {#bill-item}

Skills Workflow envía los ítems de factura.

- Los ítems de factura nuevos creados en Skills Workflow se crean automáticamente en Primavera.
- Cualquier cambio en los datos de las facturas también se sincroniza con Primavera.

#### Datos de Ítems de Factura Intercambiados {#bill-item-data-exchanged}

Campos que se rellenan en Primavera:

- Oid
- Name
- CompanyId
- EstimateId
- EstimateHasProjectId
- EstimateAccountCode
- EstimateAccountName
- EstimateAccountBeginDate
- EstimateAccountEndDate
- EstimateAccountBillingClient
- BillId
- BillingClient
- OtherDebtor
- Currency
- Exchange
- TotalValue
- PaymentCondition
- YourReference
- Date
- Due
- CommercialClientName
- ProjectNumber
- ProjectName
- ProjectSequence
- ProjectYear
- Project
- ContractNumber
- ContractName
- ContractSequence
- ContractYear
- BillItemId
- Article
- Description
- Vat
- VatPercentage
- UnitPrice
- Discount
- Quantity
- ValueWithoutVat
- VatValue
- ValueWithVat
- ExternalId
- External
- ExternalItemId
- LineNumber
- Remarks
- AttentionLine
- EstimateNumber
- PrimaveraDocumentType
- CostCenter
- BillItemOrder
- WorkflowStateId
- PreviousWorkflowStateId
- KeepOnError

</TabItem>
<TabItem value="clientcreditnoteitem">

#### Ítem de Nota de Crédito de Cliente {#client-credit-note-item}

Skills Workflow envía las notas de crédito de cliente.

- Las notas de crédito de cliente nuevas creadas en Skills Workflow se crean automáticamente en Primavera.
- Cualquier cambio en los datos de las notas de crédito de cliente también se sincroniza con Primavera.

#### Datos de Notas de Crédito de Cliente Intercambiados {#credit-client-notes-data-exchanged}

Campos que se rellenan en Primavera:

- Oid
- Name
- CompanyId
- EstimateId
- EstimateHasProjectId
- EstimateAccountCode
- EstimateAccountName
- EstimateAccountBeginDate
- EstimateAccountEndDate
- EstimateAccountBillingClient
- ClientCreditNoteId
- BillingClient
- OtherDebtor
- Currency
- Exchange
- TotalValue
- PaymentCondition
- YourReference
- Date
- CommercialClientName
- ProjectNumber
- ProjectName
- ProjectSequence
- ProjectYear
- Project
- ContractNumber
- ContractName
- ContractSequence
- ContractYear
- ClientCreditNoteItemId
- Article
- Description
- Vat
- VatPercentage
- UnitPrice
- Discount
- Quantity
- ValueWithoutVat
- VatValue
- ValueWithVat
- Chargeback
- ReversalReason
- BillItem
- BillName
- ExternalId
- External
- ExternalItemId
- LineNumber
- EstimateNumber
- CostCenter
- ClientCreditNoteItemOrder
- WorkflowStateId
- PreviousWorkflowStateId
- BillNames
- KeepOnError

</TabItem>
<TabItem value="expenseitem">

#### Ítem de Gasto {#expense-item}

Skills Workflow envía los ítems de gasto.

- Los ítems de gasto nuevos creados en Skills Workflow se crean automáticamente en Primavera.
- Cualquier cambio en los datos de los ítems de gasto también se sincroniza con Primavera.

#### Datos de Ítems de Gasto Intercambiados {#expense-items-data-exchanged-2}

Campos que se rellenan en Primavera:

- Oid
- Name
- CompanyId
- ExpenseId
- Emission
- Due
- Employee
- Supplier
- OtherCreditor
- Currency
- Exchange
- TotalValue
- PaymentCondition
- ExpenseItemId
- CommercialClientName
- ProjectId
- ProjectBillingClient
- ProjectBeginDate
- ProjectEndDate
- ProjectNumber
- ProjectName
- ProjectSequence
- ProjectYear
- ContractNumber
- ContractName
- ContractSequence
- ContractYear
- ExpenseItemType
- Motive
- ValueWithoutVat
- VatValue
- Vat
- VatPercentage
- ValueWithVat
- CorrectionValue
- ExternalId
- ExternalName
- ExternalItemId
- LineNumber
- CostCenter
- PrimaveraDocumentType
- DocumentNumber
- ExpenseItemOrder
- WorkflowStateId
- PreviousWorkflowStateId
- KeepOnError

</TabItem>
<TabItem value="purchaseorderitem">

#### Ítem de Orden de Compra {#purchase-order-item}

Skills Workflow envía las órdenes de compra.

- Las órdenes de compra nuevas creadas en Skills Workflow se crean automáticamente en Primavera.
- Cualquier cambio en los datos de las órdenes de compra también se sincroniza con Primavera.

#### Datos de Órdenes de Compra Intercambiados {#purchase-orders-data-exchanged}

Los campos que se rellenan en Primavera:

- Oid
- Name
- EstimateId
- EstimateHasProjectId
- EstimateAccountCode
- EstimateAccountName
- EstimateAccountBeginDate
- EstimateAccountEndDate
- EstimateAccountBillingClient
- PurchaseOrderId
- Supplier
- OtherCreditor
- Currency
- Exchange
- TotalValue
- PaymentCondition
- YourReference
- Date
- CommercialClientName
- ProjectNumber
- ProjectName
- ProjectSequence
- ProjectYear
- ContractNumber
- ContractName
- ContractSequence
- ContractYear
- PurchaseOrderItemId
- Article
- Description
- Vat
- VatPercentage
- UnitPrice
- Discount
- Quantity
- ValueWithoutVat
- VatValue
- ValueWithVat
- ExternalId
- External
- ExternalItemId
- LineNumber
- EstimateNumber
- CostCenter
- Billed
- CompanyId
- PurchaseOrderItemOrder
- WorkflowStateId
- PreviousWorkflowStateId
- KeepOnError

</TabItem>
<TabItem value="supplierinvoiceitem">

#### Ítem de Factura de Proveedor {#supplier-invoice-item}

Skills Workflow envía las facturas de proveedor.

- Las facturas de proveedor nuevas creadas en Skills Workflow se crean automáticamente en Primavera.
- Cualquier cambio en los datos de las facturas de proveedor también se sincroniza con Primavera.

#### Datos de Facturas de Proveedor Intercambiados {#supplier-invoices-data-exchanged}

Los campos que se rellenarán en Primavera:

- Oid
- Name
- SupplierInvoiceId
- CompanyId
- Emission
- Due
- Supplier
- OtherCreditor
- Currency
- Exchange
- TotalValue
- PaymentCondition
- SupplierInvoiceItemId
- CommercialClientName
- ProjectId
- ProjectBillingClient
- ProjectBeginDate
- ProjectEndDate
- ProjectNumber
- ProjectName
- ProjectSequence
- ProjectYear
- ContractNumber
- ContractName
- ContractSequence
- ContractYear
- Article
- Description
- ValueWithoutVat
- VatValue
- Vat
- VatPercentage
- ValueWithVat
- ExternalId
- External
- ExternalItemId
- LineNumber
- CostCenter
- PrimaveraDocumentType
- SupplierInvoiceItemOrder
- WorkflowStateId
- PreviousWorkflowStateId
- KeepOnError

</TabItem>
<TabItem value="suppliernoteitem">

#### Ítem de Nota de Proveedor {#supplier-note-item}

Skills Workflow envía los ítems de nota de proveedor.

- Los ítems de nota de proveedor nuevos creados en Skills Workflow se crean automáticamente en Primavera.
- Cualquier cambio en los datos de los ítems de nota de proveedor también se sincroniza con Primavera.

#### Datos de Notas de Proveedor Intercambiados {#supplier-note-data-exchanged}

Los campos que se rellenarán en Primavera:

- Oid
- Name
- SupplierNoteId
- CompanyId
- Emission
- Due
- Supplier
- OtherCreditor
- Currency
- Exchange
- TotalValue
- PaymentCondition
- SupplierNoteItemId
- CommercialClientName
- ProjectId
- ProjectBillingClient
- ProjectBeginDate
- ProjectEndDate
- ProjectNumber
- ProjectName
- ProjectSequence
- ProjectYear
- ContractNumber
- ContractName
- ContractSequence
- ContractYear
- Article
- Description
- ValueWithoutVat
- VatValue
- Vat
- VatPercentage
- ValueWithVat
- ExternalId
- External
- ExternalItemId
- LineNumber
- CostCenter
- PrimaveraDocumentType
- SupplierNoteItemOrder
- WorkflowStateId
- PreviousWorkflowStateId
- KeepOnError

</TabItem>
</Tabs>

---

### Conclusión {#conclusion}

El contenido de este documento sienta las bases de la metodología de comunicación de datos y procesos entre Skills Workflow y las Agencias.
Las transferencias de datos y de procesos conocidas actualmente están recogidas en este documento, pero pueden crearse más a medida que se descubran necesidades adicionales de datos y de procesos.
