---
id: wk-radar
title: 'WK Radar'
description: "O WK Radar é o ERP da agência: onde ficam os registros de clientes e fornecedores e onde os pedidos de venda e de compra são processados."
sidebar_label: WK Radar
---

### Descrição {#description}

O WK Radar é o ERP da agência: onde ficam os registros contábeis de clientes e fornecedores e onde os pedidos de venda e de compra são processados. O Skills Workflow é onde o trabalho é conduzido e onde os documentos se originam.

A integração mantém os dois alinhados para que as equipes comerciais trabalhem no Skills Workflow e o financeiro continue trabalhando no WK Radar, sem que nenhum dos lados mantenha as listas do outro.

Ela cuida de duas tarefas:

- **Trazer os dados mestres**: clientes ativos, fornecedores e serviços cadastrados no WK Radar são criados e mantidos atualizados no Skills Workflow todos os dias, de modo que os documentos sejam emitidos sobre registros que o financeiro reconhece.
- **Enviar os documentos**: faturas e faturas de fornecedor são registradas no WK Radar como pedidos de venda e ordens de compra, e a referência que o WK Radar atribui é gravada de volta no documento.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita pela API web do WK Radar. O Skills Workflow se autentica para obter um token e depois chama o WK Radar diretamente. Não são necessários arquivos nem nenhum aplicativo instalado localmente.

Os dados mestres são atualizados em um **agendamento diário**, que busca fornecedores, clientes e serviços em sequência. Para não perder edições tardias, cada execução olha para um período maior que um único dia, e não apenas para as 24 horas anteriores.

Os documentos são enviados **à medida que são aprovados**, não de forma agendada.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

| Recebido do WK Radar | Torna-se no Skills Workflow |
| --- | --- |
| Clientes ativos | Clientes de faturamento |
| Fornecedores ativos | Fornecedores |
| Serviços | Serviços |

Apenas os registros marcados como ativos no WK Radar são importados, de modo que clientes e fornecedores desativados não reaparecem.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

| Documento | Enviado ao WK Radar como |
| --- | --- |
| **Bill** | Pedido de venda (*pedido*) |
| **Supplier Invoice** | Ordem de compra (*ordem de compra*) |

A referência que o WK Radar retorna é armazenada no documento do Skills Workflow.

:::caution O envio de faturas não está ativo no momento
O fluxo de faturas está totalmente construído, mas o gatilho que o dispara está desligado nesta configuração, de modo que as faturas aprovadas não chegam sozinhas ao WK Radar atualmente. O fluxo de faturas de fornecedor e a atualização diária dos dados mestres não são afetados.
:::

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Uma conta WK Radar com acesso à API**, mais o endereço e as credenciais para o Skills Workflow.
- **As etapas** nos tipos de documento Bill e Supplier Invoice que significam "aprovado e pronto para registrar".
- **Registros de cliente e de fornecedor com os seus identificadores do WK Radar**, para que os documentos sejam resolvidos para os lançamentos contábeis certos.

---

### Bom Saber {#good-to-know}

- **A atualização diária olha para mais de um dia atrás**, de modo que um registro editado no WK Radar depois que a execução daquele dia já terminou ainda é capturado.
- **Apenas os registros ativos são importados**: os clientes e fornecedores inativos no WK Radar ficam de fora por design.
- **Os documentos são associados pela sua referência do WK Radar**, armazenada no documento do Skills Workflow depois de um registro bem-sucedido.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| WKRadar-ScheduledUpdate | Automação | 2 | Ativa | Diariamente: enfileira as atualizações de Suppliers/Clients/Services |
| WKRadar-Authenticate | Automação | 2 | Ativa | Auxiliar compartilhada: obtém um token da API do WK Radar |
| WKRadar-Clients | Automação | 2 | Ativa | Busca no WK Radar os clientes ativos alterados desde uma determinada data |
| WKRadar-Suppliers | Automação | 2 | Ativa | Busca os fornecedores ativos alterados desde uma determinada data |
| WKRadar-Services | Automação | 2 | Ativa | Busca os serviços no WK Radar |
| WKRadar-IntegrateBill | Automação | 2 | Ativa | Envia uma fatura ao WK Radar como pedido de venda ("Pedido") |
| WKRadar-BillStageChanged | Webhook | 1 | **Desativado** (`active: false`) | Dispararia `WKRadar-IntegrateBill` quando uma Bill chegasse a "Integrated"; atualmente desligado, e a sua URL aponta para um tenant `playground-dev` |
| WKRadar-IntegrateSupplierInvoice | Automação | 1 | Ativa | Envia uma fatura de fornecedor ao WK Radar como ordem de compra |
| WKRadar-GetClient | Query | 2 | Ativa | Resolve um cliente existente para a sincronização de Clients |
| WKRadar-GetSupplier | Query | 2 | Ativa | Resolve um fornecedor existente para a sincronização de Suppliers |
| WKRadar-GetService | Query | 2 | Ativa | Resolve um serviço existente para a sincronização de Services |
| WKRadar-GetBillById | Query | 3 | Ativa | Monta o payload de saída de uma fatura |
| WKRadar-GetSupplierInvoiceById | Query | 1 | Ativa | Monta o payload de saída de uma fatura de fornecedor |

Origem: `[WK Radar] [Integrations] WKRadar-ScheduledUpdate v2 (Automation) {Active}.json`, `[WK Radar] [Integrations] WKRadar-Authenticate v2 (Automation) {Active}.json`, `[WK Radar] [Integrations] WKRadar-Clients v2 (Automation) {Active}.json`, `[WK Radar] [Integrations] WKRadar-Suppliers v2 (Automation) {Active}.json`, `[WK Radar] [Integrations] WKRadar-Services v2 (Automation) {Active}.json`, `[WK Radar] [Integrations] WKRadar-IntegrateBill v2 (Automation) {Active}.json`, `[WK Radar] [Integrations] WKRadar-BillStageChanged v1 (Webhook) {Active}.json`, `[WK Radar] [Integrations] WKRadar-IntegrateSupplierInvoice v1 (Automation) {Active}.json`, e as queries nomeadas acima.

#### Como Funciona {#how-it-works}

1. `WKRadar-ScheduledUpdate` é executada diariamente, calcula uma data 10 dias antes de ontem e enfileira `WKRadar-Suppliers`, `WKRadar-Clients` e `WKRadar-Services` como trabalho em segundo plano com essa data.
2. Cada busca se autentica via `WKRadar-Authenticate` (`POST {host}/wk.api/api/v1/token`), chama o endpoint correspondente do WK Radar (`GET /wk.api/api/empresarial/v1/cliente|fornecedor|servico`, filtrado pela data de alteração e por `Situacao=Ativo` para clientes/fornecedores), resolve cada registro no Skills Workflow (`WKRadar-GetClient` / `WKRadar-GetSupplier` / `WKRadar-GetService`) e o cria ou atualiza.
3. `WKRadar-IntegrateBill` executa `WKRadar-GetBillById`, depois `POST {host}/RadarWebWebServices/Areas/comercial/Comercial.svc/json/GravarPedido` para registrar o pedido de venda, e aplica um patch na fatura (`PATCH /api/bills/{id}`) com o resultado. Ela foi projetada para ser disparada por webhook (o formato do seu corpo espera `event.documentId.id`), mas o único webhook correspondente na exportação, `WKRadar-BillStageChanged`, está desativado.
4. `WKRadar-IntegrateSupplierInvoice` segue o mesmo padrão para ordens de compra (`WKRadar-GetSupplierInvoiceById`, `POST {host}/api/compras/v1/ordem-compra`, `PATCH /api/supplier-invoices/{id}`); nenhum webhook para ela está incluído nesta exportação.

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- API do WK Radar (`{host}` de uma chave de configuração `Config`): `POST /wk.api/api/v1/token`, `GET /wk.api/api/empresarial/v1/cliente`, `.../fornecedor`, `.../servico`, `POST /RadarWebWebServices/.../GravarPedido`, `POST /api/compras/v1/ordem-compra`.
- API/analytics do próprio Skills Workflow: as queries nomeadas acima; `POST /api/v3/billing-clients`, `POST /api/v3/suppliers`, `POST /api/v3/services`, `PATCH /api/bills/{id}`, `PATCH /api/supplier-invoices/{id}`.

#### Configuração {#configuration}

- Uma chave de configuração `Config`: guarda o host e as credenciais do WK Radar. Os valores não fazem parte da exportação.

#### Questões em Aberto {#open-questions}

- `WKRadar-BillStageChanged` está desativado e aponta para uma URL de tenant `playground-dev`; não é possível determinar pela exportação se a integração de faturas deve ser reativada com um webhook de produção ou se foi substituída por outra coisa.
- Nenhum webhook para `WKRadar-IntegrateSupplierInvoice` está incluído nesta exportação; não é possível determinar o que a dispara atualmente, se é que algo a dispara.
