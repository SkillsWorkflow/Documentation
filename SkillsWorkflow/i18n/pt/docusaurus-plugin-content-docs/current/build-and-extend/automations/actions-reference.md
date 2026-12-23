---
id: actions
title: Ações
description: "Esta secção descreve os tipos de ação disponíveis num Automation Workflow."
sidebar_label: Ações
sidebar_position: 3
---

import Tabs from '@theme/Tabs'; import TabItem from '@theme/TabItem';
import ActionCatalog from '@site/src/components/automations/ActionCatalog.jsx';

Explore por categoria os tipos de ação disponíveis num Automation Workflow. Cada cartão leva à referência completa dessa ação, com a configuração, o modelo JSON e exemplos.

<ActionCatalog />

## Controlo de fluxo e estrutura {#flow-control--structure}

Defina como a automação corre: iniciar, terminar, ramificar, iterar, esperar e compor workflows.

### Start {#start}

A ação Start tem de ser a primeira ação definida no Automation Workflow.

Sem esta ação, o Automation Workflow não é gravado nem iniciado, uma vez que é esta a ação que indica que
o workflow deve começar.

Quando esta ação é disparada, o payload é carregado em `"{{['#HttpRequest']$.Body}}"`.

#### Configurações

Para configurar esta ação, os campos de preenchimento obrigatório são:

* actionType - Definir como "Start"
* name
* next

```json title="Template"
{
  "actionType": "Start",
  "name": "Starting",
  "next": "GetJobBrief"
},
```

#### Descrição do modelo

* actionType – O tipo de ação que será disparada
* name - O nome da ação
* next - A ação que será disparada depois de a ação atual estar concluída

### Result {#result}

A ação Result é a ação responsável por terminar o Automation Workflow.

Quando a ação Result é disparada, termina o automation workflow.

Também é possível devolver uma resposta personalizada, através do campo httpResponse da ação.

#### Configuração

A ação Result por omissão não exige nenhum campo adicional além de actionType e name.

Para ter uma resposta personalizada, tem de configurar o httpResponse.

* httpResponse
    * statusCode
    * headers
    * body

```json title="Template"
{
  "actionType": "Result",
  "name": "Exit",
  "httpResponse": {
    "statusCode": 200,
    "headers": {
      "content-type": "application/json"
    },
    "body": "{{['SendExpenseFile']}}"
  }
},
```

#### Descrição do modelo

* actionType - O tipo de ação é Result
* name - O nome da ação é personalizado
* httpResponse - Opcional
    * statusCode - O valor a enviar no statusCode do HttpResponse
    * headers - Os cabeçalhos a enviar nos headers do HttpResponse
    * body - O corpo a enviar no body do HttpResponse

---

### Case {#case}

A ação Case funciona como um validador.

Permite escolher o caminho a seguir de acordo com uma comparação de valores.

#### Configuração

Há campos de preenchimento obrigatório para que esta ação funcione corretamente:

* actionType - Case
* test - O valor que será avaliado
* nextActions - As ações seguintes incluem o valor a comparar e o caminho a seguir (nome da ação) se os valores
  comparados forem iguais

    * Default - O default indica o caminho a seguir se nenhuma das ações tiver correspondência

```json title="Template"
{
  "actionType": "Case",
  "name": "ExistsGetSharepointSiteUrl",
  "test": "{{['PreviousActionName']$.field}}",
  "nextActions": [
    {
      "default": false,
      "value": "200",
      "name": "GetConfigFile"
    },
    {
      "default": true,
      "value": "",
      "name": "Exit"
    }
  ]
},
```

#### Descrição do modelo

* actionType - O tipo de ação é Case
* name - O nome da ação é personalizado
* test - O valor que será avaliado. Normalmente é o resultado/valor de uma ação anterior
* nextActions - É possível ter mais de 2 nextAction para avaliar o test
    * default - Campo true/false; é obrigatório ter uma nextAction com o default definido como true
    * value - O valor que será comparado com o valor que está no campo test
    * name - O nome da ação a disparar

---

### Loop {#loop}

A ação Loop permite disparar um Sub-Workflow.

Para isso, é obrigatório preencher 2 parâmetros:

* body
* subWorkflow

#### Configuração

Para configurar esta ação, há parâmetros que podem ser definidos:

* body
  Este campo está ao nível da ação e tem de ser preenchido com os dados a usar no subWorkflow
* subWorkflows
  Este campo está ao nível do Automation Workflow e pode ser acedido a partir de qualquer ação Loop
  os subWorkflows são como o automation workflow principal, onde é obrigatório ter:
    * Ação Start
    * Ação Result
* Quando o subWorkflows termina, é disparada a ação seguinte configurada na ação Loop

```json title="Template"
{
  "name": "ImportUsers",
  "actions": [
    {
      "actionType": "Start",
      "name": "Starting",
      "next": "SftpDownload"
    },
    {
      "actionType": "SftpDownload",
      "name": "SftpDownload",
      "next": "ReadFileData",
      "ftpHostIp": "sftp.example.com",
      "ftpUsername": "sftp-user",
      "ftpPassword": "*",
      "ftpPath": "/Users",
      "fileName": "Users.csv"
    },
    {
      "actionType": "ReadFileData",
      "name": "ReadFileData",
      "next": "LoopFileData",
      "fileName": "{{['SftpDownload']}}",
      "hasHeaderRecord": true
    },
    {
      "actionType": "Loop",
      "name": "LoopFileData",
      "next": "MoveSftpFileSuccess",
      "body": "{{['ReadFileData']}}",
      "subWorkflow": "ImportFileData"
    },
    {
      "actionType": "SftpMoveTo",
      "name": "MoveSftpFileSuccess",
      "next": "ExitSftpSucess",
      "ftpHostIp": "sftp.example.com",
      "ftpUsername": "sftp-user",
      "ftpPassword": "*",
      "ftpPath": "/Users",
      "ftpToPath": "/Users/Success",
      "fileName": "Users.csv"
    },
    {
      "actionType": "Result",
      "name": "ExitSftpSucess",
      "httpResponse": {
        "statusCode": 200,
        "headers": {},
        "body": "File moved to Success folder."
      }
    }
  ],
  "subWorkflows": [
    {
      "name": "ImportFileData",
      "actions": [
        {
          "actionType": "Start",
          "name": "Starting",
          "next": "ImportUser"
        },
        {
          "actionType": "Rest",
          "name": "ImportUser",
          "next": "ExitUserImported",
          "Method": "Post",
          "url": "https://integration-api.example.com/api/users",
          "body": "{\"userName\":\"{{['#ImportFileData'].username}}\",\"name\":\"{{['#ImportFileData'].Name}}\",\"externalId\":\"{{['#ImportFileData'].externalId}}\",\"companyCode\":\"{{['#ImportFileData'].CompanyCode}}\",\"departmentExternalId\":\"{{['#ImportFileData'].departmentid}}\",\"mail\":\"{{['#ImportFileData'].email}}\",\"isActive\":true,\"hireDate\":\"{{['#ImportFileData'].hiredate}}\",\"ssoUserName\":\"{{['#ImportFileData'].ssoUsername}}\",\"ssoUserNameUpdatable\":true,\"expirationDate\":\"{{['#ImportFileData'].expirationDate}}\",\"requiredWeeklyHours\":\"{{['#ImportFileData'].weeklyRequiredHours}}\",\"externalNumberUpdatable\":true,\"externalNumber\":\"{{['#ImportFileData'].externalNumber}}\",\"phone\":\"{{['#ImportFileData'].workphone}}\",\"isActive\":\"{{['#ImportFileData'].isActive}}\"}",
          "bodyMediaType": "Json",
          "isApiCall": false
        },
        {
          "actionType": "Result",
          "name": "ExitUserImported",
          "httpResponse": {
            "statusCode": 200,
            "headers": {},
            "body": "User {{['ImportUser'].Content.userName}} imported.."
          }
        }
      ]
    }
  ]
}
```

#### Descrição do modelo

* actionType - O tipo de ação é Loop
* name - O nome da ação é personalizado
* next - A ação seguinte a executar depois de a execução do subWorkflow chegar à sua ação Result
* body - Os dados a disponibilizar na ação Loop
* subWorkflow - O conjunto de ações (por exemplo, importar uma lista de ficheiros) a executar

### Reduce {#reduce}

A ação Reduce permite agrupar dados por um ou mais nomes de propriedades e executar uma operação de agregação sobre outra propriedade.
As operações suportadas são SUM, MIN, MAX, AVG ou NONE (devolve o primeiro valor).

#### Configuração

Para configurar esta ação, é necessário definir os seguintes parâmetros:

- data
- groupBy
- operation
- operationResult

```json title='Template'
{
  "actionType": "Reduce",
  "name": "SumGroupedBy",
  "next": "Exit",
  "data": "{{['smallDataSet']}}",
  "groupBy": [
    "prop1",
    "prop2"
  ],
  "operation": "SUM",
  "operationResult": "value",
  "innerArrayStrategy": "NONE"
}
  ```

```json title='Example DataSet'
[
  {
    "prop1": "A",
    "prop2": "X",
    "array": [
      0,
      1
    ],
    "value": 30
  },
  {
    "prop1": "A",
    "prop2": "Y",
    "array": [
      1,
      2
    ],
    "value": 70
  },
  {
    "prop1": "B",
    "prop2": "X",
    "array": [
      2,
      3
    ],
    "value": 110
  }
]
```

#### Descrição do modelo

- actionType - O tipo de ação é Reduce
- name - O nome da ação é personalizado
- next - A ação seguinte a executar
- data - O conjunto de dados sobre o qual a operação será executada
- groupBy - Lista de nomes de propriedades pelos quais agrupar os dados
- operation - A operação de agregação a aplicar:
    - SUM – agrega os valores somando-os
    - MIN – o valor mínimo do grupo
    - MAX – o valor máximo do grupo
    - AVG – o valor médio do grupo
    - NONE – o primeiro valor do grupo
- operationResult - A propriedade de destino sobre a qual a operação é aplicada
- innerArrayStrategy - Opcional. Como é reduzida uma propriedade de groupBy cujo valor é um array. Defina-o sempre que uma propriedade de groupBy contenha um array:
    - NONE - a operação devolve o array completo
    - MIN - a operação devolve o valor mínimo do array
    - MAX - a operação devolve o valor máximo do array

> Nota: Os valores `MIN` e `MAX` do parâmetro InnerArrayStrategy só tratam valores numéricos; ignoram valores null ou de outros tipos.

### Await {#await}

A ação **Await** permite ao workflow suspender a execução durante um determinado tempo antes de prosseguir.

#### Configuração

Para configurar esta ação, há um parâmetro obrigatório que tem de ser definido:

* **value** – O tempo de espera. Formatos suportados:
    * **ms** → milissegundos (`500ms`)
    * **s** → segundos (`1s`, `30s`)
    * **m** → minutos (`1m`, `5m`)

```json title="Template"
{
  "actionType": "Await",
  "name": "AwaitOneSecond",
  "next": "Exit",
  "value": "1s"
}
```

#### Descrição do modelo
- actionType – O tipo de ação é Await
- name – O nome da ação é personalizado
- next – A ação seguinte a executar depois do período de espera
- value – O tempo de espera antes de continuar (por exemplo, 500ms, 1s, 1m)

### ExecuteSubWorkflow {#executesubworkflow}

A ação ExecuteSubWorkFlow permite executar um SubWorkflow com um Payload específico. Esta ação recebe o resultado de uma ação Return do
SubWorkflow.

#### Configuração

Para configurar esta ação, há parâmetros que podem ser definidos:

* subWorkflow - O nome do SubWorkflow que se pretende executar
* body(opcional) - Este campo está ao nível da ação e pode ser preenchido com os dados a usar no subWorkflow

```json title="Template"
{
  "actionType": "ExecuteSubWorkflow",
  "name": "RunSubWorkflow",
  "next": "Exit",
  "body": "{\"data\":\"value\"}",
  "subWorkflow": "MySubWorkflow"
},
```

#### Descrição do modelo

* actionType - O tipo de ação é ExecuteSubWorkflow
* name - O nome da ação é personalizado
* next - A ação seguinte a executar depois de a execução do subWorkflow chegar à sua ação Result
* body - Os dados a disponibilizar na ação ExecuteSubWorkflow
* subWorkflow - O conjunto de ações (por exemplo, importar uma lista de ficheiros) a executar

### ExecuteIntegrationWorkflow {#executeintegrationworkflow}

A ação ExecuteIntegrationWorkflow permite executar um Workflow com um Payload específico. Esta ação invoca um Workflow, espera que o
workflow termine e devolve o resultado.

#### Configuração

Para configurar esta ação, há parâmetros obrigatórios que têm de ser definidos:

* body # opcional
* targetWorkflowId

```json title="Template"
{
  "actionType": "ExecuteIntegrationWorkflow",
  "name": "ExecuteIntegrationWorkflow",
  "next": "Exit",
  "body": "{\"documentType\":\"Skill.Module.BusinessObjects.CommercialClient\"}",
  "targetWorkflowId": "152e8a13-ea4e-469d-be39-f8d4ad0dd919"
},
```

#### Descrição do modelo

* actionType - O tipo de ação é ExecuteIntegrationWorkflow
* name - O nome da ação é personalizado
* next - A ação seguinte a executar
* body - Os dados a disponibilizar na ação ExecuteIntegrationWorkflow
* targetWorkflowId - O Id do workflow que se pretende executar.

### EnqueueBackgroundWork {#enqueuebackgroundwork}

A ação Enqueue permite executar um Workflow com um Payload específico. Esta ação invoca um Workflow e continua; não espera que o
workflow termine.

#### Configuração

Para configurar esta ação, há parâmetros que podem ser definidos:

* targetWorkflowId - O Id do Workflow que se pretende executar
* body(opcional) - Este campo está ao nível da ação e pode ser preenchido com os dados a usar no subWorkflow. O body
  tem de ser JSON.
* sessionId (opcional) - Máximo de 60 caracteres. Quando definido, executa o workflow de forma síncrona. Ou seja, espera que o
  anterior termine antes de iniciar o seguinte.
* ExecuteOnUtc (Opcional) - DateTime (YYYY-MM-ddTHH:mm:ss) Agenda a execução para uma data e hora específicas.
* Wait (Opcional) - TimeSpan (dd:HH:mm:ss) Contagem decrescente até à execução.

```json title="Template"
{
  "actionType": "EnqueueBackgroundWork",
  "name": "RunWorkflow",
  "next": "Exit",
  "targetWorkflowId": "0243dbd0-8c4b-4af1-a8fc-a26ae2ffa3e6",
  "body": "{\"documentType\":\"Skill.Module.BusinessObjects.CommercialClient\"}",
  "sessionId": "MySessionId",
  "executeOnUtc": "2024-09-18T18:30",
  "wait": "00:00:30"
},
```

#### Descrição do modelo

* actionType - O tipo de ação é EnqueueBackgroundWork
* name - O nome da ação é personalizado
* next - A ação seguinte a executar depois de a execução do subWorkflow chegar à sua ação Result
* body - Os dados a disponibilizar na ação ExecuteSubWorkflow
* targetWorkflowId - O Id do workflow que se pretende executar.
* sessionId - O Id da sessão, para que possa executar de forma síncrona.

### ClearContext {#clearcontext}

A ação ClearContext permite remover propriedades criadas no Context que não são usadas e que já não são realmente necessárias.
O utilizador pode limpar todas as propriedades ou selecionar uma lista de propriedades a remover.

#### Configuração

Para configurar esta ação, há parâmetros obrigatórios que têm de ser definidos:

* listValues
* clearAll # opcional

```json title="Template"
{
  "actionType": "ClearContext",
  "name": "ClearContext",
  "listValues": [
    "property",
    "property1"
  ],
  "clearAll": false,
  "next": "Exit"
},
```

#### Descrição do modelo

* actionType - O tipo de ação é ClearContext
* name - O nome da ação é personalizado
* next - A ação seguinte a executar
* listValues - Lista de propriedades a remover. #Opcional
* clearAll - Flag para remover todas as propriedades #Por omissão é false

## Integração e autenticação {#integration--authentication}

Ligue-se a sistemas externos e obtenha os tokens necessários para lhes aceder.

### Rest {#rest}

A ação Rest permite fazer chamadas Rest definindo no parâmetro Method:

* GET
* POST
* PUT
* PATCH
* DELETE

#### Configuração

Para configurar esta ação, os campos disponíveis são:

* actionType - Rest
* Method - GET/POST/PUT/PATCH/DELETE
* bodyMediaType - Json/Raw/UrlEncodedFormData/MultipartFormData/MultipartFormFile/File
* fileName - O ficheiro a enviar. Obrigatório quando bodyMediaType é MultipartFormFile
* url
* body
* requestHeaders - Array de chave-valor - `[{"name": "","value": ""}]`
* bodyFormData
* isApiCall - Por omissão True
* EnsureSuccessStatusCode - Por omissão False
* responseHeaders - Array - `["date","x-api-version"]`

```json title="Template"
{
  "actionType": "Rest",
  "name": "",
  "next": "",
  "Method": "GET/POST/PUT/PATCH/DELETE",
  "bodyMediaType": "Json/Raw/UrlEncodedFormData/MultipartFormData/MultipartFormFile/File",
  "url": "",
  "body": "",
  "isApiCall": true,
  "ensureSuccessStatusCode": false,
  "requestHeaders": [
    {
      "name": "",
      "value": ""
    }
  ],
  "bodyFormData": [],
  "responseHeaders": []
},
```

#### Descrição do modelo

* actionType – O actionType tem de ser Rest nas ações Rest
* name - O nome da ação
* next - A ação que será disparada depois de a ação atual estar concluída
* Method - Deve ser definido de acordo com o método a aplicar
* url - O URL a chamar
* isApiCall - Se estiver definido, acrescenta a Api Authority do tenant ao pedido e adiciona os cabeçalhos de autenticação. Por omissão é `true`
* ensureSuccessStatusCode - Se estiver definido, garante que a resposta tem um Status Code de sucesso (200 - 299). Caso contrário, lança um erro e para a
  execução. Por omissão é `False`
* responseHeaders - Se estiver definido, a resposta traz os valores dos cabeçalhos para as chaves definidas.
* bodyMediaType - Permite gerir os cabeçalhos e o corpo do pedido.
    * Veja nos separadores abaixo os bodyMediaType disponíveis:

<Tabs groupId="rest-actions"
defaultValue="json"
values={[
{label: 'JSON', value: 'json'},
{label: 'Raw', value: 'raw'},
{label: 'Url Encoded Form Data', value: 'urlencodedformdata'},
{label: 'File', value: 'file'}
]
}>


<TabItem value="json">
Ao definir o bodyMediaType como Json, são assumidos automaticamente:

* Body Media Type - "Json"
* Content-Type - Definido por omissão como "application/json"
* Body - O corpo do pedido deve ser definido em formato JSON e com escape

```json title="JSON"
{
  "bodyMediaType": "Json",
  "body": "{\"parameter\":\"value\"}"
}
```

</TabItem>
<TabItem value="raw">
Ao definir o bodyMediaType como Raw:

* Body Media Type - "Raw"
* Content-Type - É obrigatório defini-lo manualmente, passando os requestHeaders
* Request Headers - Use este campo para definir manualmente os cabeçalhos do pedido

```json title="Raw"
{
  "bodyMediaType": "Raw",
  "body": "{\"parameter\":\"value\"}",
  "requestHeaders": [
    {
      "name": "Content-Type",
      "value": "application/json-patch+json"
    },
    {
      "name": "Authorization",
      "value": "Bearer {Token}"
    }
  ]
},
```

</TabItem>
<TabItem value="urlencodedformdata">

Ao definir o bodyMediaType como UrlEncodedFormData:

* Content-Type - Definido por omissão como "application/x-www-form-urlencoded"
* bodyFormData - O corpo do pedido deve ser enviado no parâmetro bodyFormData como um Array de chave -
  valor: `[{"key":"value"}]`

```json title="Url Encoded FormData"
{
  "bodyMediaType": "UrlEncodedFormData",
  "bodyFormData": [
    {
      "key": "grant_type",
      "value": "client_credentials"
    },
    {
      "key": "client_id",
      "value": "<client-id>"
    },
    {
      "key": "client_secret",
      "value": "<client-secret>"
    }
  ]
},
```

</TabItem>
<TabItem value="file">

Ao definir o bodyMediaType como File:

* A ação de ficheiro permite adicionar um StreamContent ao Content
* O conteúdo do ficheiro é enviado como uma sequência de bytes
* Body - O parâmetro body tem de conter o nome do ficheiro a enviar, tal como é devolvido pela ação Download
* Pode combinar a ação Download para obter o conteúdo de um ficheiro a partir de qualquer URL

```json json title="File"
[
  {
    "actionType": "Download",
    "name": "DownloadFile",
    "next": "UploadFile",
    "url": "{{['GetProjectFile']$.Content.Uri}}"
  },
  {
    "actionType": "Rest",
    "name": "UploadFile",
    "next": "Exit",
    "Method": "Post",
    "url": "https://files.example.com/sites/Marketing/_api/UploadFile?name=Summer Campaign 2019",
    "isApiCall": false,
    "body": "{{['DownloadFile']$.Content}}",
    "bodyMediaType": "File",
    "requestHeaders": [
      {
        "name": "Accept",
        "value": "application/json; odata=verbose"
      },
      {
        "name": "Authorization",
        "value": "Bearer {Token}"
      }
    ]
  }
]
```

</TabItem>

</Tabs>

---

### Sftp {#sftp}

Há ações disponíveis para operações relacionadas com SFTP:

* SftpListFiles - Devolve uma lista de ficheiros
* SftpDownload - Descarrega ficheiros
* SftpUpload - Carrega ficheiros
* SftpMoveTo - Move ficheiros entre pastas

#### Configuração

Há configurações que têm de ser aplicadas no automation workflow para que as ações sejam executadas corretamente.

Consulte a descrição do modelo para saber que parâmetros têm de ser enviados em cada ação.

Autentique-se com `ftpPassword` ou com um ficheiro de chave privada em `ftpPrivateKey` (e `ftpPrivateKeyPassword` quando a chave está protegida por palavra-passe). Um dos dois é obrigatório.

```json title="Template"
{
  "actionType": "SftpListFiles",
  "name": "SftpListFiles",
  "next": "Exit",
  "ftpHostIp": "sftp.example.com",
  "ftpUsername": "sftp-user",
  "ftpPassword": "*",
  "ftpPrivateKey": "",
  "ftpPrivateKeyPassword": "",
  "ftpPath": "",
  "ftpToPath": "",
  "filePath": "",
  "fileNameContains": "",
  "fileNameEndsWith": "",
  "fileName": ""
},
```

#### Descrição do modelo

<Tabs groupId="sftp-actions"
defaultValue="sftplistfiles"
values={[
{
label: 'Sftp List Files', value: 'sftplistfiles'},
{label: 'Sftp Download', value: 'sftpdownload'},
{label: 'Sftp Upload', value: 'sftpupload'},
{label: 'Sftp Move To', value: 'sftpmoveto'}
]
}>

<TabItem value="sftplistfiles">

```json title="Sftp List Files"
{
  "actionType": "SftpListFiles",
  "name": "SftpListFiles",
  "next": "Loop",
  "ftpHostIp": "sftp.example.com",
  "ftpUsername": "sftp-user",
  "ftpPassword": "*",
  "ftpPath": "/path",
  "fileNameContains": "",
  "fileNameEndsWith": ""
},
```

* actionType – O tipo de ação tem de ser um dos seguintes: SftpListFiles,
* name - O nome da ação
* next - A ação que será disparada depois de a ação atual estar concluída
* ftpHostIp – O host a que se liga (ex.: endereço IP ou URL)
* ftpUsername – O nome de utilizador usado para ligar ao SFTP
* ftpPassword – A palavra-passe do utilizador usada para ligar ao SFTP
* ftpPath - Usado para identificar o diretório onde o ficheiro deve ser procurado
* fileNameContains – A ação filtra a lista de ficheiros e mostra apenas os ficheiros que contêm o valor deste
  parâmetro
* fileNameEndsWith – A ação filtra a lista de ficheiros e mostra apenas os ficheiros que terminam com o valor deste
  parâmetro

</TabItem>

<TabItem value="sftpdownload">

```json title="Sftp Download"
{
  "actionType": "SftpDownload",
  "name": "SftpDownload",
  "next": "ReadFileData",
  "ftpHostIp": "sftp.example.com",
  "ftpUsername": "sftp-user",
  "ftpPassword": "*",
  "ftpPath": "/path",
  "fileName": "{{['#ImportFile']}}"
},
```

* actionType – O tipo de ação tem de ser um dos seguintes: SftpDownload,
* name - O nome da ação
* next - A ação que será disparada depois de a ação atual estar concluída
* ftpHostIp – O host a que se liga (ex.: endereço IP ou URL)
* ftpUsername – O nome de utilizador usado para ligar ao SFTP
* ftpPassword – A palavra-passe do utilizador usada para ligar ao SFTP
* ftpPath - Usado para identificar em que diretório está o ficheiro
* fileName - O nome do ficheiro que será descarregado

</TabItem>

<TabItem value="sftpupload">

```json title="Sftp Upload"
{
  "actionType": "SftpUpload",
  "name": "SftpUpload",
  "next": "Exit",
  "ftpHostIp": "sftp.example.com",
  "ftpUsername": "sftp-user",
  "ftpPassword": "*",
  "ftpPath": "/path",
  "filePath": "{{['DownloadFile']$.Content}}",
  "fileName": "NewFilename.csv"
},
```

* actionType – O tipo de ação tem de ser um dos seguintes: SftpUpload
* name - O nome da ação
* next - A ação que será disparada depois de a ação atual estar concluída
* ftpHostIp – O host a que se liga (ex.: endereço IP ou URL)
* ftpUsername – O nome de utilizador usado para ligar ao SFTP
* ftpPassword – A palavra-passe do utilizador usada para ligar ao SFTP
* ftpPath - Usado para identificar o diretório onde o ficheiro deve ser colocado
* filePath

* Usado para identificar o caminho completo do ficheiro caso esteja numa pasta temporária (resultado da ação Download)
* O valor tem de conter o caminho completo, incluindo o nome do ficheiro e a extensão
    * por exemplo, "C:\Folder\test.png"
    * fileName - O nome que o ficheiro terá quando for carregado para o SFTP, incluindo a extensão

</TabItem>

<TabItem value="sftpmoveto">

```json title="Sftp Move To"
{
  "actionType": "SftpMoveTo",
  "name": "MoveSftpFileSuccess",
  "next": "Exit",
  "ftpHostIp": "sftp.example.com",
  "ftpUsername": "sftp-user",
  "ftpPassword": "*",
  "ftpPath": "/path",
  "ftpToPath": "/toPath",
  "fileName": "{{['#ImportFile']}}"
},
```

* actionType – O tipo de ação tem de ser um dos seguintes: SftpMoveTo
* name - O nome da ação
* next - A ação que será disparada depois de a ação atual estar concluída
* ftpHostIp – O host a que se liga (ex.: endereço IP ou URL)
* ftpUsername – O nome de utilizador usado para ligar ao SFTP
* ftpPassword – A palavra-passe do utilizador usada para ligar ao SFTP
* ftpPath - Usado para identificar o diretório de origem
* ftpToPath - Usado para identificar o diretório de destino onde o ficheiro deve ser colocado
* fileName- O nome do ficheiro que será movido entre caminhos

</TabItem>

</Tabs>

---

### OAuth2Authentication {#oauth2authentication}

Cria uma autenticação OAuth2 baseada no Authorization Code Flow (definido
em [OAuth 2.0 RFC 6749, secção 4.1](https://tools.ietf.org/html/rfc6749#section-4.1))

<i> Como as aplicações web normais são aplicações do lado do servidor, cujo código-fonte não está exposto publicamente, podem usar o Authorization Code Flow,
que troca um Authorization Code por um token. A sua aplicação tem de ser do lado do servidor porque, durante esta troca, tem também de enviar o Client Secret da aplicação,
que tem de ser sempre mantido em segurança, e terá de o guardar no seu cliente. </i>

#### Configuração

Para configurar esta ação, há um parâmetro obrigatório que tem de ser definido:

* oauthClientId - Client Id
* oauthClientSecret - Palavra-passe do cliente
* oauthBaseUrl - Url do servidor de autorização
* oauthScope - Filtro da aplicação para limitar o acesso
* oauthCallbackUrl - Endereço de retorno definido pelo fornecedor em Authorized redirect URIs
* oauthUseStateVerification - Se estiver definido, ativa a verificação de ataques CSRF - Por omissão é `False`

```json title="Template"
{
  "actionType": "OAuth2Authentication",
  "name": "GetToken",
  "next": "Exit",
  "oauthClientId": "MyClientId",
  "oauthClientSecret": "MyClientSecret",
  "oauthBaseUrl": "https://auth.example.com/oauth",
  "oauthScope": "commercial",
  "oauthCallbackUrl": "https://app.example.com/oauth/callback",
  "oauthUseStateVerification": true
},
```

#### Descrição do modelo

* actionType - O tipo de ação é OAuth2Authentication
* name - O nome da ação é personalizado
* next - A ação seguinte a executar depois de a execução do subWorkflow chegar à sua ação Result
* oauthClientId - Client Id
* oauthClientSecret - Client Secret
* oauthBaseUrl - Url base do servidor de autenticação
* oauthScope - Scope de autenticação
* oauthCallbackUrl - Url de retorno
* oauthUseStateVerification - Verificação de ataques CSRF

#### Utilização

O resultado é a resposta com o token devolvida pelo servidor de autorização:

```json title="Example Result"
{
  "access_token": "<access-token>",
  "expires_in": 14400,
  "refresh_token": "<refresh-token>",
  "token_type": "Bearer"
}
```

### AzureAdAuthentication {#azureadauthentication}

A ação AzureAdAuthentication permite obter um token de autenticação do Azure Active Directory
para um Resource especificado, usando credenciais.

#### Configuração

As permissões do Azure Active Directory atribuídas ao token são definidas na aplicação do Azure Active Directory.

Há configurações que têm de ser aplicadas no automation workflow para que as ações sejam executadas corretamente.

Consulte a descrição do modelo para saber que parâmetros têm de ser enviados em cada ação.

```json title="Template"
{
  "actionType": "AzureAdAuthentication",
  "name": "GetAzureAdToken",
  "next": "Exit",
  "tenantId": "s*******-3***-4***-a***-8***********",
  "clientId": "a*******-l***-5***-c***-1***********",
  "clientSecret": "*",
  "resource": "https://graph.microsoft.com"
},
```

#### Descrição do modelo

* actionType – O tipo de ação é AzureAdAuthentication
* name - O nome da ação
* next - A ação que será disparada depois de a ação atual estar concluída
* tenantId - Tenant Id do Microsoft Active Directory
* clientId - Id do App Registration da Microsoft no Azure AD
* clientSecret - Secret do App Registration da Microsoft
* resource - O scope da autorização. Por omissão é o Microsoft Graph

### AzureAdCertificateAuthentication {#azureadcertificateauthentication}

A ação AzureAdCertificateAuthentication permite obter um token de autenticação do Azure Active Directory
para um Resource especificado, usando um certificado.

#### Configuração

As permissões do Azure Active Directory atribuídas ao token são definidas na aplicação do Azure Active Directory.

Há configurações que têm de ser aplicadas no automation workflow para que as ações sejam executadas corretamente.

Consulte a descrição do modelo para saber que parâmetros têm de ser enviados em cada ação.

```json title="Template"
{
  "actionType": "AzureAdCertificateAuthentication",
  "name": "GetAzureAdToken",
  "next": "Exit",
  "tenantId": "s*******-3***-4***-a***-8***********",
  "clientId": "3*******-1***-4***-8***-e***********",
  "certificatePfx": "file.pfx",
  "certificatePfxPassword": "*",
  "resource": "https://graph.microsoft.com"
},
```

#### Descrição do modelo

* actionType – O tipo de ação é AzureAdCertificateAuthentication
* name - O nome da ação
* next - A ação que será disparada depois de a ação atual estar concluída
* tenantId - Tenant Id do Microsoft Active Directory
* clientId - Id do App Registration da Microsoft no Azure AD
* certificatePfx - nome do certificado pfx a usar.
* certificatePfxPassword - palavra-passe do certificado pfx.
* resource - O scope da autorização. Por omissão é o Microsoft Graph

## Dados e mapeamento {#data--mapping}

Reformate, valide, consulte e guarde dados à medida que passam entre ações.

### Map {#map}

A ação Map permite mapear o resultado de ações anteriores para uma lista de propriedades chave/valor.

#### Configuração

Para isso, é obrigatório preencher um parâmetro:

* values - Os valores mapeados ficam disponíveis no resultado da ação Map (Content)

```json title="Template"
{
  "actionType": "Map",
  "name": "Map",
  "next": "Exit",
  "values": {
    "SubJobs": "{{['GetCompanies']$.Content[:1].SubJobs | ToJson}}",
    "Tasks": "{{['GetCompanies']$.Content[:1].Tasks | ToJson}}"
  }
},
```

### MapFromObject {#mapfromobject}

MapfromObject permite mapear nomes de formulário para propriedades. Ao passar um objeto modelo com os
valores mapeados a partir do body, é gerado um novo objeto json semelhante a data, mas com os valores
mapeados por nome a partir do body.

#### Configuração

Para configurar esta ação, há alguns parâmetros obrigatórios que têm de ser definidos:

* Data - Modelo de dados com os nomes das propriedades do body como valores.
* Body - O body com o conteúdo.

```json title="Template"
{
  "actionType": "MapFromObject",
  "name": "MapFromObject",
  "next": "Exit",
  "data": "{\"name\":\"firstName\",\"years\":\"age\"}",
  "body": "{\"firstName\":\"John\",\"lastName\":\"Doe\",\"age\":\"30\"}"
},
```

#### Descrição do modelo

* actionType - O tipo de ação é MapFromObject
* name - O nome da ação é personalizado
* next - A ação seguinte a executar depois de a execução do subWorkflow chegar à sua ação Result
* data - Os dados do modelo a partir dos quais mapear o nome da propriedade
* body - O payload do body com os dados a obter

#### Utilização

O resultado fica no formato de Data, com os valores substituídos a partir do Body:

```json title="Example"
{
  "name": "John",
  "years": "30"
}
```

### Merge {#merge}

A ação Merge permite juntar um resultado Json de uma ação anterior a uma lista de propriedades chave/valor. Esta ação permite atualizar propriedades
do Json Body.

#### Configuração

Para isso, é obrigatório preencher um parâmetro:

* Payload - Um Json Body
* values - Os valores mapeados ficam disponíveis no resultado da ação Merge (Content)

```json title="Template"
{
  "actionType": "Merge",
  "name": "Merge",
  "next": "Exit",
  "payload": "{\"User\": \"string\",\"DocumentType\": \"string\", \"DocumentOid\": \"string\", \"AssignmentType\": \"string\", \"Workload\": 0,  \"Priority\": 0}",
  "values": {
    "DocumentType": "{{['GetDocumentTypes']$.Content[:1].DocumentType | ToJson}}",
    "AssignmentType": "{{['GetAssignments']$.Content[:1].AssignmentType | ToJson}}"
  }
},
```

### XmlMap {#xmlmap}

A ação XmlMap permite interpretar uma string XML para uma lista de propriedades chave/valor usando XPath.

#### Configuração

Para configurar esta ação, há alguns parâmetros obrigatórios que têm de ser definidos:

* xmlData - Uma string Xml que representa um documento Xml
* Values - Os valores mapeados ficam disponíveis no resultado da ação Map (Content)

```json title="Template"
{
  "actionType": "XmlMap",
  "name": "XmlMap",
  "next": "Exit",
  "xmlData": "",
  "namespaces": {
    "cac": "urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2",
    "cbc": "urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2",
    "ubl": "urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"
  },
  "values": {
    "Id": "/cbc:ID",
    "AccountingSupplierName": "/cac:AccountingSupplierParty/cac:Party/cac:PartyName/cbc:Name",
    "StreetName": "/cac:AccountingSupplierParty/cac:Party/cac:PostalAddress/cbc:StreetName",
    "PostalCode": "/cac:AccountingCustomerParty/cac:Party/cac:PostalAddress/cbc:PostalZone",
    "Name": "/sender/name",
    "VatNumber": "/sender/id",
    "Address": "/sender/addressInformation/address",
    "City": "/sender/addressInformation/city"
  }
},
```

#### Descrição do modelo

* actionType - O tipo de ação é XmlMap
* name - O nome da ação é personalizado
* next - A ação seguinte a executar depois de a execução do subWorkflow chegar à sua ação Result
* namespaces - Namespaces Xml usados no documento Xml
* xmlData - Uma string Xml que representa um documento Xml
* Values - Os valores mapeados ficam disponíveis no resultado da ação Map (Content)

### ConvertFromJsonDataTable {#convertfromjsondatatable}

Permite converter JSON entre formatos. Converte do formato "DataTable" para o formato padrão.

#### Configuração

Para configurar esta ação, há um parâmetro obrigatório que tem de ser definido:

* columns - Array com a definição das colunas `[{"name":"Tenant","type":"string"},{"name":"Timestamp","type":"datetime"}]`
* rows - Array com os valores das linhas `[["SkillsWorkflow","2023-05-02T00:00:00Z"]]`

```json title="Template"
{
  "actionType": "ConvertFromJsonDataTable",
  "name": "ConvertFromJsonDatatable",
  "next": "Exit",
  "columns": "{{['GetAppInsightsData'].Content.tables[0].columns}}",
  "rows": "{{['GetAppInsightsData'].Content.tables[0].rows}}"
},
```

#### Descrição do modelo

* actionType - O tipo de ação é ConvertFromJsonDataTable
* name - O nome da ação é personalizado
* next - A ação seguinte a executar depois de a execução do subWorkflow chegar à sua ação Result
* columns - Array com a definição das colunas
* rows - Array com os valores das linhas

#### Utilização

```json title="Column Definition Available Types"
[
  "bool",
  "datetime",
  "dynamic",
  "guid",
  "int",
  "long",
  "real",
  "string",
  "decimal"
]

```

O JSON original:

```json title="DataTable Json"
{
  "tables": [
    {
      "name": "PrimaryResult",
      "columns": [
        {
          "name": "Timestamp",
          "type": "datetime"
        },
        {
          "name": "Id",
          "type": "string"
        },
        {
          "name": "Tenant",
          "type": "string"
        },
        {
          "name": "WorkspaceId",
          "type": "string"
        },
        {
          "name": "Count",
          "type": "long"
        }
      ],
      "rows": [
        [
          "2023-05-02T00:00:00Z",
          "2023-05-02_Zas_1fabe874-e561-4b9e-86a5-4183234e0af6",
          "Test",
          "1fabe874-e561-4b9e-86a5-4183234e0af6",
          9
        ]
      ]
    }
  ]
}
```

O resultado é o JSON transformado:

```json title="Standard Json"
[
  {
    "Timestamp": "2023-05-02T00:00:00+00:00",
    "Id": "2023-05-02_Zas_1fabe874-e561-4b9e-86a5-4183234e0af6",
    "Tenant": "Test",
    "WorkspaceId": "1fabe874-e561-4b9e-86a5-4183234e0af6",
    "Count": 9
  }
]
```

### JsonValidation {#jsonvalidation}

Valida os campos obrigatórios num payload json específico. Uma lista de propriedades é verificada quanto a valores em falta, null ou vazios.
Nesse caso, a ação devolve uma lista de erros e sai por ExitOnError.

#### Configuração

Para configurar esta ação, há parâmetros obrigatórios que têm de ser definidos:

* payload
* requiredProperties
* next
* nextOnError

```json title="Template"
{
  "actionType": "ValidateJson",
  "name": "ValidateJson",
  "payload": "{{['Payload']}}",
  "requiredProperties": [
    "name",
    "company"
  ],
  "next": "Exit",
  "nextOnError": "ExitOnError"
},
```

#### Descrição do modelo

* actionType - O tipo de ação é ValidateJson
* payload - payload json a verificar
* requiredProperties - Lista de nomes de propriedades a verificar
* next - ação seguinte caso tudo esteja verificado
* nextOnError - Ação seguinte se alguma das propriedades obrigatórias estiver em falta ou for null

### SetParameter {#setparameter}

SetParameter cria no contexto um parâmetro com o valor como resultado (variável).
Um parâmetro definido no workflow principal também pode ser lido pelos seus subworkflows.

#### Configuração

```json title="Template"
{
  "actionType": "SetParameter",
  "name": "MyParameter",
  "next": "Exit",
  "parameterName": "MyParameter",
  "value": "{{['#HttpRequest'].Host}}"
},
```

#### Descrição do modelo

* actionType - O tipo de ação é SetParameter
* name - O nome da ação é personalizado
* next - A ação seguinte a executar depois de a execução do subWorkflow chegar à sua ação Result
* parameterName - O nome do parâmetro.
* value - Valor do parâmetro.

#### Utilização

O parâmetro pode ser usado chamando o parâmetro de contexto pelo nome: `{{['MyParameter']}}`

### ConfigurationKeys {#configurationkeys}

ConfigurationKeys permite obter uma Configuration Key do Skills Workflow e guardar o valor como parâmetro.

#### Configuração

Para configurar esta ação, há um parâmetro obrigatório que tem de ser definido:

* value - Nome da chave da configuration key

```json title="Template"
{
  "actionType": "ConfigurationKeys",
  "name": "GetConfigurationKeys",
  "next": "Exit",
  "value": "MyServerConfiguration"
},
```

#### Descrição do modelo

* actionType - O tipo de ação é ConfigurationKeys
* name - O nome da ação é personalizado
* next - A ação seguinte a executar depois de a execução do subWorkflow chegar à sua ação Result
* value - Nome da chave da configuration key

#### Utilização

O resultado é o parâmetro com o valor das configuration Keys:

```json title="Template"
{
  "TenantId": "d*******-3***-4***-a***-8***********",
  "ClientId": "3*******-1***-4***-8***-e***********",
  "ClientSecret": "y*******.f****~5*******.6**.n*****",
  "apiUrl": "h****://g*****.c**/S*************/M**********.g**"
},
```

### AnalyticsNamedQuery {#analyticsnamedquery}

A ação AnalyticsNamedQuery permite executar uma Named Query no Analytics Service.

#### Configuração

Para configurar esta ação, há parâmetros obrigatórios que têm de ser definidos:

* body
* NamedQuery

```json title="Template"
{
  "actionType": "AnalyticsNamedQuery",
  "name": "AnalyticsNamedQuery",
  "next": "Exit",
  "body": "{\"documentType\":\"Skill.Module.BusinessObjects.CommercialClient\"}",
  "namedQuery": "Example - Named Query"
},
```

#### Descrição do modelo

* actionType - O tipo de ação é AnalyticsNamedQuery
* name - O nome da ação é personalizado
* next - A ação seguinte a executar
* body - Os parâmetros da query a disponibilizar
* NamedQuery - O nome da query.

## Ficheiros e documentos {#files--documents}

Mova ficheiros e produza documentos estruturados a partir dos dados do workflow.

### Download {#download}

A ação Download permite descarregar o conteúdo de um ficheiro a partir de um URL específico.

#### Configurações

Para isso, é obrigatório preencher um parâmetro:

* url - O URL de onde descarregar o ficheiro

```json title="Template"
{
  "actionType": "Download",
  "name": "DownloadFile",
  "next": "UploadFile",
  "url": "{{['GetProjectFile']$.Content.Uri}}"
},
```

#### Descrição do modelo

* actionType – O tipo de ação é Download
* name - O nome da ação
* next - A ação que será disparada depois de a ação atual estar concluída
* url - O URL de onde descarregar o ficheiro

### Csv {#csv}

A ação CreateCsv permite exportar dados como um ficheiro CSV.

Para isso, é obrigatório preencher 2 parâmetros:

* Data
* DataColumns

#### Configuração

Para configurar esta ação, há parâmetros que podem ser definidos:

* Data
  Este campo deve ser preenchido com um array de dados
  O campo "Data" vem normalmente do resultado da ação anterior

    * isto é, o Automation Workflow tem uma ação para obter os dados a partir de Execute Global Query

* DataColumns
  Este campo deve conter uma lista de cabeçalhos a considerar da ação que tem os dados
  Este campo funciona como filtro para selecionar que colunas devem ser preenchidas no ficheiro .CSV
* Delimiter
  O delimitador usado para separar data e dataColumns
* HasHeaderRecord
  Campo true/false para fazer aparecer o cabeçalho na primeira linha ao exportar o .CSV
* Quote
  Se necessário, pode definir o carácter de quote a usar para separar os valores das colunas

```json title="Template"
[
  {
    "actionType": "Start",
    "name": "Starting",
    "next": "GetExpenseFileData"
  },
  {
    "actionType": "Rest",
    "name": "GetExpenseFileData",
    "next": "CreateCsv",
    "Method": "POST",
    "url": "/api/analytics/globalQuery/Expense - Export/execute",
    "isApiCall": true,
    "body": "{}",
    "bodyMediaType": "Json"
  },
  {
    "actionType": "CreateCsv",
    "name": "CreateCsv",
    "next": "SendExpenseFile",
    "hasHeaderRecord": false,
    "delimiter": ",",
    "quote": "\"",
    "data": "{{['GetExpenseFileData'].Content.Data}}",
    "dataColumns": [
      "CompanyCode",
      "SentDate",
      "SentTime",
      "ExpenseSheetEmission",
      "Employee",
      "CostCenter",
      "CPF",
      "TotalValue",
      "TotalCashAdvance",
      "Filial",
      "Number",
      "ExpenseDate",
      "Client",
      "Job",
      "Motive",
      "ValueWithVat",
      "EncryptedString"
    ]
  },
  {
    "actionType": "Rest",
    "name": "SendExpenseFile",
    "next": "Exit",
    "Method": "Post",
    "url": "https://soap.example.com/WS_DataTransfer.asmx?wsdl",
    "isApiCall": false,
    "body": "<soap:Envelope xmlns:soap=\"http://www.w3.org/2003/05/soap-envelope\" xmlns:tem=\"https://tempuri.org/\"><soap:Header/><soap:Body><tem:CreateNewTicket><!--Optional:--><tem:Params> {\"IdCompania\":\"4\", \"IDCategora\":\"6\", \"IDSubcategoria\":\"143\",\"Descripcion\":\"Skills Workflow test3\", \"solicitanteEmail\":\"user@example.com\"}</tem:Params><!--Optional:--><tem:adjuntos>[{\"nombre\":\"teste.xlsx\", \"contenido\":\"{{['CreateCsv']$|ToBase64}}\"}]</tem:adjuntos></tem:CreateNewTicket></soap:Body></soap:Envelope>",
    "bodyMediaType": "Raw",
    "requestHeaders": [
      {
        "name": "Content-Type",
        "value": "text/xml"
      }
    ]
  },
  {
    "actionType": "Result",
    "name": "Exit",
    "httpResponse": {
      "statusCode": 200,
      "headers": {},
      "body": "{{['SendExpenseFile']}}"
    }
  }
]
```

#### Descrição do modelo

* actionType - O tipo de ação é CreateCsv
* name - O nome da ação é personalizado
* next - A ação seguinte
* hasHeaderRecord - O campo que indica se os cabeçalhos devem ser incluídos na exportação
* data - Os dados em JSON a considerar para exportação
* dataColumns - As colunas que devem ser exportadas
* delimiter - O delimitador das colunas, por exemplo "," , "\t" , ";", etc
* quote - O valor da coluna fica entre o carácter definido em quote, por exemplo "\"" para que os valores das colunas fiquem
  entre "

---

### CSVMap {#csvmap}

A ação CSVMap converte dados CSV (Comma-Separated Values) num array JSON. É útil quando APIs externas devolvem respostas como ficheiros ou strings CSV que têm de ser processados como objetos JSON.

#### Configuração

Para configurar esta ação, é necessário definir os seguintes parâmetros:

* **data** - O conteúdo da string CSV a interpretar (pode usar interpolação, por exemplo `{{['csvResponse']}}`)
* **namesInFirstRow** - Booleano que indica se a primeira linha contém os cabeçalhos das colunas. Se for false, as colunas recebem automaticamente os nomes Field1, Field2, etc.
* **delimiter** (opcional) - O carácter delimitador. Por omissão é a vírgula (,)
* **selectColumns** (opcional) - Array de nomes de colunas a incluir no resultado. Ignorado quando namesInFirstRow é false
* **next** - A ação seguinte a executar depois de concluída a interpretação do CSV
* **ignoreSaveToContext** (opcional) - Se for true, o resultado não é guardado no contexto

```json title="Template"
{
  "actionType": "CsvMap",
  "name": "MapCSV",
  "next": "Exit",
  "data": "{{['CSVData']}}",
  "delimiter": ";",
  "namesInFirstRow": true,
  "selectColumns": [
    "Nome do funcionário",
    "ID do funcionário",
    "Entrada 1",
    "Saída 1"
  ]
}
```

#### Descrição do modelo

* **actionType** - O tipo de ação é CsvMap
* **name** - O nome da ação é personalizado
* **next** - A ação seguinte a executar depois de concluída a interpretação do CSV
* **data** - O conteúdo da string CSV a interpretar (pode referenciar resultados de ações anteriores)
* **namesInFirstRow** - Booleano. Por omissão é false. Se for true, a primeira linha contém os cabeçalhos das colunas. Se for false, as colunas recebem automaticamente os nomes Field1, Field2, etc.
* **delimiter** - Opcional. O carácter delimitador para separar valores (por omissão: ","). Outros delimitadores comuns: "\t" (tabulação), ";" (ponto e vírgula)
* **selectColumns** - Opcional. Array de nomes de colunas a filtrar e incluir no resultado (disponível apenas quando namesInFirstRow é true). A correspondência não distingue maiúsculas de minúsculas
* **ignoreSaveToContext** - Opcional. Se for true, o resultado não é guardado no contexto

#### Formato do resultado

A ação CSVMap converte linhas CSV num array JSON de objetos.

##### Com cabeçalhos (namesInFirstRow: true)

Dados CSV de entrada:

```csv
Name,Age,City
John,30,NewYork
Jane,25,London
```

Resultado:

```json title="Output"
[
  {"Name":"John","Age":"30","City":"NewYork"},
  {"Name":"Jane","Age":"25","City":"London"}
]
```

##### Sem cabeçalhos (namesInFirstRow: false)

Quando não há cabeçalhos, as colunas recebem automaticamente os nomes Field1, Field2, Field3, etc.

Dados CSV de entrada:

```csv
John,30,NewYork
Jane,25,London
```

Resultado:

```json title="Output"
[
  {"Field1":"John","Field2":"30","Field3":"NewYork"},
  {"Field1":"Jane","Field2":"25","Field3":"London"}
]
```

#### Exemplos de utilização

##### Exemplo 1: Linha de cabeçalho com seleção de colunas

Dados CSV de entrada (delimitados por ponto e vírgula):

```csv
Nome do funcionário;ID do funcionário;Departamento;Entrada 1;Saída 1;Entrada 2;Saída 2
John Doe;12345;Engineering;09:00;12:00;13:00;18:00
Jane Smith;67890;Marketing;08:30;12:30;13:30;17:30
```

Configuração:

```json title="Example"
{
  "actionType": "CsvMap",
  "name": "ParseTimesheet",
  "next": "ProcessData",
  "data": "{{['DownloadFile']}}",
  "delimiter": ";",
  "namesInFirstRow": true,
  "selectColumns": [
    "Nome do funcionário",
    "ID do funcionário",
    "Entrada 1",
    "Saída 1"
  ]
}
```

Resultado (acedido através de `{{['ParseTimesheet']$.Content}}`):

```json title="Output"
[
  {
    "Nome do funcionário": "John Doe",
    "ID do funcionário": "12345",
    "Entrada 1": "09:00",
    "Saída 1": "12:00"
  },
  {
    "Nome do funcionário": "Jane Smith",
    "ID do funcionário": "67890",
    "Entrada 1": "08:30",
    "Saída 1": "12:30"
  }
]
```

##### Exemplo 2: Linha de cabeçalho com todas as colunas

Se `selectColumns` não for especificado, são incluídas todas as colunas:

```json title="Example"
{
  "actionType": "CsvMap",
  "name": "ParseAllColumns",
  "next": "ProcessData",
  "data": "Name,Email,Department\nJohn Doe,john@example.com,Engineering\nJane Smith,jane@example.com,Marketing",
  "namesInFirstRow": true,
  "delimiter": ","
}
```

Resultado:

```json title="Output"
[
  {
    "Name": "John Doe",
    "Email": "john@example.com",
    "Department": "Engineering"
  },
  {
    "Name": "Jane Smith",
    "Email": "jane@example.com",
    "Department": "Marketing"
  }
]
```

##### Exemplo 3: Sem linha de cabeçalho (nomes automáticos)

Quando os dados CSV não têm cabeçalhos, os nomes das colunas são gerados automaticamente como Field1, Field2, Field3, etc.

Dados CSV de entrada:

```csv
John Doe,john@example.com,Engineering
Jane Smith,jane@example.com,Marketing
```

Configuração:

```json title="Example"
{
  "actionType": "CsvMap",
  "name": "ParseNoHeaders",
  "next": "ProcessData",
  "data": "{{['CSVData']}}",
  "namesInFirstRow": false,
  "delimiter": ","
}
```

Resultado (colunas com nomes automáticos):

```json title="Output"
[
  {
    "Field1": "John Doe",
    "Field2": "john@example.com",
    "Field3": "Engineering"
  },
  {
    "Field1": "Jane Smith",
    "Field2": "jane@example.com",
    "Field3": "Marketing"
  }
]
```


#### Registo em log

A ação regista em log:
* O número de registos em processamento
* As colunas selecionadas (quando é aplicado o filtro de colunas)
* Os nomes de colunas gerados automaticamente (quando não há cabeçalhos)

---

### CreatePdfFromDocument {#createpdffromdocument}

A ação CreatePdfFromDocument permite descarregar um pdf de um documento existente usando um layout já existente

#### Configuração

Para isso, é obrigatório preencher um parâmetro:

* documentType - O tipo do documento a partir do qual criar o Pdf
* documentId - O id do documento
* layoutId - O Id do layout a usar para criar o Pdf

```json title="Template"
{
  "actionType": "CreatePdfFromDocument",
  "name": "GetPdfFromDocument",
  "next": "SendEmail",
  "documentType": "Expense",
  "documentId": "8b0412b4-37bc-47c9-9269-fa570f1f1f60",
  "layoutId": "20"
},
```

#### Descrição do modelo

* actionType – O tipo de ação é CreatePdfFromDocument
* name - O nome da ação
* next - A ação que será disparada depois de a ação atual estar concluída
* documentType - Tipo de documento. ex.: "Expense", "Project", "Deliverable"
* documentId - O Id do documento pretendido
* layoutId - O id do layout usado para criar o pdf

## Listas {#lists}

Crie e atualize listas guardadas no contexto do workflow.

### CreateList {#createlist}

A ação CreateList permite criar uma lista (Array) de valores guardada como parâmetro no contexto.
Uma lista criada no workflow principal também pode ser lida pelos seus subworkflows.

#### Configuração

Para configurar esta ação, há alguns parâmetros obrigatórios que têm de ser definidos:

* listName - O nome da lista.
* listValues - Opcional. Os valores a guardar na lista. Sem ele, é criada uma lista vazia.

Parâmetros opcionais:

* distinct - Definido como 'true', a lista só guarda valores distintos (remove duplicados).
* ignoreEmpty - Definido como 'true', a lista só guarda valores não vazios.

```json title="Template"
{
  "actionType": "CreateList",
  "name": "CreateList",
  "next": "UpdateList",
  "listName": "MyList",
  "listValues": [
    "{{['#HttpRequest'].Host}}",
    "{{['#HttpRequest'].Body}}",
    "",
    "b",
    "b",
    "c"
  ],
  "distinct": true,
  "ignoreEmpty": true
},
```

#### Descrição do modelo

* actionType - O tipo de ação é CreateList
* name - O nome da ação é personalizado
* next - A ação seguinte a executar depois de a execução do subWorkflow chegar à sua ação Result

#### Utilização

A lista pode ser usada chamando o parâmetro de contexto pelo nome: `{{['MyList']}}`

### AddToList {#addtolist}

A ação AddToList permite atualizar uma lista (Array) de valores existente, guardada como parâmetro no contexto, acrescentando novos valores no fim.

#### Configuração

```json title="Template"
{
  "actionType": "AddToList",
  "name": "UpdateList",
  "next": "RemoveFromList",
  "listName": "MyList",
  "listValues": [
    "{{['#HttpRequest'].Method}}",
    "",
    "e",
    "e"
  ],
  "distinct": true,
  "ignoreEmpty": true
},
```

#### Descrição do modelo

* actionType - O tipo de ação é AddToList.
* name - O nome da ação é personalizado.
* next - A ação seguinte a executar depois de a execução do subWorkflow chegar à sua ação Result.
* listName - O nome da lista.
* listValues - Valores mapeados para o resultado da lista.
* distinct - parâmetro opcional para remover duplicados.
* ignoreEmpty - parâmetro opcional para remover valores vazios.

### RemoveFromList {#removefromlist}

A ação RemoveFromList permite remover valores de uma lista (Array) de valores existente, guardada como parâmetro no contexto.

#### Configuração

```json title="Template"
{
  "actionType": "RemoveFromList",
  "name": "RemoveFromList",
  "next": "Exit",
  "listName": "MyList",
  "removeValues": [
    "{{['#HttpRequest'].Method}}",
    "b",
    "e"
  ]
},
```

#### Descrição do modelo

* actionType - O tipo de ação é RemoveFromList.
* name - O nome da ação é personalizado.
* next - A ação seguinte a executar depois de a execução do subWorkflow chegar à sua ação Result.
* listName - O nome da lista.
* removeValues - Valores a remover do resultado da lista.

## Mensagens e modelos {#messaging--templates}

Chegue às pessoas e gere conteúdo a partir de modelos.

### E-mail {#e-mail}

A ação Email permite enviar e-mails.

#### Configurações

Para isso, é obrigatório preencher alguns parâmetros:

* body - O corpo do e-mail
* subject - O assunto do email
* fromDisplayName - O nome de apresentação que aparece no remetente
* toAddress - O endereço de email para o qual o email deve ser enviado

```json title="Template"
{
  "actionType": "Email",
  "name": "SendEmail",
  "next": "Exit",
  "body": "This body can also be HTML.",
  "subject": "This is the e-mail subject",
  "fromDisplayName": "Notification | Skills Workflow",
  "toAddress": "user@example.com",
  "attachments": [
    "document.pdf"
  ]
},
```

#### Descrição do modelo

* actionType – O tipo de ação é Email
* name - O nome da ação
* next - A ação que será disparada depois de a ação atual estar concluída
* body - O corpo a enviar no corpo do e-mail. Também suporta HTML
* subject - O assunto do email
* fromDisplayName - O nome de apresentação que aparece no remetente
* toAddress - O endereço de email para o qual o email deve ser enviado
* attachments - Opcional. Nomes dos ficheiros a anexar ao email
* attachmentList - Opcional. Um array JSON com os nomes dos ficheiros a anexar, por exemplo o resultado de uma ação anterior

---

### ApplyTemplate {#applytemplate}

A ação `ApplyTemplate` gera texto ou HTML dinâmico usando a [linguagem de templates Liquid](https://shopify.github.io/liquid/).

A ação recebe:

- **body** – O template Liquid a gerar.
- **data** – Um objeto JSON que contém os valores disponíveis para o template Liquid. As expressões como `{{['ActionName']}}` são resolvidas aqui antes de gerar o resultado.

O Liquid suporta:

- **Objetos** para apresentar valores: `{{ variable }}`
- **Tags** para condições e ciclos: `{% if %}`, `{% for %}`
- **Filtros** para transformar valores: `{{ value | upcase }}`

#### Configuração

```json
{
  "actionType": "ApplyTemplate",
  "name": "BuildDocumentTypeMessage",
  "next": "Exit",
  "body": "<p>Document Type: {{ documentType }}</p>",
  "data": "{\"documentType\":\"Skill.Module.BusinessObjects.CommercialClient\"}"
}
```

O resultado gerado é:

```html
<p>Document Type: Skill.Module.BusinessObjects.CommercialClient</p>
```

#### Conteúdo condicional

Use as tags Liquid para gerar conteúdo de forma condicional.

```json
{
  "actionType": "ApplyTemplate",
  "name": "BuildStatusMessage",
  "next": "Exit",
  "body": "{% if approved %}<p>{{ documentName }} was approved.</p>{% else %}<p>{{ documentName }} is awaiting approval.</p>{% endif %}",
  "data": "{\"documentName\":\"Campaign Brief\",\"approved\":true}"
}
```

#### Iterar sobre arrays

Use a tag `for` para iterar sobre arrays.

```json
{
  "actionType": "ApplyTemplate",
  "name": "BuildUserList",
  "next": "Exit",
  "body": "<ul>{% for user in users %}<li>{{ user.name }}</li>{% endfor %}</ul>",
  "data": "{\"users\":[{\"name\":\"Adam\"},{\"name\":\"Maria\"}]}"
}
```

O resultado gerado é:

```html
<ul>
  <li>Adam</li>
  <li>Maria</li>
</ul>
```

#### Usar filtros

Os filtros transformam os valores antes de serem apresentados.

```liquid
{{ documentName | upcase }}
{{ userName | default: "Unknown user" }}
{{ description | escape }}
```

Os filtros podem ser encadeados:

```liquid
{{ userName | capitalize | prepend: "Hello " }}
```

#### Parâmetros

| Parâmetro | Descrição |
|-----------|-------------|
| `actionType` | Tem de ser `ApplyTemplate`. |
| `name` | Nome único da ação. |
| `next` | Ação seguinte a executar. |
| `body` | O template Liquid a gerar. |
| `data` | Objeto JSON cujas propriedades ficam disponíveis dentro do template Liquid. |

> **Nota:** Como `body` e `data` são strings JSON dentro da definição da automação, lembre-se de aplicar o escape às aspas (`\"`) onde for necessário.
