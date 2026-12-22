---
title: "Reach: Referência Técnica"
description: "Especificação da interface da integração com o Reach (SAP SuccessFactors): transferência por SFTP, nomes dos arquivos CSV e modelo de contas de usuário."
sidebar_label: Referência Técnica
sidebar_position: 2
---


:::info Referência técnica
Esta página é a especificação de interface da integração Reach: formatos de arquivo, convenções de nomenclatura e mapeamentos campo a campo. Destina-se à equipe que implementa a troca de dados.

Para saber o que esta integração faz e como ela é configurada, consulte **[Reach](./)**.
:::


### Descrição {#description}

O Reach (SAP SuccessFactors) e o Skills Workflow trocam dados conforme especificado abaixo.

---
### Componentes {#components}

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| Reach users integration | Automação | 1 | Ativa | Job agendado que lê o CSV AD_UserAccounts do SFTP e provisiona/atualiza/desativa usuários |

Origem: `[Reach] [Integrations] Users v1 (Automation) {Active}.json`.

---
### Tecnologia de Transferência de Arquivos {#file-transfer-technology}

- Os arquivos .csv serão transferidos por meio de um servidor SFTP.
- O servidor deve ser configurado pela Agência e as credenciais devem ser fornecidas ao Skills Workflow.
- Os arquivos referentes a transferências de dados devem ser colocados no diretório Data do servidor SFTP.
- Os arquivos referentes a solicitações de processo devem ser colocados no diretório Process do servidor SFTP.

---
### Convenções de Nomenclatura de Arquivos {#file-naming-conventions}

Cada nome de arquivo terá um prefixo, um corpo e um sufixo. O nome transmitirá, tanto à Agência quanto ao Skills Workflow, a intenção e o conteúdo do arquivo, conforme descrito abaixo. O formato do nome do arquivo será o seguinte: prefix_body_suffix.csv

#### Prefixo {#prefix}

O prefixo do nome do arquivo será composto por dois caracteres. O primeiro caractere indica quem originou o arquivo. O segundo caractere indica o tipo de informação contida no arquivo.

Primeiro Caractere

- A – Originado pela Agência
- S – Originado pelo Skills Workflow

Segundo Caractere

- D – Dados
- P – Comando de Processo
- R – Resultados de Dados/Processo

#### Corpo {#body}

O corpo do nome do arquivo é usado simplesmente para dar um nome amigável ou para designar um conteúdo específico.

#### Sufixo {#suffix}

O sufixo do nome do arquivo é usado para garantir um nome de arquivo único e implica uma ordem de processamento quando existem vários arquivos com o mesmo prefixo e corpo. O sufixo é simplesmente a data e a hora relevantes para o conteúdo do arquivo, no seguinte formato: YYYYMMDDHHmmss.

- YYYY – O ano com quatro caracteres
- MM – O mês com dois caracteres, preenchido com zero à esquerda quando necessário (01-12)
- DD – O dia do mês com dois caracteres, preenchido com zero à esquerda quando necessário (01-31)
- HH – A hora com dois caracteres, no formato de 24 horas, preenchida com zero à esquerda quando necessário (00-23)
- mm – O minuto com dois caracteres, preenchido com zero à esquerda quando necessário (00-59)
- ss – O segundo com dois caracteres, preenchido com zero à esquerda quando necessário (00-59)

#### Exemplos de Nomes de Arquivo {#file-naming-examples}

A seguir estão exemplos de nomes de arquivo. Os detalhes dos modelos CSV vêm depois.

- AD_UserAccounts_20180815090119.csv – Arquivo originado pela Agência, contendo dados de Users Accounts a serem consumidos pelo Skills Workflow

---
### Modelos CSV {#csv-templates}

Esta seção descreve os modelos CSV dos processos de troca conhecidos atualmente. O consumidor dos arquivos CSV excluirá o arquivo do servidor SFTP depois de processado, independentemente do resultado do processo: sucesso, falha ou outro.


#### User Accounts {#user-accounts}

Este arquivo conterá as informações de usuário solicitadas pelo Skills Workflow. A frequência será de pelo menos uma vez por dia, mas pode ser de algumas vezes por dia. Os dados de usuário se baseiam em uma combinação de informações do Reach. Os dados do Reach são capturados apenas uma vez por dia. O arquivo conterá a lista de usuários cujos dados mudaram.

#### Nome do Arquivo {#file-name}

O nome de arquivo que será sempre usado para este arquivo: AD_UserAccounts_YYYYMMDDHHmmss.csv, em que o sufixo YYYYMMDDHHmmss indica a data de referência. Ele substitui as informações de quaisquer arquivos anteriores.

#### Diretório do Arquivo {#file-directory}

Este arquivo deve ser colocado no diretório Data do servidor SFTP.

#### Modelo {#template}

```
{ 
 "users": 
   [
    { 
      "companyCode": "[AGENCY CODE]",
      "divisionid": "[DIVISION CODE]", 
      "departmentid": "[DEPARTMENT CODE]",
      "userTypologyGroup" : "[JOB CLASSIFICATION DESCRIPTION]",
      "resourceType":"[BUSINESS TITLE]",
      "userType":"[Regular/Permananet or Temporary]",
      "name": "[FIRST NAME] [LAST NAME]",
      "externalId": "[USER ID]", 
      "externalNumber": "[ADP FILE NUMBER]",
      "responsible" : "[AX INTEGRATION - TIME APPROVER]",
      "administrativeResponsible" :"[AX INTEGRATION - TIME APPROVER]",
      "planningResponsible": "[REPORTS TO USER ID]",
      "leavesResponsible" : "[AX INTEGRATION - TIME APPROVER]",
      "workphone": "[WORK PHONE]",
      "email": "[EMAIL]",
      "ssoUsername" :"[EMAIL]",
      "username": "[BUSINESS MAIL ADDRESS BEFORE @]",
      "weeklyRequiredHours": "[CONTRACTED HOURS]",
      "hireDate": "[AGENCY ADJUSTED SERVICE DATE]",
      "expirationDate": "[TERMINATE DATE]",
      "workLocation" : "[USER'S CITY]",
      "fslaStatus" : "[OVERTIME - TRUE/FALSE]",
      "isActive" : "[IS ACTIVE],
      "employeeClass" : "[Freelancer/Intern]"
    }
  ]
}
```

---
### Descrição do Modelo {#template-description}

users – Objeto que contém uma lista de dados de usuários, em que apenas os usuários, em que contém apenas os usuários que mudaram (arquivos delta)

- companyCode - O código da agência
- divisionid - O código da divisão do usuário
- departmentid - O código do departamento do usuário
- userTypologyGroup - A descrição do cargo do usuário (não o código) - Caso o grupo de tipologia não exista no sistema, ele será criado.
- resourceType - O título profissional do usuário - Caso o resourceType/tipologia não exista para o departamento correspondente no sistema, ele será criado associado ao grupo de tipologia
- userType - Este campo deve ser preenchido com o valor do campo Regular/Permanent ou Temporary do Reach. O userType deve existir no sistema para que o usuário possa ser criado com o userType correspondente
- name - Este campo deve ser preenchido com o nome e o sobrenome do usuário
- externalId - O id do usuário no Reach 
- externalNumber - Este campo deve ser preenchido com o número de arquivo ADP do usuário 
- responsible - Este campo deve ser preenchido com o userId do usuário "Reports To"
- administrativeResponsible - Este campo deve ser preenchido com o userId do usuário "Reports To"
- planningResponsible - Este campo deve ser preenchido com o userId do gestor de recursos do usuário (é preciso encontrar um campo no Reach para preencher com esta informação)
- leavesResponsible - Este campo deve ser preenchido com o userId do usuário que aprovará as ausências (é preciso encontrar um campo no Reach para preencher com esta informação, se for diferente de administrativeResponsible)
- workphone - O telefone de trabalho do usuário
- email - O e-mail do usuário
- ssoUsername - O e-mail do usuário
- username - A primeira parte do e-mail do usuário (endereço de e-mail profissional antes do "@")
- weeklyRequiredHours - As horas contratadas do usuário
- hireDate - Este campo deve ser preenchido com a data de admissão do usuário (agency adjusted service date)
- expirationDate - A data de término do contrato do usuário
- workLocation - Indica a cidade da Agência em que o usuário trabalha
- fslaStatus - Indica se o usuário tem ou não o sinalizador Overtime ativado
- isActive - Indica se o usuário está ativo ou inativo
- employeeClass - Para identificar o tipo de funcionário Temporary, concatenado com userType
- Temporary - Freelancer
- Temporary - Intern
Além dos campos acima, há outro campo sendo gerenciado:

- Timesheet Required
- Definido como True - Quando o userType é Regular/Permanent
- Definido como False - Quando o userType é Temporary

---
### Como Funciona (Lógica da Automação) {#how-it-works-automation-logic}

A automação `Reach users integration` (`[Reach] [Integrations] Users v1 (Automation) {Active}.json`) roda diariamente às 04:00 UTC e conduz toda a troca:

1. Lê os dados da conexão SFTP na chave de configuração `SFTP-GSPSF` (`GET /api/configuration-keys/SFTP-GSPSF`).
2. Lista os arquivos do diretório Data do SFTP e percorre cada um dos encontrados.
3. Para cada arquivo: baixa-o por SFTP, lê-o como um CSV com cabeçalho e depois percorre todas as linhas.
4. Para cada linha (um registro de usuário):
   - Procura o usuário no Skills Workflow por `externalId` (`GET /api/users/external?externalId=...`).
   - Se não for encontrado e `isActive` for `false`, a linha é ignorada (nenhum usuário é criado para uma nova contratação inativa).
   - Se for encontrado e `isActive` for `false`, o usuário recebe a data de expiração por patch e é então desativado (`PATCH /api/users/{id}`, definindo `isActive: false` e renomeando `userName`/`SsoUserName` com o sufixo `externalId`, para que o login fique livre).
   - Caso contrário, o usuário é criado ou atualizado: o departamento é procurado por `externalId` (`GET /api/companies/{companyId}/departments/external?externalId=...`) e o grupo de tipologia/a tipologia do cargo são criados se não existirem (`POST /api/usertypologygroups`, `POST /api/usertypologies`); os freelancers (`employeeClass = Freelancer`) recebem um nome de grupo com o prefixo `FREELANCE `.
   - O usuário é criado via `POST /api/users`; os freelancers são criados primeiro como inativos e depois ativados em uma segunda passagem.
   - Se `responsible` (ID externo do gestor) estiver presente, o gestor é procurado (`GET /api/users/external?externalId=...`) e aplicado por patch ao usuário como `ResponsibleId`, junto com `PaidOvertime` a partir de `fslaStatus` e, quando presente, `CityId` a partir de `workLocation`.
   - Se a busca do gestor falhar, o usuário ainda assim é criado, e o payload de resultado da automação registra que ele foi criado sem gestor.
5. Depois que todas as linhas de um arquivo são processadas, o arquivo é movido para a subpasta de sucesso ou de falha do SFTP (`ftpToPathSuccess` / `ftpToPathFailure`, ambas lidas na mesma chave de configuração `SFTP-GSPSF`).

A automação envia apenas notificações de erro (para a equipe de integrações do Skills Workflow); ela não notifica em caso de sucesso.

---
### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- **SFTP**: o host, as credenciais e os caminhos não estão fixos no código; todos são resolvidos em tempo de execução a partir da chave de configuração `SFTP-GSPSF` do Skills Workflow.
- **Skills Workflow Integration API** (`integration-api-eastus.skillsworkflow.com`): a automação a chama para ler e gravar dados de usuários, departamentos e tipologias:
  - `GET /api/users/external?externalId=`
  - `POST /api/users`
  - `PATCH /api/users/{id}`
  - `GET /api/companies/{companyId}/departments/external?externalId=`
  - `POST /api/usertypologygroups`
  - `POST /api/usertypologies`
  - `GET /api/usertypes/name?name=`

### Configuração {#configuration}

- Chave de configuração **`SFTP-GSPSF`**: contém `ftpHostIp`, `ftpUsername`, `ftpPassword`, `ftpPath`, `ftpToPathSuccess`, `ftpToPathFailure` e `fileNameContains`. Os seus valores não fazem parte da exportação.
- Agendador: diário, com início em 2023-11-16 04:00 UTC; as notificações de erro vão para a equipe de integrações do Skills Workflow.

### Questões em Aberto {#open-questions}

- O modelo CSV acima documenta `divisionid`, `administrativeResponsible`, `planningResponsible` e `leavesResponsible`, mas nenhum desses campos é lido em qualquer ponto da automação exportada; não é possível determinar, a partir da exportação, se eles ainda são produzidos pelo Reach ou se simplesmente não são usados.
- A regra exata de correspondência que o Skills Workflow usa para decidir entre criar e atualizar (além da busca por `externalId`) não pode ser determinada a partir da exportação.
