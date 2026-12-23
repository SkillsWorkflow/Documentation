---
title: "EAS: Referência Técnica"
description: "Especificação de interface da integração EAS: arquivos JSON trocados por SFTP, convenções de nomenclatura de arquivos e mapeamentos campo a campo."
sidebar_label: Referência Técnica
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::info Referência técnica
Esta página é a especificação de interface da integração EAS: formatos de arquivo, convenções de nomenclatura e mapeamentos campo a campo. Destina-se à equipe que implementa a troca de dados.

Para saber o que esta integração faz e como ela é configurada, consulte **[EAS](./)**.
:::

### Causa {#cause}

Havia a necessidade de trocar dados entre o EAS e o Skills Workflow

---

### Tecnologia de Transferência de Arquivos {#file-transfer-technology}

Os arquivos JSON serão transferidos por meio de um servidor SFTP. O servidor deve ser configurado pela Agência e as credenciais devem ser fornecidas ao Skills Workflow. Os arquivos referentes a transferências de dados devem ser colocados no diretório Data do servidor SFTP. Os arquivos referentes a solicitações de processo devem ser colocados no diretório Process do servidor SFTP.

---

### Convenções de Nomenclatura de Arquivos {#file-naming-conventions}

Cada nome de arquivo JSON terá um prefixo, um corpo e um sufixo. O nome transmitirá, tanto à Agência quanto ao Skills Workflow, a intenção e o conteúdo do arquivo, conforme descrito abaixo. O formato do nome do arquivo será o seguinte: prefix_body_suffix.json

Prefixo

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

A seguir estão exemplos de nomes de arquivo. Os detalhes dos modelos JSON vêm depois.

- AD_LeaveBalance_20180815090119.json – Arquivo originado pela Agência, contendo dados de Leave Balance a serem consumidos pelo Skills Workflow.
- AD_LeaveBalance_20180815090119.json – Arquivo originado pelo Skills Workflow, contendo os resultados dos dados de Leave Balance enviados no arquivo AD_LeaveBalance_20180815090119.json.
- AD_TimeBatch_20180801000000.json – Arquivo originado pela Agência, contendo dados de Time Batch a serem consumidos pelo Skills Workflow.
- SR_TimeBatch_20180801000000.json – Arquivo originado pelo Skills Workflow, contendo os resultados dos dados de Time Batch enviados no arquivo AD_TimeBatch_20180801000000.json.
- SP_CreateJobJacket_20180815144600.json – Arquivo originado pelo Skills Workflow com o comando de processo para criar um job jacket.
- AR_CreateJobJacket_20180815144600.json – Arquivo de resultados da Agência em resposta à solicitação do comando (SP_CreateJobJacket_20180815144600.json) para criar um job jacket

### Modelos JSON {#json-templates}

Esta seção descreve os modelos JSON dos processos de troca conhecidos atualmente. O consumidor dos arquivos JSON excluirá o arquivo do servidor SFTP depois de processado, independentemente do resultado do processo: sucesso, falha ou outro.

<Tabs
groupId="actions"
defaultValue="users"
values={[
{label: 'Usuários', value: 'users'},
{label: 'Ausências', value: 'leaves'},
{label: 'Timesheets', value: 'time sheets'},
{label: 'Grupo de Clientes', value: 'client group'},
{label: 'Cliente', value: 'client'},
{label: 'Produto', value: 'product'},
{label: 'Job Jacket', value: 'job jacket'},
{label: 'Resultado de Dados', value: 'data result'},
]
}>

<TabItem value="users">

<h3> </h3>

Este arquivo conterá as informações de usuário solicitadas pelo Skills Workflow. A frequência será de pelo menos uma vez por dia, mas pode ser de algumas vezes por dia. Os dados de usuário se baseiam em uma combinação de informações do Reach e do Active Directory. Os dados do Reach são capturados apenas uma vez por dia, mas as alterações no Active Directory podem ocorrer a qualquer momento.

A integração não impede a criação manual de usuários.

Para que os usuários não sejam inativados por não estarem no arquivo, existe um campo nas configurações do Integrator que permite definir quantos dias o usuário terá antes de ser inativado caso não venha no arquivo.

- Expiration Days

<h3> Nome do Arquivo </h3>

O nome de arquivo que será sempre usado para este arquivo: AD_UserAccounts_YYYYMMDDHHmmss.json, em que o sufixo YYYYMMDDHHmmss indica a data de referência. Ele substitui as informações de quaisquer arquivos anteriores.

Diretório do Arquivo

Este arquivo deve ser colocado no diretório Data do servidor SFTP.

<h3> Modelo </h3>

```
{
 {
   "useraccounts": {
      "asofdate": "[AS OF DATE]",
      "recordcount": "[RECORD COUNT]",
      "users": [
         {
            "userid": "[SAM ACCOUNT NAME]",
            "personid": "[USER ID]",
            "company": "[COMPANY]",
            "fullname": "[FULL NAME]",
            "divisionid": "[DIVISIONID]",
            "departmentid": "[DEPARTMENTID]",
            "position": "[POSITION]",
            "directmanagerid": "[DIRECT MANAGER SAM ACCOUNT NAME]",
            "timeapproverid": "[TIMESHEET APPROVER SAM ACCOUNT NAME]",
            "workphone": "[WORK PHONE]",
            "email": "[EMAIL]",
            "username": "[SAM ACCOUNT NAME]",
            "scheduledhours": "[REQUIRED WEEKLY HOURS]",
            "contracttype": "[FULL-TIME/PART-TIME/FREELANCER]",
            "hiredate": "[LATEST HIRE DATE/CREATE DATE]",
            "enddate": "[TERM DATE/EXPIRATION DATE]"
         },
         {
            "userid": "[SAM ACCOUNT NAME]",
            "personid": "[USER ID]",
            "company": "[COMPANY]",
            "fullname": "[FULL NAME]",
            "division": "[DIVISION]",
            "position": "[POSITION]",
            "directmanagerid": "[DIRECT MANAGER SAM ACCOUNT NAME]",
            "timeapproverid": "[TIMESHEET APPROVER SAM ACCOUNT NAME]",
            "workphone": "[WORK PHONE]",
            "email": "[EMAIL]",
            "username": "[SAM ACCOUNT NAME]",
            "scheduledhours": "[REQUIRED WEEKLY HOURS]",
            "contracttype": "[FULL-TIME/PART-TIME/FREELANCER]",
            "hiredate": "[LATEST HIRE DATE/CREATE DATE]",
            "enddate": "[TERM DATE/EXPIRATION DATE]"
         }
      ]
   }
}
}
```

useraccounts – Objeto principal

- asofdate – Data a partir da qual os dados são relevantes
- recordcount – O número de registros de usuário contidos na lista de objetos users
- users – Objeto que contém uma lista de objetos de usuário.
  - userid – (UID) - Identificador único, em texto, de um registro de usuário - Neste caso, é enviado ao Skills Workflow o SAM Account Name.
  - personalid - (UID) - Identificador único, em texto, de um registro de usuário - O personalid do usuário no EAS. -
  - company – O código da empresa atribuída ao usuário
  - fullname – O nome completo do usuário
  - divisionid – O divisionid - será verificado com o Division Code do SW
  - departmentid – O departmentid - será verificado com o Department Code do SW
  - position – O cargo do usuário
  - directmanagerid – O SAM Account Name do gestor direto
  - timeapproverid – O SAM Account Name do aprovador de tempo
  - workphone – Telefone de trabalho do usuário
  - email – Endereço de e-mail do usuário
  - username – SamAccountName (nome de login) do usuário
  - scheduledhours – Número de horas que o usuário está programado para trabalhar em uma semana
  - contracttype – Full-Time/Part-Time/Freelancer
  - hiredate – Data de admissão efetiva para funcionários, data de criação no Active Directory para Freelancers
  - enddate – Data de desligamento efetiva para funcionários, data de expiração no Active Directory para Freelancers

Arquivo UserAccount Skills Workflow Descrição

userid SAM Account Name User ExternalId (UID) - Identificador único, em texto, de um registro de usuário
personalid User Id User ExternalNumber (UID) - Identificador único, em texto, de um registro de usuário - muda toda vez que o usuário muda de tipo de contrato
company CompanyCode Company CompanyCode O código da empresa atribuída ao usuário
fullname Nome completo do usuário Employee Name O nome completo do usuário
divisionid Division Id Division DivisionCode O valor deve existir no Skills Workflow
departmentid Department ID Department DepartmentCode O valor deve existir no Skills Workflow
position Cargo do usuário User UserType O valor deve existir no Skills Workflow
directmanagerid O SAM Account Name do Gestor Direto User ResponsibleExternalId
timeapproverid Aprovador de Timesheet N/a N/a
workphone Telefone de trabalho do usuário User Phone
email Endereço de e-mail do usuário User E-mail
username SamAccountName (nome de login) do usuário User SSOUsername
scheduledhours Número de horas que o usuário está programado para trabalhar em uma semana User Minimum Weekly Hours Para as horas mínimas diárias, dividimos o valor por 5
contracttype Full-Time/Part-Time/Freelancer User UserType
hiredate Data de admissão efetiva para funcionários, data de criação no Active Directory para Freelancers User HireDate
enddate Data de desligamento efetiva para funcionários, data de expiração no Active Directory para Freelancers User EndDate

</TabItem>

<TabItem value="leaves">

<h3></h3>

Este arquivo conterá o direito anual de cada funcionário para os tipos de ausência específicos, bem como o tempo já utilizado em cada tipo de ausência.

<h3> Nome do Arquivo </h3>

O nome de arquivo que será sempre usado para este arquivo: AD_LeaveEntitlement_YYYYMMDDHHmmss.json, em que o sufixo YYYYMMDDHHmmss indica a data de referência. Ele substitui as informações de quaisquer arquivos anteriores.

<h3> Diretório do Arquivo </h3>

Este arquivo deve ser colocado no diretório Data do servidor SFTP.

Modelo

```
{
   "leaveentitlement": {
      "asofdate": "[LONG DATE VALUE]",
      "recordcount": "[USER RECORD COUNT]",
      "userentitlement": [
         {
            "userid": "[SAMACCOUNTNAME]",
            "personid": "[PERSON ID]",
            "effectivedate": "[EFFECTIVE DATE]",
            "personalleave": {
               "personalhours": "[DECIMAL NUMBER OF HOURS]",
               "personaldays": "[INTEGER NUMBER OF DAYS]",
               "personaltime": [
                  {
                     "dataid": "[LONG UNIQUE ID]",
                     "userid": "[SAMACCOUNTNAME]",
                     "personid": "[PERSONIC]",
                     "jobnumber": "[JOB CODE]",
                     "functioncode": "[FUNCTION CODE]",
                     "itemdate": "[ITEM DATE]",
                     "createdate": "[CREATE DATE]",
                     "hours": "[DECIMAL HOURS TAKEN]",
                     "days": "[DECIMAL DAYS TAKEN]"
                  },
                  {
                     "dataid": "[LONG UNIQUE ID]",
                     "userid": "[SAMACCOUNTNAME]",
                     "personid": "[PERSONIC]",
                     "jobnumber": "[JOB CODE]",
                     "functioncode": "[FUNCTION CODE]",
                     "itemdate": "[ITEM DATE]",
                     "createdate": "[CREATE DATE]",
                     "hours": "[DECIMAL HOURS TAKEN]",
                     "days": "[DECIMAL DAYS TAKEN]"
                  }
               ]
            },
            "sickleave": {
               "sickhours": "[DECIMAL NUMBER OF HOURS]",
               "sickdays": "[INTEGER NUMBER OF DAYS]",
               "sicktime": [
                  {
                     "dataid": "[LONG UNIQUE ID]",
                     "userid": "[SAMACCOUNTNAME]",
                     "personid": "[PERSONIC]",
                     "jobnumber": "[JOB CODE]",
                     "functioncode": "[FUNCTION CODE]",
                     "itemdate": "[ITEM DATE]",
                     "createdate": "[CREATE DATE]",
                     "hours": "[DECIMAL HOURS TAKEN]",
                     "days": "[DECIMAL DAYS TAKEN]"
                  },
                  {
                     "dataid": "[LONG UNIQUE ID]",
                     "userid": "[SAMACCOUNTNAME]",
                     "personid": "[PERSONIC]",
                     "jobnumber": "[JOB CODE]",
                     "functioncode": "[FUNCTION CODE]",
                     "itemdate": "[ITEM DATE]",
                     "createdate": "[CREATE DATE]",
                     "hours": "[DECIMAL HOURS TAKEN]",
                     "days": "[DECIMAL DAYS TAKEN]"
                  }
               ]
            },
            "vacationleave": {
               "vacationhours": "[DECIMAL NUMBER OF HOURS]",
               "vacationdays": "[INTEGER NUMBER OF DAYS]",
               "vacationtime": [
                  {
                     "dataid": "[LONG UNIQUE ID]",
                     "userid": "[SAMACCOUNTNAME]",
                     "personid": "[PERSONIC]",
                     "jobnumber": "[JOB CODE]",
                     "functioncode": "[FUNCTION CODE]",
                     "itemdate": "[ITEM DATE]",
                     "createdate": "[CREATE DATE]",
                     "hours": "[DECIMAL HOURS TAKEN]",
                     "days": "[DECIMAL DAYS TAKEN]"
                  },
                  {
                     "dataid": "[LONG UNIQUE ID]",
                     "userid": "[SAMACCOUNTNAME]",
                     "personid": "[PERSONIC]",
                     "jobnumber": "[JOB CODE]",
                     "functioncode": "[FUNCTION CODE]",
                     "itemdate": "[ITEM DATE]",
                     "createdate": "[CREATE DATE]",
                     "hours": "[DECIMAL HOURS TAKEN]",
                     "days": "[DECIMAL DAYS TAKEN]"
                  }
               ]
            }
         }
      ]
   }
}
```

- actionType – O actionType deve ser Rest para ações Rest
- name - O nome da ação
- next - A ação que será disparada depois que a ação atual for concluída
- Method - Deve ser definido de acordo com o método a ser aplicado
- url - A URL a ser chamada
- bodyMediaType - Permite gerenciar os cabeçalhos e o corpo da requisição.

leaveentitlement – Objeto Principal

- asofdate – Data em que o arquivo foi criado
- recordcount – Número de contas de usuário nos dados
- userentitlement – array que contém 1 ou mais registros de usuário
  - userid – (SSO Name) Identificador único de cada usuário
  - personid – Person ID do usuário
  - effectivedate – Data em que os direitos entram em vigor. Qualquer tempo utilizado antes desta data não deve ser usado em nenhum cálculo contra o valor do direito.
  - personalleave – Objeto Person Leave
  - personaldays – O número de dias pessoais a que o usuário tem direito a partir da data de vigência.
  - personaltime – Um array que contém 0 ou mais objetos de tempo pessoal utilizado.
  - dataid – Identificador único do registro de tempo utilizado
  - userid – (SSO Name) – Identificador único de cada usuário
  - personid – Person ID do usuário
  - jobnumber – Número do job a que o tempo utilizado se refere
  - functioncode – Código de função a que o tempo utilizado se refere
  - itemdate – A data a que o tempo utilizado se refere
  - createdate – A data de criação do registro de tempo
  - hours – O número de horas utilizadas
  - days – O número de dias utilizados, calculado com base nas horas
  - sickleave – Objeto Sick Leave
  - sickdays – O número de dias de licença médica a que o usuário tem direito a partir da data de vigência.
  - sicktime – Um array que contém 0 ou mais objetos de tempo de licença médica utilizado.
  - dataid – Identificador único do registro de tempo utilizado
  - userid – (SSO Name) – Identificador único de cada usuário
  - personid – Person ID do usuário
  - jobnumber – Número do job a que o tempo utilizado se refere
  - functioncode – Código de função a que o tempo utilizado se refere
  - itemdate – A data a que o tempo utilizado se refere
  - createdate – A data de criação do registro de tempo
  - hours – O número de horas utilizadas
  - days – O número de dias utilizados, calculado com base nas horas
  - vacationleave – Objeto Vacation Leave
  - vacationdays – O número de dias de férias a que o usuário tem direito a partir da data de vigência.
  - vacationtime – Um array que contém 0 ou mais objetos de tempo de férias utilizado.
  - dataid – Identificador único do registro de tempo utilizado
  - userid – (SSO Name) – Identificador único de cada usuário
  - personid – Person ID do usuário
  - jobnumber – Número do job a que o tempo utilizado se refere
  - functioncode – Código de função a que o tempo utilizado se refere
  - itemdate – A data a que o tempo utilizado se refere
  - createdate – A data de criação do registro de tempo
  - hours – O número de horas utilizadas
  - days – O número de dias utilizados, calculado com base nas horas

</TabItem>

<TabItem value="time sheets">

<h3></h3>

Este arquivo conterá o tempo lançado, conforme solicitado pelo Skills Workflow, para facilitar a conciliação de tempo. Cada arquivo conterá apenas o tempo lançado desde que o último arquivo foi consumido pelo Skills Workflow. A frequência será de pelo menos uma vez por dia, mas pode ser de algumas vezes por dia. Os dados de usuário se baseiam nas informações do EAS, que podem mudar a qualquer momento.

<h3> Nome do Arquivo</h3>

O nome de arquivo que será sempre usado para este arquivo: AD_TimeBatch_YYYYMMDDHHmmss.json, em que o sufixo YYYYMMDDHHmmss indica a data/hora de início deste lote de tempo lançado. Cada arquivo é único e não sobrescreve nenhum dado anterior.

Diretório do Arquivo

Este arquivo deve ser colocado no diretório Data do servidor SFTP.

<h3> Modelo</h3>

```
{
  {
  "timebatch": {
     "batchid": "[BATCH ID]",
     "batchstart": "[BATCH START DATE]",
     "batchend": "[BATCH END DATE]",
     "batchrecordcount": "[RECORD COUNT]",
     "batchdata": [
    {
     "dataid": "[TIME UNIT ID]",
     "userid": "[SAM ACCOUNT NAME]",
     "jobnumber": "[JOB NUMBER]",
     "functioncode": "[FUNCTION CODE]",
     "itemdate": "[ITEM DATE]",
     "createdate": "[CREATE DATE]",
     "hours": "[HOURS]"
    },
    {
     "dataid": "[TIME UNIT ID]",
     "userid": "[SAM ACCOUNT NAME]",
     "jobnumber": "[JOB NUMBER]",
     "functioncode": "[FUNCTION CODE]",
     "itemdate": "[ITEM DATE]",
     "createdate": "[CREATE DATE]",
     "hours": "[HOURS]"
    }]
  }
}
 }
```

timebatch – Objeto principal

- batchid – Id inteiro único de cada lote
- batchstart – Representa a data e a hora de início dos dados contidos no arquivo
- batchend – Representa a data e a hora de fim dos dados contidos no arquivo
- batchrecordcount – O número de registros de tempo contidos na lista de objetos batchdata
- batchdata – Objeto que contém uma lista de objetos de tempo.
  - dataid – (UID) - Valor long único do registro de tempo.
  - userid – Identificador único, em texto, de um registro de usuário, o SAM Account Name
  - jobnumber – O Job Number em que o tempo foi lançado
  - functioncode – O Function Code em que o tempo foi lançado
  - itemdate – A data específica em que o tempo foi lançado
  - createdate – A data/hora específica em que o registro de tempo foi criado
  - hours – O número de horas (em incrementos de um quarto de hora) que foi lançado

</TabItem>

<TabItem value="client group">

<h3></h3>

A ser acrescentado à documentação de acordo com a nova definição.

</TabItem>

<TabItem value="client">

<h3></h3>

O primeiro lote deve conter todos os clientes ativos. Todos os outros lotes devem conter apenas clientes novos ou alterações em clientes existentes.

Nota: este arquivo deve ser consumido antes do arquivo Product Batch, porque os dados do arquivo Product Batch dependem dos dados do arquivo Client Batch.

<h3>Nome do Arquivo</h3>

O nome de arquivo que será sempre usado para este arquivo: AD_ClientBatch_YYYYMMDDHHmmss.json, em que o sufixo YYYYMMDDHHmmss indica a data/hora de início deste lote de clientes. Cada arquivo é único e não sobrescreve nenhum dado anterior.

<h3>Diretório do Arquivo</h3>

Este arquivo deve ser colocado no diretório Data do servidor SFTP.

<h3>Modelo</h3>

```
{
  "clientbatch": {
    "batchid": "[BATCH ID]",
    "batchstart": "[BATCH START DATE]",
    "batchend": "[BATCH END DATE]",
    "batchrecordcount": "[RECORD COUNT]",
    "batchdata": [
      {
        "type": "[NEW/UPDATE]",
        "company": "[COMPANY]",
        "clientid": "[UNIQUE IDENTIFIER]",
        "clientgroup": "[CLIENT GROUP]",
        "clientcode": "[CLIENT CODE]",
        "clientname": "[CLIENT NAME]",
        "clientdescription": "[CLIENT DESCRIPTION]",
        "clientstatus": "[0 - Active, 1 - Inactive]",
        "clientcreatedate": "[CLIENT CREATE DATE]",
        "clientmodifydate": "[CLIENT MODIFY DATE]"
      },
      {
        "type": "[NEW/UPDATE]",
        "company": "[COMPANY]",
        "clientid": "[UNIQUE IDENTIFIER]",
        "clientgroup": "[CLIENT GROUP]",
        "clientcode": "[CLIENT CODE]",
        "clientname": "[CLIENT NAME]",
        "clientdescription": "[CLIENT DESCRIPTION]",
        "clientstatus": "[0 - Active, 1 - Inactive]",
        "clientcreatedate": "[CLIENT CREATE DATE]",
        "clientmodifydate": "[CLIENT MODIFY DATE]"
      }
    ]
  }
}
```

clientbatch – Objeto principal

- batchid – Id inteiro único do lote
- batchstart – Representa a data e a hora de início dos dados contidos no arquivo
- batchend – Representa a data e a hora de fim dos dados contidos no arquivo
- batchrecordcount – O número de registros de tempo contidos na lista de objetos batchdata
- batchdata – Objeto que contém uma lista de objetos de cliente.
  - type – Indica se o registro é um cliente novo ou se um atributo de um cliente existente mudou (NEW – registro novo, UPDATE – registro alterado)
  - company - O código da empresa atribuída ao cliente - Company Code
  - clientid – (UID) – Valor long único do registro de cliente - External Id
  - clientgroup – O nome do grupo de clientes atribuído na Fonte Externa. - Client Group External Id
  - clientcode – Código alfanumérico único de 3 caracteres. - Code
  - clientname – O nome do cliente - Name
  - clientdescription – Descrição do cliente, se existir. - N/a
  - clientstatus – 0 = Active, 1 = Inactive - Billing Client Status
  - clientcreatedate – Data em que o registro de cliente foi criado na Fonte Externa. - N/a
  - clientmodifydate – Data da última alteração registrada para o registro de cliente na Fonte Externa - N/a

</TabItem>

<TabItem value="product">

<h3></h3>

O primeiro lote conterá todos os produtos ativos de todos os clientes ativos. Todos os outros lotes conterão apenas produtos novos ou alterações em produtos existentes.

Nota: este arquivo deve ser consumido depois do arquivo Client Batch, porque os dados do arquivo Product Batch dependem dos dados do arquivo Client Batch.

<h3>Nome do Arquivo</h3>

O nome de arquivo que será sempre usado para este arquivo: AD_ProductBatch_YYYYMMDDHHmmss.json, em que o sufixo YYYYMMDDHHmmss indica a data/hora de início deste lote de produtos. Cada arquivo é único e não sobrescreve nenhum dado anterior.

<h3>Diretório do Arquivo</h3>

Este arquivo deve ser colocado no diretório Data do servidor SFTP.

<h3>Modelo</h3>

```
{
  "productbatch": {
    "batchid": "[BATCH ID]",
    "batchstart": "[BATCH START DATE]",
    "batchend": "[BATCH END DATE]",
    "batchrecordcount": "[RECORD COUNT]",
    "batchdata": [
      {
        "type": "[NEW/UPDATE]",
        "company": "[COMPANY]",
        "productid": "[UNIQUE IDENTIFIER]",
        "productcode": "[PRODUCT CODE]",
        "productname": "[PRODUCT NAME]",
        "productdescription": "[PRODUCT DESCRIPTION]",
        "productstatus": "[0 - Active, 1 - Inactive]",
        "productcreatedate": "[PRODUCT CREATE DATE]",
        "productmodifydate": "[PRODUCT MODIFY DATE]",
        "clientid": "[CLIENT ID]",
        "clientgroup": "[CLIENT GROUP]",
        "clientcode": "[CLIENT CODE]",
        "clientname": "[CLIENT NAME]",
        "clientdescription": "[CLIENT DESCRIPTION]",
        "clientstatus": "[0 - Active, 1 - Inactive]",
        "clientcreatedate": "[CLIENT CREATE DATE]",
        "clientmodifydate": "[CLIENT MODIFY DATE]"
      },
      {
        "type": "[NEW/UPDATE]",
        "company": "[COMPANY]",
        "productid": "[UNIQUE IDENTIFIER]",
        "productcode": "[PRODUCT CODE]",
        "productname": "[PRODUCT NAME]",
        "productdescription": "[PRODUCT DESCRIPTION]",
        "productstatus": "[0 - Active, 1 - Inactive]",
        "productcreatedate": "[PRODUCT CREATE DATE]",
        "productmodifydate": "[PRODUCT MODIFY DATE]",
        "clientid": "[CLIENT ID]",
        "clientgroup": "[CLIENT GROUP]",
        "clientcode": "[CLIENT CODE]",
        "clientname": "[CLIENT NAME]",
        "clientdescription": "[CLIENT DESCRIPTION]",
        "clientstatus": "[0 - Active, 1 - Inactive]",
        "clientcreatedate": "[CLIENT CREATE DATE]",
        "clientmodifydate": "[CLIENT MODIFY DATE]"
      }
    ]
  }
}
```

- actionType - O tipo de ação é CreateCsv
- name - O nome da ação é personalizado
- next - A próxima ação
- hasHeaderRecord - O campo que indica se os cabeçalhos devem ser incluídos na exportação
- data - Os dados em JSON a serem considerados para exportação
- dataColumns - As colunas que devem ser exportadas
- delimiter - O delimitador de colunas, por exemplo "," , "\t" , ";", etc
- quote - O valor da coluna ficará entre o caractere definido em quote, por exemplo "\"" para colocar os valores das colunas entre "

productbatch – Objeto principal

- batchid – Id inteiro único do lote
- batchstart – Representa a data e a hora de início dos dados contidos no arquivo
- batchend – Representa a data e a hora de fim dos dados contidos no arquivo
- batchrecordcount – O número de registros de tempo contidos na lista de objetos batchdata
- batchdata – Objeto que contém uma lista de objetos de cliente.
  - Type – Indica se o registro é um cliente novo ou se um atributo de um cliente existente mudou (NEW – registro novo, UPDATE – registro alterado)
  - company - O código da empresa atribuída ao produto - Company Code
  - productid – (UID) – Valor long único do registro de produto - External Id
  - productcode – Código alfanumérico único de 3 caracteres. - Code
  - productname – O nome atribuído ao registro de produto. - Name
  - productdescription – Descrição do produto, se existir. - N/a
  - productstatus – 0 = Active, 1 = Inactive - Billing Product Status
  - productcreatedate – Data em que o registro de produto foi criado na Fonte Externa. - N/a
  - productmodifydate – Data da última alteração registrada para o registro de produto na Fonte Externa. - N/a
  - clientid – Valor long único do registro de cliente - Commercial Client External Id
  - clientgroup – O nome do grupo de clientes atribuído na Fonte Externa. - N/a
  - clientcode – Código alfanumérico único de 3 caracteres. - N/a
  - clientname – O nome atribuído ao registro de cliente. - N/a
  - clientdescription – Descrição do cliente, se existir. - N/a
  - clientstatus – 0 = Active, 1 = Inactive - N/a
  - clientcreatedate – Data em que o registro de cliente foi criado na Fonte Externa. - N/a
  - clientmodifydate – Data da última alteração registrada para o registro de cliente na Fonte Externa. - N/a

</TabItem>

<TabItem value="job jacket">

<h2> Solicitação</h2>

<h3> Solicitação de Criação de um Job Jacket</h3>

Este arquivo conterá as instruções que a Agência usará para criar um job jacket no Nuxeo. Ele será gerado quando o workflow de uma solicitação de ordem de serviço estiver na etapa de aprovado no Skills Workflow.

<h3> Nome do Arquivo</h3>

O nome de arquivo que será sempre usado para este arquivo: SP\_[JOBNUMBER]\_YYYYMMDDHHmmss.json, em que o marcador [JOBNUMBER] é substituído pelo Job Number indicado no workflow e o sufixo YYYYMMDDHHmmss indica a data/hora em que a solicitação foi feita.

<h3> Diretório do Arquivo</h3>

Este arquivo deve ser colocado no diretório Process do servidor SFTP.

<h3> Modelo</h3>

```
{
   "process": {
      "name": "CreateJobJacket",
      "instructions": [
         {
            "name": "CreateJobJacket",
            "parameters": [
               {
                  "name": "jobcode",
                  "value": "[Project Number]"
               },
               {
                  "name": "jobjackettype",
                  "value": "[Project Classification Code]"
               }
            ]
         }
      ],
      "emailaddresses": [
         {
            "displayname": "[Approver’s Name]",
            "email": "[Approver’s Email Address]"
         }
      ]
   }
}
```

process – Objeto principal

- name – Sempre “CreateJobJacket”
- instructions – Objeto que contém uma lista de instruções para o processador executar
  - name – Sempre “CreateJobJacket”
  - parameters – Objeto que contém uma lista de objetos de parâmetro como pares nome/valor
    - Primeiro Parâmetro
      - name – Sempre “jobcode”
      - value – O código do job para o qual o job jacket precisa ser criado no Nuxeo
    - Segundo Parâmetro
      - name – Sempre “jobjackettype”
      - value – O nome do tipo de job jacket que será criado no Nuxeo
    - emailaddresses – Objeto que contém uma lista de endereços de e-mail para os quais enviar o sucesso ou a falha do processo de criação do job jacket.
      - displayname – O nome completo do aprovador
      - email – O endereço de e-mail do aprovador

<h2> Resultado</h2>

<h3> Resultado da Criação de um Job Jacket</h3>

Este arquivo conterá os resultados da criação de um Job Jacket no Nuxeo para um arquivo específico de Solicitação de Criação de Job Jacket.

<h3> Nome do Arquivo</h3>

O nome de arquivo que será sempre usado para este arquivo: AR*[BODY]*[SUFFIX].json, em que o [BODY] e o [SUFFIX] do nome do arquivo corresponderão ao corpo e ao sufixo do arquivo de Solicitação de Criação de Job Jacket.

<h3> Diretório do Arquivo</h3>

Este arquivo deve ser colocado no diretório Process do servidor SFTP.

<h3> Modelo</h3>

```
{
   "process_results": {
      "name": "CreateJobJacket",
      "status": "[SUCCEEDED/QUEUED/FAILED]",
      "message": "[MESSAGE ABOUT PROCESS]",
      "process_info": [
         {
            "name": "jobcode",
            "value": "[Project Number]"
         },
         {
            "name": "jobjackettype",
            "value": "[Project Classification Code]"
         },
         {
            "name": "jobjacketurl",
            "value": "[Link to Job Jacket in Nuxeo]"
         }
      ]
   }
}
```

<h3> Descrição do Modelo</h3>

process_results – Objeto principal

- name – Sempre “CreateJobJacket”
- status – SUCCEEDED/QUEUED/FAILED
- message – Mensagem que fornecerá mais detalhes sobre o status.
- process_info – Objeto que contém uma lista de pares nome/valor específicos do processo CreateJobJacket.
  - Primeiro item de process_info
    - name – Sempre “jobcode”
    - value – O Job Code que foi enviado na solicitação
  - Segundo item de process_info
    - name – Sempre “jobjackettype”
    - value – O Job Jacket Type que foi enviado na solicitação
  - Terceiro item de process_info (SOMENTE se o job jacket foi criado com sucesso)
    - name – Sempre “jobjacketurl”
    - value – A url que leva ao job jacket específico no Nuxeo

</TabItem>

<TabItem value="data result">

<h3> Arquivo de Resultados de Dados </h3>

Este arquivo conterá os resultados do processo de transação do arquivo de dados. O mesmo formato é usado para todas as transações de arquivos de dados.

Nome do Arquivo

O nome de arquivo que será sempre usado para este arquivo: SR*[BODY]*[SUFFIX].json, em que os valores [BODY] e [SUFFIX] são substituídos pelo corpo e pelo sufixo do arquivo de dados que foi processado.

Diretório do Arquivo

Este arquivo deve ser colocado no diretório Data do servidor SFTP.

<h3> Modelo </h3>

```
{
   "data_results": {
      "status": "[SUCCEEDED/FAILED]",
      "message": "[MESSAGE ABOUT RESULTS]",
      "errors": [
         {
            "uid": "[UNIQUE RECORD ID FOR DATA]",
            "error": "[REASON FOR ERROR]"
         },
         {
            "uid": "[UNIQUE RECORD ID FOR DATA]",
            "error": "[REASON FOR ERROR]"
         }
      ]
   }
}
```

data_results – Objeto principal

- status – Status do processo SUCCEEDED/FAILED
- message – Mensagem sobre os resultados.
- errors – Objeto que contém uma lista de objetos de erro (se houver erros).
  - uid – O identificador único dos dados que estão sendo processados. Neste documento, este campo é indicado pelo marcador (UID).
  - error – O erro específico do registro indicado pelo uid

</TabItem>

</Tabs>

### Conclusão {#conclusion}

O conteúdo deste documento cria a base da metodologia de comunicação de dados e processos entre o Skills Workflow e a Agência. As transferências de dados e de processos conhecidas atualmente estão contidas neste documento, mas outras poderão ser criadas à medida que novas necessidades de dados e processos forem descobertas.
