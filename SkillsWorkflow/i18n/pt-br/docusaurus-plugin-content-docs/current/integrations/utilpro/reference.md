---
title: "UtilPro: Referência Técnica"
description: "Os arquivos CSV são transferidos por meio de um servidor SFTP."
sidebar_label: Referência Técnica
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::info Referência técnica
Esta página é a especificação de interface da integração UtilPro: formatos de arquivo, convenções de nomenclatura e mapeamentos campo a campo. Destina-se à equipe que implementa a troca de dados.

Para saber o que esta integração faz e como ela é configurada, consulte **[UtilPro](./)**.
:::

### Tecnologia de Transferência de Arquivos {#file-transfer-technology}

Os arquivos CSV são transferidos por meio de um servidor SFTP. O servidor deve ser configurado pela Agência e as credenciais devem ser fornecidas ao Skills Workflow. Os arquivos referentes a transferências de dados devem ser colocados no diretório Data do servidor SFTP. Os arquivos referentes a solicitações de processo devem ser colocados no diretório Process do servidor SFTP.

---

### Convenções de Nomenclatura de Arquivos {#file-naming-conventions}

Cada nome de arquivo CSV terá um corpo e um sufixo. O nome transmitirá, tanto à Agência quanto ao Skills Workflow, a intenção e o conteúdo do arquivo, conforme descrito abaixo. O formato do nome do arquivo será o seguinte: body_suffix.csv

#### Corpo {#body}

O corpo do nome do arquivo é usado simplesmente para dar um nome amigável ou para designar um conteúdo específico.

#### Sufixo {#suffix}

O sufixo do nome do arquivo é usado para garantir um nome de arquivo único e implica uma ordem de processamento quando existem vários arquivos com o mesmo prefixo e corpo. O sufixo é simplesmente a data e a hora relevantes para o conteúdo do arquivo, no seguinte formato: YYYYMMDDHHmmss.

YYYY – O ano com quatro caracteres
MM – O mês com dois caracteres, preenchido com zero à esquerda quando necessário (01-12)
DD – O dia do mês com dois caracteres, preenchido com zero à esquerda quando necessário (01-31)
HH – A hora com dois caracteres, no formato de 24 horas, preenchida com zero à esquerda quando necessário (00-23)
mm – O minuto com dois caracteres, preenchido com zero à esquerda quando necessário (00-59)
ss – O segundo com dois caracteres, preenchido com zero à esquerda quando necessário (00-59)

#### Exemplos de Nomes de Arquivo {#file-naming-examples}

A seguir estão exemplos de nomes de arquivo. 

- Users_20180815090119.csv – Arquivo originado pela Agência, contendo dados de Users a serem consumidos pelo Skills Workflow.

---

### Modelos CSV {#csv-templates}

Esta seção descreve os modelos CSV dos processos de troca conhecidos atualmente. O consumidor dos arquivos CSV moverá o arquivo para a pasta "Success" do servidor SFTP quando ele for processado com sucesso e para a pasta "Failure" quando o resultado do processo falhar.

---

### Usuários {#users}

#### Arquivo de Usuários {#user-file}

Este arquivo conterá as informações de usuário solicitadas pelo Skills Workflow. A frequência será de pelo menos uma vez por dia. Os dados de usuário se baseiam nas informações do UltiPro.

#### Nome do Arquivo {#file-name}

O nome de arquivo que será sempre usado para este arquivo: Users_YYYYMMDDHHmmss.csv, em que o sufixo YYYYMMDDHHmmss indica a data de referência. Ele substitui as informações de quaisquer arquivos anteriores.

#### Diretório do Arquivo {#file-directory}

Este arquivo deve ser colocado no diretório Data do servidor SFTP.

#### Modelo {#template}

Descrição do Modelo

- UserName  - O nome de usuário do usuário - FirstName.LastName - John.Doe
- ExternalId  - O identificador único para identificar os usuários entre os sistemas
- ExternalNumber  - O número do usuário no ERP
- CompanyCode  - O código que identifica a empresa/agência
- CompanyName  - O nome da empresa/agência
- EmployeeExternalId  - O identificador único para identificar os usuários do sistema ERP
- DepartmentExternalId  - O identificador único para identificar o departamento do usuário entre os sistemas
- DepartmentName  - O nome do departamento do usuário
- DivisionName  - A divisão a que pertence o departamento do usuário
- TypologyName  - A tipologia do usuário, por exemplo Creative, Account, Manager, outras...
- TypoloyExternalId - O identificador único para identificar a tipologia do usuário entre os sistemas
- TypologyGroupName  - O nome do grupo em que a tipologia do usuário está incluída
- UserTypeId  - O tipo de usuário atual do usuário - Full-Time, Part-Time, outro
- SsoUserName  - O AD SAM Account Name do usuário
- Mail  - O e-mail do usuário para comunicação
- IsActive  - Estado do usuário, se está ativo (1) ou inativo(0)
- MaximumHours  - O máximo de horas que os usuários podem trabalhar por dia
- HireDate  - A data de admissão do usuário
- StartDate  - A data de início do usuário para preencher timesheets no Skills Workflow
- ExpirationDate  - A data de expiração do usuário
- RequiredHours  - As Horas Mínimas exigidas por dia
- RequiredWeeklyHours  - As Horas Mínimas exigidas por semana
- WeeklyOvertimeThresholdHours  -
- PaidOvertime  -
- Phone  - O número de telefone do usuário
- ResponsibleId  - O external id do responsável do usuário
