---
id: granatum
title: 'Granatum'
description: "Integração com o Granatum: clientes, fornecedores e centros de custo/lucro entram, e faturas e ordens de compra aprovadas saem como lançamentos financeiros."
sidebar_label: Granatum
---

### Descrição {#description}

O Granatum é a plataforma de gestão financeira da agência: onde o fluxo de caixa é planejado e onde as entradas e saídas de dinheiro são registradas por centro de custo e de lucro. O Skills Workflow é onde é conduzido o trabalho que gera esse dinheiro.

A integração mantém os dois alinhados para que as equipes comerciais trabalhem no Skills Workflow e a equipe financeira continue trabalhando no Granatum, sem que ninguém digite duas vezes o mesmo cliente, fornecedor ou documento.

Na prática, ela cuida de duas tarefas:

- **Trazer os dados mestres**: clientes, fornecedores e centros de custo/lucro que já existem no Granatum são criados e mantidos atualizados no Skills Workflow, de modo que os documentos sejam emitidos sobre os registros que o financeiro realmente usa.
- **Lançar os dados financeiros**: assim que uma fatura ou ordem de compra é aprovada, ela é gravada no Granatum como um lançamento financeiro (*lançamento*), e a referência que o Granatum atribui é armazenada de volta no documento.

O resultado é que aprovar é lançar. O financeiro para de redigitar documentos aprovados, e todo documento no Skills Workflow traz o lançamento do Granatum que ele gerou, de modo que qualquer pessoa pode rastrear um a partir do outro sem abrir os dois sistemas.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita pela API web do Granatum, usando um endereço e um token de acesso configurados pela agência. Não são necessários arquivos nem nenhum aplicativo instalado localmente.

As duas direções funcionam de formas diferentes:

- **O lançamento de documentos é orientado a eventos**: é disparado quando o documento chega à etapa que significa que ele está pronto.
- **A busca dos dados mestres é um lote sob demanda**, executado quando a agência precisa atualizá-los.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

| Recebido do Granatum | Torna-se no Skills Workflow |
| --- | --- |
| Clientes | Clientes comerciais e clientes de faturamento, com a ligação à sua empresa |
| Fornecedores | Fornecedores |
| Centros de custo e de lucro | Produtos comerciais |

Os registros já importados mantêm o seu identificador do Granatum, de modo que as execuções seguintes atualizam o registro existente em vez de criar um duplicado.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

**Bills e Purchase Orders → Lançamentos (lançamentos financeiros)**

Quando uma fatura ou uma ordem de compra muda de etapa, ela é enviada ao Granatum como um lançamento financeiro, e o resultado é gravado de volta no documento.

O mesmo mecanismo atende aos dois tipos de documento, de modo que o dinheiro devido à agência e o dinheiro que a agência deve são lançados da mesma forma.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Uma conta Granatum com acesso à API**, mais o endereço e o token de acesso para o Skills Workflow.
- **Códigos de centro de custo e de lucro** nos registros de cliente que devem ser mapeados para os do Granatum.
- **A etapa** nos tipos de documento Bill e Purchase Order que significa "pronto para lançar", já que chegar a ela é o que dispara o envio.

---

### Bom Saber {#good-to-know}

- **Os dados mestres entram, os documentos saem.** O Granatum é o dono das listas de clientes, fornecedores e centros de custo; o Skills Workflow é o dono dos documentos.
- **Os documentos são ligados pela referência do lançamento do Granatum** armazenada neles depois de um lançamento bem-sucedido.
- A atualização dos dados mestres é executada sob demanda, e não em um agendamento fixo, de modo que vale a pena executá-la de novo depois que um lote de novos clientes ou fornecedores for cadastrado no Granatum.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| Granatum-Lancamentos | Automação | 1 | Ativa | Lança uma Bill ou Purchase Order no Granatum como um lançamento financeiro e faz a ligação de volta |
| Granatum-Bill-Stage | Webhook | 1 | Ativo | Dispara `Granatum-Lancamentos` quando a etapa de uma Bill muda |
| Granatum-PurchaseOrder-Stage | Webhook | 1 | Ativo | Dispara `Granatum-Lancamentos` quando a etapa de uma Purchase Order muda |
| Granatum-Clients | Automação | 1 | Ativa | Busca os clientes no Granatum e cria/atualiza os clientes comerciais e de faturamento correspondentes |
| Granatum-Suppliers | Automação | 1 | Ativa | Busca os fornecedores no Granatum |
| Granatum-Products | Automação | 1 | Ativa | Busca os centros de custo/lucro no Granatum como produtos comerciais |
| Granatum-Client | Query | 1 | Ativa | Resolve um cliente existente para a sincronização de Clients |
| Granatum-Supplier | Query | 1 | Ativa | Resolve um fornecedor existente para a sincronização de Suppliers |
| Granatum-CentroCustosLucro | Query | 1 | Ativa | Lista os códigos de centro de custo/lucro dos clientes para resolvê-los no Granatum |
| Granatum-GetLancamentoById | Query | 1 | Ativa | Monta o payload do lançamento financeiro de uma Bill ou Purchase Order |
| Granatum-GetBillItemById | Query | 1 | Ativa | Resolve os dados de um item de fatura (artigo, IVA); não é chamada por nenhuma automação desta exportação |

Origem: `[Granatum] [Integrations] Lancamentos v1 (Automation) {Active}.json`, `[Granatum] [Integrations] Bill Stage v1 (Webhook) {Active}.json`, `[Granatum] [Integrations] Purchase Order Stage v1 (Webhook) {Active}.json`, `[Granatum] [Integrations] Clients v1 (Automation) {Active}.json`, `[Granatum] [Integrations] Suppliers v1 (Automation) {Active}.json`, `[Granatum] [Integrations] Products v1 (Automation) {Active}.json`, e as queries nomeadas acima.

#### Como Funciona {#how-it-works}

**Lançamento de um lançamento financeiro** (disparado por webhook, confirmado pela correspondência do id de automação `60d2e209-40d5-4309-a7e2-286c93628daf`): qualquer um dos webhooks dispara `Granatum-Lancamentos` em um evento `StageUpdated` de uma `Bill` ou `PurchaseOrder`. A automação executa `Granatum-GetLancamentoById` para montar o lançamento, envia-o por `POST` ao Granatum (`{host}/v1/lancamentos?access_token=...`) e aplica um patch no documento de origem com o resultado (`PATCH /api/bill/{id}` ou `PATCH /api/purchase-orders/{id}`, dependendo de qual o disparou).

**Sincronização dos dados mestres** (todas sob demanda; nenhum agendador e nenhum webhook desta exportação as dispara):
- `Granatum-Clients`: `GET {host}/v1/clientes` do Granatum, resolve cada um com `Granatum-Client` e cria/atualiza o cliente comercial, o cliente de faturamento e a ligação com a empresa (`POST /api/v3/commercial-clients`, `POST /api/v3/billing-clients`, `POST /api/v3/commercial-client-companies`, ou os `PATCH` correspondentes na atualização).
- `Granatum-Suppliers`: `GET {host}/v1/fornecedores`, resolvidos com `Granatum-Supplier`, `POST /api/v3/suppliers`.
- `Granatum-Products`: resolve o código de centro de custo/lucro de cada cliente (`Granatum-CentroCustosLucro`), busca-o no Granatum (`GET {host}/v1/centros_custo_lucro/{code}`) e o cria como um produto comercial (`POST /api/v3/commercial-products`).

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- API do Granatum (`{host}` da chave de configuração `Config`, token como parâmetro de query `access_token`): `GET /v1/clientes`, `GET /v1/fornecedores`, `GET /v1/centros_custo_lucro/{id}`, `POST /v1/lancamentos`.
- API/analytics do próprio Skills Workflow: queries nomeadas `Granatum-Client`, `Granatum-Supplier`, `Granatum-CentroCustosLucro`, `Granatum-GetLancamentoById`; `POST /api/v3/commercial-clients`, `POST /api/v3/billing-clients`, `POST /api/v3/commercial-client-companies`, `POST /api/v3/suppliers`, `POST /api/v3/commercial-products`, `PATCH /api/bill/{id}`, `PATCH /api/purchase-orders/{id}`.

#### Configuração {#configuration}

- Uma chave de configuração `Config` (nome exato não confirmado além do alias `Config` usado nas automações): guarda o `host` e o `access_token` do Granatum. Os valores não fazem parte da exportação.

#### Questões em Aberto {#open-questions}

- Não é possível determinar pela exportação o que dispara `Granatum-Clients`, `Granatum-Suppliers` e `Granatum-Products` (um agendamento configurado fora do JSON exportado ou uma ação manual).
- `Granatum-GetBillItemById` não é chamada por nenhuma automação exportada; não é possível determinar se ela é usada por um componente fora desta exportação ou se não é usada.
