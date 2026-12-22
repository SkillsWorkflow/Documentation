---
id: wk-radar
title: 'WK Radar'
description: "O WK Radar é o ERP da agência: onde vivem as contas correntes de clientes e fornecedores e onde são processados os pedidos de venda e as ordens de compra."
sidebar_label: WK Radar
---

### Descrição {#description}

O WK Radar é o ERP da agência: onde vivem as contas correntes de clientes e fornecedores e onde são processados os pedidos de venda e as ordens de compra. O Skills Workflow é onde o trabalho é gerido e onde os documentos têm origem.

A integração mantém os dois alinhados, para que as equipas comerciais trabalhem no Skills Workflow e o financeiro continue a trabalhar no WK Radar, sem nenhum dos lados manter as listas do outro.

Trata de duas tarefas:

- **Trazer os dados mestre**: os clientes, fornecedores e serviços ativos registados no WK Radar são criados e mantidos atualizados no Skills Workflow todos os dias, para que os documentos sejam emitidos sobre registos que o financeiro reconhece.
- **Enviar os documentos**: as faturas e as faturas de fornecedor são registadas no WK Radar como pedidos de venda e ordens de compra, e a referência atribuída pelo WK Radar é escrita de volta no documento.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita através da API web do WK Radar. O Skills Workflow autentica-se para obter um token e depois chama o WK Radar diretamente. Não são necessários ficheiros nem nenhuma aplicação instalada localmente.

Os dados mestre são atualizados com um **agendamento diário**, que recolhe fornecedores, clientes e serviços em sequência. Para não perder edições tardias, cada execução recua mais do que um único dia, em vez de olhar apenas para as 24 horas anteriores.

Os documentos são enviados **à medida que são aprovados**, não de forma agendada.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

| Recebido do WK Radar | Passa a ser no Skills Workflow |
| --- | --- |
| Clientes ativos | Clientes de faturação |
| Fornecedores ativos | Fornecedores |
| Serviços | Serviços |

Só são importados os registos marcados como ativos no WK Radar, pelo que os clientes e fornecedores descontinuados não reaparecem.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

| Documento | Enviado para o WK Radar como |
| --- | --- |
| **Bill** | Pedido de venda (*pedido*) |
| **Supplier Invoice** | Ordem de compra (*ordem de compra*) |

A referência devolvida pelo WK Radar é guardada no documento do Skills Workflow.

:::caution A passagem de faturas não está atualmente ativa
O fluxo de faturas está totalmente construído, mas o trigger que o dispara está desligado nesta configuração, pelo que as faturas aprovadas não chegam atualmente ao WK Radar sozinhas. O fluxo de faturas de fornecedor e a atualização diária dos dados mestre não são afetados.
:::

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **Uma conta WK Radar com acesso à API**, mais o endereço e as credenciais para o Skills Workflow.
- **As etapas** dos tipos de documento Bill e Supplier Invoice que significam "aprovado e pronto para registar".
- **Registos de clientes e fornecedores com os respetivos identificadores do WK Radar**, para que os documentos sejam resolvidos para as contas correntes certas.

---

### Bom Saber {#good-to-know}

- **A atualização diária recua mais de um dia**, pelo que um registo editado no WK Radar depois de a execução desse dia já ter terminado continua a ser apanhado.
- **Só são importados registos ativos**: os clientes e fornecedores inativos no WK Radar ficam de fora por conceção.
- **Os documentos são associados pela sua referência do WK Radar**, guardada no documento do Skills Workflow depois de um registo bem-sucedido.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| WKRadar-ScheduledUpdate | Automação | 2 | Ativa | Diariamente: coloca em fila as atualizações de Fornecedores/Clientes/Serviços |
| WKRadar-Authenticate | Automação | 2 | Ativa | Auxiliar partilhado: obtém um token da API do WK Radar |
| WKRadar-Clients | Automação | 2 | Ativa | Recolhe do WK Radar os clientes ativos alterados desde uma determinada data |
| WKRadar-Suppliers | Automação | 2 | Ativa | Recolhe os fornecedores ativos alterados desde uma determinada data |
| WKRadar-Services | Automação | 2 | Ativa | Recolhe serviços do WK Radar |
| WKRadar-IntegrateBill | Automação | 2 | Ativa | Envia uma fatura para o WK Radar como pedido de venda ("Pedido") |
| WKRadar-BillStageChanged | Webhook | 1 | **Desativado** (`active: false`) | Dispararia a `WKRadar-IntegrateBill` quando uma Bill chegasse a "Integrated"; atualmente desligado, e o seu URL aponta para um tenant `playground-dev` |
| WKRadar-IntegrateSupplierInvoice | Automação | 1 | Ativa | Envia uma fatura de fornecedor para o WK Radar como ordem de compra |
| WKRadar-GetClient | Query | 2 | Ativa | Resolve um cliente existente para a sincronização de Clientes |
| WKRadar-GetSupplier | Query | 2 | Ativa | Resolve um fornecedor existente para a sincronização de Fornecedores |
| WKRadar-GetService | Query | 2 | Ativa | Resolve um serviço existente para a sincronização de Serviços |
| WKRadar-GetBillById | Query | 3 | Ativa | Constrói o payload de saída de uma fatura |
| WKRadar-GetSupplierInvoiceById | Query | 1 | Ativa | Constrói o payload de saída de uma fatura de fornecedor |

Origem: `[WK Radar] [Integrations] WKRadar-ScheduledUpdate v2 (Automation) {Active}.json`, `[WK Radar] [Integrations] WKRadar-Authenticate v2 (Automation) {Active}.json`, `[WK Radar] [Integrations] WKRadar-Clients v2 (Automation) {Active}.json`, `[WK Radar] [Integrations] WKRadar-Suppliers v2 (Automation) {Active}.json`, `[WK Radar] [Integrations] WKRadar-Services v2 (Automation) {Active}.json`, `[WK Radar] [Integrations] WKRadar-IntegrateBill v2 (Automation) {Active}.json`, `[WK Radar] [Integrations] WKRadar-BillStageChanged v1 (Webhook) {Active}.json`, `[WK Radar] [Integrations] WKRadar-IntegrateSupplierInvoice v1 (Automation) {Active}.json`, e as queries nomeadas acima.

#### Como Funciona {#how-it-works}

1. A `WKRadar-ScheduledUpdate` corre diariamente, calcula uma data 10 dias antes de ontem e coloca em fila a `WKRadar-Suppliers`, a `WKRadar-Clients` e a `WKRadar-Services` como trabalho em segundo plano com essa data.
2. Cada recolha autentica-se através da `WKRadar-Authenticate` (`POST {host}/wk.api/api/v1/token`), chama o endpoint correspondente do WK Radar (`GET /wk.api/api/empresarial/v1/cliente|fornecedor|servico`, filtrado pela data de alteração e por `Situacao=Ativo` para clientes/fornecedores), resolve cada registo face ao Skills Workflow (`WKRadar-GetClient` / `WKRadar-GetSupplier` / `WKRadar-GetService`) e cria-o ou atualiza-o.
3. A `WKRadar-IntegrateBill` executa a `WKRadar-GetBillById`, depois `POST {host}/RadarWebWebServices/Areas/comercial/Comercial.svc/json/GravarPedido` para registar o pedido de venda, e altera a fatura (`PATCH /api/bills/{id}`) com o resultado. Foi concebida para ser disparada por webhook (a forma do seu corpo espera `event.documentId.id`), mas o único webhook correspondente na exportação, `WKRadar-BillStageChanged`, está desativado.
4. A `WKRadar-IntegrateSupplierInvoice` segue o mesmo padrão para as ordens de compra (`WKRadar-GetSupplierInvoiceById`, `POST {host}/api/compras/v1/ordem-compra`, `PATCH /api/supplier-invoices/{id}`); esta exportação não inclui nenhum webhook para ela.

#### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- API do WK Radar (`{host}` de uma chave de configuração `Config`): `POST /wk.api/api/v1/token`, `GET /wk.api/api/empresarial/v1/cliente`, `.../fornecedor`, `.../servico`, `POST /RadarWebWebServices/.../GravarPedido`, `POST /api/compras/v1/ordem-compra`.
- API/analytics do próprio Skills Workflow: as queries nomeadas acima; `POST /api/v3/billing-clients`, `POST /api/v3/suppliers`, `POST /api/v3/services`, `PATCH /api/bills/{id}`, `PATCH /api/supplier-invoices/{id}`.

#### Configuração {#configuration}

- Uma chave de configuração `Config`: guarda o host e as credenciais do WK Radar. Os valores não fazem parte da exportação.

#### Questões em Aberto {#open-questions}

- O `WKRadar-BillStageChanged` está desativado e aponta para o URL de um tenant `playground-dev`. Não é possível determinar a partir da exportação se a integração de faturas deve ser reativada com um webhook de produção ou se foi substituída por outra coisa.
- Esta exportação não inclui nenhum webhook para a `WKRadar-IntegrateSupplierInvoice`. Não é possível determinar o que a dispara atualmente, se é que alguma coisa a dispara.
