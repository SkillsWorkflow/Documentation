---
id: jasmin
title: 'Jasmin'
description: "Integração com o Jasmin: os dados mestre contabilísticos entram no Skills Workflow, e faturas, notas de encomenda e faturas de fornecedor saem para o Jasmin."
sidebar_label: Jasmin
---

### Descrição {#description}

O Jasmin é a plataforma de contabilidade na cloud da Primavera BSS: o ERP da agência, onde é feita a contabilidade e onde as faturas, as notas de crédito e os documentos de compra são legalmente emitidos. O Skills Workflow é onde o trabalho a que esses documentos dizem respeito é planeado, entregue e aprovado.

Esta é uma das integrações financeiras mais abrangentes da plataforma. Cobre o ciclo documental completo nas duas direções, para que as equipas operacionais trabalhem no Skills Workflow e o financeiro continue a trabalhar no Jasmin, sem nenhum dos lados voltar a escrever os dados do outro.

Na prática, trata de duas tarefas:

- **Trazer a base contabilística**: os clientes, fornecedores, moedas, condições de pagamento, impostos, países, artigos de venda e artigos de compra são recolhidos do Jasmin, para que tudo o que é emitido no Skills Workflow use os mesmos códigos em que o financeiro vai lançar.
- **Emitir os documentos**: as faturas, notas de encomenda e faturas de fornecedor aprovadas são criadas no Jasmin, e a referência atribuída pelo Jasmin é escrita de volta no documento do Skills Workflow.

Este último ponto é o que torna o ciclo auditável: a partir de qualquer documento no Skills Workflow, qualquer pessoa pode ver exatamente que documento do Jasmin ele produziu, sem abrir o ERP.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita através da API web do Jasmin. O Skills Workflow autentica-se com as credenciais de aplicação da própria agência e depois chama o Jasmin diretamente. Não são necessários ficheiros nem nenhuma aplicação instalada localmente.

A integração **suporta várias empresas**: uma empresa do Skills Workflow corresponde a uma determinada conta e subscrição do Jasmin, pelo que um grupo com várias empresas pode lançar os documentos de cada uma na sua própria contabilidade.

As duas direções funcionam de forma diferente:

- **Os clientes e os fornecedores são recolhidos diariamente**, apanhando o que foi criado no Jasmin desde o dia anterior.
- **Os restantes dados de referência** (países, moedas, condições de pagamento, impostos, artigos de venda e de compra, motivos de nota de crédito) são atualizados a pedido.
- **Os documentos são emitidos à medida que são aprovados**, de forma orientada a eventos, não agendada.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

| Recebido do Jasmin | Passa a ser no Skills Workflow |
| --- | --- |
| Clientes | Clientes de faturação e clientes comerciais, com a ligação à sua empresa |
| Fornecedores | Fornecedores |
| Países, moedas, condições de pagamento | Os registos de referência correspondentes |
| Impostos | Taxas de IVA |
| Artigos de venda | Serviços |
| Artigos de compra | Tipos de item de despesa |
| Motivos de nota | Motivos de anulação de nota de crédito |

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

| Documento | Enviado para o Jasmin como | Quando |
| --- | --- | --- |
| **Bill** | Fatura | A fatura passa de *Under Approval* para *Integrada* |
| **Supplier Invoice** | Fatura de compra | A fatura de fornecedor passa de *Novo* para *Integrado* |
| **Purchase Order** | Encomenda de compra | A nota de encomenda é criada |
| **Client Credit Note** | Nota de crédito | *Atualmente desligado; ver abaixo* |

Cada documento é confirmado voltando a lê-lo no Jasmin depois de criado, e a referência resultante é guardada no documento do Skills Workflow.

:::caution As notas de crédito de cliente não estão atualmente a ser enviadas
O fluxo de notas de crédito está totalmente construído, mas o trigger que o dispara está desligado nesta configuração, pelo que as notas de crédito de cliente aprovadas não chegam hoje ao Jasmin. Tudo o resto não é afetado.
:::

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **Uma subscrição do Jasmin com acesso à API**, mais as credenciais de aplicação com que o Skills Workflow se autentica.
- **A conta e a subscrição do Jasmin** em que cada empresa do Skills Workflow deve lançar.
- **As etapas de aprovação** indicadas acima nos tipos de documento Bill e Supplier Invoice, uma vez que é a chegada a essas etapas que emite o documento.

---

### Bom Saber {#good-to-know}

- **Os documentos só são emitidos depois de passarem a aprovação.** Mover um documento entre outras etapas nunca o emite por engano.
- **Os dados de referência têm de entrar antes de os documentos saírem**: uma fatura só pode ser emitida para clientes, impostos e artigos que o Jasmin já conhece.
- **Cada empresa lança na sua própria contabilidade do Jasmin**, pelo que o mesmo tenant pode servir várias entidades legais.
- A integração é unidirecional por documento: alterar uma fatura no Jasmin não atualiza a fatura no Skills Workflow.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Fluxo | Webhook | Automação | Queries Principais |
| --- | --- | --- | --- |
| Bill → Fatura | Jasmin-OnInvoiceStageUpdated (v3, Ativo) | Jasmin-Integrate Invoice (v14) | Jasmin-GetBill, Jasmin-GetBillItems |
| Client Credit Note | Jasmin-OnCreditNoteCreated (v4, **Desativado**) | Jasmin-IntegrateCreditNote (v9) | Jasmin-GetCreditNote, -Items |
| Supplier Invoice | Jasmin-OnSupplierInvoiceUpdated (v1, Ativo) | Jasmin-Integrate Supplier Invoice (v4) | Jasmin-GetSupplierInvoice, -Items |
| Purchase Order | Jasmin-OnPurchaseOrderCreated (v3, Ativo) | Jasmin-Integrate Purchase Order (v4) | Jasmin-GetPurchaseOrder, -Items |

| Dados mestre | Trigger | Automação | Queries Principais |
| --- | --- | --- | --- |
| Clientes | Diário | Jasmin - Customers (v6) | Jasmin-GetCompanies, -GetBillingClient, -GetCommercialClient, -GetClient |
| Fornecedores | Diário | Jasmin - Suppliers (v8) | Jasmin-GetSuppliers |
| Países | A pedido | Jasmin - Countries (v2) | — |
| Moedas / Condições de Pagamento / Impostos | A pedido | Jasmin- Currency PaymentCondition Tax (v5) | Jasmin-GetCurrencies, -GetPaymentConditions, -GetTaxes |
| Artigos de Venda (serviços) | A pedido | Jasmin - SalesItems (v4) | Jasmin-GetSalesItems |
| Artigos de Compra (tipos de despesa) | A pedido | Jasmin - PurchaseItems (v2) | Jasmin-GetPurchaseItems, tabela personalizada `JasminTaxSchema` |
| Motivos de Anulação | A pedido | Jasmin - ReversalReason (v2) | Jasmin-GetMemoReasons |

E ainda **componentes de configuração/suporte**: `Jasmin - Initial Configuration` (cria os campos personalizados de que este pacote precisa, `POST /api/v3/document-user-fields`), `Jasmin-CreateTaxSchemaCustomTable` (cria a tabela personalizada `JasminTaxSchema`), `Jasmin-OauthClientCredentials` (auxiliar partilhado para o token OAuth2 client-credentials), `Jasmin-WebhookEndpoint` e `Jasmin - Webhook Received` (respetivamente, um stub que não faz nada e um encaminhador genérico por tipo de evento; nenhum está ligado a um webhook nesta exportação), e a query nomeada `Jasmin-DocumentsNotSettled` (lista as faturas/despesas/faturas de fornecedor ainda não liquidadas; não é chamada por nenhuma automação exportada).

Origem: ficheiros em `[Jasmin] [Integrations] ...` na exportação do Marketplace (43 ficheiros, 42 componentes distintos depois de eliminado o duplicado de um par de anexos).

:::caution A integração de Client Credit Note está desligada
O `Jasmin-OnCreditNoteCreated` é exportado com `"active": false`. A sua automação de destino, `Jasmin-IntegrateCreditNote`, existe e está Ativa, mas nada a dispara atualmente (confirmado: o `automationId` do webhook corresponde exatamente ao id da própria `Jasmin-IntegrateCreditNote`). Tal como exportada, as notas de crédito de cliente não são enviadas para o Jasmin.
:::

#### Como Funciona {#how-it-works}

Todas as automações que chamam o Jasmin obtêm primeiro um token OAuth2 client-credentials (`POST https://identity.primaverabss.com/connect/token`) antes de chamarem a API do Jasmin em `{Config.host}/{account}/{subscription}/...` (conta/subscrição resolvidas por documento a partir dos resultados das queries, uma vez que uma empresa pode corresponder a uma conta/subscrição do Jasmin diferente).

**Documentos financeiros** (os quatro seguem a mesma forma): o webhook dispara na transição de aprovação (Bill: Under Approval → "Integrada"; Supplier Invoice: "Novo" → "Integrado"; Credit Note e Purchase Order: na criação) e chama a automação `Jasmin-Integrate ...` correspondente, que constrói o documento + linhas a partir de duas queries nomeadas, faz `POST` para o endpoint relevante do Jasmin (`billing/invoices`, `billing/memos`, `invoiceReceipt/invoices`, `purchases/orders`), volta a obtê-lo pelo id devolvido para confirmar e altera o documento do Skills Workflow com a referência do Jasmin (`PATCH /api/bills/{id}`, `/api/client-credit-notes/{id}`, `/api/supplier-invoices/{id}`, `/api/purchase-orders/{id}`).

**Dados mestre**: a `Jasmin - Customers` e a `Jasmin - Suppliers` correm diariamente, recolhendo do Jasmin tudo o que foi criado desde ontem (`salesCore/customerParties/odata`, `purchasesCore/supplierParties/odata`, ambos com `$filter` por `CreatedOn` e iterados por empresa através da `Jasmin-GetCompanies`), resolvendo e criando/atualizando o cliente de faturação, o cliente comercial (+ ligação à empresa) ou o fornecedor correspondente. As restantes automações de dados mestre (`Countries`, `Currency PaymentCondition Tax`, `SalesItems`, `PurchaseItems`, `ReversalReason`) são recolhas a pedido de dados de referência do Jasmin (`corePatterns/countries`, `corePatterns/currencies`, `financialCore/paymentTerms`, `taxesCore/taxTypeCodes`, `salesCore/salesItems`, `purchasesCore/purchasesItems`, `logisticsCore/memoReasons`, todas via OData), cada uma resolvida e criada no Skills Workflow (`/api/v3/countries`, `/api/v3/currencies`, `/api/v3/payment-conditions`, `/api/vats`, `/api/v3/services`, `/api/expense-item-types`, `/api/reversal-reasons`).

#### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- Identidade do Jasmin: `POST https://identity.primaverabss.com/connect/token` (OAuth2 client credentials).
- API do Jasmin (`{Config.host}/{account}/{subscription}/...`): `salesCore/customerParties/odata`, `purchasesCore/supplierParties/odata`, `corePatterns/countries/odata`, `corePatterns/currencies/odata`, `financialCore/paymentTerms/odata`, `taxesCore/taxTypeCodes/odata`, `salesCore/salesItems/odata`, `purchasesCore/purchasesItems/odata`, `taxesCore/itemTaxSchemas/{id}`, `logisticsCore/memoReasons/odata`, `billing/invoices`, `billing/memos`, `invoiceReceipt/invoices`, `purchases/orders`.
- API/analytics do próprio Skills Workflow: as queries nomeadas listadas acima; `POST /api/v3/billing-clients`, `/api/v3/commercial-clients`, `/api/v3/commercial-client-companies`, `/api/v3/suppliers`, `/api/v3/countries`, `/api/v3/currencies`, `/api/v3/payment-conditions`, `/api/vats`, `/api/v3/services`, `/api/expense-item-types`, `/api/reversal-reasons`, `/api/v3/document-user-fields`, `/api/v3/custom-tables/...`.

#### Configuração {#configuration}

- Uma chave de configuração `Config`: guarda o `host` do Jasmin e as credenciais de cliente OAuth. Os valores não fazem parte da exportação.
- Tabela personalizada **`JasminTaxSchema`**: guarda em cache as pesquisas de esquemas de impostos do Jasmin usadas ao resolver os impostos dos artigos de compra.

#### Questões em Aberto {#open-questions}

- Não é possível determinar a partir da exportação se a desativação do webhook de Credit Note foi intencional (por exemplo, as notas de crédito são tratadas de outra forma) ou um lapso.
- O `Jasmin-WebhookEndpoint` não faz nada (Start → Exit sem nada pelo meio) e o `Jasmin - Webhook Received` é um encaminhador genérico. Nenhum tem um ficheiro de webhook correspondente nesta exportação, pelo que não é possível determinar o que os chama atualmente (se é que alguma coisa os chama).
- A `Jasmin-DocumentsNotSettled` não é chamada por nenhuma automação exportada.
