---
title: 'Sage'
description: "O Sage é onde a equipe financeira da agência trabalha."
sidebar_label: Sage
sidebar_position: 1
---

### Descrição {#description}

O ERP Sage é onde a equipe financeira da agência trabalha. Esta integração elimina a digitação duplicada entre os dois sistemas: os dados mestres que o financeiro já mantém no Sage (clientes, fornecedores, IVA, moedas, condições de pagamento) fluem para o Skills Workflow, de modo que as equipes operacionais registram o trabalho nos registros corretos, e os documentos financeiros produzidos por essas equipes fluem de volta para o Sage para faturamento e pagamento.

Nenhum dos lados precisa digitar de novo os dados do outro, e nenhum dos lados precisa esperar que o outro se atualize.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca se baseia em **views**. O ERP é instalado localmente no servidor da agência, e a integração lê e grava por meio de views disponibilizadas no sistema.

---

### O Que Entra no Skills Workflow {#what-comes-into-skills-workflow}

O Sage é a fonte de verdade dos dados mestres financeiros:

| Recebido do Sage | Por que importa |
| --- | --- |
| Clients | As equipes registram o trabalho nos mesmos registros de cliente que o financeiro fatura |
| Suppliers | As ordens de compra e as faturas de fornecedor referenciam fornecedores reais e aprovados |
| Articles | O catálogo de itens faturáveis |
| VAT | Alíquotas de imposto corretas em todos os documentos |
| Currency | O trabalho em várias moedas é valorizado de forma consistente nos dois sistemas |
| Payment Conditions | As condições de pagamento acompanham o cliente |
| Expense Item Types | As despesas são classificadas da forma que o financeiro espera |
| Reversal Reasons | As notas de crédito levam um motivo que o financeiro reconhece |
| Employees | Os registros de pessoas ficam alinhados |

Os novos registros criados no Sage são criados automaticamente no Skills Workflow, e as alterações posteriores são sincronizadas.

---

### O Que Sai Para o Sage {#what-goes-out-to-sage}

Os documentos financeiros produzidos no Skills Workflow são enviados ao Sage:

- Bills
- Client Credit Notes
- Expenses
- Purchase Orders
- Supplier Invoices
- Supplier Notes

Os documentos são exportados no nível do item, de modo que o Sage recebe o detalhe por trás de cada total em vez de um único valor global.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- Uma instalação do Sage acessível pela integração, com as views necessárias disponíveis.
- A confirmação de quais empresas estão no escopo.
- Um acordo sobre como os registros de dados mestres são identificados nos dois lados, para que os registros sejam associados em vez de duplicados.

---

### Bom Saber {#good-to-know}

- O Sage é a fonte de verdade dos dados mestres. As alterações feitas manualmente no Skills Workflow em clientes, fornecedores, IVA ou moedas serão sobrescritas.
- O Skills Workflow é a fonte de verdade dos documentos que produz. Eles são criados no Skills Workflow e enviados adiante, e não o contrário.
- Os registros são associados pelo seu identificador externo. Alterá-lo manualmente em qualquer um dos lados causará duplicados.

---

Para os mapeamentos campo a campo, consulte a **[Referência Técnica](./reference)**.
