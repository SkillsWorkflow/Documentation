---
title: 'TOConline'
description: "O TOConline é a plataforma online certificada de contabilidade e faturação utilizada por muitas agências em Portugal."
sidebar_label: TOConline
---

:::caution Âmbito corrigido face à exportação do Marketplace
Esta página descrevia anteriormente um único fluxo de fatura para invoice. O pacote exportado (Module `TOC Online`, 32 ficheiros / 30 componentes distintos) é consideravelmente maior: também emite **notas de crédito a clientes** e **faturas de fornecedor** no TOConline e executa uma **sincronização diária de dados mestre** de clientes, fornecedores, serviços e impostos. O fluxo de faturas abaixo está correto e inalterado; a secção "Conteúdo do Pacote" e duas novas secções cobrem o resto.
:::

### Descrição {#description}

O TOConline é a plataforma online certificada de contabilidade e faturação utilizada por muitas agências em Portugal. Esta integração fecha o último passo manual do ciclo de faturação: assim que uma fatura é aprovada no Skills Workflow, é emitida automaticamente como fatura no TOConline, e o número da fatura regressa diretamente à fatura no Skills Workflow.

Sem ela, alguém volta a introduzir cada fatura aprovada na plataforma de contabilidade, o que é lento, sujeito a erros e deixa os dois sistemas em desacordo sobre o que foi efetivamente faturado. Com ela, a aprovação *é* a faturação, e cada fatura no Skills Workflow tem o número do documento do TOConline que lhe corresponde.

O mesmo padrão de aprovar e enviar aplica-se também às notas de crédito a clientes e às faturas de fornecedor, e os clientes, fornecedores, serviços e taxas de imposto são mantidos sincronizados com o TOConline em segundo plano, para que os códigos a que as faturas se referem se mantenham atuais.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A integração é entregue como um **pacote do Marketplace**, não como um job agendado. É orientada por eventos e corre no momento em que uma fatura é aprovada.

O Skills Workflow autentica-se no TOConline através de **OAuth2**, com as credenciais de aplicação da própria agência. As credenciais são guardadas numa chave de configuração do Skills Workflow, nunca dentro da própria automação.

---

### O Que a Desencadeia {#what-triggers-it}

A integração dispara com uma única condição, deliberadamente restrita: uma fatura a passar:

| Da fase | Para a fase |
| --- | --- |
| Under Approval | Integrated |

Qualquer outra mudança de fase numa fatura é ignorada. Isto significa que uma fatura só é emitida depois de ter passado a aprovação, e que mover uma fatura entre outras fases nunca a fatura por acidente.

---

### O Que Acontece em Cada Execução {#what-happens-on-each-run}

1. A mudança de fase da fatura dispara o webhook.
2. O Skills Workflow autentica-se no TOConline.
3. O cabeçalho da fatura e as suas linhas são lidos do Skills Workflow.
4. O cliente é lido de volta do TOConline, para obter o número de contribuinte e o nome comercial oficiais aí registados.
5. A fatura é criada no TOConline.
6. O número do documento que o TOConline devolve é escrito na fatura no Skills Workflow, no campo **External**.

O passo 6 é o que torna a integração auditável: a partir da fatura no Skills Workflow, qualquer pessoa pode ver a fatura exata que ela produziu.

---

### O Que É Enviado {#what-is-sent}

**Cabeçalho da fatura**

| Enviado para o TOConline | Obtido de |
| --- | --- |
| Tipo de documento | Sempre emitido como fatura (*FT*) |
| Data | A data em que a fatura é integrada |
| Cliente | O **TocOnlineClientCode** do cliente |
| Número de contribuinte do cliente | O registo do cliente no TOConline |
| Nome comercial do cliente | O registo do cliente no TOConline |
| Data de vencimento | A data de vencimento da fatura |
| Notas | O número da fatura, seguido do brief mais recente do documento |
| Referência externa | O campo *Your Reference* da fatura |

**Linhas da fatura**

| Enviado para o TOConline | Obtido de |
| --- | --- |
| Código do item | O **TocOnlineServiceCode** do artigo |
| Descrição | A descrição do item da fatura |
| Quantidade | A quantidade do item da fatura |
| Preço unitário | O preço unitário do item da fatura |
| Tipo de item | Sempre enviado como *Service* |

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

**Uma aplicação TOConline**: client id, client secret, URL base, scope e URL de callback, para que o Skills Workflow se possa autenticar. Estes dados são guardados numa chave de configuração do Skills Workflow.

**Dois campos de utilizador, preenchidos:**

| Campo | Em | Contém |
| --- | --- | --- |
| `TocOnlineClientCode` | Client | O id de cliente do cliente no TOConline |
| `TocOnlineServiceCode` | Article | O código de item do artigo no TOConline |

Estes campos são a ligação entre os dois sistemas. Uma fatura de um cliente sem `TocOnlineClientCode`, ou que contenha um artigo sem `TocOnlineServiceCode`, não pode ser emitida; esta é a causa mais comum de falhas nesta integração, e vale a pena verificar que ambos estão preenchidos antes da entrada em produção.

**Duas fases de workflow no tipo de documento Bill**, com os nomes **Under Approval** e **Integrated**, uma vez que o desencadeador corresponde a essas fases.

---

### Conteúdo do Pacote {#package-contents}

Instale o pacote a partir do Marketplace. Tal como exportado, contém três fluxos de documentos financeiros (Bill, Client Credit Note, Supplier Invoice), uma sincronização diária de dados mestre e 21 queries nomeadas de suporte, e não apenas o fluxo de faturas.

| Fluxo | Webhook | Automação | Queries Principais |
| --- | --- | --- | --- |
| Bill → Invoice | Toc Online - On Bill StageChanged (v2) | TocOnline - Integrate Bill (v4) | TocOnline-GetBillById, TocOnline-GetBillItemsById |
| Client Credit Note | Toc Online - On Client Credit Note Stage Changed (v2) | TocOnline- Integrate Credit Note (v3) | TocOnline-GetClientCreditNoteById, -ItemsById |
| Supplier Invoice | Toc Online - On Supplier Invoice Stage Changed (v1) | Toconline - Integrate Supplier Invoice (v2) | TocOnline-GetSupplierInvoiceById, -ItemsById |
| Dados mestre (diário) | — (`TocOnline - Scheduler`, diário) | TocOnline - Clients (v2), Services (v1), Suppliers (v1) | TocOnline-GetBillingClient, -GetCommercialClient, -GetClient, -GetCommercialClientCompany, -GetLastTocOnlineClientCode, -GetArticle, -GetLastTocOnlineServiceCode, -GetSupplier, -GetLastTocOnlineSupplierCode |
| Impostos (a pedido) | — | TocOnline - Taxes (v3) | TocOnline-GetTaxByExternalIdAndCompany, -GetCompanyByCode |
| Expense Item Types (a pedido) | — | TocOnline - Expense Item Types (v2) | TocOnline-GetExpenseItemType, -GetLastTocOnlineExpenseItemCode |

A isto junta-se a chave de configuração que contém as credenciais do TOConline (com o alias `Config` em todas as automações, contendo pelo menos um URL base `api`).

---

### Notas de Crédito a Clientes e Faturas de Fornecedor {#client-credit-notes-and-supplier-invoices}

O mesmo padrão "aprovar → integrar" utilizado para as faturas aplica-se a mais dois tipos de documento:

- **Client Credit Notes**: o `Toc Online - On Client Credit Note Stage Changed` dispara na mesma transição New → Integrated das faturas. A `TocOnline- Integrate Credit Note` constrói a nota de crédito e as suas linhas (`TocOnline-GetClientCreditNoteById`, `-ItemsById`) e envia-as para o TOConline (`POST {api}/api/commercial_sales_documents`, depois `POST {api}/api/commercial_sales_document_lines` para as linhas, existindo também uma variante `PATCH` para atualizações), escrevendo o resultado de volta (`PATCH /api/client-credit-notes/{id}`).
- **Supplier Invoices**: a `Toconline - Integrate Supplier Invoice` constrói a fatura (`TocOnline-GetSupplierInvoiceById`, `-ItemsById`) e envia-a para o endpoint de compras do TOConline (`POST {api}/api/v1/commercial_purchases_documents`, voltando depois a obtê-la por id), escrevendo o resultado de volta (`PATCH /api/supplier-invoices/{id}`).

:::caution O filtro do webhook de Supplier Invoice parece estar errado
As duas condições de filtro do `Toc Online - On Supplier Invoice Stage Changed` verificam **ambas** `fromWorkflowStageName` (uma contra `"Novo"`, outra contra `"Integrado"`), unidas por `AND`; um único evento não pode ter o seu `fromWorkflowStageName` igual a dois valores diferentes ao mesmo tempo, pelo que, tal como está escrito, este filtro nunca pode corresponder a nada. A segunda condição destinava-se, muito provavelmente, a verificar `toWorkflowStageName`. Até isso ser corrigido, este webhook provavelmente nunca dispara.
:::

### Sincronização de Dados Mestre {#master-data-sync}

A `TocOnline - Clients`, a `- Suppliers` e a `- Services` obtêm, cada uma, a respetiva lista do TOConline (`GET {api}/api/customers`, `/api/suppliers`, `/api/services`), resolvem cada registo face ao Skills Workflow (atribuindo o próximo `TocOnlineClientCode` / `TocOnlineSupplierCode` / `TocOnlineServiceCode` através da query `GetLastTocOnline...Code` correspondente quando criam um) e criam/atualizam o billing client, o commercial client, o fornecedor ou o serviço correspondente, escrevendo o código atribuído de volta através de `PUT /api/v3/documentUserFieldValues`.

A `TocOnline - Scheduler` corre diariamente e coloca em fila a `Clients`, a `Suppliers` e a `Services` como trabalho em segundo plano (confirmado pela correspondência dos ids das automações). A `Clients` é, além disso, exportada com o seu próprio agendador diário ativo, pelo que atualmente corre tanto no seu próprio agendamento como através do orquestrador; é provavelmente redundante e não prejudicial, uma vez que procura os registos existentes antes de criar.

A `TocOnline - Taxes` (obtém `GET {api}/api/taxes`, associa por id externo e empresa, cria/atualiza `/api/v3/vats`) e a `TocOnline - Expense Item Types` (obtém `GET {api}/api/expense_categories`) são executadas a pedido e não fazem parte da cadeia do agendador diário.

---

### Monitorização e Tratamento de Erros {#monitoring-and-error-handling}

Cada execução fica registada no registo da automação dentro do Skills Workflow, incluindo se teve sucesso.

Se o TOConline rejeitar a fatura, a fatura mantém a sua fase e nenhum número de documento é escrito de volta; assim, uma falha é visível como uma fatura que chegou a *Integrated* sem uma referência External, em vez de parecer silenciosamente ter sido faturada.

---

### Bom Saber {#good-to-know}

- **A data da fatura emitida é a data em que a fatura é integrada**, não a data da própria fatura no Skills Workflow. Aprovar uma fatura tarde significa que a fatura emitida tem a data posterior.
- **Todas as linhas são emitidas como serviço.** Se a agência faturar bens além de serviços, estes chegarão na mesma ao TOConline como linhas de serviço.
- **Só são emitidas faturas.** As notas de crédito e os documentos de fornecedor não são abrangidos por este pacote.
- A integração é unidirecional. Alterar uma fatura no TOConline não atualiza a fatura no Skills Workflow, e voltar a aprovar uma fatura não a emite de novo.
