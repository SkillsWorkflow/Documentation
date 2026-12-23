---
title: 'UtilPro'
description: "O UtilPro é o sistema de RH e folha de pagamento da agência."
sidebar_label: UtilPro
sidebar_position: 1
---

### Descrição {#description}

O UtilPro é o sistema de RH e folha de pagamento da agência. Esta integração cuida do provisionamento de usuários: as pessoas que existem no RH são as pessoas que existem no Skills Workflow, com o departamento, a tipologia e a linha de reporte que o RH já mantém, de modo que ninguém precisa manter uma segunda lista atualizada.

Ela também transporta as regras de tempo de trabalho (horas diárias e semanais exigidas, horas máximas, limites de horas extras), que é o que permite que os timesheets, a capacidade e o resourcing no Skills Workflow sejam medidos em relação ao contrato real de cada pessoa, e não a um padrão presumido.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

Os dados trafegam como **arquivos CSV em um servidor SFTP**. O servidor é configurado pela agência, que fornece as credenciais ao Skills Workflow.

Os arquivos são separados por finalidade:

- Os arquivos que transportam dados vão para o diretório **Data**.
- Os arquivos que solicitam um processo vão para o diretório **Process**.

Depois de tratado, um arquivo é movido para uma pasta **Success** ou **Failure**, de modo que nunca é processado duas vezes e a agência sempre consegue ver o que aconteceu com uma determinada entrega.

---

### O Que É Trocado {#what-is-exchanged}

**Users**: entregues pelo menos uma vez por dia, com base nos dados do UtilPro. Cada arquivo substitui as informações dos anteriores.

O registro transporta três tipos de informação:

| Grupo | O que cobre |
| --- | --- |
| Identidade e acesso | Nome de usuário, e-mail, conta de SSO, identificadores externos, status de atividade |
| Organização | Empresa, departamento, divisão, tipologia e grupo de tipologia, tipo de usuário e o responsável da pessoa |
| Tempo de trabalho | Horas máximas, horas diárias e semanais exigidas, limite de horas extras e sinalizador de horas extras pagas, data de admissão, data de início e data de expiração |

A **data de início** é distinta da data de admissão: é a data a partir da qual se espera que a pessoa preencha timesheets no Skills Workflow, que muitas vezes é posterior ao dia em que ela entrou.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- Um servidor SFTP com os diretórios **Data** e **Process**, e credenciais para o Skills Workflow.
- A exportação de usuários do UtilPro entregue no diretório Data, seguindo a convenção de nomenclatura de arquivos combinada.
- Um acordo sobre quais identificadores ligam uma pessoa, um departamento e uma tipologia entre os dois sistemas.

---

### Bom Saber {#good-to-know}

- O UtilPro é a fonte de verdade dos dados de pessoas que envia. Alterações manuais nesses campos no Skills Workflow serão sobrescritas pelo próximo arquivo.
- O sufixo do nome do arquivo é um carimbo de data e hora, que determina a ordem de processamento quando há vários arquivos aguardando.
- Um arquivo que falha é movido para a pasta **Failure** e pode ser corrigido e entregue novamente.

---

Para as regras de nomenclatura de arquivos, o modelo CSV e as descrições campo a campo, consulte a **[Referência Técnica](./reference)**.
