---
id: granatum
title: 'Granatum'
description: "Integração com o Granatum: entram clientes, fornecedores e centros de custo/lucro, e saem faturas e notas de encomenda aprovadas como lançamentos."
sidebar_label: Granatum
---

### Descrição {#description}

O Granatum é a plataforma de gestão financeira da agência, onde o fluxo de caixa é planeado e onde as entradas e saídas de dinheiro são registadas por centros de custo e de lucro. O Skills Workflow é onde é gerido o trabalho que gera esse dinheiro.

A integração mantém os dois alinhados, para que as equipas comerciais trabalhem no Skills Workflow e a equipa financeira continue a trabalhar no Granatum, sem ninguém voltar a escrever o mesmo cliente, fornecedor ou documento.

Na prática, trata de duas tarefas:

- **Trazer os dados mestre**: os clientes, fornecedores e centros de custo/lucro que já existem no Granatum são criados e mantidos atualizados no Skills Workflow, para que os documentos sejam emitidos sobre os registos que o financeiro realmente utiliza.
- **Lançar os valores financeiros**: quando uma fatura ou uma nota de encomenda é aprovada, é escrita no Granatum como lançamento financeiro (*lançamento*), e a referência atribuída pelo Granatum é guardada no documento.

O resultado é que aprovar é lançar. O financeiro deixa de voltar a digitar documentos aprovados, e cada documento no Skills Workflow traz o lançamento do Granatum que produziu, pelo que qualquer pessoa pode ir de um ao outro sem abrir os dois sistemas.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita através da API web do Granatum, usando um endereço e um token de acesso configurados pela agência. Não são necessários ficheiros nem nenhuma aplicação instalada localmente.

As duas direções funcionam de forma diferente:

- **O lançamento de documentos é orientado a eventos**: dispara quando o documento chega à etapa que significa que está pronto.
- **A recolha dos dados mestre é um lote a pedido**, executado quando a agência precisa de os atualizar.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

| Recebido do Granatum | Passa a ser no Skills Workflow |
| --- | --- |
| Clientes | Clientes comerciais e clientes de faturação, com a ligação à sua empresa |
| Fornecedores | Fornecedores |
| Centros de custo e de lucro | Produtos comerciais |

Os registos já importados mantêm o seu identificador do Granatum, pelo que as execuções seguintes atualizam o registo existente em vez de criarem um duplicado.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

**Faturas (Bills) e Notas de Encomenda (Purchase Orders) → Lançamentos (lançamentos financeiros)**

Quando uma fatura ou uma nota de encomenda muda de etapa, é enviada para o Granatum como lançamento financeiro e o resultado é escrito de volta no documento.

O mesmo mecanismo serve os dois tipos de documento, pelo que o dinheiro devido à agência e o dinheiro que a agência deve são lançados da mesma forma.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **Uma conta Granatum com acesso à API**, mais o endereço e o token de acesso para o Skills Workflow.
- **Códigos de centro de custo e de lucro** nos registos de cliente que devam corresponder aos do Granatum.
- **A etapa** dos tipos de documento Bill e Purchase Order que significa "pronto para lançar", uma vez que é a chegada a essa etapa que dispara a passagem.

---

### Bom Saber {#good-to-know}

- **Os dados mestre entram, os documentos saem.** O Granatum é dono das listas de clientes, fornecedores e centros de custo; o Skills Workflow é dono dos documentos.
- **Os documentos são ligados pela referência do lançamento do Granatum**, guardada neles depois de um lançamento bem-sucedido.
- A atualização dos dados mestre é executada a pedido e não com um agendamento fixo, pelo que vale a pena voltar a executá-la depois de ser configurado um lote de novos clientes ou fornecedores no Granatum.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| Granatum-Lancamentos | Automação | 1 | Ativa | Lança uma Bill ou uma Purchase Order no Granatum como lançamento financeiro e liga-a de volta |
| Granatum-Bill-Stage | Webhook | 1 | Ativo | Dispara a `Granatum-Lancamentos` quando a etapa de uma Bill muda |
| Granatum-PurchaseOrder-Stage | Webhook | 1 | Ativo | Dispara a `Granatum-Lancamentos` quando a etapa de uma Purchase Order muda |
| Granatum-Clients | Automação | 1 | Ativa | Recolhe clientes do Granatum e cria/atualiza os clientes comerciais e de faturação correspondentes |
| Granatum-Suppliers | Automação | 1 | Ativa | Recolhe fornecedores do Granatum |
| Granatum-Products | Automação | 1 | Ativa | Recolhe centros de custo/lucro do Granatum como produtos comerciais |
| Granatum-Client | Query | 1 | Ativa | Resolve um cliente existente para a sincronização de Clientes |
| Granatum-Supplier | Query | 1 | Ativa | Resolve um fornecedor existente para a sincronização de Fornecedores |
| Granatum-CentroCustosLucro | Query | 1 | Ativa | Lista os códigos de centro de custo/lucro dos clientes a resolver face ao Granatum |
| Granatum-GetLancamentoById | Query | 1 | Ativa | Constrói o payload do lançamento financeiro de uma Bill ou Purchase Order |
| Granatum-GetBillItemById | Query | 1 | Ativa | Resolve os dados de um item de fatura (artigo, IVA); não é chamada por nenhuma automação nesta exportação |

Origem: `[Granatum] [Integrations] Lancamentos v1 (Automation) {Active}.json`, `[Granatum] [Integrations] Bill Stage v1 (Webhook) {Active}.json`, `[Granatum] [Integrations] Purchase Order Stage v1 (Webhook) {Active}.json`, `[Granatum] [Integrations] Clients v1 (Automation) {Active}.json`, `[Granatum] [Integrations] Suppliers v1 (Automation) {Active}.json`, `[Granatum] [Integrations] Products v1 (Automation) {Active}.json`, e as queries nomeadas acima.

#### Como Funciona {#how-it-works}

**Lançar um lançamento financeiro** (disparado por webhook, confirmado pela correspondência do id da automação `60d2e209-40d5-4309-a7e2-286c93628daf`): qualquer um dos webhooks dispara a `Granatum-Lancamentos` num evento `StageUpdated` de uma `Bill` ou `PurchaseOrder`. A automação executa a `Granatum-GetLancamentoById` para construir o lançamento, faz `POST` para o Granatum (`{host}/v1/lancamentos?access_token=...`) e altera o documento de origem com o resultado (`PATCH /api/bill/{id}` ou `PATCH /api/purchase-orders/{id}`, consoante o que a disparou).

**Sincronizar os dados mestre** (tudo a pedido; nenhum agendador nem webhook nesta exportação os dispara):
- `Granatum-Clients`: `GET {host}/v1/clientes` do Granatum, resolve cada um face à `Granatum-Client` e cria/atualiza o cliente comercial, o cliente de faturação e a respetiva ligação à empresa (`POST /api/v3/commercial-clients`, `POST /api/v3/billing-clients`, `POST /api/v3/commercial-client-companies`, ou os `PATCH` correspondentes na atualização).
- `Granatum-Suppliers`: `GET {host}/v1/fornecedores`, resolvido face à `Granatum-Supplier`, `POST /api/v3/suppliers`.
- `Granatum-Products`: resolve o código de centro de custo/lucro de cada cliente (`Granatum-CentroCustosLucro`), obtém-no do Granatum (`GET {host}/v1/centros_custo_lucro/{code}`) e cria-o como produto comercial (`POST /api/v3/commercial-products`).

#### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- API do Granatum (`{host}` da chave de configuração `Config`, token como parâmetro de query `access_token`): `GET /v1/clientes`, `GET /v1/fornecedores`, `GET /v1/centros_custo_lucro/{id}`, `POST /v1/lancamentos`.
- API/analytics do próprio Skills Workflow: queries nomeadas `Granatum-Client`, `Granatum-Supplier`, `Granatum-CentroCustosLucro`, `Granatum-GetLancamentoById`; `POST /api/v3/commercial-clients`, `POST /api/v3/billing-clients`, `POST /api/v3/commercial-client-companies`, `POST /api/v3/suppliers`, `POST /api/v3/commercial-products`, `PATCH /api/bill/{id}`, `PATCH /api/purchase-orders/{id}`.

#### Configuração {#configuration}

- Uma chave de configuração `Config` (nome exato não confirmado para além do alias `Config` usado nas automações): guarda o `host` e o `access_token` do Granatum. Os valores não fazem parte da exportação.

#### Questões em Aberto {#open-questions}

- Não é possível determinar a partir da exportação o que dispara a `Granatum-Clients`, a `Granatum-Suppliers` e a `Granatum-Products` (um agendamento configurado fora do JSON exportado ou uma ação manual).
- A `Granatum-GetBillItemById` não é chamada por nenhuma automação exportada. Não é possível determinar se é usada por um componente fora desta exportação ou se não é usada.
