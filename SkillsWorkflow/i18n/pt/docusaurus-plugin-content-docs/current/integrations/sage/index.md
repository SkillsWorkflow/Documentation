---
title: 'Sage'
description: "O Sage é onde trabalha a equipa financeira da agência."
sidebar_label: Sage
sidebar_position: 1
---

### Descrição {#description}

O ERP Sage é onde trabalha a equipa financeira da agência. Esta integração elimina a dupla introdução de dados entre os dois sistemas: os dados mestre que a área financeira já mantém no Sage (clientes, fornecedores, IVA, moedas, condições de pagamento) passam para o Skills Workflow, para que as equipas operacionais registem o trabalho nos registos corretos, e os documentos financeiros produzidos por essas equipas regressam ao Sage para faturação e pagamento.

Nenhum dos lados tem de voltar a escrever os dados do outro, e nenhum dos lados tem de esperar que o outro se atualize.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca baseia-se em **views**. O ERP está instalado localmente no servidor da agência, e a integração lê e escreve através de views disponibilizadas no sistema.

---

### O Que Entra no Skills Workflow {#what-comes-into-skills-workflow}

O Sage é a fonte de verdade dos dados mestre financeiros:

| Recebido do Sage | Porque é importante |
| --- | --- |
| Clients | As equipas registam o trabalho nos mesmos registos de cliente que a área financeira fatura |
| Suppliers | As ordens de compra e as faturas de fornecedor referenciam fornecedores reais e aprovados |
| Articles | O catálogo de itens faturáveis |
| VAT | Taxas de imposto corretas em todos os documentos |
| Currency | O trabalho em várias moedas é valorizado de forma consistente nos dois sistemas |
| Payment Conditions | As condições de pagamento acompanham o cliente |
| Expense Item Types | As despesas são classificadas como a área financeira espera |
| Reversal Reasons | As notas de crédito têm um motivo que a área financeira reconhece |
| Employees | Os registos de pessoas mantêm-se alinhados |

Os novos registos criados no Sage são criados automaticamente no Skills Workflow, e as alterações posteriores são sincronizadas.

---

### O Que Sai Para o Sage {#what-goes-out-to-sage}

Os documentos financeiros produzidos no Skills Workflow são enviados para o Sage:

- Bills
- Client Credit Notes
- Expenses
- Purchase Orders
- Supplier Invoices
- Supplier Notes

Os documentos são exportados ao nível do item, pelo que o Sage recebe o detalhe por trás de cada total, em vez de um único valor global.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- Uma instalação do Sage acessível à integração, com as views necessárias disponíveis.
- Confirmação de que empresas estão no âmbito.
- Acordo sobre a forma como os registos de dados mestre são identificados em ambos os lados, para que os registos sejam associados e não duplicados.

---

### Bom Saber {#good-to-know}

- O Sage é a fonte de verdade dos dados mestre. As alterações feitas manualmente no Skills Workflow a clientes, fornecedores, IVA ou moedas serão substituídas.
- O Skills Workflow é a fonte de verdade dos documentos que produz. São criados no Skills Workflow e enviados para a frente, e não o contrário.
- Os registos são associados pelo seu identificador externo. Alterá-lo manualmente em qualquer um dos lados provocará duplicados.

---

Para os mapeamentos campo a campo, consulte a **[Referência Técnica](./reference)**.
