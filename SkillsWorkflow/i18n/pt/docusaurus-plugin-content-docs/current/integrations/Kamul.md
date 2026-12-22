---
id: kamul
title: 'Kamul'
description: "O Kamul é o ERP da agência: onde são mantidas as contas correntes de clientes e fornecedores e onde são processadas as faturas e as notas de encomenda."
sidebar_label: Kamul
---

### Descrição {#description}

O Kamul é o ERP da agência: onde são mantidas as contas correntes de clientes e fornecedores e onde são processadas as faturas e as notas de encomenda. O Skills Workflow é onde o trabalho é gerido e onde os documentos têm origem.

A integração mantém os dois alinhados, para que as equipas comerciais trabalhem no Skills Workflow e o financeiro continue a trabalhar no Kamul, sem ninguém manter duas vezes a mesma lista de marcas, clientes, produtos ou fornecedores.

Trata de duas tarefas:

- **Trazer os dados mestre**: as marcas, clientes, produtos e fornecedores registados no Kamul são criados e mantidos atualizados no Skills Workflow todos os dias.
- **Enviar os documentos**: as faturas e as notas de encomenda são submetidas ao Kamul, e a referência atribuída pelo Kamul é escrita de volta no documento.

Faz também algo que as outras integrações financeiras não fazem: como o Kamul nem sempre responde de imediato, a integração **continua a verificar** os documentos que submeteu mas sobre os quais ainda não houve decisão, e atualiza-os assim que o Kamul os processa. Nada fica num limbo à espera de que alguém repare.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita através da API web do Kamul, usando endereços e credenciais configurados pela agência. Não são necessários ficheiros nem nenhuma aplicação instalada localmente.

A integração corre com um **agendamento diário** para os dados mestre. Uma única execução agendada conduz as quatro recolhas em sequência (marcas, clientes, produtos e fornecedores), cada uma apanhando o que mudou desde o dia anterior.

Os documentos são submetidos **à medida que ficam prontos**, e a verificação de acompanhamento dos documentos pendentes corre em separado.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

| Recebido do Kamul | Passa a ser no Skills Workflow |
| --- | --- |
| Marcas | Marcas |
| Clientes | Clientes comerciais e clientes de faturação, com a ligação à sua empresa |
| Produtos | Produtos comerciais e de faturação, com a ligação à sua empresa |
| Fornecedores | Fornecedores |

Os novos clientes são também movidos para a sua etapa de abertura correta à medida que são criados, pelo que chegam utilizáveis e não em rascunho.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

| Documento | Enviado para o Kamul como |
| --- | --- |
| **Bill** | Fatura (*factura*) |
| **Purchase Order** | Nota de encomenda (*orden de compra*) |

Cada documento submetido passa a ter uma referência do Kamul. Os documentos que ainda aguardam resposta voltam a ser verificados no Kamul e são atualizados assim que existe uma decisão.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **Uma conta Kamul com acesso à API**, mais o endereço e as credenciais para o Skills Workflow.
- **Confirmação da etapa de abertura** para a qual os novos clientes devem ser movidos à medida que são importados.
- **Os tipos de documento** do Skills Workflow que correspondem a faturas e notas de encomenda para exportação.

---

### Bom Saber {#good-to-know}

- **A atualização dos dados mestre corre uma vez por dia**, pelo que um cliente ou fornecedor criado no Kamul aparece no Skills Workflow na execução seguinte e não de imediato.
- **Os registos são associados pelo seu identificador do Kamul**, guardado no registo do Skills Workflow.
- **Os documentos submetidos não são enviados e esquecidos**: a verificação de pendentes é o que fecha o ciclo, pelo que um documento ainda sem referência não está necessariamente perdido.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| Kamul-Integration Schedule | Automação | 2 | Ativa | Diariamente: coloca em fila as atualizações de Marcas/Clientes/Produtos/Fornecedores |
| Kamul-Brands | Automação | 2 | Ativa (agendador próprio desativado; ver abaixo) | Recolhe as marcas alteradas no Kamul |
| Kamul-Clients | Automação | 3 | Ativa (agendador próprio desativado; ver abaixo) | Recolhe os clientes alterados no Kamul e transita os novos para a etapa certa |
| Kamul-Products | Automação | 3 | Ativa (agendador próprio desativado; ver abaixo) | Recolhe os produtos alterados no Kamul |
| Kamul-Suppliers | Automação | 3 | Ativa (agendador próprio desativado; ver abaixo) | Recolhe os fornecedores alterados no Kamul |
| Kamul-Bill | Automação | 3 | Ativa | Envia uma fatura para o Kamul como fatura ("factura") |
| Kamul-PurchaseOrder | Automação | 2 | Ativa | Envia uma nota de encomenda para o Kamul ("ordencompra") |
| Kamul-UpdatePendingDocuments | Automação | 1 | Ativa | Verifica no Kamul o estado das faturas/notas de encomenda ainda pendentes e altera-as |
| Kamul-GetBrand, Kamul-GetClient, Kamul-GetProduct, Kamul-GetSupplier | Query | 1–3 | Ativa | Resolvem os registos existentes para cada sincronização de dados mestre |
| Kamul-GetClientTransitionByName | Query | 1 | Ativa | Resolve a transição de workflow a aplicar a um cliente recém-criado |
| Kamul-GetStageByName | Query | 1 | Ativa | Resolve uma etapa de workflow pelo nome; não é chamada por nenhuma automação nesta exportação |
| Kamul-BillById | Query | 5 | Ativa | Constrói o payload de saída de uma fatura |
| Kamul-PurchaseOrderById | Query | 2 | Ativa | Constrói o payload de saída de uma nota de encomenda |
| Kamul-DocumentsPending | Query | 1 | Ativa | Lista as faturas/notas de encomenda que ainda aguardam resposta do Kamul |

Origem: `[Kamul] [Integrations] Integration Schedule v2 (Automation) {Active}.json`, `[Kamul] [Integrations] Brands v2 (Automation) {Active}.json`, `[Kamul] [Integrations] Clients v3 (Automation) {Active}.json`, `[Kamul] [Integrations] Products v3 (Automation) {Active}.json`, `[Kamul] [Integrations] Suppliers v3 (Automation) {Active}.json`, `[Kamul] [Integrations] Bill v3 (Automation) {Active}.json`, `[Kamul] [Integrations] Purchase Order v2 (Automation) {Active}.json`, `[Kamul] [Integrations] Update Pending Documents v1 (Automation) {Active}.json`, e as queries nomeadas acima.

:::info Os agendadores individuais estão desligados, mas a sincronização diária continua a correr
A `Kamul-Brands`, a `Kamul-Clients`, a `Kamul-Products` e a `Kamul-Suppliers` são exportadas, cada uma, com o seu próprio agendador com `isActive: false`. No entanto, o agendador da `Kamul-Integration Schedule` **está** ativo, corre diariamente e coloca as quatro em fila diretamente pelo id da automação, com `since: yesterday`. A sincronização diária dos dados mestre está, portanto, ativa; só o agendamento autónomo (agora redundante) de cada automação está desligado, muito provavelmente porque foram consolidadas sob o orquestrador único.
:::

#### Como Funciona {#how-it-works}

1. A `Kamul-Integration Schedule` corre diariamente e coloca em fila a `Kamul-Brands`, a `Kamul-Clients`, a `Kamul-Products` e a `Kamul-Suppliers` como trabalho em segundo plano, cada uma com `since: <yesterday>`.
2. Cada recolha chama um endpoint de exportação do Kamul (`GET {host}/api/exportdata/marcaget|entidadget|productoget?fecha=...`, entidades filtradas por `IDTipoEntidad=CLT` para clientes / `PRV` para fornecedores), resolve cada registo face ao Skills Workflow (`Kamul-GetBrand` / `Kamul-GetClient` / `Kamul-GetProduct` / `Kamul-GetSupplier`) e cria-o ou atualiza-o. Os novos clientes são também transitados para a etapa certa através da `Kamul-GetClientTransitionByName`.
3. A `Kamul-Bill` e a `Kamul-PurchaseOrder`, disparadas a pedido, constroem o payload de saída (`Kamul-BillById` / `Kamul-PurchaseOrderById`, mais uma pesquisa do código ISO da moeda), enviam-no para o Kamul (`POST {host}/api/integraptos/factura` ou `.../ordencompra`) e escrevem o resultado de volta no documento.
4. A `Kamul-UpdatePendingDocuments`, disparada a pedido, executa a `Kamul-DocumentsPending` para encontrar as faturas/notas de encomenda ainda à espera, volta a consultar o Kamul para cada uma pelo seu id externo (`GET .../integraptos/factura?PresupuestoID=...&OrigenDatos=Skills`, `.../ordencompra?OrdenCompraID=...`) e altera o documento (`PATCH /api/bills/{id}`, `PATCH /api/purchase-orders/{id}`) assim que o Kamul tem uma resposta.

#### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- API do Kamul (`{host}` / `{hostUat}` de uma chave de configuração `Config`; note-se que a `Kamul-PurchaseOrder` e a `Kamul-UpdatePendingDocuments` usam `hostUat`, o que sugere que as notas de encomenda e a consulta de estado podem correr num ambiente UAT/de testes do Kamul e não em produção; ver Questões em Aberto): `GET /api/exportdata/marcaget`, `.../entidadget`, `.../productoget`; `POST /api/integraptos/factura`, `.../ordencompra`; `GET /api/integraptos/factura`, `.../ordencompra` (consulta de estado).
- API/analytics do próprio Skills Workflow: as queries nomeadas acima; `POST /api/v3/brands`, `POST /api/v3/commercial-clients`, `POST /api/v3/billing-clients`, `POST /api/v3/commercial-client-companies`, `POST /api/v3/commercial-products`, `POST /api/v3/billing-products`, `POST /api/v3/commercial-product-companies`, `POST /api/v3/suppliers`, `PATCH /api/bills/{id}`, `PATCH /api/purchase-orders/{id}`; `GET /api/v3/iso-codes/lookup`.

#### Configuração {#configuration}

- Uma chave de configuração `Config`: guarda o `host`, o `hostUat` e as credenciais do Kamul. Os valores não fazem parte da exportação.

#### Questões em Aberto {#open-questions}

- A `Kamul-PurchaseOrder` e a `Kamul-UpdatePendingDocuments` chamam `Config.hostUat`, enquanto as recolhas de dados mestre e a `Kamul-Bill` chamam `Config.host`. Não é possível determinar a partir da exportação se isto é intencional (uma integração UAT realmente separada para esses fluxos) ou um resto de testes.
- A `Kamul-GetStageByName` não é chamada por nenhuma automação exportada.
