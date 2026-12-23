---
title: 'EAS'
description: "O EAS guarda os dados mestre de pessoas e comerciais da agência."
sidebar_label: EAS
sidebar_position: 1
---

### Descrição {#description}

O EAS guarda os dados mestre de pessoas e comerciais da agência. Esta integração mantém o Skills Workflow alinhado com ele, para que a plataforma reflita sempre a organização tal como o EAS a conhece (as pessoas certas, nos departamentos certos, a trabalhar nos clientes e produtos certos) sem que ninguém tenha de manter duas listas.

É a mais abrangente das integrações baseadas em ficheiros, cobrindo tanto o lado das pessoas como o lado comercial, e devolve os resultados para que a agência possa ver o que aconteceu a cada entrega.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

Os dados circulam como **ficheiros JSON através de um servidor SFTP**. O servidor é configurado pela agência, que fornece as credenciais ao Skills Workflow.

Os ficheiros são separados por finalidade:

- Os ficheiros que transportam dados vão para o diretório **Data**.
- Os ficheiros que pedem um processo vão para o diretório **Process**.

Cada nome de ficheiro identifica quem o enviou e o que contém, pelo que ambos os lados conseguem perceber de imediato se um ficheiro é de entrada, de saída, de dados, um comando de processo ou um resultado. A convenção de nomenclatura faz parte do contrato entre os dois sistemas; o formato exato está na referência técnica.

---

### O Que É Trocado {#what-is-exchanged}

| Área | O que abrange |
| --- | --- |
| Users | As pessoas que precisam de acesso ao Skills Workflow, com a sua empresa, departamento, responsável e horas de trabalho |
| Leaves | Saldos de ausências, para que a disponibilidade no Skills Workflow reflita o direito a ausências |
| Time Sheets | Dados de tempo trocados entre os dois sistemas |
| Client Groups | A estrutura de agrupamento acima dos clientes |
| Clients | O catálogo de clientes |
| Products | O catálogo de produtos, sob os respetivos clientes |
| Job Jackets | A estrutura de jobs |
| Data Results | O resultado de cada ficheiro processado, devolvido para que a agência possa confirmar o que teve sucesso e o que não teve |

O feed **Data Results** é o que torna esta integração auditável: em vez de assumir que uma entrega funcionou, a agência recebe um ficheiro que indica o resultado.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- Um servidor SFTP com os diretórios **Data** e **Process**, e credenciais para o Skills Workflow.
- As exportações do EAS entregues nesses diretórios, seguindo a convenção de nomenclatura de ficheiros acordada.
- Acordo sobre que identificadores ligam uma pessoa, um cliente ou um produto entre os dois sistemas.

---

### Bom Saber {#good-to-know}

- Os ficheiros são consumidos e removidos depois de processados, independentemente do resultado; o resultado é comunicado através do feed Data Results e não deixando o ficheiro no lugar.
- O sufixo do nome do ficheiro é um carimbo temporal, que também determina a ordem de processamento quando há vários ficheiros do mesmo tipo à espera.
- O EAS é a fonte de verdade dos dados que envia. As alterações manuais feitas a esses registos no Skills Workflow serão substituídas pelo ficheiro seguinte.

---

Para as regras de nomenclatura de ficheiros, os modelos JSON e as descrições campo a campo, consulte a **[Referência Técnica](./reference)**.
