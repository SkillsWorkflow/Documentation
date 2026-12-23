---
id: actions
title: Actions
description: "Esta seção descreve os tipos de ação disponíveis em um Automation Workflow."
sidebar_label: Actions
sidebar_position: 3
---

import Tabs from '@theme/Tabs'; import TabItem from '@theme/TabItem';
import ActionCatalog from '@site/src/components/automations/ActionCatalog.jsx';

Navegue por categoria pelos tipos de ação disponíveis em um Automation Workflow. Cada cartão leva à referência completa da ação, com a configuração, o modelo JSON e exemplos.

<ActionCatalog />

## Controle de fluxo e estrutura {#flow-control--structure}

Defina como a automação é executada: iniciar, terminar, ramificar, repetir, esperar e compor workflows.

### Start {#start}

A ação Start precisa ser a primeira ação definida no Automation Workflow.

Sem esta ação, o Automation Workflow não será salvo nem iniciado, pois é ela que indica que o workflow deve começar.

Quando esta ação é disparada, o payload é carregado em `"{{['#HttpRequest']$.Body}}"`.

#### Configurações {#configurations}

Para configurar esta ação, os campos que precisam ser preenchidos são:

* actionType - Defina como "Start"
* name
* next

```json title="Template"
{
  "actionType": "Start",
  "name": "Starting",
  "next": "GetJobBrief"
},
```

#### Descrição do modelo {#template-description}

* actionType – O tipo de ação que será disparada
* name - O nome da ação
* next - A ação que será disparada depois que a ação atual for concluída

### Result {#result}

A ação Result é a responsável por encerrar o Automation Workflow.

Quando a ação Result é disparada, ela encerra o automation workflow.

Também é possível retornar uma resposta personalizada, usando o campo httpResponse da ação.

#### Configuração {#configuration}

A ação Result padrão não exige nenhum campo além de actionType e name.

Para ter uma resposta personalizada, você precisa configurar o httpResponse.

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

#### Descrição do modelo {#template-description-1}

* actionType - O tipo da ação é Result
* name - O nome da ação é personalizado
* httpResponse - Opcional
    * statusCode - O valor a enviar no statusCode do HttpResponse
    * headers - Os cabeçalhos a enviar nos headers do HttpResponse
    * body - O corpo a enviar no body do HttpResponse

---

### Case {#case}

A ação Case funciona como um validador.

Ela permite escolher o caminho a seguir de acordo com uma comparação de valores.

#### Configuração {#configuration-1}

Há campos que precisam ser preenchidos para que esta ação funcione corretamente:

* actionType - Case
* test - O valor que será avaliado
* nextActions - As próximas ações incluem o valor a comparar e o caminho a seguir (nome da ação) se os valores comparados forem iguais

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

#### Descrição do modelo {#template-description-2}

* actionType - O tipo da ação é Case
* name - O nome da ação é personalizado
* test - O valor que será avaliado. Normalmente, é o resultado/valor de uma ação anterior
* nextActions - É possível ter mais de 2 nextAction para avaliar o test
    * default - Campo verdadeiro/falso; é obrigatório ter um nextAction com default definido como true
    * value - O valor que será comparado com o valor que está no campo test
    * name - O nome da ação a disparar

---

### Loop {#loop}

A ação Loop permite disparar um Sub-Workflow.

Para isso, é preciso preencher 2 parâmetros:

* body
* subWorkflow

#### Configuração {#configuration-2}

Para configurar esta ação, há parâmetros que podem ser definidos:

* body
  Este campo fica no nível da ação e precisa ser preenchido com os dados que devem ser usados no subWorkflow
* subWorkflows
  Este campo fica no nível do Automation Workflow e pode ser acessado de qualquer ação Loop
  Os subWorkflows são como o automation workflow principal, em que é obrigatório ter:
    * Ação Start
    * Ação Result
* Quando o subWorkflows termina, a próxima ação configurada na ação Loop é disparada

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

#### Descrição do modelo {#template-description-3}

* actionType - O tipo da ação é Loop
* name - O nome da ação é personalizado
* next - A próxima ação a executar depois que a execução do subWorkflow chegar à ação Result dele
* body - Os dados que ficarão disponíveis na ação Loop
* subWorkflow - O conjunto de ações (por exemplo, importar uma lista de arquivos) a executar

### Reduce {#reduce}

A ação Reduce permite agrupar dados por um ou mais nomes de propriedade e realizar uma operação de agregação sobre outra propriedade.
As operações aceitas são SUM, MIN, MAX, AVG ou NONE (retorna o primeiro valor).

#### Configuração {#configuration-3}

Para configurar esta ação, os seguintes parâmetros precisam ser definidos:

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

#### Descrição do modelo {#template-description-4}

- actionType - O tipo da ação é Reduce
- name - O nome da ação é personalizado
- next - A próxima ação a executar
- data - O conjunto de dados sobre o qual a operação será realizada
- groupBy - Lista de nomes de propriedade pelos quais agrupar os dados
- operation - A operação de agregação a aplicar:
    - SUM – agrega os valores somando-os
    - MIN – o valor mínimo do grupo
    - MAX – o valor máximo do grupo
    - AVG – o valor médio do grupo
    - NONE – o primeiro valor do grupo
- operationResult - A propriedade de destino sobre a qual a operação é aplicada
- innerArrayStrategy - Opcional. Como é reduzida uma propriedade de groupBy cujo valor é um array. Defina-o sempre que uma propriedade de groupBy contiver um array:
    - NONE - a operação retorna o array inteiro
    - MIN - a operação retorna o valor mínimo do array
    - MAX - a operação retorna o valor máximo do array

> Nota: os valores `MIN` e `MAX` do parâmetro InnerArrayStrategy só tratam valores numéricos e ignoram valores nulos ou de outros tipos.

### Await {#await}

A ação **Await** permite que o workflow pause a execução por uma determinada duração antes de prosseguir.

#### Configuração {#configuration-4}

Para configurar esta ação, há um parâmetro obrigatório que precisa ser definido:

* **value** – O tempo de espera. Formatos aceitos:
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

#### Descrição do modelo {#template-description-5}
- actionType – O tipo da ação é Await
- name – O nome da ação é personalizado
- next – A próxima ação a executar depois do período de espera
- value – O tempo de espera antes de continuar (por exemplo, 500ms, 1s, 1m)

### ExecuteSubWorkflow {#executesubworkflow}

A ação ExecuteSubWorkFlow permite executar um SubWorkflow com um Payload específico. Esta ação recebe do SubWorkflow o resultado de uma ação de retorno (Result).

#### Configuração {#configuration-5}

Para configurar esta ação, há parâmetros que podem ser definidos:

* subWorkflow - O nome do SubWorkflow que se pretende executar
* body(opcional) - Este campo fica no nível da ação e pode ser preenchido com os dados que devem ser usados no subWorkflow

```json title="Template"
{
  "actionType": "ExecuteSubWorkflow",
  "name": "RunSubWorkflow",
  "next": "Exit",
  "body": "{\"data\":\"value\"}",
  "subWorkflow": "MySubWorkflow"
},
```

#### Descrição do modelo {#template-description-6}

* actionType - O tipo da ação é ExecuteSubWorkflow
* name - O nome da ação é personalizado
* next - A próxima ação a executar depois que a execução do subWorkflow chegar à ação Result dele
* body - Os dados que ficarão disponíveis na ação ExecuteSubWorkflow
* subWorkflow - O conjunto de ações (por exemplo, importar uma lista de arquivos) a executar

### ExecuteIntegrationWorkflow {#executeintegrationworkflow}

A ação ExecuteIntegrationWorkflow permite executar um Workflow com um Payload específico. Esta ação invoca um Workflow, espera que ele termine e retorna o resultado.

#### Configuração {#configuration-6}

Para configurar esta ação, há parâmetros obrigatórios que precisam ser definidos:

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

#### Descrição do modelo {#template-description-7}

* actionType - O tipo da ação é ExecuteIntegrationWorkflow
* name - O nome da ação é personalizado
* next - A próxima ação a executar
* body - Os dados que ficarão disponíveis na ação ExecuteIntegrationWorkflow
* targetWorkflowId - O Id do workflow que se pretende executar.

### EnqueueBackgroundWork {#enqueuebackgroundwork}

A ação Enqueue permite executar um Workflow com um Payload específico. Esta ação invoca um Workflow e continua, sem esperar que ele termine.

#### Configuração {#configuration-7}

Para configurar esta ação, há parâmetros que podem ser definidos:

* targetWorkflowId - O Id do Workflow que se pretende executar
* body(opcional) - Este campo fica no nível da ação e pode ser preenchido com os dados que devem ser usados no subWorkflow. O body precisa ser JSON.
* sessionId (opcional) - Máximo de 60 caracteres. Quando definido, executa o workflow de forma síncrona. Em outras palavras, espera o anterior terminar antes de iniciar o seguinte.
* ExecuteOnUtc (opcional) - DateTime (YYYY-MM-ddTHH:mm:ss) Agenda a execução para uma data e hora específicas.
* Wait (opcional) - TimeSpan (dd:HH:mm:ss) Contagem regressiva até a execução.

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

#### Descrição do modelo {#template-description-8}

* actionType - O tipo da ação é EnqueueBackgroundWork
* name - O nome da ação é personalizado
* next - A próxima ação a executar depois que a execução do subWorkflow chegar à ação Result dele
* body - Os dados que ficarão disponíveis na ação ExecuteSubWorkflow
* targetWorkflowId - O Id do workflow que se pretende executar.
* sessionId - O Id da sessão, para que possa executar de forma síncrona.

### ClearContext {#clearcontext}

A ação ClearContext permite remover propriedades criadas no contexto que não são usadas e já não são necessárias.
O usuário pode limpar todas as propriedades ou selecionar uma lista de propriedades a remover.

#### Configuração {#configuration-8}

Para configurar esta ação, há parâmetros obrigatórios que precisam ser definidos:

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

#### Descrição do modelo {#template-description-9}

* actionType - O tipo da ação é ClearContext
* name - O nome da ação é personalizado
* next - A próxima ação a executar
* listValues - Lista de propriedades a remover. #Opcional
* clearAll - Flag para remover todas as propriedades #O padrão é false

## Integração e autenticação {#integration--authentication}

Conecte-se a sistemas externos e obtenha os tokens necessários para acessá-los.

### Rest {#rest}

A ação Rest permite fazer chamadas Rest definindo no parâmetro Method:

* GET
* POST
* PUT
* PATCH
* DELETE

#### Configuração {#configuration-9}

Para configurar esta ação, os campos disponíveis são:

* actionType - Rest
* Method - GET/POST/PUT/PATCH/DELETE
* bodyMediaType - Json/Raw/UrlEncodedFormData/MultipartFormData/MultipartFormFile/File
* fileName - O arquivo a enviar. Obrigatório quando bodyMediaType é MultipartFormFile
* url
* body
* requestHeaders - Array de chave-valor - `[{"name": "","value": ""}]`
* bodyFormData
* isApiCall - Padrão True
* EnsureSuccessStatusCode - Padrão False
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

#### Descrição do modelo {#template-description-10}

* actionType – O actionType precisa ser Rest para ações Rest
* name - O nome da ação
* next - A ação que será disparada depois que a ação atual for concluída
* Method - Deve ser definido de acordo com o método a aplicar
* url - A URL a chamar
* isApiCall - Se definido, acrescenta a Api Authority do tenant à requisição e adiciona os cabeçalhos de autenticação. O padrão é `true`
* ensureSuccessStatusCode - Se definido, garante que a resposta tenha um Status Code de sucesso (200 - 299). Caso contrário, gera um erro e interrompe a execução. O padrão é `False`
* responseHeaders - Se definido, a resposta traz os valores dos cabeçalhos das chaves definidas.
* bodyMediaType - Permite gerenciar os cabeçalhos e o corpo da requisição.
    * Veja nas abas abaixo os bodyMediaType disponíveis:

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
Ao definir o bodyMediaType como Json, assume-se automaticamente:

* Body Media Type - "Json"
* Content-Type - Definido por padrão como "application/json"
* Body - O corpo da requisição deve ser definido em formato JSON e com escape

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
* Content-Type - É preciso defini-lo manualmente passando os requestHeaders
* Request Headers - Use este campo para definir manualmente os cabeçalhos da requisição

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

* Content-Type - Definido por padrão como "application/x-www-form-urlencoded"
* bodyFormData - O corpo da requisição deve ser enviado no parâmetro bodyFormData como um array de chave-valor: `[{"key":"value"}]`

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

* A ação de arquivo permite adicionar um StreamContent ao Content
* O conteúdo do arquivo é enviado como uma sequência de bytes
* Body - O parâmetro body precisa conter o nome do arquivo a enviar, como retornado pela ação Download
* Você pode combinar com a ação Download para obter o conteúdo de um arquivo a partir de qualquer URL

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

Há ações disponíveis para operações relacionadas a SFTP:

* SftpListFiles - Retorna uma lista de arquivos
* SftpDownload - Baixa arquivos
* SftpUpload - Envia arquivos
* SftpMoveTo - Move arquivos entre pastas

#### Configuração {#configuration-10}

Há configurações que precisam ser aplicadas no automation workflow para que as ações sejam executadas corretamente.

Consulte a descrição do modelo para saber quais parâmetros precisam ser enviados em cada ação.

Autentique-se com `ftpPassword` ou com um arquivo de chave privada em `ftpPrivateKey` (e `ftpPrivateKeyPassword` quando a chave está protegida por senha). Um dos dois é obrigatório.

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

#### Descrição do modelo {#template-description-11}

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

* actionType – O tipo da ação precisa ser um dos seguintes: SftpListFiles,
* name - O nome da ação
* next - A ação que será disparada depois que a ação atual for concluída
* ftpHostIp – O host ao qual se conectar (ex.: endereço IP ou URL)
* ftpUsername – O nome de usuário usado para se conectar ao SFTP
* ftpPassword – A senha do usuário usada para se conectar ao SFTP
* ftpPath - Usado para identificar o diretório onde o arquivo deve ser procurado
* fileNameContains – A ação filtra a lista de arquivos, mostrando apenas os arquivos que contêm o valor deste parâmetro
* fileNameEndsWith – A ação filtra a lista de arquivos, mostrando apenas os arquivos que terminam com o valor deste parâmetro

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

* actionType – O tipo da ação precisa ser um dos seguintes: SftpDownload,
* name - O nome da ação
* next - A ação que será disparada depois que a ação atual for concluída
* ftpHostIp – O host ao qual se conectar (ex.: endereço IP ou URL)
* ftpUsername – O nome de usuário usado para se conectar ao SFTP
* ftpPassword – A senha do usuário usada para se conectar ao SFTP
* ftpPath - Usado para identificar em qual diretório está o arquivo
* fileName - O nome do arquivo que será baixado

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

* actionType – O tipo da ação precisa ser um dos seguintes: SftpUpload
* name - O nome da ação
* next - A ação que será disparada depois que a ação atual for concluída
* ftpHostIp – O host ao qual se conectar (ex.: endereço IP ou URL)
* ftpUsername – O nome de usuário usado para se conectar ao SFTP
* ftpPassword – A senha do usuário usada para se conectar ao SFTP
* ftpPath - Usado para identificar o diretório onde o arquivo deve ser colocado
* filePath

* Usado para identificar o caminho completo do arquivo caso ele esteja em uma pasta temporária (resultado da ação Download)
* O valor precisa ter o caminho inteiro, incluindo o nome do arquivo e a extensão
    * por exemplo, "C:\Folder\test.png"
    * fileName - O nome que o arquivo terá ao ser enviado para o SFTP, incluindo a extensão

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

* actionType – O tipo da ação precisa ser um dos seguintes: SftpMoveTo
* name - O nome da ação
* next - A ação que será disparada depois que a ação atual for concluída
* ftpHostIp – O host ao qual se conectar (ex.: endereço IP ou URL)
* ftpUsername – O nome de usuário usado para se conectar ao SFTP
* ftpPassword – A senha do usuário usada para se conectar ao SFTP
* ftpPath - Usado para identificar o diretório de origem
* ftpToPath - Usado para identificar o diretório de destino onde o arquivo deve ser colocado
* fileName- O nome do arquivo que será movido entre caminhos

</TabItem>

</Tabs>

---

### OAuth2Authentication {#oauth2authentication}

Cria uma autenticação OAuth2 baseada no Authorization Code Flow (definido
na [OAuth 2.0 RFC 6749, seção 4.1](https://tools.ietf.org/html/rfc6749#section-4.1))

<i> Como os aplicativos web comuns são aplicativos de servidor, cujo código-fonte não fica exposto publicamente, eles podem usar o Authorization Code Flow,
que troca um Authorization Code por um token. Seu aplicativo precisa ser de servidor porque, durante essa troca, você também precisa enviar o Client Secret do aplicativo,
que deve ser sempre mantido em segurança, e você terá de armazená-lo no seu cliente. </i>

#### Configuração {#configuration-11}

Para configurar esta ação, há um parâmetro obrigatório que precisa ser definido:

* oauthClientId - Id do cliente
* oauthClientSecret - Senha do cliente
* oauthBaseUrl - URL do servidor de autorização
* oauthScope - Filtro da aplicação para limitar o acesso
* oauthCallbackUrl - Endereço de retorno definido pelo provedor em Authorized redirect URIs
* oauthUseStateVerification - Se definido, ativa a verificação de ataques CSRF - O padrão é `False`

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

#### Descrição do modelo {#template-description-12}

* actionType - O tipo da ação é OAuth2Authentication
* name - O nome da ação é personalizado
* next - A próxima ação a executar depois que a execução do subWorkflow chegar à ação Result dele
* oauthClientId - Id do cliente
* oauthClientSecret - Client Secret
* oauthBaseUrl - URL base do servidor de autenticação
* oauthScope - Escopo de autenticação
* oauthCallbackUrl - URL de retorno
* oauthUseStateVerification - Verificação de ataques CSRF

#### Uso {#usage}

O resultado é a resposta com o token retornada pelo servidor de autorização:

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
para um Resource especificado usando credenciais.

#### Configuração {#configuration-12}

As permissões do Azure Active Directory atribuídas ao token são definidas na aplicação do Azure Active Directory.

Há configurações que precisam ser aplicadas no automation workflow para que as ações sejam executadas corretamente.

Consulte a descrição do modelo para saber quais parâmetros precisam ser enviados em cada ação.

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

#### Descrição do modelo {#template-description-13}

* actionType – O tipo da ação é AzureAdAuthentication
* name - O nome da ação
* next - A ação que será disparada depois que a ação atual for concluída
* tenantId - Id do tenant do Microsoft Active Directory
* clientId - Id do App Registration da Microsoft no Azure AD
* clientSecret - Secret do App Registration da Microsoft
* resource - O escopo da autorização. O padrão é o Microsoft Graph

### AzureAdCertificateAuthentication {#azureadcertificateauthentication}

A ação AzureAdCertificateAuthentication permite obter um token de autenticação do Azure Active Directory
para um Resource especificado usando um certificado.

#### Configuração {#configuration-13}

As permissões do Azure Active Directory atribuídas ao token são definidas na aplicação do Azure Active Directory.

Há configurações que precisam ser aplicadas no automation workflow para que as ações sejam executadas corretamente.

Consulte a descrição do modelo para saber quais parâmetros precisam ser enviados em cada ação.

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

#### Descrição do modelo {#template-description-14}

* actionType – O tipo da ação é AzureAdCertificateAuthentication
* name - O nome da ação
* next - A ação que será disparada depois que a ação atual for concluída
* tenantId - Id do tenant do Microsoft Active Directory
* clientId - Id do App Registration da Microsoft no Azure AD
* certificatePfx - nome do certificado pfx a usar.
* certificatePfxPassword - senha do certificado pfx.
* resource - O escopo da autorização. O padrão é o Microsoft Graph

## Dados e mapeamento {#data--mapping}

Reformate, valide, consulte e armazene dados à medida que eles passam entre as ações.

### Map {#map}

A ação Map permite mapear o resultado de ações anteriores para uma lista de propriedades de chave/valor.

#### Configuração {#configuration-14}

Para isso, é preciso preencher um parâmetro:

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

MapfromObject permite mapear nomes de formulário para propriedades. Passar um objeto Template com os
valores mapeados do body gera um novo objeto json semelhante a data, mas com os valores
mapeados por nome a partir do body.

#### Configuração {#configuration-15}

Para configurar esta ação, há alguns parâmetros obrigatórios que precisam ser definidos:

* Data - Modelo de dados que tem como valores os nomes das propriedades do body.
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

#### Descrição do modelo {#template-description-15}

* actionType - O tipo da ação é MapFromObject
* name - O nome da ação é personalizado
* next - A próxima ação a executar depois que a execução do subWorkflow chegar à ação Result dele
* data - O modelo de dados a partir do qual mapear o nome da propriedade
* body - O payload do body com os dados a buscar

#### Uso {#usage-1}

O resultado estará no formato de Data, com os valores substituídos a partir de Body:

```json title="Example"
{
  "name": "John",
  "years": "30"
}
```

### Merge {#merge}

A ação Merge permite mesclar um resultado Json de uma ação anterior com uma lista de propriedades de chave/valor. Esta ação permite atualizar propriedades do body Json.

#### Configuração {#configuration-16}

Para isso, é preciso preencher um parâmetro:

* Payload - Um body Json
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

A ação XmlMap permite fazer o parse de uma string XML para uma lista de propriedades de chave/valor usando XPath.

#### Configuração {#configuration-17}

Para configurar esta ação, há alguns parâmetros obrigatórios que precisam ser definidos:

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

#### Descrição do modelo {#template-description-16}

* actionType - O tipo da ação é XmlMap
* name - O nome da ação é personalizado
* next - A próxima ação a executar depois que a execução do subWorkflow chegar à ação Result dele
* namespaces - Namespaces Xml usados no documento Xml
* xmlData - Uma string Xml que representa um documento Xml
* Values - Os valores mapeados ficam disponíveis no resultado da ação Map (Content)

### ConvertFromJsonDataTable {#convertfromjsondatatable}

Permite converter JSON entre formatos. Converte do formato "DataTable" para o formato padrão.

#### Configuração {#configuration-18}

Para configurar esta ação, há um parâmetro obrigatório que precisa ser definido:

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

#### Descrição do modelo {#template-description-17}

* actionType - O tipo da ação é ConvertFromJsonDataTable
* name - O nome da ação é personalizado
* next - A próxima ação a executar depois que a execução do subWorkflow chegar à ação Result dele
* columns - Array com a definição das colunas
* rows - Array com os valores das linhas

#### Uso {#usage-2}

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

O resultado será o JSON transformado:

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

Valida os campos obrigatórios de um payload json específico. Uma lista de propriedades é verificada quanto a ausentes, nulas ou vazias.
Nesse caso, a ação retorna uma lista de erros e sai por ExitOnError.

#### Configuração {#configuration-19}

Para configurar esta ação, há parâmetros obrigatórios que precisam ser definidos:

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

#### Descrição do modelo {#template-description-18}

* actionType - O tipo da ação é ValidateJson
* payload - payload json a verificar
* requiredProperties - Lista de nomes de propriedade a verificar
* next - próxima ação caso tudo seja verificado
* nextOnError - Próxima ação se alguma das propriedades obrigatórias estiver ausente ou for nula

### SetParameter {#setparameter}

SetParameter cria um parâmetro no contexto com o valor como resultado (variável).
Um parâmetro definido no workflow principal também pode ser lido pelos seus subworkflows.

#### Configuração {#configuration-20}

```json title="Template"
{
  "actionType": "SetParameter",
  "name": "MyParameter",
  "next": "Exit",
  "parameterName": "MyParameter",
  "value": "{{['#HttpRequest'].Host}}"
},
```

#### Descrição do modelo {#template-description-19}

* actionType - O tipo da ação é SetParameter
* name - O nome da ação é personalizado
* next - A próxima ação a executar depois que a execução do subWorkflow chegar à ação Result dele
* parameterName - O nome do parâmetro.
* value - Valor do parâmetro.

#### Uso {#usage-3}

O parâmetro pode ser usado chamando o parâmetro do contexto pelo nome: `{{['MyParameter']}}`

### ConfigurationKeys {#configurationkeys}

ConfigurationKeys permite obter uma Configuration Key do Skills Workflow e armazenar o valor como um parâmetro.

#### Configuração {#configuration-21}

Para configurar esta ação, há um parâmetro obrigatório que precisa ser definido:

* value - Nome da chave da configuration key

```json title="Template"
{
  "actionType": "ConfigurationKeys",
  "name": "GetConfigurationKeys",
  "next": "Exit",
  "value": "MyServerConfiguration"
},
```

#### Descrição do modelo {#template-description-20}

* actionType - O tipo da ação é ConfigurationKeys
* name - O nome da ação é personalizado
* next - A próxima ação a executar depois que a execução do subWorkflow chegar à ação Result dele
* value - Nome da chave da configuration key

#### Uso {#usage-4}

O resultado será o parâmetro com o valor das configuration Keys:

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

#### Configuração {#configuration-22}

Para configurar esta ação, há parâmetros obrigatórios que precisam ser definidos:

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

#### Descrição do modelo {#template-description-21}

* actionType - O tipo da ação é AnalyticsNamedQuery
* name - O nome da ação é personalizado
* next - A próxima ação a executar
* body - Os parâmetros da query que ficarão disponíveis
* NamedQuery - O nome da query.

## Arquivos e documentos {#files--documents}

Mova arquivos e produza documentos estruturados a partir dos dados do workflow.

### Download {#download}

A ação Download permite baixar o conteúdo de um arquivo a partir de uma URL específica.

#### Configurações {#configurations-1}

Para isso, é preciso preencher um parâmetro:

* url - A URL para baixar o arquivo

```json title="Template"
{
  "actionType": "Download",
  "name": "DownloadFile",
  "next": "UploadFile",
  "url": "{{['GetProjectFile']$.Content.Uri}}"
},
```

#### Descrição do modelo {#template-description-22}

* actionType – O tipo da ação é Download
* name - O nome da ação
* next - A ação que será disparada depois que a ação atual for concluída
* url - A URL para baixar o arquivo

### Csv {#csv}

A ação CreateCsv permite exportar dados como um arquivo CSV.

Para isso, é preciso preencher 2 parâmetros:

* Data
* DataColumns

#### Configuração {#configuration-23}

Para configurar esta ação, há parâmetros que podem ser definidos:

* Data
  Este campo deve ser preenchido com um array de dados
  O campo "Data" normalmente vem do resultado da ação anterior

    * ou seja, o Automation Workflow tem uma ação para obter os dados do Execute Global Query

* DataColumns
  Este campo deve conter uma lista de cabeçalhos a considerar da ação que tem os dados
  Este campo funciona como um filtro para selecionar quais colunas devem ser preenchidas no arquivo .CSV
* Delimiter
  O delimitador usado para separar data e dataColumns
* HasHeaderRecord
  Campo verdadeiro/falso para fazer o cabeçalho aparecer na primeira linha ao exportar o .CSV
* Quote
  Se necessário, você pode definir o caractere de aspas usado para separar os valores das colunas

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

#### Descrição do modelo {#template-description-23}

* actionType - O tipo da ação é CreateCsv
* name - O nome da ação é personalizado
* next - A próxima ação
* hasHeaderRecord - O campo que indica se os cabeçalhos devem ser incluídos na exportação
* data - Os dados em JSON a considerar na exportação
* dataColumns - As colunas que devem ser exportadas
* delimiter - O delimitador das colunas, por exemplo "," , "\t" , ";", etc.
* quote - O valor da coluna fica entre o caractere definido em quote, por exemplo "\"" para deixar os valores das colunas entre "

---

### CSVMap {#csvmap}

A ação CSVMap converte dados CSV (Comma-Separated Values) em um array JSON. Isso é útil quando APIs externas retornam respostas como arquivos ou strings CSV que precisam ser processados como objetos JSON.

#### Configuração {#configuration-24}

Para configurar esta ação, os seguintes parâmetros precisam ser definidos:

* **data** - O conteúdo da string CSV a analisar (pode usar interpolação, por exemplo `{{['csvResponse']}}`)
* **namesInFirstRow** - Booleano que indica se a primeira linha contém os cabeçalhos das colunas. Se for false, as colunas são nomeadas automaticamente como Field1, Field2 etc.
* **delimiter** (opcional) - O caractere delimitador. O padrão é a vírgula (,)
* **selectColumns** (opcional) - Array de nomes de colunas a incluir na saída. Ignorado quando namesInFirstRow é false
* **next** - A próxima ação a executar depois que a análise do CSV for concluída
* **ignoreSaveToContext** (opcional) - Se for true, o resultado não é salvo no contexto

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

#### Descrição do modelo {#template-description-24}

* **actionType** - O tipo da ação é CsvMap
* **name** - O nome da ação é personalizado
* **next** - A próxima ação a executar depois que a análise do CSV for concluída
* **data** - O conteúdo da string CSV a analisar (pode referenciar resultados de ações anteriores)
* **namesInFirstRow** - Booleano. O padrão é false. Se for true, a primeira linha contém os cabeçalhos das colunas. Se for false, as colunas são nomeadas automaticamente como Field1, Field2 etc.
* **delimiter** - Opcional. O caractere delimitador que separa os valores (padrão: ","). Outros delimitadores comuns: "\t" (tabulação), ";" (ponto e vírgula)
* **selectColumns** - Opcional. Array de nomes de colunas a filtrar e incluir no resultado (disponível apenas quando namesInFirstRow é true). A correspondência não diferencia maiúsculas de minúsculas
* **ignoreSaveToContext** - Opcional. Se for true, o resultado não é salvo no contexto

#### Formato de saída {#output-format}

A ação CSVMap converte linhas CSV em um array JSON de objetos.

##### Com cabeçalhos (namesInFirstRow: true) {#with-headers-namesinfirstrow-true}

Dados CSV de entrada:

```csv
Name,Age,City
John,30,NewYork
Jane,25,London
```

Saída:

```json title="Output"
[
  {"Name":"John","Age":"30","City":"NewYork"},
  {"Name":"Jane","Age":"25","City":"London"}
]
```

##### Sem cabeçalhos (namesInFirstRow: false) {#without-headers-namesinfirstrow-false}

Quando não há cabeçalhos, as colunas são nomeadas automaticamente como Field1, Field2, Field3 etc.

Dados CSV de entrada:

```csv
John,30,NewYork
Jane,25,London
```

Saída:

```json title="Output"
[
  {"Field1":"John","Field2":"30","Field3":"NewYork"},
  {"Field1":"Jane","Field2":"25","Field3":"London"}
]
```

#### Exemplos de uso {#usage-examples}

##### Exemplo 1: linha de cabeçalho com seleção de colunas {#example-1-header-row-with-column-selection}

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

Resultado (acessado por `{{['ParseTimesheet']$.Content}}`):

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

##### Exemplo 2: linha de cabeçalho com todas as colunas {#example-2-header-row-with-all-columns}

Se `selectColumns` não for especificado, todas as colunas são incluídas:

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

##### Exemplo 3: sem linha de cabeçalho (nomes automáticos) {#example-3-without-header-row-auto-naming}

Quando os dados CSV não têm cabeçalhos, os nomes das colunas são gerados automaticamente como Field1, Field2, Field3 etc.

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


#### Logs {#logging}

A ação registra em log:
* Número de registros em processamento
* Colunas selecionadas (quando o filtro de colunas é aplicado)
* Nomes de colunas gerados automaticamente (quando não há cabeçalhos)

---

### CreatePdfFromDocument {#createpdffromdocument}

A ação CreatePdfFromDocument permite baixar um pdf de um documento existente usando um layout já existente

#### Configuração {#configuration-25}

Para isso, é preciso preencher um parâmetro:

* documentType - O tipo do documento do qual criar um Pdf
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

#### Descrição do modelo {#template-description-25}

* actionType – O tipo da ação é CreatePdfFromDocument
* name - O nome da ação
* next - A ação que será disparada depois que a ação atual for concluída
* documentType - Tipo de documento. ex.: "Expense", "Project", "Deliverable"
* documentId - O Id do documento desejado
* layoutId - O id do layout usado para criar o pdf

## Listas {#lists}

Crie e atualize listas mantidas no contexto do workflow.

### CreateList {#createlist}

A ação CreateList permite criar uma lista (Array) de valores armazenada como um parâmetro no contexto.
Uma lista criada no workflow principal também pode ser lida pelos seus subworkflows.

#### Configuração {#configuration-26}

Para configurar esta ação, há alguns parâmetros obrigatórios que precisam ser definidos:

* listName - O nome da lista.
* listValues - Opcional. Os valores a armazenar na lista. Sem ele, é criada uma lista vazia.

Parâmetros opcionais:

* distinct - Definido como 'true', a lista só armazena valores distintos (remove duplicados).
* ignoreEmpty - Definido como 'true', a lista só armazena valores não vazios.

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

#### Descrição do modelo {#template-description-26}

* actionType - O tipo da ação é CreateList
* name - O nome da ação é personalizado
* next - A próxima ação a executar depois que a execução do subWorkflow chegar à ação Result dele

#### Uso {#usage-5}

A lista pode ser usada chamando o parâmetro do contexto pelo nome: `{{['MyList']}}`

### AddToList {#addtolist}

A ação AddToList permite atualizar uma lista (Array) de valores existente, armazenada como um parâmetro no contexto, adicionando novos valores ao final.

#### Configuração {#configuration-27}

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

#### Descrição do modelo {#template-description-27}

* actionType - O tipo da ação é AddToList.
* name - O nome da ação é personalizado.
* next - A próxima ação a executar depois que a execução do subWorkflow chegar à ação Result dele.
* listName - O nome da lista.
* listValues - Valores mapeados para o resultado da lista.
* distinct - parâmetro opcional para remover duplicados.
* ignoreEmpty - parâmetro opcional para remover valores vazios.

### RemoveFromList {#removefromlist}

A ação RemoveFromList permite remover valores de uma lista (Array) de valores existente, armazenada como um parâmetro no contexto.

#### Configuração {#configuration-28}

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

#### Descrição do modelo {#template-description-28}

* actionType - O tipo da ação é RemoveFromList.
* name - O nome da ação é personalizado.
* next - A próxima ação a executar depois que a execução do subWorkflow chegar à ação Result dele.
* listName - O nome da lista.
* removeValues - Valores a remover do resultado da lista.

## Mensagens e modelos {#messaging--templates}

Alcance pessoas e renderize conteúdo a partir de modelos.

### E-mail {#e-mail}

A ação Email permite enviar e-mails.

#### Configurações {#configurations-2}

Para isso, é preciso preencher alguns parâmetros:

* body - O corpo do e-mail
* subject - O assunto do e-mail
* fromDisplayName - O nome de exibição que aparecerá como remetente
* toAddress - O endereço de e-mail para o qual o e-mail deve ser enviado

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

#### Descrição do modelo {#template-description-29}

* actionType – O tipo da ação é Email
* name - O nome da ação
* next - A ação que será disparada depois que a ação atual for concluída
* body - O conteúdo a enviar no corpo do e-mail. Também aceita HTML
* subject - O assunto do e-mail
* fromDisplayName - O nome de exibição que aparecerá como remetente
* toAddress - O endereço de e-mail para o qual o e-mail deve ser enviado
* attachments - Opcional. Nomes dos arquivos a anexar ao e-mail
* attachmentList - Opcional. Um array JSON com os nomes dos arquivos a anexar, por exemplo o resultado de uma ação anterior

---

### ApplyTemplate {#applytemplate}

A ação `ApplyTemplate` renderiza texto dinâmico ou HTML usando a [linguagem de templates Liquid](https://shopify.github.io/liquid/).

A ação recebe:

- **body** – O template Liquid a renderizar.
- **data** – Um objeto JSON com os valores disponíveis para o template Liquid. As expressões como `{{['ActionName']}}` são resolvidas aqui antes de renderizar.

O Liquid oferece:

- **Objects** para exibir valores: `{{ variable }}`
- **Tags** para condições e loops: `{% if %}`, `{% for %}`
- **Filters** para transformar valores: `{{ value | upcase }}`

#### Configuração {#configuration-29}

```json
{
  "actionType": "ApplyTemplate",
  "name": "BuildDocumentTypeMessage",
  "next": "Exit",
  "body": "<p>Document Type: {{ documentType }}</p>",
  "data": "{\"documentType\":\"Skill.Module.BusinessObjects.CommercialClient\"}"
}
```

O resultado renderizado é:

```html
<p>Document Type: Skill.Module.BusinessObjects.CommercialClient</p>
```

#### Conteúdo condicional {#conditional-content}

Use tags Liquid para renderizar conteúdo condicionalmente.

```json
{
  "actionType": "ApplyTemplate",
  "name": "BuildStatusMessage",
  "next": "Exit",
  "body": "{% if approved %}<p>{{ documentName }} was approved.</p>{% else %}<p>{{ documentName }} is awaiting approval.</p>{% endif %}",
  "data": "{\"documentName\":\"Campaign Brief\",\"approved\":true}"
}
```

#### Iterar sobre arrays {#iterating-over-arrays}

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

O resultado renderizado é:

```html
<ul>
  <li>Adam</li>
  <li>Maria</li>
</ul>
```

#### Usar filtros {#using-filters}

Os filtros transformam os valores antes de serem renderizados.

```liquid
{{ documentName | upcase }}
{{ userName | default: "Unknown user" }}
{{ description | escape }}
```

Os filtros podem ser encadeados:

```liquid
{{ userName | capitalize | prepend: "Hello " }}
```

#### Parâmetros {#parameters}

| Parâmetro | Descrição |
|-----------|-------------|
| `actionType` | Precisa ser `ApplyTemplate`. |
| `name` | Nome único da ação. |
| `next` | Próxima ação a executar. |
| `body` | O template Liquid a renderizar. |
| `data` | Objeto JSON cujas propriedades ficam disponíveis dentro do template Liquid. |

> **Nota:** como `body` e `data` são strings JSON dentro da definição da automação, lembre-se de escapar as aspas (`\"`) onde for necessário.
