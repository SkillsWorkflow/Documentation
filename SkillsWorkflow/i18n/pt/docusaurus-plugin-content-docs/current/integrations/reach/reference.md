---
title: "Reach: Referência Técnica"
description: "Especificação da interface da integração com o Reach (SAP SuccessFactors): transferência por SFTP, nomes dos ficheiros CSV e modelo de contas de utilizador."
sidebar_label: Referência Técnica
sidebar_position: 2
---


:::info Referência técnica
Esta página é a especificação de interface da integração Reach: formatos de ficheiro, convenções de nomenclatura e mapeamentos campo a campo. Destina-se à equipa que implementa a troca de dados.

Para saber o que esta integração faz e como é configurada, consulte **[Reach](./)**.
:::


### Descrição {#description}

O Reach (SAP SuccessFactors) e o Skills Workflow trocam dados conforme especificado abaixo.

---
### Componentes {#components}

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| Reach users integration | Automação | 1 | Ativa | Job agendado que lê o CSV AD_UserAccounts a partir do SFTP e provisiona/atualiza/desativa utilizadores |

Origem: `[Reach] [Integrations] Users v1 (Automation) {Active}.json`.

---
### Tecnologia de Transferência de Ficheiros {#file-transfer-technology}

- Os ficheiros .csv serão transferidos através de um servidor SFTP.
- O servidor tem de ser configurado pela Agência e as credenciais têm de ser fornecidas ao Skills Workflow.
- Os ficheiros relativos a transferências de dados devem ser colocados no diretório Data do servidor SFTP.
- Os ficheiros relativos a pedidos de processo devem ser colocados no diretório Process do servidor SFTP.

---
### Convenções de Nomenclatura de Ficheiros {#file-naming-conventions}

Cada nome de ficheiro terá um prefixo, um corpo e um sufixo. O nome transmitirá, tanto à Agência como ao Skills Workflow, informação sobre a intenção e o conteúdo do ficheiro, conforme descrito abaixo. O formato do nome do ficheiro será o seguinte: prefix_body_suffix.csv

#### Prefixo {#prefix}

O prefixo do nome do ficheiro será composto por dois caracteres. O primeiro carácter indica quem originou o ficheiro. O segundo carácter indica o tipo de informação contida no ficheiro.

Primeiro Carácter

- A – Originado pela Agência
- S – Originado pelo Skills Workflow

Segundo Carácter

- D – Dados
- P – Comando de Processo
- R – Resultados de Dados/Processo

#### Corpo {#body}

O corpo do nome do ficheiro serve simplesmente para dar um nome amigável ou para designar um conteúdo específico.

#### Sufixo {#suffix}

O sufixo do nome do ficheiro é utilizado para garantir um nome de ficheiro único e implica uma ordem de processamento quando existem vários ficheiros com o mesmo prefixo e corpo. O sufixo é simplesmente a data e a hora relevantes para o conteúdo do ficheiro, no seguinte formato: YYYYMMDDHHmmss.

- YYYY – O ano com quatro caracteres
- MM – O mês com dois caracteres, preenchido à esquerda com um zero quando necessário (01-12)
- DD – O dia do mês com dois caracteres, preenchido à esquerda com zero quando necessário (01-31)
- HH – A hora com dois caracteres, em formato de 24 horas, preenchida à esquerda com zero quando necessário (00-23)
- mm – O minuto com dois caracteres, preenchido à esquerda com zero quando necessário (00-59)
- ss – O segundo com dois caracteres, preenchido à esquerda com zero quando necessário (00-59)

#### Exemplos de Nomes de Ficheiro {#file-naming-examples}

Seguem-se exemplos de nomes de ficheiro. Os detalhes dos modelos CSV vêm a seguir.

- AD_UserAccounts_20180815090119.csv – Ficheiro originado pela Agência, com dados de Users Accounts a consumir pelo Skills Workflow

---
### Modelos CSV {#csv-templates}

Esta secção descreve os modelos CSV dos processos de troca atualmente conhecidos. O consumidor dos ficheiros CSV eliminará o ficheiro do servidor SFTP depois de este ser processado, independentemente do resultado do processo: sucesso, falha ou outro.


#### User Accounts {#user-accounts}

Este ficheiro contém a informação de utilizadores pedida pelo Skills Workflow. A frequência será de, pelo menos, uma vez por dia, mas pode ser de algumas vezes por dia. Os dados de utilizador baseiam-se numa combinação de informação do Reach. Os dados do Reach só são recolhidos uma vez por dia. O ficheiro conterá a lista dos utilizadores cujos dados mudaram.

#### Nome do Ficheiro {#file-name}

O nome de ficheiro que será sempre utilizado para este ficheiro: AD_UserAccounts_YYYYMMDDHHmmss.csv, em que o sufixo YYYYMMDDHHmmss indica a data de referência. Este ficheiro substitui a informação de quaisquer ficheiros anteriores.

#### Diretório do Ficheiro {#file-directory}

Este ficheiro deve ser colocado no diretório Data do servidor SFTP.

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

users – Objeto que contém uma lista de dados de utilizadores, que contém apenas os utilizadores que mudaram (ficheiros delta)

- companyCode - O código da agência
- divisionid - O código da divisão do utilizador
- departmentid - O código do departamento do utilizador
- userTypologyGroup - A descrição da função do utilizador (não o código) - Caso o grupo de tipologia não exista no sistema, será criado.
- resourceType - O cargo do utilizador - Caso o resourceType/tipologia não exista no sistema para o departamento correspondente, será criado associado ao grupo de tipologia
- userType - Este campo deve ser preenchido com o valor do campo Regular/Permanent ou Temporary do Reach. O userType tem de existir no sistema para que o utilizador possa ser criado com o userType correspondente
- name - Este campo deve ser preenchido com o nome próprio e o apelido do utilizador
- externalId - O id do utilizador no Reach 
- externalNumber - Este campo deve ser preenchido com o número de ficheiro ADP do utilizador 
- responsible - Este campo deve ser preenchido com o userId do utilizador "Reports To"
- administrativeResponsible - Este campo deve ser preenchido com o userId do utilizador "Reports To"
- planningResponsible - Este campo deve ser preenchido com o userId do resource manager do utilizador (é necessário encontrar um campo no Reach para preencher com esta informação)
- leavesResponsible - Este campo deve ser preenchido com o userId do utilizador que aprovará as ausências (é necessário encontrar um campo no Reach para preencher com esta informação, se for diferente de administrativeResponsible)
- workphone - O telefone de trabalho do utilizador
- email - O e-mail do utilizador
- ssoUsername - O e-mail do utilizador
- username - A primeira parte do e-mail do utilizador (endereço de e-mail profissional antes de "@")
- weeklyRequiredHours - As horas contratadas do utilizador
- hireDate - Este campo deve ser preenchido com a data de admissão do utilizador (data de serviço ajustada da agência)
- expirationDate - A data de cessação do contrato do utilizador
- workLocation - Indica a cidade da Agência onde o utilizador está a trabalhar
- fslaStatus - Indica se o utilizador tem ou não o indicador Overtime ativado
- isActive - Indica se o utilizador está ativo ou inativo
- employeeClass - Para identificar o tipo de colaborador Temporary, sendo concatenado com o userType
- Temporary - Freelancer
- Temporary - Intern
Além dos campos acima, há outro campo que é gerido:

- Timesheet Required
- Definido como True - Quando o userType é Regular/Permanent
- Definido como False - Quando o userType é Temporary

---
### Como Funciona (Lógica da Automação) {#how-it-works-automation-logic}

A automação `Reach users integration` (`[Reach] [Integrations] Users v1 (Automation) {Active}.json`) corre diariamente às 04:00 UTC e conduz toda a troca:

1. Lê os dados da ligação SFTP a partir da chave de configuração `SFTP-GSPSF` (`GET /api/configuration-keys/SFTP-GSPSF`).
2. Lista os ficheiros do diretório Data do SFTP e percorre cada um dos encontrados.
3. Para cada ficheiro: descarrega-o por SFTP, lê-o como um CSV com cabeçalho e, de seguida, percorre todas as linhas.
4. Para cada linha (um registo de utilizador):
   - Procura o utilizador no Skills Workflow por `externalId` (`GET /api/users/external?externalId=...`).
   - Se não for encontrado e `isActive` for `false`, a linha é ignorada (não é criado nenhum utilizador para uma nova admissão inativa).
   - Se for encontrado e `isActive` for `false`, o utilizador é atualizado com a data de expiração e depois desativado (`PATCH /api/users/{id}`, definindo `isActive: false` e mudando o nome de `userName`/`SsoUserName` com o sufixo `externalId`, para que o início de sessão fique livre).
   - Caso contrário, o utilizador é criado ou atualizado: o departamento é procurado por `externalId` (`GET /api/companies/{companyId}/departments/external?externalId=...`) e o grupo de tipologia/tipologia de função são criados se não existirem (`POST /api/usertypologygroups`, `POST /api/usertypologies`); os freelancers (`employeeClass = Freelancer`) recebem um nome de grupo com o prefixo `FREELANCE `.
   - O utilizador é criado através de `POST /api/users`; os freelancers são primeiro criados inativos e depois ativados numa segunda passagem.
   - Se `responsible` (ID externo do responsável) estiver presente, o responsável é procurado (`GET /api/users/external?externalId=...`) e aplicado ao utilizador como `ResponsibleId`, juntamente com `PaidOvertime` a partir de `fslaStatus` e, quando presente, `CityId` a partir de `workLocation`.
   - Se a procura do responsável falhar, o utilizador é criado na mesma, e o payload de resultado da automação indica que foi criado sem responsável.
5. Depois de todas as linhas de um ficheiro serem processadas, o ficheiro é movido para a subpasta de sucesso ou de falha do SFTP (`ftpToPathSuccess` / `ftpToPathFailure`, ambas lidas da mesma chave de configuração `SFTP-GSPSF`).

A automação só envia notificações de erro (para a equipa de integrações do Skills Workflow); não notifica em caso de sucesso.

---
### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- **SFTP**: o anfitrião, as credenciais e os caminhos não estão fixos no código; são todos resolvidos em tempo de execução a partir da chave de configuração `SFTP-GSPSF` do Skills Workflow.
- **Skills Workflow Integration API** (`integration-api-eastus.skillsworkflow.com`): a automação chama-a para ler e escrever dados de utilizadores, departamentos e tipologias:
  - `GET /api/users/external?externalId=`
  - `POST /api/users`
  - `PATCH /api/users/{id}`
  - `GET /api/companies/{companyId}/departments/external?externalId=`
  - `POST /api/usertypologygroups`
  - `POST /api/usertypologies`
  - `GET /api/usertypes/name?name=`

### Configuração {#configuration}

- Chave de configuração **`SFTP-GSPSF`**: contém `ftpHostIp`, `ftpUsername`, `ftpPassword`, `ftpPath`, `ftpToPathSuccess`, `ftpToPathFailure` e `fileNameContains`. Os seus valores não fazem parte da exportação.
- Agendador: diário, com início em 2023-11-16 04:00 UTC; as notificações de erro vão para a equipa de integrações do Skills Workflow.

### Questões em Aberto {#open-questions}

- O modelo CSV acima documenta `divisionid`, `administrativeResponsible`, `planningResponsible` e `leavesResponsible`, mas nenhum destes campos é lido em parte alguma da automação exportada; não é possível determinar a partir da exportação se ainda são produzidos pelo Reach ou se simplesmente não são utilizados.
- A regra exata de correspondência que o Skills Workflow utiliza para decidir entre criar e atualizar (para além da procura por `externalId`) não é determinável a partir da exportação.
