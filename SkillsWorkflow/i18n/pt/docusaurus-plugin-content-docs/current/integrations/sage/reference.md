---
title: "Sage: Referência Técnica"
description: "Especificação de interface da integração com o ERP Sage: as views que trocam dados mestre e documentos financeiros com o Skills Workflow."
sidebar_label: Referência Técnica
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::info Referência técnica
Esta página é a especificação de interface da integração Sage: formatos de ficheiro, convenções de nomenclatura e mapeamentos campo a campo. Destina-se à equipa que implementa a troca de dados.

Para saber o que esta integração faz e como é configurada, consulte **[Sage](./)**.
:::

### Descrição {#description}

Esta página documenta a integração entre o Sage e o Skills Workflow alojado na cloud.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

Baseada em Views.

O ERP será instalado localmente num servidor.

O âmbito dos dados trocados nesta integração inclui:

#### Do SAGE para o Skills Workflow {#from-sage-to-skills-workflow}

Dados mestre:

- Clients
- Suppliers
- VAT
- Currency
- Payment Conditions
- Articles
- Reversal Reasons
- Employees
- Expense Item Types

#### Do Skills Workflow para o SAGE {#from-skills-workflow-to-sage}

Documentos financeiros:

- Bills
- Client Credit Notes
- Expenses
- Purchase Orders
- Supplier Invoices
- Supplier Notes

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

Os dados são trocados através de Views disponíveis no sistema.

<Tabs
groupId="actions"
defaultValue="articles"
values={[
{label: 'Articles', value: 'articles'},
{label: 'Client', value: 'client'},
{label: 'Currency', value: 'currency'},
{label: 'Employee', value: 'employee'},
{label: 'Expense Item Type', value: 'expenseitemtype'},
{label: 'Payment Condition', value: 'paymentcondition'},
{label: 'Reversal Reason', value: 'reversalreason'},
{label: 'Supplier', value: 'supplier'},
{label: 'VAT', value: 'vat'}
]
}>

<TabItem value="articles">

#### Articles {#articles}

Os Articles são recebidos pelo Skills Workflow.

Os novos Articles criados no SAGE são criados automaticamente no Skills Workflow.
Qualquer alteração nos dados de Articles é também sincronizada com o Skills Workflow.

#### Dados de Articles Trocados {#articles-data-exchanged}

Os campos preenchidos no Skills Workflow são:

- CompanyId
- CompanyCode
- Active
- Name
- ExternalId
- InternalService
- VatDeductiblePercentage

</TabItem>
<TabItem value="client">

#### Client {#client}

Os Clients são recebidos pelo Skills Workflow.

- Os novos Clients criados no SAGE são criados automaticamente no Skills Workflow.
- Qualquer alteração nos dados de Clients é também sincronizada com o Skills Workflow.

#### Dados de Clients Trocados {#clients-data-exchanged}

Campos preenchidos no Skills Workflow:

- Name
- Street
- Street2
- City
- ZipPostal
- StateProvince
- Country
- TaxPayerNumber
- Active
- CompanyCode
- CompanyId
- PaymentConditionExternalId
- CurrencyExternalId
- ExternalId
- ApplyDefaultPaymentCondition
- SetFirstPaymentConditionIfExternalIdIsNull
- OtherDebtor

</TabItem>
<TabItem value="currency">

#### Currency {#currency}

Os Currencies são recebidos pelo Skills Workflow.

- Os novos Currencies criados no SAGE são criados automaticamente no Skills Workflow.
- Qualquer alteração nos dados de Currencies é também sincronizada com o Skills Workflow.

#### Dados de Currencies Trocados {#currencies-data-exchanged}

Campos preenchidos no Skills:

- CompanyId
- Active
- Name
- Symbol
- ExternalId
- Sell
- Buy
- Default
- Value Round
- Vat Round
- Price Round

</TabItem>
<TabItem value="employee">

#### Employee {#employee}

Os Employees são recebidos pelo Skills Workflow.

- Os novos Employees criados no SAGE são criados automaticamente no Skills Workflow.
- Qualquer alteração nos dados de Employees é também sincronizada com o Skills Workflow.

#### Dados de Employees Trocados {#employees-data-exchanged}

Os campos preenchidos no Skills Workflow:

- Id
- Name
- Action

</TabItem>
<TabItem value="expenseitemtype">

#### Expense Item Type {#expense-item-type}

Os Expense são recebidos pelo Skills Workflow.

- Os novos Expense Items criados no SAGE são criados automaticamente no Skills Workflow.
- Qualquer alteração nos dados de Expense Items é também sincronizada com o Skills Workflow.

#### Dados de Expense Items Trocados {#expense-items-data-exchanged}

Os campos que serão preenchidos no Skills Workflow:

- Id
- Company
- Name
- Value
- Vat
- VatDeductiblePercentage
- Action

</TabItem>
<TabItem value="paymentcondition">

#### Payment Conditions {#payment-conditions}

Os Payment Conditions são recebidos pelo Skills Workflow.

- Os novos Payment Conditions criados no SAGE são criados automaticamente no Skills Workflow.
- Qualquer alteração nos dados de Payment Conditions é também sincronizada com o Skills Workflow.

#### Dados de Payment Conditions Trocados {#payment-conditions-data-exchanged}

Os campos que serão preenchidos no Skills Workflow:

- CompanyId
- CompanyCode
- Active
- Name
- ExternalId
- Days
- Discount
- ClientDirect
- ClientDirectUpdatable
- HasTax
- HasTaxUpdatable

</TabItem>
<TabItem value="reversalreason">

#### Reversal Reason {#reversal-reason}

Os Reversal Reasons são recebidos pelo Skills Workflow.

- Os novos Reversal Reasons criados no SAGE são criados automaticamente no Skills Workflow.
- Qualquer alteração nos dados de Reversal Reasons é também sincronizada com o Skills Workflow.

#### Dados de Reversal Reasons Trocados {#reversal-reasons-data-exchanged}

Os campos que serão preenchidos no Skills Workflow:

- CompanyId
- CompanyCode
- Active
- Name
- ExternalId

</TabItem>
<TabItem value="supplier">

#### Supplier {#supplier}

Os Suppliers são recebidos pelo Skills Workflow.

- Os novos Suppliers' criados no SAGE são criados automaticamente no Skills Workflow.
- Qualquer alteração nos dados de Suppliers' é também sincronizada com o Skills Workflow.

#### Dados de Suppliers' Trocados {#suppliers-data-exchanged}

Os campos que serão preenchidos no Skills Workflow:

- CompanyId
- CompanyCode
- Active
- Name
- ExternalId
- TaxpayerNumber
- Street
- Street 2
- City
- ZipPostal
- StateProvince
- OtherCreditor
- PaymentConditionExternalId
- ApplyDefaultPaymentCondition
- CurrencyExternalId
- ApplyDefaultCurrency
- ApplyDeafultVat

</TabItem>
<TabItem value="vat">

#### Vat {#vat}

Os valores de Vat são recebidos pelo Skills Workflow.

- Os novos valores de Vat criados no SAGE são criados automaticamente no Skills Workflow.
- Qualquer alteração nos dados de Vat é também sincronizada com o Skills Workflow.

#### Dados de Vat Trocados {#vat-data-exchanged}

Os campos que serão preenchidos no Skills Workflow:

- CompanyId
- CompanyCode
- Active
- Name
- ExternalId
- Percentage
- Default

</TabItem>
</Tabs>

---

### Troca de Dados (Saída) {#data-exchange-outbound}

Os dados são trocados através de Views disponíveis no sistema.

<Tabs
groupId="actions"
defaultValue="billitem"
values={[
{label: 'Bill Item', value: 'billitem'},
{label: 'Client Credit Note Item', value: 'clientcreditnoteitem'},
{label: 'Expense Item', value: 'expenseitem'},
{label: 'Purchase Order Item', value: 'purchaseorderitem'},
{label: 'Supplier Invoice Item', value: 'supplierinvoiceitem'},
{label: 'Supplier Note Item', value: 'suppliernoteitem'}
]
}>

<TabItem value="billitem">

#### Bill Item {#bill-item}

Os Bill Items são enviados pelo Skills Workflow.

- Os novos Bills Items' criados no Skills Workflow são criados automaticamente no SAGE.
- Qualquer alteração nos dados de Bills é também sincronizada com o SAGE.

#### Dados de Bill Item Trocados {#bill-item-data-exchanged}

Campos preenchidos no SAGE:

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
- SAGEDocumentType
- CostCenter
- BillItemOrder
- WorkflowStateId
- PreviousWorkflowStateId
- KeepOnError

</TabItem>
<TabItem value="clientcreditnoteitem">

#### Credit Client Note {#credit-client-note}

Os Credit Client Notes são enviados pelo Skills Workflow.

- Os novos Credit Client Notes criados no Skills Workflow são criados automaticamente no SAGE.
- Qualquer alteração nos dados de Credit Client Notes é também sincronizada com o SAGE.

#### Dados de Credit Client Notes Trocados {#credit-client-notes-data-exchanged}

Campos preenchidos no SAGE:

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

#### Expense Item {#expense-item}

Os Expense Items são enviados pelo Skills Workflow.

- Os novos Expense Items criados no Skills Workflow são criados automaticamente no SAGE.
- Qualquer alteração nos dados de Expense Items é também sincronizada com o SAGE.

#### Dados de Expense Items Trocados {#expense-items-data-exchanged-1}

Campos preenchidos no SAGE:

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
- SAGEDocumentType
- DocumentNumber
- ExpenseItemOrder
- WorkflowStateId
- PreviousWorkflowStateId
- KeepOnError

</TabItem>
<TabItem value="purchaseorderitem">

#### Purchase Order Item {#purchase-order-item}

Os Purchase Orders são enviados pelo Skills Workflow.

Os novos Purchase Orders criados no Skills Workflow são criados automaticamente no SAGE.
Qualquer alteração nos dados de Purchase Orders é também sincronizada com o SAGE.

#### Dados de Purchase Orders Trocados {#purchase-orders-data-exchanged}

Os campos preenchidos no SAGE:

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

#### Supplier Invoice Item {#supplier-invoice-item}

Os Supplier Invoices são enviados pelo Skills Workflow.

- Os novos Supplier Invoices criados no Skills Workflow são criados automaticamente no SAGE.
- Qualquer alteração nos dados de Supplier Invoices é também sincronizada com o SAGE.

#### Dados de Supplier Invoices Trocados {#supplier-invoices-data-exchanged}

Os campos que serão preenchidos no SAGE:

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
- SAGEDocumentType
- SupplierInvoiceItemOrder
- WorkflowStateId
- PreviousWorkflowStateId
- KeepOnError

</TabItem>
<TabItem value="suppliernoteitem">

#### Supplier Note Item {#supplier-note-item}

Os Supplier Note Items são enviados pelo Skills Workflow.

- Os novos Supplier Noye Items criados no Skills Workflow são criados automaticamente no SAGE.
- Qualquer alteração nos dados de Supplier Note Items é também sincronizada com o SAGE.

#### Dados de Supplier Note Trocados {#supplier-note-data-exchanged}

Os campos que serão preenchidos no SAGE:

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
- SAGEDocumentType
- SupplierNoteItemOrder
- WorkflowStateId
- PreviousWorkflowStateId
- KeepOnError

</TabItem>

</Tabs>

---

### Conclusão {#conclusion}

O conteúdo deste documento estabelece a base da metodologia de comunicação de dados e de processos entre o Skills Workflow e as Agências. As transferências de dados e de processos atualmente conhecidas estão contidas neste documento, mas poderão ser criadas outras à medida que forem identificadas necessidades adicionais de dados e de processos.
