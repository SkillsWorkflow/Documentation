---
id: kamul
title: 'Kamul'
description: "O Kamul é o ERP da agência: onde ficam os registros de clientes e fornecedores e onde faturas e ordens de compra são processadas."
sidebar_label: Kamul
---

### Descrição {#description}

O Kamul é o ERP da agência: onde ficam os registros contábeis de clientes e fornecedores e onde faturas e ordens de compra são processadas. O Skills Workflow é onde o trabalho é conduzido e onde os documentos se originam.

A integração mantém os dois alinhados para que as equipes comerciais trabalhem no Skills Workflow e o financeiro continue trabalhando no Kamul, sem que ninguém mantenha duas vezes a mesma lista de marcas, clientes, produtos ou fornecedores.

Ela cuida de duas tarefas:

- **Trazer os dados mestres**: marcas, clientes, produtos e fornecedores cadastrados no Kamul são criados e mantidos atualizados no Skills Workflow todos os dias.
- **Enviar os documentos**: faturas e ordens de compra são enviadas ao Kamul, e a referência que o Kamul atribui é gravada de volta no documento.

Ela também faz algo que as outras integrações financeiras não fazem: como o Kamul nem sempre responde imediatamente, a integração **continua verificando** os documentos que enviou e para os quais ainda não recebeu uma decisão, e os atualiza assim que o Kamul os processa. Nada fica no limbo esperando que alguém perceba.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita pela API web do Kamul, usando endereços e credenciais configurados pela agência. Não são necessários arquivos nem nenhum aplicativo instalado localmente.

A integração é executada em um **agendamento diário** para os dados mestres. Uma única execução agendada conduz as quatro buscas em sequência (marcas, clientes, produtos e fornecedores), cada uma capturando o que mudou desde o dia anterior.

Os documentos são enviados **à medida que ficam prontos**, e a verificação posterior dos documentos pendentes é executada separadamente.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

| Recebido do Kamul | Torna-se no Skills Workflow |
| --- | --- |
| Marcas | Marcas |
| Clientes | Clientes comerciais e clientes de faturamento, com a ligação à sua empresa |
| Produtos | Produtos comerciais e de faturamento, com a ligação à sua empresa |
| Fornecedores | Fornecedores |

Os novos clientes também são movidos para a etapa de abertura correta ao serem criados, de modo que chegam utilizáveis, e não em rascunho.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

| Documento | Enviado ao Kamul como |
| --- | --- |
| **Bill** | Fatura (*factura*) |
| **Purchase Order** | Ordem de compra (*orden de compra*) |

Cada documento enviado passa a ter uma referência do Kamul a partir de então. Os documentos que ainda aguardam uma resposta são verificados novamente no Kamul e atualizados assim que existe uma decisão.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Uma conta Kamul com acesso à API**, mais o endereço e as credenciais para o Skills Workflow.
- **Confirmação da etapa de abertura** para a qual os novos clientes devem ser movidos ao serem importados.
- **Os tipos de documento** no Skills Workflow que correspondem a faturas e ordens de compra para exportação.

---

### Bom Saber {#good-to-know}

- **A atualização dos dados mestres é executada uma vez por dia**, de modo que um cliente ou fornecedor criado no Kamul aparece no Skills Workflow na execução seguinte, e não imediatamente.
- **Os registros são associados pelo seu identificador do Kamul**, armazenado no registro do Skills Workflow.
- **Os documentos enviados não são do tipo "enviar e esquecer"**: a verificação dos pendentes é o que fecha o ciclo, de modo que um documento ainda sem referência não está necessariamente perdido.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| Kamul-Integration Schedule | Automação | 2 | Ativa | Diariamente: enfileira as atualizações de Brands/Clients/Products/Suppliers |
| Kamul-Brands | Automação | 2 | Ativa (agendador próprio desativado; veja abaixo) | Busca as marcas alteradas no Kamul |
| Kamul-Clients | Automação | 3 | Ativa (agendador próprio desativado; veja abaixo) | Busca os clientes alterados no Kamul e faz a transição dos novos para a etapa certa |
| Kamul-Products | Automação | 3 | Ativa (agendador próprio desativado; veja abaixo) | Busca os produtos alterados no Kamul |
| Kamul-Suppliers | Automação | 3 | Ativa (agendador próprio desativado; veja abaixo) | Busca os fornecedores alterados no Kamul |
| Kamul-Bill | Automação | 3 | Ativa | Envia uma fatura ao Kamul como fatura ("factura") |
| Kamul-PurchaseOrder | Automação | 2 | Ativa | Envia uma ordem de compra ao Kamul ("ordencompra") |
| Kamul-UpdatePendingDocuments | Automação | 1 | Ativa | Verifica no Kamul o status das faturas/ordens de compra ainda pendentes e aplica um patch nelas |
| Kamul-GetBrand, Kamul-GetClient, Kamul-GetProduct, Kamul-GetSupplier | Query | 1–3 | Ativa | Resolvem os registros existentes para cada sincronização de dados mestres |
| Kamul-GetClientTransitionByName | Query | 1 | Ativa | Resolve a transição de workflow a aplicar a um cliente recém-criado |
| Kamul-GetStageByName | Query | 1 | Ativa | Resolve uma etapa de workflow pelo nome; não é chamada por nenhuma automação desta exportação |
| Kamul-BillById | Query | 5 | Ativa | Monta o payload de saída de uma fatura |
| Kamul-PurchaseOrderById | Query | 2 | Ativa | Monta o payload de saída de uma ordem de compra |
| Kamul-DocumentsPending | Query | 1 | Ativa | Lista as faturas/ordens de compra que ainda aguardam uma resposta do Kamul |

Origem: `[Kamul] [Integrations] Integration Schedule v2 (Automation) {Active}.json`, `[Kamul] [Integrations] Brands v2 (Automation) {Active}.json`, `[Kamul] [Integrations] Clients v3 (Automation) {Active}.json`, `[Kamul] [Integrations] Products v3 (Automation) {Active}.json`, `[Kamul] [Integrations] Suppliers v3 (Automation) {Active}.json`, `[Kamul] [Integrations] Bill v3 (Automation) {Active}.json`, `[Kamul] [Integrations] Purchase Order v2 (Automation) {Active}.json`, `[Kamul] [Integrations] Update Pending Documents v1 (Automation) {Active}.json`, e as queries nomeadas acima.

:::info Os agendadores individuais estão desligados, mas a sincronização diária continua sendo executada
`Kamul-Brands`, `Kamul-Clients`, `Kamul-Products` e `Kamul-Suppliers` são exportadas, cada uma, com o seu próprio agendador em `isActive: false`, mas o agendador de `Kamul-Integration Schedule` **está** ativo, é executado diariamente e enfileira as quatro diretamente pelo id de automação com `since: yesterday`. Portanto, a sincronização diária dos dados mestres está ativa; apenas o agendamento autônomo (agora redundante) de cada automação está desligado, muito provavelmente porque elas foram consolidadas sob o orquestrador único.
:::

#### Como Funciona {#how-it-works}

1. `Kamul-Integration Schedule` é executada diariamente e enfileira `Kamul-Brands`, `Kamul-Clients`, `Kamul-Products`, `Kamul-Suppliers` como trabalho em segundo plano, cada uma com `since: <yesterday>`.
2. Cada busca chama um endpoint de exportação do Kamul (`GET {host}/api/exportdata/marcaget|entidadget|productoget?fecha=...`, entidades filtradas por `IDTipoEntidad=CLT` para clientes / `PRV` para fornecedores), resolve cada registro no Skills Workflow (`Kamul-GetBrand` / `Kamul-GetClient` / `Kamul-GetProduct` / `Kamul-GetSupplier`) e o cria ou atualiza. Os novos clientes também passam por uma transição para a etapa certa via `Kamul-GetClientTransitionByName`.
3. `Kamul-Bill` e `Kamul-PurchaseOrder`, disparadas sob demanda, montam o payload de saída (`Kamul-BillById` / `Kamul-PurchaseOrderById`, mais uma busca do código ISO da moeda), enviam-no ao Kamul (`POST {host}/api/integraptos/factura` ou `.../ordencompra`) e gravam o resultado de volta no documento.
4. `Kamul-UpdatePendingDocuments`, disparada sob demanda, executa `Kamul-DocumentsPending` para encontrar as faturas/ordens de compra que ainda aguardam, consulta novamente o Kamul para cada uma pelo seu id externo (`GET .../integraptos/factura?PresupuestoID=...&OrigenDatos=Skills`, `.../ordencompra?OrdenCompraID=...`) e aplica um patch no documento (`PATCH /api/bills/{id}`, `PATCH /api/purchase-orders/{id}`) assim que o Kamul tem uma resposta.

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- API do Kamul (`{host}` / `{hostUat}` de uma chave de configuração `Config`; note que `Kamul-PurchaseOrder` e `Kamul-UpdatePendingDocuments` usam `hostUat`, o que sugere que as ordens de compra e a consulta de status podem ser executadas em um ambiente UAT/de teste do Kamul, e não em produção; veja Questões em Aberto): `GET /api/exportdata/marcaget`, `.../entidadget`, `.../productoget`; `POST /api/integraptos/factura`, `.../ordencompra`; `GET /api/integraptos/factura`, `.../ordencompra` (consulta de status).
- API/analytics do próprio Skills Workflow: as queries nomeadas acima; `POST /api/v3/brands`, `POST /api/v3/commercial-clients`, `POST /api/v3/billing-clients`, `POST /api/v3/commercial-client-companies`, `POST /api/v3/commercial-products`, `POST /api/v3/billing-products`, `POST /api/v3/commercial-product-companies`, `POST /api/v3/suppliers`, `PATCH /api/bills/{id}`, `PATCH /api/purchase-orders/{id}`; `GET /api/v3/iso-codes/lookup`.

#### Configuração {#configuration}

- Uma chave de configuração `Config`: guarda o `host`, o `hostUat` e as credenciais do Kamul. Os valores não fazem parte da exportação.

#### Questões em Aberto {#open-questions}

- `Kamul-PurchaseOrder` e `Kamul-UpdatePendingDocuments` chamam `Config.hostUat`, enquanto as buscas de dados mestres e `Kamul-Bill` chamam `Config.host`; não é possível determinar pela exportação se isso é intencional (uma integração UAT realmente separada para esses fluxos) ou um resquício de testes.
- `Kamul-GetStageByName` não é chamada por nenhuma automação exportada.
