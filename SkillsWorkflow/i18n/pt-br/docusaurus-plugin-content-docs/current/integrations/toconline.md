---
title: 'TOConline'
description: "O TOConline é a plataforma online certificada de contabilidade e faturamento usada por muitas agências em Portugal."
sidebar_label: TOConline
---

:::caution Escopo corrigido com base na exportação do Marketplace
Esta página descrevia anteriormente um único fluxo de fatura para invoice. O pacote exportado (Module `TOC Online`, 32 arquivos / 30 componentes distintos) é consideravelmente maior: ele também emite **notas de crédito de cliente** e **faturas de fornecedor** no TOConline, e executa uma **sincronização diária de dados mestres** de clientes, fornecedores, serviços e impostos. O fluxo de faturas abaixo está correto e inalterado; "Conteúdo do Pacote" e duas novas seções cobrem o restante.
:::

### Descrição {#description}

O TOConline é a plataforma online certificada de contabilidade e faturamento usada por muitas agências em Portugal. Esta integração fecha o último passo manual do ciclo de faturamento: depois que uma fatura é aprovada no Skills Workflow, ela é emitida automaticamente como invoice no TOConline, e o número da invoice volta diretamente para a fatura.

Sem ela, alguém digita de novo cada fatura aprovada na plataforma de contabilidade, o que é lento, sujeito a erros e deixa os dois sistemas em desacordo sobre o que realmente foi faturado. Com ela, aprovar *é* faturar, e cada fatura no Skills Workflow leva o número do documento do TOConline que lhe corresponde.

O mesmo padrão de aprovar e enviar também se aplica às notas de crédito de cliente e às faturas de fornecedor, e os clientes, fornecedores, serviços e alíquotas de imposto são mantidos em sincronia com o TOConline em segundo plano, para que os códigos a que as faturas se referem fiquem atualizados.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A integração é entregue como um **pacote do Marketplace**, não como um job agendado. Ela é orientada a eventos e roda no momento em que uma fatura é aprovada.

O Skills Workflow se autentica no TOConline usando **OAuth2**, com as credenciais de aplicativo da própria agência. As credenciais ficam em uma chave de configuração do Skills Workflow, nunca dentro da própria automação.

---

### O Que a Dispara {#what-triggers-it}

A integração é disparada em uma única condição, deliberadamente restrita: uma fatura passando:

| Da etapa | Para a etapa |
| --- | --- |
| Under Approval | Integrated |

Qualquer outra mudança de etapa em uma fatura é ignorada. Isso significa que uma fatura só é emitida depois de passar pela aprovação, e mover uma fatura entre outras etapas nunca a faturará por acidente.

---

### O Que Acontece em Cada Execução {#what-happens-on-each-run}

1. A mudança de etapa da fatura dispara o webhook.
2. O Skills Workflow se autentica no TOConline.
3. O cabeçalho da fatura e as suas linhas são lidos do Skills Workflow.
4. O cliente é lido de volta do TOConline, para obter o número fiscal e o nome empresarial oficiais mantidos lá.
5. A invoice é criada no TOConline.
6. O número do documento que o TOConline retorna é gravado na fatura no Skills Workflow, no campo **External**.

O passo 6 é o que torna a integração auditável: a partir da fatura no Skills Workflow, qualquer pessoa consegue ver a invoice exata que ela produziu.

---

### O Que É Enviado {#what-is-sent}

**Cabeçalho da invoice**

| Enviado ao TOConline | Obtido de |
| --- | --- |
| Tipo de documento | Sempre emitido como invoice (*FT*) |
| Data | A data em que a fatura é integrada |
| Cliente | O **TocOnlineClientCode** do cliente |
| Número fiscal do cliente | O registro do cliente no TOConline |
| Nome empresarial do cliente | O registro do cliente no TOConline |
| Data de vencimento | A data de vencimento da fatura |
| Notas | O número da fatura, seguido do brief mais recente do documento |
| Referência externa | O campo *Your Reference* da fatura |

**Linhas da invoice**

| Enviado ao TOConline | Obtido de |
| --- | --- |
| Código do item | O **TocOnlineServiceCode** do artigo |
| Descrição | A descrição do item da fatura |
| Quantidade | A quantidade do item da fatura |
| Preço unitário | O preço unitário do item da fatura |
| Tipo de item | Sempre enviado como *Service* |

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

**Um aplicativo TOConline**: client id, client secret, URL base, scope e URL de callback, para que o Skills Workflow possa se autenticar. Eles são armazenados em uma chave de configuração do Skills Workflow.

**Dois user fields, preenchidos:**

| Campo | Em | Contém |
| --- | --- | --- |
| `TocOnlineClientCode` | Client | O id de cliente do cliente no TOConline |
| `TocOnlineServiceCode` | Article | O código de item do artigo no TOConline |

Eles são a ligação entre os dois sistemas. Uma fatura de um cliente sem `TocOnlineClientCode`, ou que contenha um artigo sem `TocOnlineServiceCode`, não pode ser emitida; esta é a causa mais comum de falhas nesta integração, e vale a pena verificar se os dois estão preenchidos antes de entrar em produção.

**Duas etapas de workflow no tipo de documento Bill**, chamadas **Under Approval** e **Integrated**, já que o gatilho faz a correspondência por essas etapas.

---

### Conteúdo do Pacote {#package-contents}

Instale o pacote a partir do Marketplace. Como exportado, ele contém três fluxos de documentos financeiros (Bill, Client Credit Note, Supplier Invoice), uma sincronização diária de dados mestres e 21 named queries de apoio, e não apenas o fluxo de faturas.

| Fluxo | Webhook | Automação | Queries principais |
| --- | --- | --- | --- |
| Bill → Invoice | Toc Online - On Bill StageChanged (v2) | TocOnline - Integrate Bill (v4) | TocOnline-GetBillById, TocOnline-GetBillItemsById |
| Client Credit Note | Toc Online - On Client Credit Note Stage Changed (v2) | TocOnline- Integrate Credit Note (v3) | TocOnline-GetClientCreditNoteById, -ItemsById |
| Supplier Invoice | Toc Online - On Supplier Invoice Stage Changed (v1) | Toconline - Integrate Supplier Invoice (v2) | TocOnline-GetSupplierInvoiceById, -ItemsById |
| Dados mestres (diário) | — (`TocOnline - Scheduler`, diário) | TocOnline - Clients (v2), Services (v1), Suppliers (v1) | TocOnline-GetBillingClient, -GetCommercialClient, -GetClient, -GetCommercialClientCompany, -GetLastTocOnlineClientCode, -GetArticle, -GetLastTocOnlineServiceCode, -GetSupplier, -GetLastTocOnlineSupplierCode |
| Impostos (sob demanda) | — | TocOnline - Taxes (v3) | TocOnline-GetTaxByExternalIdAndCompany, -GetCompanyByCode |
| Expense Item Types (sob demanda) | — | TocOnline - Expense Item Types (v2) | TocOnline-GetExpenseItemType, -GetLastTocOnlineExpenseItemCode |

Além disso, a chave de configuração que contém as credenciais do TOConline (com o alias `Config` em todas as automações, contendo pelo menos uma URL base `api`).

---

### Notas de Crédito de Cliente e Faturas de Fornecedor {#client-credit-notes-and-supplier-invoices}

O mesmo padrão "aprovar → integrar" usado para as faturas se aplica a mais dois tipos de documento:

- **Client Credit Notes**: `Toc Online - On Client Credit Note Stage Changed` é disparado na mesma transição New → Integrated das faturas. `TocOnline- Integrate Credit Note` monta a nota de crédito e as suas linhas (`TocOnline-GetClientCreditNoteById`, `-ItemsById`) e as envia ao TOConline (`POST {api}/api/commercial_sales_documents`, depois `POST {api}/api/commercial_sales_document_lines` para as linhas, havendo também uma variante `PATCH` para atualizações), gravando o resultado de volta (`PATCH /api/client-credit-notes/{id}`).
- **Supplier Invoices**: `Toconline - Integrate Supplier Invoice` monta a invoice (`TocOnline-GetSupplierInvoiceById`, `-ItemsById`) e a envia ao endpoint de compras do TOConline (`POST {api}/api/v1/commercial_purchases_documents`, depois a busca novamente pelo id), gravando o resultado de volta (`PATCH /api/supplier-invoices/{id}`).

:::caution O filtro do webhook de Supplier Invoice parece quebrado
As duas condições de filtro de `Toc Online - On Supplier Invoice Stage Changed` verificam **ambas** `fromWorkflowStageName` (uma contra `"Novo"`, outra contra `"Integrado"`), unidas por `AND`; um único evento não pode ter o seu `fromWorkflowStageName` igual a dois valores diferentes ao mesmo tempo, então, como está escrito, este filtro nunca pode corresponder a nada. A segunda condição muito provavelmente deveria verificar `toWorkflowStageName`. Até que isso seja corrigido, este webhook provavelmente nunca é disparado.
:::

### Sincronização de Dados Mestres {#master-data-sync}

`TocOnline - Clients`, `- Suppliers` e `- Services` obtêm, cada um, a respectiva lista do TOConline (`GET {api}/api/customers`, `/api/suppliers`, `/api/services`), resolvem cada registro no Skills Workflow (atribuindo o próximo `TocOnlineClientCode` / `TocOnlineSupplierCode` / `TocOnlineServiceCode` por meio da query `GetLastTocOnline...Code` correspondente ao criar um) e criam/atualizam o billing client, o commercial client, o supplier ou o service correspondente, gravando o código atribuído de volta via `PUT /api/v3/documentUserFieldValues`.

`TocOnline - Scheduler` roda diariamente e enfileira `Clients`, `Suppliers` e `Services` como trabalho em segundo plano (confirmado pela correspondência dos ids das automações). `Clients` é, além disso, exportada com o seu próprio agendador diário ativo, então atualmente roda tanto no seu próprio agendamento quanto pelo orquestrador; provavelmente redundante e não prejudicial, já que procura os registros existentes antes de criar.

`TocOnline - Taxes` (obtém `GET {api}/api/taxes`, faz a correspondência por external id e empresa, cria/atualiza `/api/v3/vats`) e `TocOnline - Expense Item Types` (obtém `GET {api}/api/expense_categories`) são sob demanda e não fazem parte da cadeia do agendador diário.

---

### Monitoramento e Tratamento de Erros {#monitoring-and-error-handling}

Cada execução é registrada no log da automação dentro do Skills Workflow, incluindo se teve sucesso.

Se o TOConline rejeitar a invoice, a fatura mantém a sua etapa e nenhum número de documento é gravado de volta; assim, uma falha fica visível como uma fatura que chegou a *Integrated* sem uma referência External, em vez de parecer silenciosamente ter sido faturada.

---

### Bom Saber {#good-to-know}

- **A data da invoice é a data em que a fatura é integrada**, não a data da própria fatura. Aprovar uma fatura com atraso significa que a invoice leva a data posterior.
- **Toda linha é emitida como serviço.** Se a agência fatura bens além de serviços, eles ainda chegarão ao TOConline como linhas de serviço.
- **Apenas invoices são emitidas.** Notas de crédito e documentos de fornecedor não são cobertos por este pacote.
- A integração é de mão única. Alterar uma invoice no TOConline não atualiza a fatura no Skills Workflow, e reaprovar uma fatura não a emite de novo.
