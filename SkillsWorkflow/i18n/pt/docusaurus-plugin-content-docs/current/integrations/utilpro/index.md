---
title: 'UtilPro'
description: "O UtilPro é o sistema de RH e de processamento salarial da agência."
sidebar_label: UtilPro
sidebar_position: 1
---

### Descrição {#description}

O UtilPro é o sistema de RH e de processamento salarial da agência. Esta integração trata do provisionamento de utilizadores: as pessoas que existem nos RH são as pessoas que existem no Skills Workflow, com o departamento, a tipologia e a linha hierárquica que os RH já mantêm, pelo que ninguém tem de manter uma segunda lista atualizada.

Transporta também as regras de tempo de trabalho (horas diárias e semanais obrigatórias, horas máximas, limiares de horas extraordinárias), que é o que permite que os timesheets, a capacidade e o resourcing no Skills Workflow sejam medidos face ao contrato real de cada pessoa, em vez de um padrão presumido.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

Os dados circulam como **ficheiros CSV através de um servidor SFTP**. O servidor é configurado pela agência, que fornece as credenciais ao Skills Workflow.

Os ficheiros são separados por finalidade:

- Os ficheiros que transportam dados vão para o diretório **Data**.
- Os ficheiros que pedem um processo vão para o diretório **Process**.

Depois de um ficheiro ser tratado, é movido para uma pasta **Success** ou **Failure**, pelo que nunca é processado duas vezes e a agência pode sempre ver o que aconteceu a uma dada entrega.

---

### O Que É Trocado {#what-is-exchanged}

**Users**: entregues pelo menos uma vez por dia, com base nos dados do UtilPro. Cada ficheiro substitui a informação dos anteriores.

O registo contém três tipos de informação:

| Grupo | O que abrange |
| --- | --- |
| Identidade e acesso | Nome de utilizador, e-mail, conta SSO, identificadores externos, estado ativo |
| Organização | Empresa, departamento, divisão, tipologia e grupo de tipologia, tipo de utilizador e o responsável da pessoa |
| Tempo de trabalho | Horas máximas, horas diárias e semanais obrigatórias, limiar de horas extraordinárias e indicador de horas extraordinárias pagas, data de admissão, data de início e data de expiração |

A **data de início** é distinta da data de admissão: é a data a partir da qual se espera que a pessoa preencha timesheets no Skills Workflow, que é muitas vezes posterior ao dia em que entrou.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- Um servidor SFTP com os diretórios **Data** e **Process**, e credenciais para o Skills Workflow.
- A exportação de utilizadores do UtilPro entregue no diretório Data, seguindo a convenção de nomenclatura de ficheiros acordada.
- Acordo sobre que identificadores ligam uma pessoa, um departamento e uma tipologia entre os dois sistemas.

---

### Bom Saber {#good-to-know}

- O UtilPro é a fonte de verdade dos dados de pessoas que envia. As alterações manuais feitas a esses campos no Skills Workflow serão substituídas pelo ficheiro seguinte.
- O sufixo do nome do ficheiro é um carimbo temporal, que determina a ordem de processamento quando há vários ficheiros à espera.
- Um ficheiro que falha é movido para a pasta **Failure** e pode ser corrigido e entregue de novo.

---

Para as regras de nomenclatura de ficheiros, o modelo CSV e as descrições campo a campo, consulte a **[Referência Técnica](./reference)**.
