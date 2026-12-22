---
title: "Primavera: Referência Técnica"
description: "Especificação de interface da integração com o ERP Primavera: as views que trocam dados mestres e documentos financeiros com o Skills Workflow."
sidebar_label: Referência Técnica
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::info Referência técnica
Esta página é a especificação de interface da integração Primavera: formatos de arquivo, convenções de nomenclatura e mapeamentos campo a campo. Destina-se à equipe que implementa a troca de dados.

Para saber o que esta integração faz e como ela é configurada, consulte **[Primavera](./)**.
:::

### Descrição {#description}

Esta é a Documentação de como funciona a Integração entre o ERP Primavera e o Skills Workflow. Esta documentação se refere ao Skills Workflow localizado na Nuvem.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

Baseada em Views.

O ERP será instalado localmente em um servidor.

O escopo dos dados trocados nesta integração inclui:

---

### Do Primavera para o Skills Workflow {#from-primavera-to-skills-workflow}

Dados mestres

- Clients
- Suppliers
- VAT
- Currency
- Payment Conditions
- Articles
- Reversal Reasons

---

### Do Skills Workflow para o Primavera {#from-skills-workflow-to-primavera}

Documentos Financeiros

- Expenses
- Invoices/Bills
- Purchase Orders

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

Os dados são trocados por meio de Views disponíveis no sistema.

Documentos Financeiros

- Expenses
- Invoices/Bills
- Purchase Orders

---

### Troca de Dados (entrada) {#data-exchange-inbound}

Os dados são trocados por meio de Views disponíveis no sistema.

<Tabs
groupId="actions"
defaultValue="articles"
values={[
{label: 'Artigos', value: 'articles'},
{label: 'Cliente', value: 'client'},
{label: 'Moeda', value: 'currency'},
{label: 'Funcionário', value: 'employee'},
{label: 'Tipo de Item de Despesa', value: 'expenseitemtype'},
{label: 'Motivo de Estorno', value: 'reversalreason'},
{label: 'Fornecedor', value: 'supplier'},
{label: 'IVA', value: 'vat'}
]
}>
<TabItem value="articles">

#### Os Articles são recebidos pelo Skills Workflow. {#articles-are-received-by-skills-workflow}

- Os novos Articles criados no Primavera são criados automaticamente no Skills Workflow.
- Qualquer alteração nos dados dos Articles também é sincronizada com o Skills Workflow.
  Dados de Articles Trocados

#### Os campos preenchidos no Skills Workflow são: {#fields-that-are-populated-in-skills-workflow-are}

- Id
- Name
- VatDeductiblePercentage
- Action
- Mappings

</TabItem>

<TabItem value="client">

#### Cliente {#client}

Os Clients são recebidos pelo Skills Workflow.

- Os novos Clients criados no Primavera são criados automaticamente no Skills Workflow.
- Qualquer alteração nos dados dos Clients também é sincronizada com o Skills Workflow.

#### Dados de Clients Trocados {#clients-data-exchanged}

Campos preenchidos no Skills Workflow:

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

#### Moeda {#currency}

As Currencies são recebidas pelo Skills Workflow.

- As novas Currencies criadas no Primavera são criadas automaticamente no Skills Workflow.
- Qualquer alteração nos dados das Currencies também é sincronizada com o Skills Workflow.

#### Dados de Currencies Trocados {#currencies-data-exchanged}

Campos preenchidos no Skills:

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

#### Funcionário {#employee}

Os Employees são recebidos pelo Skills Workflow.

- Os novos Employees criados no Primavera são criados automaticamente no Skills Workflow.
- Qualquer alteração nos dados dos Employees também é sincronizada com o Skills Workflow.

#### Dados de Employees Trocados {#employees-data-exchanged}

Os campos preenchidos no Skills Workflow:

- Id
- Name
- Action

</TabItem>
<TabItem value="expenseitemtype">

#### Tipo de Item de Despesa {#expense-item-type}

Os Expense são recebidos pelo Skills Workflow.

- Os novos Expense Items criados no Primavera são criados automaticamente no Skills Workflow.
- Qualquer alteração nos dados dos Expense Items também é sincronizada com o Skills Workflow.

#### Dados de Expense Items Trocados {#expense-items-data-exchanged}

Os campos que serão preenchidos no CETA:

- Id
- Company
- Name
- Value
- Vat
- VatDeductiblePercentage
- Action

</TabItem>
<TabItem value="expenseitemtype">

#### Tipo de Item de Despesa {#expense-item-type-1}

Os Expense são recebidos pelo Skills Workflow.

- Os novos Expense Items criados no Primavera são criados automaticamente no Skills Workflow.
- Qualquer alteração nos dados dos Expense Items também é sincronizada com o Skills Workflow.

#### Dados de Expense Items Trocados {#expense-items-data-exchanged-1}

Os campos que serão preenchidos no CETA:

- Id
- Company
- Name
- Value
- Vat
- VatDeductiblePercentage
- Action

</TabItem>

<TabItem value="reversalreason">

#### Motivo de Estorno {#reversal-reason}

Os Reversal Reasons são recebidos pelo Skills Workflow.

- Os novos Reversal Reasons criados no Primavera são criados automaticamente no Skills Workflow.
- Qualquer alteração nos dados dos Reversal Reasons também é sincronizada com o Skills Workflow.

#### Dados de Reversal Reasons Trocados {#reversal-reasons-data-exchanged}

Os campos que serão preenchidos no Skills Workflow:

- Id
- Company
- Name
- Action

</TabItem>
<TabItem value="supplier">

#### Fornecedor {#supplier}

Os Suppliers são recebidos pelo Skills Workflow.

- Os novos Suppliers criados no Primavera são criados automaticamente no Skills Workflow.
- Qualquer alteração nos dados dos Suppliers também é sincronizada com o Skills Workflow.

#### Dados de Suppliers Trocados {#suppliers-data-exchanged}

Os campos que serão preenchidos no Skills Workflow:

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

Os valores de Vat são recebidos pelo Skills Workflow.

- Os novos valores de Vat criados no Primavera são criados automaticamente no Skills Workflow.
- Qualquer alteração nos dados de Vat também é sincronizada com o Skills Workflow.

#### Dados de Vat Trocados {#vat-data-exchanged}

Os campos que serão preenchidos no Skills Workflow:

- Id
- Company
- Name
- Percentage
- Action

</TabItem>
</Tabs>

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow-1}

Os dados são trocados por meio de Views disponíveis no sistema.

<Tabs
groupId="actions"
defaultValue="billitem"
values={[
{label: 'Item de Fatura', value: 'billitem'},
{label: 'Item de Nota de Crédito de Cliente', value: 'clientcreditnoteitem'},
{label: 'Tipo de Item de Despesa', value: 'expenseitem'},
{label: 'Item de Ordem de Compra', value: 'purchaseorderitem'},
{label: 'Item de Fatura de Fornecedor', value: 'supplierinvoiceitem'},
{label: 'Motivo de Item de Nota de Fornecedor', value: 'suppliernoteitem'}
]
}>
<TabItem value="billitem">

#### Item de Fatura {#bill-item}

Os Bill Items são enviados pelo Skills Workflow.

- Os novos Bills Items criados no Skills Workflow são criados automaticamente no Primavera.
- Qualquer alteração nos dados dos Bills também é sincronizada com o Primavera.

#### Dados de Bill Item Trocados {#bill-item-data-exchanged}

Campos preenchidos no Primavera:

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

#### Item de Nota de Crédito de Cliente {#client-credit-note-item}

Os Credit Client Notes são enviados pelo Skills Workflow.

- Os novos Credit Client Notes criados no Skills Workflow são criados automaticamente no Primavera.
- Qualquer alteração nos dados dos Credit Client Notes também é sincronizada com o Primavera.

#### Dados de Credit Client Notes Trocados {#credit-client-notes-data-exchanged}

Campos preenchidos no Primavera:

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

#### Item de Despesa {#expense-item}

Os Expense Items são enviados pelo Skills Workflow.

- Os novos Expense Items criados no Skills Workflow são criados automaticamente no Primavera.
- Qualquer alteração nos dados dos Expense Items também é sincronizada com o Primavera.

#### Dados de Expense Items Trocados {#expense-items-data-exchanged-2}

Campos preenchidos no Primavera:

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

#### Item de Ordem de Compra {#purchase-order-item}

Os Purchase Orders são enviados pelo Skills Workflow.

- Os novos Purchase Orders criados no Skills Workflow são criados automaticamente no Primavera.
- Qualquer alteração nos dados dos Purchase Orders também é sincronizada com o Primavera.

#### Dados de Purchase Orders Trocados {#purchase-orders-data-exchanged}

Os campos preenchidos no Primavera:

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

#### Item de Fatura de Fornecedor {#supplier-invoice-item}

Os Supplier Invoices são enviados pelo Skills Workflow.

- Os novos Supplier Invoices criados no Skills Workflow são criados automaticamente no Primavera.
- Qualquer alteração nos dados dos Supplier Invoices também é sincronizada com o Primavera.

#### Dados de Supplier Invoices Trocados {#supplier-invoices-data-exchanged}

Os campos que serão preenchidos no Primavera:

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

#### Item de Nota de Fornecedor {#supplier-note-item}

Os Supplier Note Items são enviados pelo Skills Workflow.

- Os novos Supplier Note Items criados no Skills Workflow são criados automaticamente no Primavera.
- Qualquer alteração nos dados dos Supplier Note Items também é sincronizada com o Primavera.

#### Dados de Supplier Note Trocados {#supplier-note-data-exchanged}

Os campos que serão preenchidos no Primavera:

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

### Conclusão {#conclusion}

O conteúdo deste documento cria a base da metodologia de comunicação de dados e processos entre o Skills Workflow e as Agências.
As transferências de dados e de processos conhecidas atualmente estão contidas neste documento, mas outras poderão ser criadas à medida que novas necessidades de dados e processos forem descobertas.
