---
title: "UtilPro: Referência Técnica"
description: "Os ficheiros CSV são transferidos através de um servidor SFTP."
sidebar_label: Referência Técnica
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::info Referência técnica
Esta página é a especificação de interface da integração UtilPro: formatos de ficheiro, convenções de nomenclatura e mapeamentos campo a campo. Destina-se à equipa que implementa a troca de dados.

Para saber o que esta integração faz e como é configurada, consulte **[UtilPro](./)**.
:::

### Tecnologia de Transferência de Ficheiros {#file-transfer-technology}

Os ficheiros CSV são transferidos através de um servidor SFTP. O servidor tem de ser configurado pela Agência e as credenciais têm de ser fornecidas ao Skills Workflow. Os ficheiros relativos a transferências de dados devem ser colocados no diretório Data do servidor SFTP. Os ficheiros relativos a pedidos de processo devem ser colocados no diretório Process do servidor SFTP.

---

### Convenções de Nomenclatura de Ficheiros {#file-naming-conventions}

Cada nome de ficheiro CSV terá um corpo e um sufixo. O nome transmitirá, tanto à Agência como ao Skills Workflow, informação sobre a intenção e o conteúdo do ficheiro, conforme descrito abaixo. O formato do nome do ficheiro será o seguinte: body_suffix.csv

#### Corpo {#body}

O corpo do nome do ficheiro serve simplesmente para dar um nome amigável ou para designar um conteúdo específico.

#### Sufixo {#suffix}

O sufixo do nome do ficheiro é utilizado para garantir um nome de ficheiro único e implica uma ordem de processamento quando existem vários ficheiros com o mesmo prefixo e corpo. O sufixo é simplesmente a data e a hora relevantes para o conteúdo do ficheiro, no seguinte formato: YYYYMMDDHHmmss.

YYYY – O ano com quatro caracteres
MM – O mês com dois caracteres, preenchido à esquerda com um zero quando necessário (01-12)
DD – O dia do mês com dois caracteres, preenchido à esquerda com zero quando necessário (01-31)
HH – A hora com dois caracteres, em formato de 24 horas, preenchida à esquerda com zero quando necessário (00-23)
mm – O minuto com dois caracteres, preenchido à esquerda com zero quando necessário (00-59)
ss – O segundo com dois caracteres, preenchido à esquerda com zero quando necessário (00-59)

#### Exemplos de Nomes de Ficheiro {#file-naming-examples}

Seguem-se exemplos de nomes de ficheiro. 

- Users_20180815090119.csv – Ficheiro originado pela Agência, com dados de Users a consumir pelo Skills Workflow.

---

### Modelos CSV {#csv-templates}

Esta secção descreve os modelos CSV dos processos de troca atualmente conhecidos. O consumidor dos ficheiros CSV moverá o ficheiro para a pasta "Success" do servidor SFTP quando este tiver sido processado com sucesso e para a pasta "Failure" quando o resultado do processo falhar.

---

### Users {#users}

#### Ficheiro de Utilizadores {#user-file}

Este ficheiro contém a informação de utilizadores pedida pelo Skills Workflow. A frequência será de, pelo menos, uma vez por dia. Os dados de utilizador baseiam-se em informação do UltiPro.

#### Nome do Ficheiro {#file-name}

O nome de ficheiro que será sempre utilizado para este ficheiro: Users_YYYYMMDDHHmmss.csv, em que o sufixo YYYYMMDDHHmmss indica a data de referência. Este ficheiro substitui a informação de quaisquer ficheiros anteriores.

#### Diretório do Ficheiro {#file-directory}

Este ficheiro deve ser colocado no diretório Data do servidor SFTP.

#### Modelo {#template}

Descrição do Modelo

- UserName  - O nome de utilizador do utilizador - FirstName.LastName - John.Doe
- ExternalId  - O identificador único que identifica os utilizadores entre sistemas
- ExternalNumber  - O número do utilizador no ERP
- CompanyCode  - O código que identifica a empresa/agência
- CompanyName  - O nome da empresa/agência
- EmployeeExternalId  - O identificador único que identifica os utilizadores do sistema ERP
- DepartmentExternalId  - O identificador único que identifica o departamento do utilizador entre sistemas
- DepartmentName  - O nome do departamento do utilizador
- DivisionName  - A divisão a que pertence o departamento do utilizador
- TypologyName  - A tipologia do utilizador, por exemplo Creative, Account, Manager, outras...
- TypoloyExternalId - O identificador único que identifica a tipologia do utilizador entre sistemas
- TypologyGroupName  - O nome do grupo em que a tipologia do utilizador está incluída
- UserTypeId  - O tipo de utilizador atual do utilizador - Full-Time, Part-Time, outro
- SsoUserName  - O AD SAM Account Name do utilizador
- Mail  - O e-mail do utilizador para comunicação
- IsActive  - Estado do utilizador, se está ativo (1) ou inativo(0)
- MaximumHours  - O máximo de horas que os utilizadores podem trabalhar por dia
- HireDate  - A data de admissão do utilizador
- StartDate  - A data de início do utilizador para preencher timesheets no Skills Workflow
- ExpirationDate  - A data de expiração do utilizador
- RequiredHours  - As Horas Mínimas obrigatórias por dia
- RequiredWeeklyHours  - As Horas Mínimas obrigatórias por semana
- WeeklyOvertimeThresholdHours  -
- PaidOvertime  -
- Phone  - O número de telefone do utilizador
- ResponsibleId  - O id externo do responsável do utilizador