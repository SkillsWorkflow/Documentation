---
title: "EAS: Referência Técnica"
description: "Especificação de interface da integração EAS: ficheiros JSON trocados por SFTP, convenções de nomenclatura de ficheiros e mapeamentos campo a campo."
sidebar_label: Referência Técnica
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::info Referência técnica
Esta página é a especificação de interface da integração EAS: formatos de ficheiro, convenções de nomenclatura e mapeamentos campo a campo. Destina-se à equipa que implementa a troca de dados.

Para saber o que esta integração faz e como é configurada, consulte **[EAS](./)**.
:::

### Motivo {#cause}

Houve a necessidade de trocar dados entre o EAS e o Skills Workflow

---

### Tecnologia de Transferência de Ficheiros {#file-transfer-technology}

Os ficheiros JSON serão transferidos através de um servidor SFTP. O servidor tem de ser configurado pela Agência e as credenciais têm de ser fornecidas ao Skills Workflow. Os ficheiros relativos a transferências de dados devem ser colocados no diretório Data do servidor SFTP. Os ficheiros relativos a pedidos de processo devem ser colocados no diretório Process do servidor SFTP.

---

### Convenções de Nomenclatura de Ficheiros {#file-naming-conventions}

Cada nome de ficheiro JSON terá um prefixo, um corpo e um sufixo. O nome transmitirá, tanto à Agência como ao Skills Workflow, informação sobre a intenção e o conteúdo do ficheiro, conforme descrito abaixo. O formato do nome do ficheiro será o seguinte: prefix_body_suffix.json

Prefixo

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

Seguem-se exemplos de nomes de ficheiro. Os detalhes dos modelos JSON vêm a seguir.

- AD_LeaveBalance_20180815090119.json – Ficheiro originado pela Agência, com dados de Leave Balance a consumir pelo Skills Workflow.
- AD_LeaveBalance_20180815090119.json – Ficheiro originado pelo Skills Workflow, com os resultados dos dados de Leave Balance submetidos no ficheiro AD_LeaveBalance_20180815090119.json.
- AD_TimeBatch_20180801000000.json – Ficheiro originado pela Agência, com dados de Time Batch a consumir pelo Skills Workflow.
- SR_TimeBatch_20180801000000.json – Ficheiro originado pelo Skills Workflow, com os resultados dos dados de Time Batch submetidos no ficheiro AD_TimeBatch_20180801000000.json.
- SP_CreateJobJacket_20180815144600.json – Ficheiro originado pelo Skills Workflow com o comando de processo para criar um job jacket.
- AR_CreateJobJacket_20180815144600.json – Ficheiro de resultados da Agência em resposta ao pedido do comando (SP_CreateJobJacket_20180815144600.json) para criar um job jacket

### Modelos JSON {#json-templates}

Esta secção descreve os modelos JSON dos processos de troca atualmente conhecidos. O consumidor dos ficheiros JSON eliminará o ficheiro do servidor SFTP depois de este ser processado, independentemente do resultado do processo: sucesso, falha ou outro.

<Tabs
groupId="actions"
defaultValue="users"
values={[
{label: 'Users', value: 'users'},
{label: 'Leaves', value: 'leaves'},
{label: 'Time Sheets', value: 'time sheets'},
{label: 'Client Group', value: 'client group'},
{label: 'Client', value: 'client'},
{label: 'Product', value: 'product'},
{label: 'Job Jacket', value: 'job jacket'},
{label: 'Data Result', value: 'data result'},
]
}>

<TabItem value="users">

<h3> </h3>

Este ficheiro contém a informação de utilizadores pedida pelo Skills Workflow. A frequência será de, pelo menos, uma vez por dia, mas pode ser de algumas vezes por dia. Os dados de utilizador baseiam-se numa combinação de informação do Reach e do Active Directory. Os dados do Reach só são recolhidos uma vez por dia, mas as alterações no Active Directory podem ocorrer a qualquer momento.

A integração não impede a criação manual de utilizadores.

Para que os utilizadores não sejam inativados por não constarem do ficheiro, existe um campo nas definições do Integrator que permite definir quantos dias o utilizador terá antes de ser inativado se não vier no ficheiro.

- Expiration Days

<h3> Nome do Ficheiro </h3>

O nome de ficheiro que será sempre utilizado para este ficheiro: AD_UserAccounts_YYYYMMDDHHmmss.json, em que o sufixo YYYYMMDDHHmmss indica a data de referência. Este ficheiro substitui a informação de quaisquer ficheiros anteriores.

Diretório do Ficheiro

Este ficheiro deve ser colocado no diretório Data do servidor SFTP.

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
- recordcount – O número de registos de utilizador contidos na lista de objetos users
- users – Objeto que contém uma lista de objetos de utilizador.
  - userid – (UID) - Identificador de texto único de um registo de utilizador - Neste caso, é enviado ao Skills Workflow o SAM Account Name.
  - personalid - (UID) - Identificador de texto único de um registo de utilizador - O personalid do utilizador no EAS. -
  - company – O código da empresa atribuída ao utilizador
  - fullname – O nome completo do utilizador
  - divisionid – O divisionid - será verificado com o Division Code do SW
  - departmentid – O departmentid - será verificado com o Department Code do SW
  - position – O cargo do utilizador
  - directmanagerid – O SAM Account Name do responsável direto
  - timeapproverid – O SAM Account Name do aprovador de tempo
  - workphone – Número de telefone de trabalho do utilizador
  - email – Endereço de e-mail do utilizador
  - username – SamAccountName (nome de início de sessão) do utilizador
  - scheduledhours – Número de horas que o utilizador tem agendadas para trabalhar numa semana
  - contracttype – Full-Time/Part-Time/Freelancer
  - hiredate – Data de admissão efetiva para colaboradores, data de criação no Active Directory para Freelancers
  - enddate – Data de cessação efetiva para colaboradores, data de expiração no Active Directory para Freelancers

Ficheiro UserAccount Skills Workflow Descrição

userid SAM Account Name User ExternalId (UID) - Identificador de texto único de um registo de utilizador
personalid User Id User ExternalNumber (UID) - Identificador de texto único de um registo de utilizador - muda sempre que o utilizador muda de tipo de contrato
company CompanyCode Company CompanyCode O código da empresa atribuída ao utilizador
fullname Nome completo do utilizador Employee Name O nome completo do utilizador
divisionid Division Id Division DivisionCode O valor tem de existir no Skills Workflow
departmentid Department ID Department DepartmentCode O valor tem de existir no Skills Workflow
position Cargo do utilizador User UserType O valor tem de existir no Skills Workflow
directmanagerid O SAM Account Name do Responsável Direto User ResponsibleExternalId
timeapproverid Aprovador de Timesheets N/a N/a
workphone Número de telefone de trabalho do utilizador User Phone
email Endereço de e-mail do utilizador User E-mail
username SamAccountName (nome de início de sessão) do utilizador User SSOUsername
scheduledhours Número de horas que o utilizador tem agendadas para trabalhar numa semana User Minimum Weekly Hours Para as horas diárias mínimas, dividimos o valor por 5
contracttype Full-Time/Part-Time/Freelancer User UserType
hiredate Data de admissão efetiva para colaboradores, data de criação no Active Directory para Freelancers User HireDate
enddate Data de cessação efetiva para colaboradores, data de expiração no Active Directory para Freelancers User EndDate

</TabItem>

<TabItem value="leaves">

<h3></h3>

Este ficheiro contém o direito anual a cada tipo de ausência específico para cada colaborador, bem como o tempo gozado em cada tipo de ausência.

<h3> Nome do Ficheiro </h3>

O nome de ficheiro que será sempre utilizado para este ficheiro: AD_LeaveEntitlement_YYYYMMDDHHmmss.json, em que o sufixo YYYYMMDDHHmmss indica a data de referência. Este ficheiro substitui a informação de quaisquer ficheiros anteriores.

<h3> Diretório do Ficheiro </h3>

Este ficheiro deve ser colocado no diretório Data do servidor SFTP.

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

- actionType – O actionType tem de ser Rest para ações Rest
- name - O nome da ação
- next - A ação que será desencadeada depois de a ação atual ser concluída
- Method - Deve ser definido de acordo com o método a aplicar
- url - O URL a chamar
- bodyMediaType - Permite gerir os cabeçalhos e o corpo do pedido.

leaveentitlement – Objeto Principal

- asofdate – Data em que o ficheiro foi criado
- recordcount – Número de contas de utilizador nos dados
- userentitlement – array que contém 1 ou mais registos de utilizador
  - userid – (SSO Name) Identificador único de cada utilizador
  - personid – Person ID do utilizador
  - effectivedate – Data em que os direitos entram em vigor. O tempo gozado antes desta data não deve ser utilizado em nenhum cálculo face ao valor do direito.
  - personalleave – Objeto Person Leave
  - personaldays – O número de dias pessoais a que o utilizador tem direito a partir da data de entrada em vigor.
  - personaltime – Um array que contém 0 ou mais objetos de tempo pessoal gozado.
  - dataid – Identificador único do registo de tempo gozado
  - userid – (SSO Name) – Identificador único de cada utilizador
  - personid – Person ID do utilizador
  - jobnumber – Número do job a que o tempo gozado diz respeito
  - functioncode – Código de função a que o tempo gozado diz respeito
  - itemdate – A data a que o tempo gozado diz respeito
  - createdate – A data de criação do registo de tempo
  - hours – O número de horas gozadas
  - days – O número de dias gozados, calculado com base nas horas
  - sickleave – Objeto Sick Leave
  - sickdays – O número de dias de doença a que o utilizador tem direito a partir da data de entrada em vigor.
  - sicktime – Um array que contém 0 ou mais objetos de tempo de doença gozado.
  - dataid – Identificador único do registo de tempo gozado
  - userid – (SSO Name) – Identificador único de cada utilizador
  - personid – Person ID do utilizador
  - jobnumber – Número do job a que o tempo gozado diz respeito
  - functioncode – Código de função a que o tempo gozado diz respeito
  - itemdate – A data a que o tempo gozado diz respeito
  - createdate – A data de criação do registo de tempo
  - hours – O número de horas gozadas
  - days – O número de dias gozados, calculado com base nas horas
  - vacationleave – Objeto Vacation Leave
  - vacationdays – O número de dias de férias a que o utilizador tem direito a partir da data de entrada em vigor.
  - vacationtime – Um array que contém 0 ou mais objetos de tempo de férias gozado.
  - dataid – Identificador único do registo de tempo gozado
  - userid – (SSO Name) – Identificador único de cada utilizador
  - personid – Person ID do utilizador
  - jobnumber – Número do job a que o tempo gozado diz respeito
  - functioncode – Código de função a que o tempo gozado diz respeito
  - itemdate – A data a que o tempo gozado diz respeito
  - createdate – A data de criação do registo de tempo
  - hours – O número de horas gozadas
  - days – O número de dias gozados, calculado com base nas horas

</TabItem>

<TabItem value="time sheets">

<h3></h3>

Este ficheiro contém o tempo lançado, conforme pedido pelo Skills Workflow, para facilitar a reconciliação de tempo. Cada ficheiro contém apenas o tempo lançado desde que o último ficheiro foi consumido pelo Skills Workflow. A frequência será de, pelo menos, uma vez por dia, mas pode ser de algumas vezes por dia. Os dados de utilizador baseiam-se em informação do EAS, que pode mudar a qualquer momento.

<h3> Nome do Ficheiro</h3>

O nome de ficheiro que será sempre utilizado para este ficheiro: AD_TimeBatch_YYYYMMDDHHmmss.json, em que o sufixo YYYYMMDDHHmmss indica a data/hora de início deste lote de tempo lançado. Cada ficheiro é único e não substitui nenhuns dados anteriores.

Diretório do Ficheiro

Este ficheiro deve ser colocado no diretório Data do servidor SFTP.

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
- batchstart – Representa a data e a hora de início dos dados contidos no ficheiro
- batchend – Representa a data e a hora de fim dos dados contidos no ficheiro
- batchrecordcount – O número de registos de tempo contidos na lista de objetos batchdata
- batchdata – Objeto que contém uma lista de objetos de tempo.
  - dataid – (UID) - Valor long único do registo de tempo.
  - userid – Identificador de texto único de um registo de utilizador, o SAM Account Name
  - jobnumber – O Job Number em que o tempo foi lançado
  - functioncode – O Function Code em que o tempo foi lançado
  - itemdate – A data específica em que o tempo foi lançado
  - createdate – A data/hora específica em que o registo de tempo foi criado
  - hours – O número de horas (em incrementos de um quarto de hora) que foi lançado

</TabItem>

<TabItem value="client group">

<h3></h3>

A adicionar à documentação de acordo com a nova definição.

</TabItem>

<TabItem value="client">

<h3></h3>

O primeiro lote deve conter todos os clientes ativos. Todos os outros lotes devem conter apenas clientes novos ou alterações a clientes existentes.

Nota: Este ficheiro tem de ser consumido antes do ficheiro Product Batch, porque os dados do ficheiro Product Batch dependem dos dados do ficheiro Client Batch.

<h3>Nome do Ficheiro</h3>

O nome de ficheiro que será sempre utilizado para este ficheiro: AD_ClientBatch_YYYYMMDDHHmmss.json, em que o sufixo YYYYMMDDHHmmss indica a data/hora de início deste lote de clientes. Cada ficheiro é único e não substitui nenhuns dados anteriores.

<h3>Diretório do Ficheiro</h3>

Este ficheiro deve ser colocado no diretório Data do servidor SFTP.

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
- batchstart – Representa a data e a hora de início dos dados contidos no ficheiro
- batchend – Representa a data e a hora de fim dos dados contidos no ficheiro
- batchrecordcount – O número de registos de tempo contidos na lista de objetos batchdata
- batchdata – Objeto que contém uma lista de objetos de cliente.
  - type – Indica se o registo é um cliente novo ou se um atributo de um cliente existente foi alterado (NEW – registo novo, UPDATE – registo alterado)
  - company - O código da empresa atribuída ao cliente - Company Code
  - clientid – (UID) – Valor long único do registo de cliente - External Id
  - clientgroup – O nome do grupo de clientes atribuído na Origem Externa. - Client Group External Id
  - clientcode – Código alfanumérico único de 3 caracteres. - Code
  - clientname – O nome do cliente - Name
  - clientdescription – Descrição do cliente, se existir. - N/a
  - clientstatus – 0 = Active, 1 = Inactive - Billing Client Status
  - clientcreatedate – Data em que o registo de cliente foi criado na Origem Externa. - N/a
  - clientmodifydate – Data da última alteração registada para o registo de cliente na Origem Externa - N/a

</TabItem>

<TabItem value="product">

<h3></h3>

O primeiro lote conterá todos os produtos ativos de todos os clientes ativos. Todos os outros lotes conterão apenas produtos novos ou alterações a produtos existentes.

Nota: Este ficheiro tem de ser consumido depois do ficheiro Client Batch, porque os dados do ficheiro Product Batch dependem dos dados do ficheiro Client Batch.

<h3>Nome do Ficheiro</h3>

O nome de ficheiro que será sempre utilizado para este ficheiro: AD_ProductBatch_YYYYMMDDHHmmss.json, em que o sufixo YYYYMMDDHHmmss indica a data/hora de início deste lote de produtos. Cada ficheiro é único e não substitui nenhuns dados anteriores.

<h3>Diretório do Ficheiro</h3>

Este ficheiro deve ser colocado no diretório Data do servidor SFTP.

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
- next - A ação seguinte
- hasHeaderRecord - O campo que indica se os cabeçalhos devem ser incluídos na exportação
- data - Os dados em JSON a considerar para exportação
- dataColumns - As colunas que devem ser exportadas
- delimiter - O delimitador das colunas, por exemplo "," , "\t" , ";", etc
- quote - O valor da coluna ficará entre o carácter definido em quote, por exemplo "\"" para colocar os valores das colunas entre "

productbatch – Objeto principal

- batchid – Id inteiro único do lote
- batchstart – Representa a data e a hora de início dos dados contidos no ficheiro
- batchend – Representa a data e a hora de fim dos dados contidos no ficheiro
- batchrecordcount – O número de registos de tempo contidos na lista de objetos batchdata
- batchdata – Objeto que contém uma lista de objetos de cliente.
  - Type – Indica se o registo é um cliente novo ou se um atributo de um cliente existente foi alterado (NEW – registo novo, UPDATE – registo alterado)
  - company - O código da empresa atribuída ao produto - Company Code
  - productid – (UID) – Valor long único do registo de produto - External Id
  - productcode – Código alfanumérico único de 3 caracteres. - Code
  - productname – O nome atribuído ao registo de produto. - Name
  - productdescription – Descrição do produto, se existir. - N/a
  - productstatus – 0 = Active, 1 = Inactive - Billing Product Status
  - productcreatedate – Data em que o registo de produto foi criado na Origem Externa. - N/a
  - productmodifydate – Data da última alteração registada para o registo de produto na Origem Externa. - N/a
  - clientid – Valor long único do registo de cliente - Commercial Client External Id
  - clientgroup – O nome do grupo de clientes atribuído na Origem Externa. - N/a
  - clientcode – Código alfanumérico único de 3 caracteres. - N/a
  - clientname – O nome atribuído ao registo de cliente. - N/a
  - clientdescription – Descrição do cliente, se existir. - N/a
  - clientstatus – 0 = Active, 1 = Inactive - N/a
  - clientcreatedate – Data em que o registo de cliente foi criado na Origem Externa. - N/a
  - clientmodifydate – Data da última alteração registada para o registo de cliente na Origem Externa. - N/a

</TabItem>

<TabItem value="job jacket">

<h2> Pedido</h2>

<h3> Pedido de Criação de um Job Jacket</h3>

Este ficheiro contém as instruções que a Agência utilizará para criar um job jacket no Nuxeo. Este ficheiro será gerado quando um workflow de pedido de ordem de trabalho estiver na fase aprovada no Skills Workflow.

<h3> Nome do Ficheiro</h3>

O nome de ficheiro que será sempre utilizado para este ficheiro: SP\_[JOBNUMBER]\_YYYYMMDDHHmmss.json, em que o marcador [JOBNUMBER] é substituído pelo Job Number indicado no workflow e o sufixo YYYYMMDDHHmmss indica a data/hora em que o pedido foi feito.

<h3> Diretório do Ficheiro</h3>

Este ficheiro deve ser colocado no diretório Process do servidor SFTP.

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
- instructions – Objeto que contém uma lista de instruções a executar pelo processador
  - name – Sempre “CreateJobJacket”
  - parameters – Objeto que contém uma lista de objetos de parâmetro como pares nome/valor
    - Primeiro Parâmetro
      - name – Sempre “jobcode”
      - value – O código de job efetivo para o qual o job jacket tem de ser criado no Nuxeo
    - Segundo Parâmetro
      - name – Sempre “jobjackettype”
      - value – O nome do tipo de job jacket que será criado no Nuxeo
    - emailaddresses – Objeto que contém uma lista de endereços de e-mail para onde enviar o sucesso ou a falha do processo de criação do job jacket.
      - displayname – O nome completo do aprovador
      - email – O endereço de e-mail do aprovador

<h2> Resultado</h2>

<h3> Resultado da Criação de um Job Jacket</h3>

Este ficheiro contém os resultados da criação de um Job Jacket no Nuxeo para um ficheiro específico de Pedido de Criação de Job Jacket.

<h3> Nome do Ficheiro</h3>

O nome de ficheiro que será sempre utilizado para este ficheiro: AR*[BODY]*[SUFFIX].json, em que o [BODY] e o [SUFFIX] do nome do ficheiro corresponderão ao corpo e ao sufixo do ficheiro de Pedido de Criação de Job Jacket.

<h3> Diretório do Ficheiro</h3>

Este ficheiro deve ser colocado no diretório Process do servidor SFTP.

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
- message – Mensagem que dará mais detalhes sobre o estado.
- process_info – Objeto que contém uma lista de pares nome/valor específicos do processo CreateJobJacket.
  - Primeiro item de process_info
    - name – Sempre “jobcode”
    - value – O Job Code que foi submetido no pedido
  - Segundo item de process_info
    - name – Sempre “jobjackettype”
    - value – O Job Jacket Type que foi submetido no pedido
  - Terceiro item de process_info (APENAS se o job jacket tiver sido criado com sucesso)
    - name – Sempre “jobjacketurl”
    - value – O url que liga ao job jacket específico no Nuxeo

</TabItem>

<TabItem value="data result">

<h3> Ficheiro de Resultados de Dados </h3>

Este ficheiro contém os resultados do processo de transação do ficheiro de dados. É utilizado o mesmo formato para todas as transações de ficheiros de dados.

Nome do Ficheiro

O nome de ficheiro que será sempre utilizado para este ficheiro: SR*[BODY]*[SUFFIX].json, em que os valores [BODY] e [SUFFIX] são substituídos pelo corpo e pelo sufixo respetivos do ficheiro de dados que foi processado.

Diretório do Ficheiro

Este ficheiro deve ser colocado no diretório Data do servidor SFTP.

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

- status – Estado do processo SUCCEEDED/FAILED
- message – Mensagem sobre os resultados.
- errors – Objeto que contém uma lista de objetos de erro (se existirem erros).
  - uid – O identificador único dos dados a processar. Neste documento, este campo é designado pelo indicador (UID).
  - error – O erro específico do registo indicado pelo uid

</TabItem>

</Tabs>

### Conclusão {#conclusion}

O conteúdo deste documento estabelece a base da metodologia de comunicação de dados e de processos entre o Skills Workflow e a Agência. As transferências de dados e de processos atualmente conhecidas estão contidas neste documento, mas poderão ser criadas outras à medida que forem identificadas necessidades adicionais de dados e de processos.
