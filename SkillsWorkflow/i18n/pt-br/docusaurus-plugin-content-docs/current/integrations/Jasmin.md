---
id: jasmin
title: 'Jasmin'
description: "Integração com o Jasmin: os dados contábeis entram no Skills Workflow, e faturas, ordens de compra e faturas de fornecedor aprovadas são criadas no Jasmin."
sidebar_label: Jasmin
---

### Descrição {#description}

O Jasmin é a plataforma de contabilidade em nuvem da Primavera BSS: o ERP da agência, onde a contabilidade é mantida e onde faturas, notas de crédito e documentos de compra são emitidos legalmente. O Skills Workflow é onde o trabalho a que esses documentos se referem é planejado, entregue e aprovado.

Esta é uma das integrações financeiras mais amplas da plataforma. Ela cobre o ciclo completo de documentos nas duas direções, de modo que as equipes operacionais trabalham no Skills Workflow e o financeiro continua trabalhando no Jasmin, sem que nenhum dos lados redigite os dados do outro.

Na prática, ela cuida de duas tarefas:

- **Trazer a base contábil**: clientes, fornecedores, moedas, condições de pagamento, impostos, países, itens de venda e itens de compra são buscados no Jasmin, de modo que tudo o que é emitido no Skills Workflow use os mesmos códigos que o financeiro vai lançar.
- **Emitir os documentos**: faturas, ordens de compra e faturas de fornecedor aprovadas são criadas no Jasmin, e a referência que o Jasmin atribui é gravada de volta no documento do Skills Workflow.

Este último ponto é o que torna o ciclo auditável: a partir de qualquer documento no Skills Workflow, qualquer pessoa pode ver exatamente qual documento do Jasmin ele gerou, sem abrir o ERP.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita pela API web do Jasmin. O Skills Workflow se autentica com as credenciais de aplicação da própria agência e depois chama o Jasmin diretamente. Não são necessários arquivos nem nenhum aplicativo instalado localmente.

A integração **reconhece várias empresas**: uma empresa do Skills Workflow é mapeada para uma conta e uma assinatura específicas do Jasmin, de modo que um grupo com várias empresas pode lançar os documentos de cada uma na sua própria contabilidade.

As duas direções funcionam de formas diferentes:

- **Clientes e fornecedores são buscados diariamente**, capturando o que foi criado no Jasmin desde o dia anterior.
- **Os demais dados de referência** (países, moedas, condições de pagamento, impostos, itens de venda e de compra, motivos de nota de crédito) são atualizados sob demanda.
- **Os documentos são emitidos à medida que são aprovados**, de forma orientada a eventos, não agendada.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

| Recebido do Jasmin | Torna-se no Skills Workflow |
| --- | --- |
| Clientes | Clientes de faturamento e clientes comerciais, com a ligação à sua empresa |
| Fornecedores | Fornecedores |
| Países, moedas, condições de pagamento | Os registros de referência correspondentes |
| Impostos | Taxas de IVA |
| Itens de venda | Serviços |
| Itens de compra | Tipos de item de despesa |
| Motivos de memo | Motivos de estorno de nota de crédito |

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

| Documento | Enviado ao Jasmin como | Quando |
| --- | --- | --- |
| **Bill** | Fatura | A fatura passa de *Under Approval* para *Integrada* |
| **Supplier Invoice** | Fatura de compra | A fatura de fornecedor passa de *Novo* para *Integrado* |
| **Purchase Order** | Ordem de compra | A ordem de compra é criada |
| **Client Credit Note** | Memo de crédito | *Atualmente desligado; veja abaixo* |

Todo documento é confirmado com uma leitura de volta no Jasmin depois de criado, e a referência resultante é armazenada no documento do Skills Workflow.

:::caution As notas de crédito de cliente não estão sendo enviadas no momento
O fluxo de notas de crédito está totalmente construído, mas o gatilho que o dispara está desligado nesta configuração, de modo que as notas de crédito de cliente aprovadas não chegam ao Jasmin hoje. Todo o resto não é afetado.
:::

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Uma assinatura do Jasmin com acesso à API**, mais as credenciais de aplicação para o Skills Workflow se autenticar.
- **A conta e a assinatura do Jasmin** em que cada empresa do Skills Workflow deve lançar.
- **As etapas de aprovação** listadas acima nos tipos de documento Bill e Supplier Invoice, já que chegar a elas é o que emite o documento.

---

### Bom Saber {#good-to-know}

- **Os documentos só são emitidos depois de passarem pela aprovação.** Mover um documento entre outras etapas nunca o emite por acidente.
- **Os dados de referência precisam entrar antes que os documentos saiam**: uma fatura só pode ser emitida para clientes, impostos e itens que o Jasmin já conhece.
- **Cada empresa lança na sua própria contabilidade do Jasmin**, de modo que o mesmo tenant pode atender a várias entidades legais.
- A integração é unidirecional por documento: alterar uma fatura no Jasmin não atualiza a fatura no Skills Workflow.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Fluxo | Webhook | Automação | Queries Principais |
| --- | --- | --- | --- |
| Bill → Invoice | Jasmin-OnInvoiceStageUpdated (v3, Ativo) | Jasmin-Integrate Invoice (v14) | Jasmin-GetBill, Jasmin-GetBillItems |
| Client Credit Note | Jasmin-OnCreditNoteCreated (v4, **Desativado**) | Jasmin-IntegrateCreditNote (v9) | Jasmin-GetCreditNote, -Items |
| Supplier Invoice | Jasmin-OnSupplierInvoiceUpdated (v1, Ativo) | Jasmin-Integrate Supplier Invoice (v4) | Jasmin-GetSupplierInvoice, -Items |
| Purchase Order | Jasmin-OnPurchaseOrderCreated (v3, Ativo) | Jasmin-Integrate Purchase Order (v4) | Jasmin-GetPurchaseOrder, -Items |

| Dados mestres | Gatilho | Automação | Queries Principais |
| --- | --- | --- | --- |
| Customers | Diário | Jasmin - Customers (v6) | Jasmin-GetCompanies, -GetBillingClient, -GetCommercialClient, -GetClient |
| Suppliers | Diário | Jasmin - Suppliers (v8) | Jasmin-GetSuppliers |
| Countries | Sob demanda | Jasmin - Countries (v2) | — |
| Currencies / Payment Conditions / Taxes | Sob demanda | Jasmin- Currency PaymentCondition Tax (v5) | Jasmin-GetCurrencies, -GetPaymentConditions, -GetTaxes |
| Sales Items (serviços) | Sob demanda | Jasmin - SalesItems (v4) | Jasmin-GetSalesItems |
| Purchase Items (tipos de despesa) | Sob demanda | Jasmin - PurchaseItems (v2) | Jasmin-GetPurchaseItems, tabela personalizada `JasminTaxSchema` |
| Reversal Reasons | Sob demanda | Jasmin - ReversalReason (v2) | Jasmin-GetMemoReasons |

Mais a **configuração inicial/infraestrutura**: `Jasmin - Initial Configuration` (cria os campos personalizados de que este pacote precisa, `POST /api/v3/document-user-fields`), `Jasmin-CreateTaxSchemaCustomTable` (cria a tabela personalizada `JasminTaxSchema`), `Jasmin-OauthClientCredentials` (auxiliar compartilhada de token OAuth2 client-credentials), `Jasmin-WebhookEndpoint` e `Jasmin - Webhook Received` (respectivamente, um stub sem operação e um despachante genérico por tipo de evento; nenhum dos dois está ligado a um webhook nesta exportação), e a query nomeada `Jasmin-DocumentsNotSettled` (lista faturas/despesas/faturas de fornecedor ainda não liquidadas; não é chamada por nenhuma automação exportada).

Origem: arquivos em `[Jasmin] [Integrations] ...` na exportação do Marketplace (43 arquivos, 42 componentes distintos depois de eliminar um par de anexos duplicado).

:::caution A integração de Client Credit Note está desligada
`Jasmin-OnCreditNoteCreated` é exportado com `"active": false`: a sua automação de destino, `Jasmin-IntegrateCreditNote`, existe e está Ativa, mas nada a dispara atualmente (confirmado: o `automationId` do webhook corresponde exatamente ao id da própria `Jasmin-IntegrateCreditNote`). Conforme exportado, as notas de crédito de cliente não são enviadas ao Jasmin.
:::

#### Como Funciona {#how-it-works}

Toda automação que chama o Jasmin obtém primeiro um token OAuth2 client-credentials (`POST https://identity.primaverabss.com/connect/token`) antes de chamar a API do Jasmin em `{Config.host}/{account}/{subscription}/...` (conta/assinatura resolvidas por documento a partir dos resultados da query, já que uma empresa pode ser mapeada para uma conta/assinatura diferente do Jasmin).

**Documentos financeiros** (os quatro seguem o mesmo formato): o webhook dispara na transição de aprovação (Bill: Under Approval → "Integrada"; Supplier Invoice: "Novo" → "Integrado"; Credit Note e Purchase Order: na criação) e chama a automação `Jasmin-Integrate ...` correspondente, que monta o documento + os itens de linha a partir de duas queries nomeadas, envia-o por `POST` ao endpoint correspondente do Jasmin (`billing/invoices`, `billing/memos`, `invoiceReceipt/invoices`, `purchases/orders`), busca-o novamente pelo id retornado para confirmar e aplica um patch no documento do Skills Workflow com a referência do Jasmin (`PATCH /api/bills/{id}`, `/api/client-credit-notes/{id}`, `/api/supplier-invoices/{id}`, `/api/purchase-orders/{id}`).

**Dados mestres**: `Jasmin - Customers` e `Jasmin - Suppliers` são executadas diariamente, buscando no Jasmin tudo o que foi criado desde ontem (`salesCore/customerParties/odata`, `purchasesCore/supplierParties/odata`, ambos filtrados com `$filter` por `CreatedOn` e iterados por empresa via `Jasmin-GetCompanies`), resolvendo e criando/atualizando o cliente de faturamento, o cliente comercial (+ ligação com a empresa) ou o fornecedor correspondente. As demais automações de dados mestres (`Countries`, `Currency PaymentCondition Tax`, `SalesItems`, `PurchaseItems`, `ReversalReason`) são buscas sob demanda de dados de referência do Jasmin (`corePatterns/countries`, `corePatterns/currencies`, `financialCore/paymentTerms`, `taxesCore/taxTypeCodes`, `salesCore/salesItems`, `purchasesCore/purchasesItems`, `logisticsCore/memoReasons`, todas via OData), cada uma resolvida e criada no Skills Workflow (`/api/v3/countries`, `/api/v3/currencies`, `/api/v3/payment-conditions`, `/api/vats`, `/api/v3/services`, `/api/expense-item-types`, `/api/reversal-reasons`).

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- Identidade do Jasmin: `POST https://identity.primaverabss.com/connect/token` (OAuth2 client credentials).
- API do Jasmin (`{Config.host}/{account}/{subscription}/...`): `salesCore/customerParties/odata`, `purchasesCore/supplierParties/odata`, `corePatterns/countries/odata`, `corePatterns/currencies/odata`, `financialCore/paymentTerms/odata`, `taxesCore/taxTypeCodes/odata`, `salesCore/salesItems/odata`, `purchasesCore/purchasesItems/odata`, `taxesCore/itemTaxSchemas/{id}`, `logisticsCore/memoReasons/odata`, `billing/invoices`, `billing/memos`, `invoiceReceipt/invoices`, `purchases/orders`.
- API/analytics do próprio Skills Workflow: as queries nomeadas listadas acima; `POST /api/v3/billing-clients`, `/api/v3/commercial-clients`, `/api/v3/commercial-client-companies`, `/api/v3/suppliers`, `/api/v3/countries`, `/api/v3/currencies`, `/api/v3/payment-conditions`, `/api/vats`, `/api/v3/services`, `/api/expense-item-types`, `/api/reversal-reasons`, `/api/v3/document-user-fields`, `/api/v3/custom-tables/...`.

#### Configuração {#configuration}

- Uma chave de configuração `Config`: guarda o `host` e as credenciais de cliente OAuth do Jasmin. Os valores não fazem parte da exportação.
- Tabela personalizada **`JasminTaxSchema`**: armazena em cache as consultas de esquema de imposto do Jasmin usadas ao resolver os impostos dos itens de compra.

#### Questões em Aberto {#open-questions}

- Não é possível determinar pela exportação se a desativação do webhook de Credit Note foi intencional (por exemplo, as notas de crédito são tratadas de outra forma) ou um descuido.
- `Jasmin-WebhookEndpoint` não faz nada (Start → Exit sem nada no meio) e `Jasmin - Webhook Received` é um despachante genérico; nenhum dos dois tem um arquivo de webhook correspondente nesta exportação, de modo que não é possível determinar o que os chama atualmente (se é que algo chama).
- `Jasmin-DocumentsNotSettled` não é chamada por nenhuma automação exportada.
