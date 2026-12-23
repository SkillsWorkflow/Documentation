---
id: actions
title: Acciones
description: "Esta sección describe los tipos de acción disponibles en un Automation Workflow."
sidebar_label: Acciones
sidebar_position: 3
---

import Tabs from '@theme/Tabs'; import TabItem from '@theme/TabItem';
import ActionCatalog from '@site/src/components/automations/ActionCatalog.jsx';

Explore por categoría los tipos de acción disponibles en un Automation Workflow. Cada tarjeta lleva a la referencia completa de esa acción, con su configuración, su plantilla JSON y ejemplos.

<ActionCatalog />

## Control de flujo y estructura {#flow-control--structure}

Dé forma a cómo se ejecuta la automatización: iniciar, terminar, bifurcar, iterar, esperar y componer workflows.

### Start {#start}

La acción Start debe ser la primera acción definida en el Automation Workflow.

Sin esta acción, el Automation Workflow no se guardará ni se iniciará, ya que esta es la acción que indica que
el workflow debe comenzar.

Cuando se dispara esta acción, el payload se carga en `"{{['#HttpRequest']$.Body}}"`.

#### Configuraciones {#configurations}

Para configurar esta acción, los campos que es obligatorio rellenar son:

* actionType - Establecido como "Start"
* name
* next

```json title="Template"
{
  "actionType": "Start",
  "name": "Starting",
  "next": "GetJobBrief"
},
```

#### Descripción de la plantilla {#template-description}

* actionType – El tipo de acción que se disparará
* name - El nombre de la acción
* next - La acción que se disparará después de que se complete la acción actual

### Result {#result}

La acción Result es la acción responsable de terminar el Automation Workflow.

Una vez que se dispara la acción Result, termina el automation workflow.

También es posible devolver una respuesta personalizada, gestionando el campo httpResponse de la acción.

#### Configuración {#configuration}

La acción Result predeterminada no requiere ningún campo adicional aparte de actionType y name.

Para tener una respuesta personalizada debe configurar el httpResponse.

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

#### Descripción de la plantilla {#template-description-1}

* actionType - El tipo de acción es Result
* name - El nombre de la acción es personalizado
* httpResponse - Opcional
    * statusCode - El valor que se enviará en el statusCode de la HttpResponse
    * headers - Las cabeceras que se enviarán en los headers de la HttpResponse
    * body - El cuerpo que se enviará en el body de la HttpResponse

---

### Case {#case}

La acción Case funciona como un validador.

Le permite elegir el camino que se sigue según una comparación de valores.

#### Configuración {#configuration-1}

Hay campos que es obligatorio rellenar para que esta acción funcione correctamente:

* actionType - Case
* test - El valor que se evaluará
* nextActions - Las acciones siguientes incluyen el valor que se compara y el camino a seguir (nombre de la acción) si los valores que
  se comparan son iguales

    * Default - El valor predeterminado indica el camino a seguir si ninguna de las acciones coincide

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

#### Descripción de la plantilla {#template-description-2}

* actionType - El tipo de acción es Case
* name - El nombre de la acción es personalizado
* test - El valor que se evaluará. Normalmente es el resultado/valor de una acción anterior
* nextActions - Es posible tener más de 2 nextAction para evaluar el test
    * default - Campo verdadero/falso; es obligatorio tener una nextAction con default establecido en true
    * value - El valor que se comparará con el valor que hay en el campo test
    * name - El nombre de la acción que se disparará

---

### Loop {#loop}

La acción Loop le permite disparar un Sub-Workflow.

Para ello, es obligatorio rellenar 2 parámetros:

* body
* subWorkflow

#### Configuración {#configuration-2}

Para configurar esta acción, hay parámetros que se pueden establecer:

* body
  Este campo está a nivel de la acción y debe rellenarse con los datos que deben usarse en el subWorkflow
* subWorkflows
  Este campo está a nivel del Automation Workflow y se puede acceder a él desde cualquier acción Loop
  Los subWorkflows son como el automation workflow principal, donde es obligatorio tener:
    * Acción Start
    * Acción Result
* Cuando el subWorkflows termina, se dispara la acción siguiente configurada en la acción Loop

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

#### Descripción de la plantilla {#template-description-3}

* actionType - El tipo de acción es Loop
* name - El nombre de la acción es personalizado
* next - La acción siguiente que se ejecutará después de que la ejecución del subWorkflow llegue a su acción Result
* body - Los datos que estarán disponibles en la acción Loop
* subWorkflow - El conjunto de acciones (p. ej. importar una lista de archivos) que se realizará

### Reduce {#reduce}

La acción Reduce le permite agrupar datos por uno o más nombres de propiedad y realizar una operación de agregación sobre otra propiedad.
Las operaciones admitidas son SUM, MIN, MAX, AVG o NONE (devuelve el primer valor).

#### Configuración {#configuration-3}

Para configurar esta acción, es necesario establecer los parámetros siguientes:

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

#### Descripción de la plantilla {#template-description-4}

- actionType - El tipo de acción es Reduce
- name - El nombre de la acción es personalizado
- next - La acción siguiente que se ejecutará
- data - El conjunto de datos sobre el que se realizará la operación
- groupBy - Lista de nombres de propiedad por los que se agrupan los datos
- operation - La operación de agregación que se aplica:
    - SUM – agrega los valores sumándolos
    - MIN – el valor mínimo del grupo
    - MAX – el valor máximo del grupo
    - AVG – el valor medio del grupo
    - NONE – el primer valor del grupo
- operationResult - La propiedad de destino sobre la que se aplica la operación
- innerArrayStrategy - Opcional. Cómo se reduce una propiedad de groupBy cuyo valor es una matriz. Defínalo siempre que una propiedad de groupBy contenga una matriz:
    - NONE - la operación devuelve la matriz completa
    - MIN - la operación devuelve el valor mínimo de la matriz
    - MAX - la operación devuelve el valor máximo de la matriz

> Nota: Los valores `MIN` y `MAX` del parámetro InnerArrayStrategy solo tratan valores numéricos; ignoran los valores nulos o de otro tipo.

### Await {#await}

La acción **Await** permite que el workflow pause la ejecución durante un tiempo determinado antes de continuar.

#### Configuración {#configuration-4}

Para configurar esta acción, hay un parámetro obligatorio que debe establecerse:

* **value** – El tiempo de espera. Formatos admitidos:
    * **ms** → milisegundos (`500ms`)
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

#### Descripción de la plantilla {#template-description-5}
- actionType – El tipo de acción es Await
- name – El nombre de la acción es personalizado
- next – La acción siguiente que se ejecutará después del periodo de espera
- value – El tiempo de espera antes de continuar (p. ej., 500ms, 1s, 1m)

### ExecuteSubWorkflow {#executesubworkflow}

La acción ExecuteSubWorkFlow le permite ejecutar un SubWorkflow con un Payload específico. Esta acción recibe del SubWorkflow el Result de una acción
Return.

#### Configuración {#configuration-5}

Para configurar esta acción, hay parámetros que se pueden establecer:

* subWorkflow - El nombre del SubWorkflow que se quiere ejecutar
* body(optional) - Este campo está a nivel de la acción y puede rellenarse con los datos que deben usarse en el subWorkflow

```json title="Template"
{
  "actionType": "ExecuteSubWorkflow",
  "name": "RunSubWorkflow",
  "next": "Exit",
  "body": "{\"data\":\"value\"}",
  "subWorkflow": "MySubWorkflow"
},
```

#### Descripción de la plantilla {#template-description-6}

* actionType - El tipo de acción es ExecuteSubWorkflow
* name - El nombre de la acción es personalizado
* next - La acción siguiente que se ejecutará después de que la ejecución del subWorkflow llegue a su acción Result
* body - Los datos que estarán disponibles en la acción ExecuteSubWorkflow
* subWorkflow - El conjunto de acciones (p. ej. importar una lista de archivos) que se realizará

### ExecuteIntegrationWorkflow {#executeintegrationworkflow}

La acción ExecuteIntegrationWorkflow le permite ejecutar un Workflow con un Payload específico. Esta acción invoca un Workflow, espera a que
el workflow termine y devuelve el resultado.

#### Configuración {#configuration-6}

Para configurar esta acción, hay parámetros obligatorios que es necesario establecer:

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

#### Descripción de la plantilla {#template-description-7}

* actionType - El tipo de acción es ExecuteIntegrationWorkflow
* name - El nombre de la acción es personalizado
* next - La acción siguiente que se ejecutará
* body - Los datos que estarán disponibles en la acción ExecuteIntegrationWorkflow
* targetWorkflowId - El Id del workflow que se quiere ejecutar.

### EnqueueBackgroundWork {#enqueuebackgroundwork}

La acción Enqueue le permite ejecutar un Workflow con un Payload específico. Esta acción invoca un Workflow y continúa; no espera a que
el workflow termine.

#### Configuración {#configuration-7}

Para configurar esta acción, hay parámetros que se pueden establecer:

* targetWorkflowId - El Id del Workflow que se quiere ejecutar
* body(optional) - Este campo está a nivel de la acción y puede rellenarse con los datos que deben usarse en el subWorkflow. El body
  debe ser JSON.
* sessionId (optional) - 60 caracteres como máximo. Cuando se establece, ejecuta el workflow de forma síncrona. Es decir, espera a que
  termine el anterior antes de iniciar el siguiente.
* ExecuteOnUtc (Optional) - DateTime (YYYY-MM-ddTHH:mm:ss) Programa la ejecución para una fecha y hora concretas.
* Wait (Optional) - TimeSpan (dd:HH:mm:ss) Temporizador de cuenta atrás hasta la ejecución.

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

#### Descripción de la plantilla {#template-description-8}

* actionType - El tipo de acción es EnqueueBackgroundWork
* name - El nombre de la acción es personalizado
* next - La acción siguiente que se ejecutará después de que la ejecución del subWorkflow llegue a su acción Result
* body - Los datos que estarán disponibles en la acción ExecuteSubWorkflow
* targetWorkflowId - El Id del workflow que se quiere ejecutar.
* sessionId - El Id de la sesión para que pueda ejecutarse de forma síncrona.

### ClearContext {#clearcontext}

La acción ClearContext permite quitar las propiedades creadas en el Context que no se usan y que ya no son realmente necesarias.
El usuario puede borrar todas las propiedades o seleccionar una lista de propiedades que se quitan.

#### Configuración {#configuration-8}

Para configurar esta acción, hay parámetros obligatorios que es necesario establecer:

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

#### Descripción de la plantilla {#template-description-9}

* actionType - El tipo de acción es ClearContext
* name - El nombre de la acción es personalizado
* next - La acción siguiente que se ejecutará
* listValues - Lista de propiedades que se quitan. #Opcional
* clearAll - Indicador para quitar todas las propiedades #El valor predeterminado es false

## Integración y autenticación {#integration--authentication}

Conéctese a sistemas externos y obtenga los tokens necesarios para acceder a ellos.

### Rest {#rest}

La acción Rest permite hacer llamadas Rest estableciendo en el parámetro Method:

* GET
* POST
* PUT
* PATCH
* DELETE

#### Configuración {#configuration-9}

Para configurar esta acción, los campos disponibles son:

* actionType - Rest
* Method - GET/POST/PUT/PATCH/DELETE
* bodyMediaType - Json/Raw/UrlEncodedFormData/MultipartFormData/MultipartFormFile/File
* fileName - El archivo que se envía. Obligatorio cuando bodyMediaType es MultipartFormFile
* url
* body
* requestHeaders - Matriz de clave-valor - `[{"name": "","value": ""}]`
* bodyFormData
* isApiCall - Predeterminado True
* EnsureSuccessStatusCode - Predeterminado False
* responseHeaders - Matriz - `["date","x-api-version"]`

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

#### Descripción de la plantilla {#template-description-10}

* actionType – El actionType debe ser Rest para las acciones Rest
* name - El nombre de la acción
* next - La acción que se disparará después de que se complete la acción actual
* Method - Debe establecerse según el método que se va a aplicar
* url - La URL a la que se llama
* isApiCall - Si se establece, añade la Api Authority del tenant a la solicitud y agrega las cabeceras de autenticación. El valor predeterminado es `true`
* ensureSuccessStatusCode - Si se establece, garantiza que la respuesta tenga un código de estado de éxito (200 - 299). Si no, lanza un error y detiene
  la ejecución. El valor predeterminado es `False`
* responseHeaders - Si se establece, la respuesta trae los valores de las cabeceras de las claves definidas.
* bodyMediaType - Le permite gestionar las cabeceras y el cuerpo de la solicitud.
    * Vea en las pestañas siguientes los bodyMediaType disponibles:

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
Al establecer el bodyMediaType como Json, se asume automáticamente:

* Body Media Type - "Json"
* Content-Type - Establecido de forma predeterminada como "application/json"
* Body - El cuerpo de la solicitud debe establecerse en formato JSON y escapado

```json title="JSON"
{
  "bodyMediaType": "Json",
  "body": "{\"parameter\":\"value\"}"
}
```

</TabItem>
<TabItem value="raw">
Al establecer el bodyMediaType como Raw:

* Body Media Type - "Raw"
* Content-Type - Es obligatorio establecerlo manualmente pasando los requestHeaders
* Request Headers - Use este campo para establecer manualmente las cabeceras de la solicitud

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

Al establecer el bodyMediaType como UrlEncodedFormData:

* Content-Type - Establecido de forma predeterminada como "application/x-www-form-urlencoded"
* bodyFormData - El cuerpo de la solicitud debe enviarse en el parámetro bodyFormData como una matriz de pares clave -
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

Al establecer el bodyMediaType como File:

* La acción de archivo le permite añadir al Content un StreamContent
* El contenido del archivo se enviará como una secuencia de bytes
* Body - El parámetro body debe contener el nombre del archivo que se envía, tal como lo devuelve la acción Download
* Puede combinar la acción Download para obtener el contenido de un archivo desde cualquier URL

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

Hay acciones disponibles para realizar operaciones relacionadas con SFTP:

* SftpListFiles - Devuelve una lista de archivos
* SftpDownload - Descarga archivos
* SftpUpload - Sube archivos
* SftpMoveTo - Mueve archivos entre carpetas

#### Configuración {#configuration-10}

Hay configuraciones que es necesario aplicar en el automation workflow para realizar las acciones correctamente.

Consulte la descripción de la plantilla para saber qué parámetros deben enviarse en cada acción.

Autentíquese con `ftpPassword` o con un archivo de clave privada en `ftpPrivateKey` (y `ftpPrivateKeyPassword` cuando la clave está protegida con contraseña). Uno de los dos es obligatorio.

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

#### Descripción de la plantilla {#template-description-11}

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

* actionType – El tipo de acción debe ser uno de los siguientes: SftpListFiles,
* name - El nombre de la acción
* next - La acción que se disparará después de que se complete la acción actual
* ftpHostIp – El host al que conectarse (p. ej.: dirección IP o URL)
* ftpUsername – El nombre de usuario que se usará para conectarse al SFTP
* ftpPassword – La contraseña del usuario que se usará para conectarse al SFTP
* ftpPath - Se usa para identificar el directorio en el que debe buscarse el archivo
* fileNameContains – La acción filtrará la lista de archivos mostrando solo los archivos que contienen el valor de este
  parámetro
* fileNameEndsWith – La acción filtrará la lista de archivos mostrando solo los archivos que terminan con el valor de este
  parámetro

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

* actionType – El tipo de acción debe ser uno de los siguientes: SftpDownload,
* name - El nombre de la acción
* next - La acción que se disparará después de que se complete la acción actual
* ftpHostIp – El host al que conectarse (p. ej.: dirección IP o URL)
* ftpUsername – El nombre de usuario que se usará para conectarse al SFTP
* ftpPassword – La contraseña del usuario que se usará para conectarse al SFTP
* ftpPath - Se usa para identificar en qué directorio está el archivo
* fileName - El nombre del archivo que se descargará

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

* actionType – El tipo de acción debe ser uno de los siguientes: SftpUpload
* name - El nombre de la acción
* next - La acción que se disparará después de que se complete la acción actual
* ftpHostIp – El host al que conectarse (p. ej.: dirección IP o URL)
* ftpUsername – El nombre de usuario que se usará para conectarse al SFTP
* ftpPassword – La contraseña del usuario que se usará para conectarse al SFTP
* ftpPath - Se usa para identificar el directorio en el que debe colocarse el archivo
* filePath

* Se usa para identificar la ruta completa del archivo en caso de que esté en una carpeta temporal (resultado de la acción Download)
* El valor debe tener la ruta completa, incluidos el nombre del archivo y la extensión
    * p. ej. "C:\Folder\test.png"
    * fileName - El nombre que tendrá el archivo cuando se suba al SFTP, incluida la extensión del archivo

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

* actionType – El tipo de acción debe ser uno de los siguientes: SftpMoveTo
* name - El nombre de la acción
* next - La acción que se disparará después de que se complete la acción actual
* ftpHostIp – El host al que conectarse (p. ej.: dirección IP o URL)
* ftpUsername – El nombre de usuario que se usará para conectarse al SFTP
* ftpPassword – La contraseña del usuario que se usará para conectarse al SFTP
* ftpPath - Se usa para identificar el directorio de origen
* ftpToPath - Se usa para identificar el directorio de destino en el que debe colocarse el archivo
* fileName- El nombre del archivo que se moverá entre rutas

</TabItem>

</Tabs>

---

### OAuth2Authentication {#oauth2authentication}

Crea una autenticación OAuth2 basada en el Authorization Code Flow (definido
en [OAuth 2.0 RFC 6749, sección 4.1](https://tools.ietf.org/html/rfc6749#section-4.1))

<i> Como las aplicaciones web normales son aplicaciones del lado del servidor en las que el código fuente no está expuesto públicamente, pueden usar el Authorization Code Flow,
que intercambia un Authorization Code por un token. Su aplicación debe ser del lado del servidor porque durante este intercambio también debe pasar el Client Secret de su aplicación,
que debe mantenerse siempre seguro, y tendrá que almacenarlo en su cliente. </i>

#### Configuración {#configuration-11}

Para configurar esta acción, hay un parámetro obligatorio que es necesario establecer:

* oauthClientId - Id de cliente
* oauthClientSecret - Contraseña del cliente
* oauthBaseUrl - Url del servidor de autorización
* oauthScope - Filtro de aplicación para limitar el acceso
* oauthCallbackUrl - Dirección de retorno definida por el proveedor en Authorized redirect URIs
* oauthUseStateVerification - Si se establece, activa la verificación de ataques CSRF - El valor predeterminado es `False`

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

#### Descripción de la plantilla {#template-description-12}

* actionType - El tipo de acción es OAuth2Authentication
* name - El nombre de la acción es personalizado
* next - La acción siguiente que se ejecutará después de que la ejecución del subWorkflow llegue a su acción Result
* oauthClientId - Id de cliente
* oauthClientSecret - Secreto del cliente
* oauthBaseUrl - Url base del servidor de autenticación
* oauthScope - Ámbito de autenticación
* oauthCallbackUrl - Url de retorno
* oauthUseStateVerification - Verificación de ataques CSRF

#### Uso {#usage}

El resultado es la respuesta con el token que devuelve el servidor de autorización:

```json title="Example Result"
{
  "access_token": "<access-token>",
  "expires_in": 14400,
  "refresh_token": "<refresh-token>",
  "token_type": "Bearer"
}
```

### AzureAdAuthentication {#azureadauthentication}

La acción AzureAdAuthentication le permite obtener un token de autenticación del Azure Active Directory
para un Resource especificado usando credenciales.

#### Configuración {#configuration-12}

Los permisos de Azure Active Directory asignados al token se definen en la aplicación de Azure Active Directory.

Hay configuraciones que es necesario aplicar en el automation workflow para realizar las acciones correctamente.

Consulte la descripción de la plantilla para saber qué parámetros deben enviarse en cada acción.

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

#### Descripción de la plantilla {#template-description-13}

* actionType – El tipo de acción es AzureAdAuthentication
* name - El nombre de la acción
* next - La acción que se disparará después de que se complete la acción actual
* tenantId - Id del tenant de Microsoft Active Directory
* clientId - Id del App Registration de Microsoft en Azure AD
* clientSecret - Secreto del App Registration de Microsoft
* resource - El ámbito de la autorización. El valor predeterminado es Microsoft Graph

### AzureAdCertificateAuthentication {#azureadcertificateauthentication}

La acción AzureAdCertificateAuthentication le permite obtener un token de autenticación del Azure Active Directory
para un Resource especificado usando un certificado.

#### Configuración {#configuration-13}

Los permisos de Azure Active Directory asignados al token se definen en la aplicación de Azure Active Directory.

Hay configuraciones que es necesario aplicar en el automation workflow para realizar las acciones correctamente.

Consulte la descripción de la plantilla para saber qué parámetros deben enviarse en cada acción.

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

#### Descripción de la plantilla {#template-description-14}

* actionType – El tipo de acción es AzureAdCertificateAuthentication
* name - El nombre de la acción
* next - La acción que se disparará después de que se complete la acción actual
* tenantId - Id del tenant de Microsoft Active Directory
* clientId - Id del App Registration de Microsoft en Azure AD
* certificatePfx - nombre del certificado pfx que se usa.
* certificatePfxPassword - contraseña del certificado pfx.
* resource - El ámbito de la autorización. El valor predeterminado es Microsoft Graph

## Datos y mapeo {#data--mapping}

Dé nueva forma a los datos, valídelos, consúltelos y almacénelos mientras pasan de una acción a otra.

### Map {#map}

La acción Map le permite mapear el Result de acciones anteriores a una lista de propiedades de clave/valor.

#### Configuración {#configuration-14}

Para ello es obligatorio rellenar un parámetro:

* values - Los valores mapeados estarán disponibles en el resultado de la acción Map (Content)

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

MapfromObject permite mapear nombres de formulario a propiedades. Al pasar una plantilla de objeto con los
valores mapeados desde body, se genera un nuevo objeto json similar a data pero con los valores
mapeados por nombre desde body.

#### Configuración {#configuration-15}

Para configurar esta acción, hay algunos parámetros obligatorios que es necesario establecer:

* Data - Plantilla de datos cuyos valores son los nombres de las propiedades de body.
* Body - El body con el contenido.

```json title="Template"
{
  "actionType": "MapFromObject",
  "name": "MapFromObject",
  "next": "Exit",
  "data": "{\"name\":\"firstName\",\"years\":\"age\"}",
  "body": "{\"firstName\":\"John\",\"lastName\":\"Doe\",\"age\":\"30\"}"
},
```

#### Descripción de la plantilla {#template-description-15}

* actionType - El tipo de acción es MapFromObject
* name - El nombre de la acción es personalizado
* next - La acción siguiente que se ejecutará después de que la ejecución del subWorkflow llegue a su acción Result
* data - Los datos de plantilla a partir de los cuales se mapea el nombre de la propiedad
* body - El payload del body con los datos que se obtienen

#### Uso {#usage-1}

El resultado tendrá el formato de Data con los valores sustituidos desde Body:

```json title="Example"
{
  "name": "John",
  "years": "30"
}
```

### Merge {#merge}

La acción Merge le permite combinar un Result Json de una acción anterior con una lista de propiedades de clave/valor. Esta acción permite actualizar propiedades
del Json Body.

#### Configuración {#configuration-16}

Para ello es obligatorio rellenar un parámetro:

* Payload - Un Json Body
* values - Los valores mapeados estarán disponibles en el resultado de la acción Merge (Content)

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

La acción XmlMap le permite analizar una cadena XML y convertirla en una lista de propiedades de clave/valor usando XPath.

#### Configuración {#configuration-17}

Para configurar esta acción, hay algunos parámetros obligatorios que es necesario establecer:

* xmlData - Una cadena Xml que representa un documento Xml
* Values - Los valores mapeados estarán disponibles en el resultado de la acción Map (Content)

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

#### Descripción de la plantilla {#template-description-16}

* actionType - El tipo de acción es XmlMap
* name - El nombre de la acción es personalizado
* next - La acción siguiente que se ejecutará después de que la ejecución del subWorkflow llegue a su acción Result
* namespaces - Espacios de nombres Xml usados en el documento Xml
* xmlData - Una cadena Xml que representa un documento Xml
* Values - Los valores mapeados estarán disponibles en el resultado de la acción Map (Content)

### ConvertFromJsonDataTable {#convertfromjsondatatable}

Permite convertir JSON entre formatos. Convierte del formato "DataTable" al formato estándar.

#### Configuración {#configuration-18}

Para configurar esta acción, hay un parámetro obligatorio que es necesario establecer:

* columns - Matriz con la definición de columnas `[{"name":"Tenant","type":"string"},{"name":"Timestamp","type":"datetime"}]`
* rows - Matriz con los valores de las filas `[["SkillsWorkflow","2023-05-02T00:00:00Z"]]`

```json title="Template"
{
  "actionType": "ConvertFromJsonDataTable",
  "name": "ConvertFromJsonDatatable",
  "next": "Exit",
  "columns": "{{['GetAppInsightsData'].Content.tables[0].columns}}",
  "rows": "{{['GetAppInsightsData'].Content.tables[0].rows}}"
},
```

#### Descripción de la plantilla {#template-description-17}

* actionType - El tipo de acción es ConvertFromJsonDataTable
* name - El nombre de la acción es personalizado
* next - La acción siguiente que se ejecutará después de que la ejecución del subWorkflow llegue a su acción Result
* columns - Matriz con la definición de columnas
* rows - Matriz con los valores de las filas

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

El JSON original:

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

El resultado será el JSON transformado:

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

Valida los campos obligatorios en un payload json específico. Se comprueba si una lista de propiedades falta, es nula o está vacía.
En ese caso la acción devuelve una lista de errores y sale por ExitOnError.

#### Configuración {#configuration-19}

Para configurar esta acción, hay parámetros obligatorios que es necesario establecer:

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

#### Descripción de la plantilla {#template-description-18}

* actionType - El tipo de acción es ValidateJson
* payload - payload json que se verifica
* requiredProperties - Lista de nombres de propiedad que se verifican
* next - Acción siguiente en caso de que todo esté verificado
* nextOnError - Acción siguiente si falta alguna de las propiedades obligatorias o es nula

### SetParameter {#setparameter}

SetParameter crea un parámetro en el contexto con el valor como resultado (variable).
Un parámetro definido en el workflow principal también se puede leer desde sus subworkflows.

#### Configuración {#configuration-20}

```json title="Template"
{
  "actionType": "SetParameter",
  "name": "MyParameter",
  "next": "Exit",
  "parameterName": "MyParameter",
  "value": "{{['#HttpRequest'].Host}}"
},
```

#### Descripción de la plantilla {#template-description-19}

* actionType - El tipo de acción es SetParameter
* name - El nombre de la acción es personalizado
* next - La acción siguiente que se ejecutará después de que la ejecución del subWorkflow llegue a su acción Result
* parameterName - El nombre del parámetro.
* value - Valor del parámetro.

#### Uso {#usage-3}

El parámetro se puede usar llamando al parámetro del contexto por su nombre: `{{['MyParameter']}}`

### ConfigurationKeys {#configurationkeys}

ConfigurationKeys permite recuperar una Configuration Key de Skills Workflow y almacenar el valor como un parámetro.

#### Configuración {#configuration-21}

Para configurar esta acción, hay un parámetro obligatorio que es necesario establecer:

* value - Nombre de clave de la configuration key

```json title="Template"
{
  "actionType": "ConfigurationKeys",
  "name": "GetConfigurationKeys",
  "next": "Exit",
  "value": "MyServerConfiguration"
},
```

#### Descripción de la plantilla {#template-description-20}

* actionType - El tipo de acción es ConfigurationKeys
* name - El nombre de la acción es personalizado
* next - La acción siguiente que se ejecutará después de que la ejecución del subWorkflow llegue a su acción Result
* value - Nombre de clave de la configuration key

#### Uso {#usage-4}

El resultado será el parámetro value de las configuration Keys:

```json title="Template"
{
  "TenantId": "d*******-3***-4***-a***-8***********",
  "ClientId": "3*******-1***-4***-8***-e***********",
  "ClientSecret": "y*******.f****~5*******.6**.n*****",
  "apiUrl": "h****://g*****.c**/S*************/M**********.g**"
},
```

### AnalyticsNamedQuery {#analyticsnamedquery}

La acción AnalyticsNamedQuery permite ejecutar una Named Query en el Analytics Service.

#### Configuración {#configuration-22}

Para configurar esta acción, hay parámetros obligatorios que es necesario establecer:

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

#### Descripción de la plantilla {#template-description-21}

* actionType - El tipo de acción es AnalyticsNamedQuery
* name - El nombre de la acción es personalizado
* next - La acción siguiente que se ejecutará
* body - Los parámetros de la consulta que estarán disponibles
* NamedQuery - El nombre de la consulta.

## Archivos y documentos {#files--documents}

Mueva archivos y genere documentos estructurados a partir de los datos del workflow.

### Download {#download}

La acción Download le permite descargar el contenido de un archivo desde una URL específica.

#### Configuraciones {#configurations-1}

Para ello es obligatorio rellenar un parámetro:

* url - La URL desde la que se descarga el archivo

```json title="Template"
{
  "actionType": "Download",
  "name": "DownloadFile",
  "next": "UploadFile",
  "url": "{{['GetProjectFile']$.Content.Uri}}"
},
```

#### Descripción de la plantilla {#template-description-22}

* actionType – El tipo de acción es Download
* name - El nombre de la acción
* next - La acción que se disparará después de que se complete la acción actual
* url - La URL desde la que se descarga el archivo

### Csv {#csv}

La acción CreateCsv le permite exportar datos como un archivo CSV.

Para ello, es obligatorio rellenar 2 parámetros:

* Data
* DataColumns

#### Configuración {#configuration-23}

Para configurar esta acción, hay parámetros que se pueden establecer:

* Data
  Este campo debe rellenarse con una matriz de datos
  El campo "Data" suele proceder del resultado de la acción anterior

    * es decir, el Automation Workflow tiene una acción para obtener los datos de Execute Global Query

* DataColumns
  Este campo debe contener una lista de cabeceras que se tienen en cuenta de la acción con los datos
  Este campo funciona como un filtro para seleccionar qué columnas deben incluirse en el archivo .CSV
* Delimiter
  El delimitador que se usará para separar data y dataColumns
* HasHeaderRecord
  Campo verdadero/falso para que la cabecera aparezca en la primera fila al exportar el .CSV
* Quote
  Si es necesario, puede establecer el carácter de comillas que debe usarse para separar los valores de las columnas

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

#### Descripción de la plantilla {#template-description-23}

* actionType - El tipo de acción es CreateCsv
* name - El nombre de la acción es personalizado
* next - La acción siguiente
* hasHeaderRecord - El campo que indica si al exportar deben incluirse las cabeceras
* data - Los datos en JSON que se tienen en cuenta para la exportación
* dataColumns - Las columnas que deben exportarse
* delimiter - El delimitador de columnas, p. ej. "," , "\t" , ";", etc
* quote - El valor de la columna irá dentro del carácter establecido en quote, p. ej. "\"" para poner los valores de las columnas
  entre "

---

### CSVMap {#csvmap}

La acción CSVMap convierte datos CSV (Comma-Separated Values) en una matriz JSON. Es útil cuando las API externas devuelven respuestas como archivos o cadenas CSV que deben procesarse como objetos JSON.

#### Configuración {#configuration-24}

Para configurar esta acción, es necesario establecer los parámetros siguientes:

* **data** - El contenido de la cadena CSV que se analiza (puede usar interpolación, p. ej., `{{['csvResponse']}}`)
* **namesInFirstRow** - Booleano que indica si la primera fila contiene las cabeceras de columna. Si es false, las columnas se nombran automáticamente como Field1, Field2, etc.
* **delimiter** (opcional) - El carácter delimitador. El valor predeterminado es la coma (,)
* **selectColumns** (opcional) - Matriz de nombres de columna que se incluyen en la salida. Se ignora cuando namesInFirstRow es false
* **next** - La acción siguiente que se ejecutará después de que termine el análisis del CSV
* **ignoreSaveToContext** (opcional) - Si es true, el resultado no se guarda en el contexto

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

#### Descripción de la plantilla {#template-description-24}

* **actionType** - El tipo de acción es CsvMap
* **name** - El nombre de la acción es personalizado
* **next** - La acción siguiente que se ejecutará después de que termine el análisis del CSV
* **data** - El contenido de la cadena CSV que se analiza (puede hacer referencia a resultados de acciones anteriores)
* **namesInFirstRow** - Booleano. El valor predeterminado es false. Si es true, la primera fila contiene las cabeceras de columna. Si es false, las columnas se nombran automáticamente como Field1, Field2, etc.
* **delimiter** - Opcional. El carácter delimitador para separar los valores (predeterminado: ","). Otros delimitadores habituales: "\t" (tabulador), ";" (punto y coma)
* **selectColumns** - Opcional. Matriz de nombres de columna para filtrar e incluir en el resultado (solo disponible cuando namesInFirstRow es true). Coincidencia sin distinguir mayúsculas de minúsculas
* **ignoreSaveToContext** - Opcional. Si es true, el resultado no se guarda en el contexto

#### Formato de salida {#output-format}

La acción CSVMap convierte las filas CSV en una matriz JSON de objetos.

##### Con cabeceras (namesInFirstRow: true) {#with-headers-namesinfirstrow-true}

Datos CSV de entrada:

```csv
Name,Age,City
John,30,NewYork
Jane,25,London
```

Salida:

```json title="Output"
[
  {"Name":"John","Age":"30","City":"NewYork"},
  {"Name":"Jane","Age":"25","City":"London"}
]
```

##### Sin cabeceras (namesInFirstRow: false) {#without-headers-namesinfirstrow-false}

Cuando no hay cabeceras, las columnas se nombran automáticamente como Field1, Field2, Field3, etc.

Datos CSV de entrada:

```csv
John,30,NewYork
Jane,25,London
```

Salida:

```json title="Output"
[
  {"Field1":"John","Field2":"30","Field3":"NewYork"},
  {"Field1":"Jane","Field2":"25","Field3":"London"}
]
```

#### Ejemplos de uso {#usage-examples}

##### Ejemplo 1: Fila de cabecera con selección de columnas {#example-1-header-row-with-column-selection}

Datos CSV de entrada (delimitados por punto y coma):

```csv
Nome do funcionário;ID do funcionário;Departamento;Entrada 1;Saída 1;Entrada 2;Saída 2
John Doe;12345;Engineering;09:00;12:00;13:00;18:00
Jane Smith;67890;Marketing;08:30;12:30;13:30;17:30
```

Configuración:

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

Resultado (se accede con `{{['ParseTimesheet']$.Content}}`):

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

##### Ejemplo 2: Fila de cabecera con todas las columnas {#example-2-header-row-with-all-columns}

Si no se especifica `selectColumns`, se incluyen todas las columnas:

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

##### Ejemplo 3: Sin fila de cabecera (nombres automáticos) {#example-3-without-header-row-auto-naming}

Cuando los datos CSV no tienen cabeceras, los nombres de columna se generan automáticamente como Field1, Field2, Field3, etc.

Datos CSV de entrada:

```csv
John Doe,john@example.com,Engineering
Jane Smith,jane@example.com,Marketing
```

Configuración:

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

Resultado (columnas con nombre automático):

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


#### Registro {#logging}

La acción registra:
* El número de registros que se procesan
* Las columnas seleccionadas (cuando se aplica un filtro de columnas)
* Los nombres de columna generados automáticamente (cuando no hay cabeceras)

---

### CreatePdfFromDocument {#createpdffromdocument}

La acción CreatePdfFromDocument le permite descargar un pdf de un documento existente usando un layout ya existente

#### Configuración {#configuration-25}

Para ello es obligatorio rellenar un parámetro:

* documentType - El tipo del documento del que se crea el Pdf
* documentId - El id del documento
* layoutId - El Id del layout que se usa para crear el Pdf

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

#### Descripción de la plantilla {#template-description-25}

* actionType – El tipo de acción es CreatePdfFromDocument
* name - El nombre de la acción
* next - La acción que se disparará después de que se complete la acción actual
* documentType - Tipo de documento. p. ej.: "Expense", "Project", "Deliverable"
* documentId - El Id del documento deseado
* layoutId - El id del layout usado para crear el pdf

## Listas {#lists}

Cree y actualice listas guardadas en el contexto del workflow.

### CreateList {#createlist}

La acción CreateList permite crear una lista (Array) de valores almacenada como un parámetro en el contexto.
Una lista creada en el workflow principal también se puede leer desde sus subworkflows.

#### Configuración {#configuration-26}

Para configurar esta acción, hay algunos parámetros obligatorios que es necesario establecer:

* listName - El nombre de la lista.
* listValues - Opcional. Los valores que se guardan en la lista. Sin él, se crea una lista vacía.

Parámetros opcionales:

* distinct - Establecido en 'true', la lista solo almacena valores distintos (quita los duplicados).
* ignoreEmpty - Establecido en 'true', la lista solo almacena valores no vacíos.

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

#### Descripción de la plantilla {#template-description-26}

* actionType - El tipo de acción es CreateList
* name - El nombre de la acción es personalizado
* next - La acción siguiente que se ejecutará después de que la ejecución del subWorkflow llegue a su acción Result

#### Uso {#usage-5}

La lista se puede usar llamando al parámetro del contexto por su nombre: `{{['MyList']}}`

### AddToList {#addtolist}

La acción AddToList permite actualizar una lista (Array) existente de valores almacenada como un parámetro en el contexto, añadiendo nuevos valores al final.

#### Configuración {#configuration-27}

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

#### Descripción de la plantilla {#template-description-27}

* actionType - El tipo de acción es AddToList.
* name - El nombre de la acción es personalizado.
* next - La acción siguiente que se ejecutará después de que la ejecución del subWorkflow llegue a su acción Result.
* listName - El nombre de la lista.
* listValues - Valores mapeados al resultado de la lista.
* distinct - parámetro opcional para quitar los duplicados.
* ignoreEmpty - parámetro opcional para quitar los valores vacíos.

### RemoveFromList {#removefromlist}

La acción RemoveFromList permite quitar valores de una lista (Array) existente de valores almacenada como un parámetro en el contexto.

#### Configuración {#configuration-28}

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

#### Descripción de la plantilla {#template-description-28}

* actionType - El tipo de acción es RemoveFromList.
* name - El nombre de la acción es personalizado.
* next - La acción siguiente que se ejecutará después de que la ejecución del subWorkflow llegue a su acción Result.
* listName - El nombre de la lista.
* removeValues - Valores que se quitan del resultado de la lista.

## Mensajería y plantillas {#messaging--templates}

Llegue a las personas y genere contenido a partir de plantillas.

### E-mail {#e-mail}

La acción Email le permite enviar correos electrónicos.

#### Configuraciones {#configurations-2}

Para ello, es obligatorio rellenar algunos parámetros:

* body - El cuerpo del correo electrónico
* subject - El asunto del correo electrónico
* fromDisplayName - El nombre visible que aparecerá en el remitente
* toAddress - La dirección de correo electrónico a la que debe enviarse el correo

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

#### Descripción de la plantilla {#template-description-29}

* actionType – El tipo de acción es Email
* name - El nombre de la acción
* next - La acción que se disparará después de que se complete la acción actual
* body - El cuerpo que debe enviarse en el cuerpo del correo electrónico. También admite HTML
* subject - El asunto del correo electrónico
* fromDisplayName - El nombre visible que aparecerá en el remitente
* toAddress - La dirección de correo electrónico a la que debe enviarse el correo
* attachments - Opcional. Nombres de los archivos que se adjuntan al correo electrónico
* attachmentList - Opcional. Una matriz JSON con los nombres de los archivos que se adjuntan, por ejemplo el resultado de una acción anterior

---

### ApplyTemplate {#applytemplate}

La acción `ApplyTemplate` genera texto o HTML dinámico usando el [lenguaje de plantillas Liquid](https://shopify.github.io/liquid/).

La acción recibe:

- **body** – La plantilla Liquid que se renderiza.
- **data** – Un objeto JSON que contiene los valores disponibles para la plantilla Liquid. Las expresiones como `{{['ActionName']}}` se resuelven aquí antes de renderizar.

Liquid admite:

- **Objetos** para mostrar valores: `{{ variable }}`
- **Etiquetas** para condiciones y bucles: `{% if %}`, `{% for %}`
- **Filtros** para transformar valores: `{{ value | upcase }}`

#### Configuración {#configuration-29}

```json
{
  "actionType": "ApplyTemplate",
  "name": "BuildDocumentTypeMessage",
  "next": "Exit",
  "body": "<p>Document Type: {{ documentType }}</p>",
  "data": "{\"documentType\":\"Skill.Module.BusinessObjects.CommercialClient\"}"
}
```

El resultado renderizado es:

```html
<p>Document Type: Skill.Module.BusinessObjects.CommercialClient</p>
```

#### Contenido condicional {#conditional-content}

Use las etiquetas de Liquid para renderizar contenido de forma condicional.

```json
{
  "actionType": "ApplyTemplate",
  "name": "BuildStatusMessage",
  "next": "Exit",
  "body": "{% if approved %}<p>{{ documentName }} was approved.</p>{% else %}<p>{{ documentName }} is awaiting approval.</p>{% endif %}",
  "data": "{\"documentName\":\"Campaign Brief\",\"approved\":true}"
}
```

#### Iterar sobre matrices {#iterating-over-arrays}

Use la etiqueta `for` para recorrer matrices.

```json
{
  "actionType": "ApplyTemplate",
  "name": "BuildUserList",
  "next": "Exit",
  "body": "<ul>{% for user in users %}<li>{{ user.name }}</li>{% endfor %}</ul>",
  "data": "{\"users\":[{\"name\":\"Adam\"},{\"name\":\"Maria\"}]}"
}
```

El resultado renderizado es:

```html
<ul>
  <li>Adam</li>
  <li>Maria</li>
</ul>
```

#### Usar filtros {#using-filters}

Los filtros transforman los valores antes de que se rendericen.

```liquid
{{ documentName | upcase }}
{{ userName | default: "Unknown user" }}
{{ description | escape }}
```

Los filtros se pueden encadenar:

```liquid
{{ userName | capitalize | prepend: "Hello " }}
```

#### Parámetros {#parameters}

| Parámetro | Descripción |
|-----------|-------------|
| `actionType` | Debe ser `ApplyTemplate`. |
| `name` | Nombre único de la acción. |
| `next` | Acción siguiente que se ejecuta. |
| `body` | La plantilla Liquid que se renderiza. |
| `data` | Objeto JSON cuyas propiedades están disponibles dentro de la plantilla Liquid. |

> **Nota:** Como `body` y `data` son cadenas JSON dentro de la definición de la automatización, recuerde escapar las comillas (`\"`) donde sea necesario.
