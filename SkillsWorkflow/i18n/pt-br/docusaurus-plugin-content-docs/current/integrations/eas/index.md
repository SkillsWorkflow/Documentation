---
title: 'EAS'
description: "O EAS guarda os dados mestres de pessoas e comerciais da agência."
sidebar_label: EAS
sidebar_position: 1
---

### Descrição {#description}

O EAS guarda os dados mestres de pessoas e comerciais da agência. Esta integração mantém o Skills Workflow alinhado com ele, de modo que a plataforma sempre reflete a organização como o EAS a conhece (as pessoas certas, nos departamentos certos, trabalhando nos clientes e produtos certos) sem que ninguém mantenha duas listas.

É a mais ampla das integrações baseadas em arquivos, cobrindo tanto o lado das pessoas quanto o lado comercial, e devolve os resultados para que a agência possa ver o que aconteceu com cada entrega.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

Os dados trafegam como **arquivos JSON em um servidor SFTP**. O servidor é configurado pela agência, que fornece as credenciais ao Skills Workflow.

Os arquivos são separados por finalidade:

- Os arquivos que transportam dados vão para o diretório **Data**.
- Os arquivos que solicitam um processo vão para o diretório **Process**.

Cada nome de arquivo identifica quem o enviou e o que ele contém, de modo que os dois lados conseguem dizer de imediato se um arquivo é de entrada, de saída, de dados, um comando de processo ou um resultado. A convenção de nomenclatura faz parte do contrato entre os dois sistemas; o formato exato está na referência técnica.

---

### O Que É Trocado {#what-is-exchanged}

| Área | O que cobre |
| --- | --- |
| Users | As pessoas que precisam de acesso ao Skills Workflow, com a sua empresa, departamento, gestor e horas de trabalho |
| Leaves | Saldos de ausências, para que a disponibilidade no Skills Workflow reflita o direito de cada pessoa |
| Time Sheets | Dados de tempo trocados entre os dois sistemas |
| Client Groups | A estrutura de agrupamento acima dos clientes |
| Clients | O catálogo de clientes |
| Products | O catálogo de produtos, sob os seus clientes |
| Job Jackets | A estrutura de jobs |
| Data Results | O resultado de cada arquivo processado, devolvido para que a agência possa confirmar o que teve sucesso e o que não teve |

O feed **Data Results** é o que torna esta integração auditável: em vez de presumir que uma entrega funcionou, a agência recebe de volta um arquivo informando o resultado.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- Um servidor SFTP com os diretórios **Data** e **Process**, e credenciais para o Skills Workflow.
- As exportações do EAS entregues nesses diretórios, seguindo a convenção de nomenclatura de arquivos combinada.
- Um acordo sobre quais identificadores ligam uma pessoa, um cliente ou um produto entre os dois sistemas.

---

### Bom Saber {#good-to-know}

- Os arquivos são consumidos e removidos depois de processados, independentemente do resultado; o resultado é informado pelo feed Data Results, e não pela permanência do arquivo no lugar.
- O sufixo do nome do arquivo é um carimbo de data e hora, que também determina a ordem de processamento quando há vários arquivos do mesmo tipo aguardando.
- O EAS é a fonte de verdade dos dados que envia. Alterações manuais nesses registros no Skills Workflow serão sobrescritas pelo próximo arquivo.

---

Para as regras de nomenclatura de arquivos, os modelos JSON e as descrições campo a campo, consulte a **[Referência Técnica](./reference)**.
