---
title: "EAS: Referencia Técnica"
description: "Especificación de interfaz de la integración con EAS: archivos JSON intercambiados por SFTP, convenciones de nomenclatura y mapeos campo a campo."
sidebar_label: Referencia Técnica
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::info Referencia técnica
Esta página es la especificación de interfaz de la integración con EAS: formatos de archivo, convenciones de nomenclatura y mapeos campo a campo. Está dirigida al equipo que implementa el intercambio.

Para saber qué hace esta integración y cómo se configura, consulte **[EAS](./)**.
:::

### Motivo {#cause}

Había la necesidad de intercambiar datos entre EAS y Skills Workflow

---

### Tecnología de Transferencia de Archivos {#file-transfer-technology}

Los archivos JSON se transferirán a través de un servidor SFTP. El servidor debe configurarlo la Agencia, y las credenciales deben facilitarse a Skills Workflow. Los archivos relativos a transferencias de datos deben colocarse en el directorio Data del servidor SFTP. Los archivos relativos a solicitudes de proceso deben colocarse en el directorio Process del servidor SFTP.

---

### Convenciones de Nomenclatura de Archivos {#file-naming-conventions}

Cada nombre de archivo JSON tendrá un prefijo, un cuerpo y un sufijo. El nombre transmitirá tanto a la Agencia como a Skills Workflow la intención y el contenido del archivo, como se describe a continuación. El formato del nombre de archivo será el siguiente: prefix_body_suffix.json

Prefijo

El prefijo del nombre de archivo constará de dos caracteres. El primer carácter indica quién originó el archivo. El segundo carácter indica el tipo de información que contiene el archivo.

Primer carácter

- A: originado por la Agencia
- S: originado por Skills Workflow

Segundo carácter

- D: datos
- P: comando de proceso
- R: resultados de datos o de proceso

#### Cuerpo {#body}

El cuerpo del nombre de archivo se usa simplemente para dar un nombre descriptivo o para designar un contenido concreto.

#### Sufijo {#suffix}

El sufijo del nombre de archivo se usa para garantizar un nombre de archivo único e implica un orden de proceso cuando existen varios archivos con el mismo prefijo y cuerpo. El sufijo es simplemente la fecha y la hora relevantes para el contenido del archivo, con el siguiente formato: YYYYMMDDHHmmss.

- YYYY: el año, con cuatro caracteres
- MM: el mes, con dos caracteres, rellenado con un cero a la izquierda cuando es necesario (01-12)
- DD: el día del mes, con dos caracteres, rellenado con un cero a la izquierda cuando es necesario (01-31)
- HH: la hora, con dos caracteres, en formato de 24 horas, rellenada con un cero a la izquierda cuando es necesario (00-23)
- mm: el minuto, con dos caracteres, rellenado con un cero a la izquierda cuando es necesario (00-59)
- ss: el segundo, con dos caracteres, rellenado con un cero a la izquierda cuando es necesario (00-59)

#### Ejemplos de Nomenclatura de Archivos {#file-naming-examples}

A continuación se muestran ejemplos de nombres de archivo. Los detalles de las plantillas JSON vienen después.

- AD_LeaveBalance_20180815090119.json: archivo originado por la Agencia, que contiene datos de Leave Balance para que los consuma Skills Workflow.
- AD_LeaveBalance_20180815090119.json: archivo originado por Skills Workflow, que contiene los resultados de los datos de Leave Balance enviados en el archivo AD_LeaveBalance_20180815090119.json.
- AD_TimeBatch_20180801000000.json: archivo originado por la Agencia, que contiene datos de Time Batch para que los consuma Skills Workflow.
- SR_TimeBatch_20180801000000.json: archivo originado por Skills Workflow, que contiene los resultados de los datos de Time Batch enviados en el archivo AD_TimeBatch_20180801000000.json.
- SP_CreateJobJacket_20180815144600.json: archivo originado por Skills Workflow con el comando de proceso para crear un job jacket.
- AR_CreateJobJacket_20180815144600.json: archivo de resultados de la Agencia en respuesta a la solicitud del comando (SP_CreateJobJacket_20180815144600.json) para crear un job jacket

### Plantillas JSON {#json-templates}

Esta sección describe las plantillas JSON de los procesos de intercambio conocidos actualmente. El consumidor de los archivos JSON eliminará el archivo del servidor SFTP cuando se haya procesado, sea cual sea el resultado del proceso: éxito, fallo u otro.

<Tabs
groupId="actions"
defaultValue="users"
values={[
{label: 'Usuarios', value: 'users'},
{label: 'Ausencias', value: 'leaves'},
{label: 'Timesheets', value: 'time sheets'},
{label: 'Grupo de clientes', value: 'client group'},
{label: 'Cliente', value: 'client'},
{label: 'Producto', value: 'product'},
{label: 'Job Jacket', value: 'job jacket'},
{label: 'Data Result', value: 'data result'},
]
}>

<TabItem value="users">

<h3> </h3>

Contendrá la información de usuarios solicitada por Skills Workflow. La frecuencia será de al menos una vez al día, pero puede ser de varias veces al día. Los datos de usuario se basan en una combinación de información de Reach y de Active Directory. Los datos de Reach solo se capturan una vez al día, pero los cambios en Active Directory pueden producirse en cualquier momento.

La integración no impide la creación manual de usuarios.

Para que los usuarios no se inactiven por no estar en el archivo, hay un campo en los ajustes del Integrator que permite definir cuántos días tendrá el usuario antes de ser inactivado si no viene en el archivo.

- Expiration Days

<h3> Nombre del Archivo </h3>

El nombre de archivo que se usará siempre para este archivo: AD_UserAccounts_YYYYMMDDHHmmss.json, donde el sufijo YYYYMMDDHHmmss indica la fecha de referencia. Sustituye la información de cualquier archivo anterior.

Directorio del Archivo

Este archivo debe colocarse en el directorio Data del servidor SFTP.

<h3> Plantilla </h3>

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

useraccounts: objeto principal

- asofdate: fecha a partir de la cual los datos son relevantes
- recordcount: el número de registros de usuario contenidos en la lista de objetos users
- users: objeto que contiene una lista de objetos de usuario.
  - userid: (UID) - Identificador de cadena único de un registro de usuario - En este caso se envía a Skills Workflow el SAM Account Name.
  - personalid - (UID) - Identificador de cadena único de un registro de usuario - El personalid del usuario en EAS. -
  - company: el código de la empresa asignada al usuario
  - fullname: el nombre completo del usuario
  - divisionid: el divisionid - se comprobará con el Division Code de SW
  - departmentid: el departmentid - se comprobará con el Department Code de SW
  - position: el cargo del usuario
  - directmanagerid: el SAM Account Name del responsable directo
  - timeapproverid: el SAM Account Name del aprobador de tiempo
  - workphone: número de teléfono de trabajo del usuario
  - email: dirección de correo electrónico del usuario
  - username: SamAccountName (nombre de inicio de sesión) del usuario
  - scheduledhours: número de horas que el usuario tiene programado trabajar en una semana
  - contracttype: Full-Time/Part-Time/Freelancer
  - hiredate: fecha de contratación real para los empleados, fecha de creación en Active Directory para los Freelancers
  - enddate: fecha de baja real para los empleados, fecha de expiración en Active Directory para los Freelancers

Archivo UserAccount Skills Workflow Descripción

userid SAM Account Name User ExternalId (UID) - Identificador de cadena único de un registro de usuario
personalid User Id User ExternalNumber (UID) - Identificador de cadena único de un registro de usuario - cambia cada vez que el usuario cambia de tipo de contrato
company CompanyCode Company CompanyCode El código de la empresa asignada al usuario
fullname Nombre completo del usuario Employee Name El nombre completo del usuario
divisionid Division Id Division DivisionCode El valor debe existir en Skills Workflow
departmentid Department ID Department DepartmentCode El valor debe existir en Skills Workflow
position Cargo del usuario User UserType El valor debe existir en Skills Workflow
directmanagerid El SAM Account Name del responsable directo User ResponsibleExternalId
timeapproverid Aprobador de timesheets N/a N/a
workphone Número de teléfono de trabajo del usuario User Phone
email Dirección de correo electrónico del usuario User E-mail
username SamAccountName (nombre de inicio de sesión) del usuario User SSOUsername
scheduledhours Número de horas que el usuario tiene programado trabajar en una semana User Minimum Weekly Hours Para las horas mínimas diarias dividimos el valor entre 5
contracttype Full-Time/Part-Time/Freelancer User UserType
hiredate Fecha de contratación real para los empleados, fecha de creación en Active Directory para los Freelancers User HireDate
enddate Fecha de baja real para los empleados, fecha de expiración en Active Directory para los Freelancers User EndDate

</TabItem>

<TabItem value="leaves">

<h3></h3>

Contendrá el derecho anual de cada empleado para los tipos de ausencia específicos, así como el tiempo disfrutado de cada tipo de ausencia.

<h3> Nombre del Archivo </h3>

El nombre de archivo que se usará siempre para este archivo: AD_LeaveEntitlement_YYYYMMDDHHmmss.json, donde el sufijo YYYYMMDDHHmmss indica la fecha de referencia. Sustituye la información de cualquier archivo anterior.

<h3> Directorio del Archivo </h3>

Este archivo debe colocarse en el directorio Data del servidor SFTP.

Plantilla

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

- actionType: el actionType debe ser Rest para las acciones Rest
- name - El nombre de la acción
- next - La acción que se disparará después de que se complete la acción actual
- Method - Debe definirse según el método que se vaya a aplicar
- url - La URL a la que se llamará
- bodyMediaType - Permite gestionar las cabeceras y el cuerpo de la solicitud.

leaveentitlement: objeto principal

- asofdate: fecha en la que se creó el archivo
- recordcount: número de cuentas de usuario en los datos
- userentitlement: array que contiene 1 o más registros de usuario
  - userid: (SSO Name) identificador único de cada usuario
  - personid: Person ID del usuario
  - effectivedate: fecha a partir de la cual los derechos son efectivos. El tiempo disfrutado antes de esta fecha no debe usarse en ningún cálculo sobre la cantidad del derecho.
  - personalleave: objeto Person Leave
  - personaldays: el número de días personales a los que el usuario tiene derecho desde la fecha efectiva.
  - personaltime: un array que contiene 0 o más objetos de tiempo personal disfrutado.
  - dataid: identificador único del registro de tiempo disfrutado
  - userid: (SSO Name), identificador único de cada usuario
  - personid: Person ID del usuario
  - jobnumber: número de job al que corresponde el tiempo disfrutado
  - functioncode: código de función al que corresponde el tiempo disfrutado
  - itemdate: la fecha a la que corresponde el tiempo disfrutado
  - createdate: la fecha de creación del registro de tiempo
  - hours: el número de horas disfrutadas
  - days: el número de días disfrutados, calculado a partir de las horas
  - sickleave: objeto Sick Leave
  - sickdays: el número de días de enfermedad a los que el usuario tiene derecho desde la fecha efectiva.
  - sicktime: un array que contiene 0 o más objetos de tiempo de enfermedad disfrutado.
  - dataid: identificador único del registro de tiempo disfrutado
  - userid: (SSO Name), identificador único de cada usuario
  - personid: Person ID del usuario
  - jobnumber: número de job al que corresponde el tiempo disfrutado
  - functioncode: código de función al que corresponde el tiempo disfrutado
  - itemdate: la fecha a la que corresponde el tiempo disfrutado
  - createdate: la fecha de creación del registro de tiempo
  - hours: el número de horas disfrutadas
  - days: el número de días disfrutados, calculado a partir de las horas
  - vacationleave: objeto Vacation Leave
  - vacationdays: el número de días de vacaciones a los que el usuario tiene derecho desde la fecha efectiva.
  - vacationtime: un array que contiene 0 o más objetos de tiempo de vacaciones disfrutado.
  - dataid: identificador único del registro de tiempo disfrutado
  - userid: (SSO Name), identificador único de cada usuario
  - personid: Person ID del usuario
  - jobnumber: número de job al que corresponde el tiempo disfrutado
  - functioncode: código de función al que corresponde el tiempo disfrutado
  - itemdate: la fecha a la que corresponde el tiempo disfrutado
  - createdate: la fecha de creación del registro de tiempo
  - hours: el número de horas disfrutadas
  - days: el número de días disfrutados, calculado a partir de las horas

</TabItem>

<TabItem value="time sheets">

<h3></h3>

Contendrá el tiempo registrado, tal como lo solicita Skills Workflow, para facilitar la conciliación de tiempo. Cada archivo contendrá solo el tiempo registrado desde que Skills Workflow consumió el último archivo. La frecuencia será de al menos una vez al día, pero puede ser de varias veces al día. Los datos de usuario se basan en la información de EAS, que puede cambiar en cualquier momento.

<h3> Nombre del Archivo</h3>

El nombre de archivo que se usará siempre para este archivo: AD_TimeBatch_YYYYMMDDHHmmss.json, donde el sufijo YYYYMMDDHHmmss indica la fecha y hora de inicio de este lote de tiempo registrado. Cada archivo es único y no sobrescribe ningún dato anterior.

Directorio del Archivo

Este archivo debe colocarse en el directorio Data del servidor SFTP.

<h3> Plantilla</h3>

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

timebatch: objeto principal

- batchid: id entero único de cada lote
- batchstart: representa la fecha y hora de inicio de los datos contenidos en el archivo
- batchend: representa la fecha y hora de fin de los datos contenidos en el archivo
- batchrecordcount: el número de registros de tiempo contenidos en la lista de objetos batchdata
- batchdata: objeto que contiene una lista de objetos de tiempo.
  - dataid: (UID) - Valor long único del registro de tiempo.
  - userid: identificador de cadena único de un registro de usuario, el SAM Account Name
  - jobnumber: el Job Number para el que se registró el tiempo
  - functioncode: el Function Code para el que se registró el tiempo
  - itemdate: la fecha concreta para la que se registró el tiempo
  - createdate: la fecha y hora concretas en que se creó el registro de tiempo
  - hours: el número de horas (en incrementos de un cuarto de hora) que se registró

</TabItem>

<TabItem value="client group">

<h3></h3>

Se añadirá a la documentación según la nueva definición.

</TabItem>

<TabItem value="client">

<h3></h3>

El primer lote debe contener todos los clientes activos. Todos los demás lotes deben contener solo clientes nuevos o cambios en clientes existentes.

Nota: este archivo debe consumirse antes que el archivo Product Batch, porque los datos del archivo Product Batch dependen de los datos del archivo Client Batch.

<h3>Nombre del Archivo</h3>

El nombre de archivo que se usará siempre para este archivo: AD_ClientBatch_YYYYMMDDHHmmss.json, donde el sufijo YYYYMMDDHHmmss indica la fecha y hora de inicio de este lote de clientes. Cada archivo es único y no sobrescribe ningún dato anterior.

<h3>Directorio del Archivo</h3>

Este archivo debe colocarse en el directorio Data del servidor SFTP.

<h3>Plantilla</h3>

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

clientbatch: objeto principal

- batchid: id entero único del lote
- batchstart: representa la fecha y hora de inicio de los datos contenidos en el archivo
- batchend: representa la fecha y hora de fin de los datos contenidos en el archivo
- batchrecordcount: el número de registros de tiempo contenidos en la lista de objetos batchdata
- batchdata: objeto que contiene una lista de objetos de cliente.
  - type: indica si el registro es un cliente nuevo o si ha cambiado un atributo de un cliente existente (NEW: registro nuevo, UPDATE: registro modificado)
  - company - El código de la empresa asignada al cliente - Company Code
  - clientid: (UID), valor long único del registro de cliente - External Id
  - clientgroup: el nombre del grupo de clientes asignado en el origen externo. - Client Group External Id
  - clientcode: código alfanumérico único de 3 caracteres. - Code
  - clientname: el nombre del cliente - Name
  - clientdescription: descripción del cliente, si existe. - N/a
  - clientstatus: 0 = Active, 1 = Inactive - Billing Client Status
  - clientcreatedate: fecha en la que se creó el registro de cliente en el origen externo. - N/a
  - clientmodifydate: fecha del último cambio registrado en el registro de cliente en el origen externo - N/a

</TabItem>

<TabItem value="product">

<h3></h3>

El primer lote contendrá todos los productos activos de todos los clientes activos. Todos los demás lotes contendrán solo productos nuevos o cambios en productos existentes.

Nota: este archivo debe consumirse después del archivo Client Batch, porque los datos del archivo Product Batch dependen de los datos del archivo Client Batch.

<h3>Nombre del Archivo</h3>

El nombre de archivo que se usará siempre para este archivo: AD_ProductBatch_YYYYMMDDHHmmss.json, donde el sufijo YYYYMMDDHHmmss indica la fecha y hora de inicio de este lote de productos. Cada archivo es único y no sobrescribe ningún dato anterior.

<h3>Directorio del Archivo</h3>

Este archivo debe colocarse en el directorio Data del servidor SFTP.

<h3>Plantilla</h3>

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

- actionType - El tipo de acción es CreateCsv
- name - El nombre de la acción es personalizado
- next - La acción siguiente
- hasHeaderRecord - El campo que indica si, al exportar, deben incluirse los encabezados
- data - Los datos en JSON que se van a exportar
- dataColumns - Las columnas que deben exportarse
- delimiter - El delimitador de columnas, p. ej. "," , "\t" , ";", etc.
- quote - El valor de la columna irá dentro del carácter definido en quote, p. ej. "\"" para poner los valores de columna entre "

productbatch: objeto principal

- batchid: id entero único del lote
- batchstart: representa la fecha y hora de inicio de los datos contenidos en el archivo
- batchend: representa la fecha y hora de fin de los datos contenidos en el archivo
- batchrecordcount: el número de registros de tiempo contenidos en la lista de objetos batchdata
- batchdata: objeto que contiene una lista de objetos de cliente.
  - Type: indica si el registro es un cliente nuevo o si ha cambiado un atributo de un cliente existente (NEW: registro nuevo, UPDATE: registro modificado)
  - company - El código de la empresa asignada al producto - Company Code
  - productid: (UID), valor long único del registro de producto - External Id
  - productcode: código alfanumérico único de 3 caracteres. - Code
  - productname: el nombre asignado al registro de producto. - Name
  - productdescription: descripción del producto, si existe. - N/a
  - productstatus: 0 = Active, 1 = Inactive - Billing Product Status
  - productcreatedate: fecha en la que se creó el registro de producto en el origen externo. - N/a
  - productmodifydate: fecha del último cambio registrado en el registro de producto en el origen externo. - N/a
  - clientid: valor long único del registro de cliente - Commercial Client External Id
  - clientgroup: el nombre del grupo de clientes asignado en el origen externo. - N/a
  - clientcode: código alfanumérico único de 3 caracteres. - N/a
  - clientname: el nombre asignado al registro de cliente. - N/a
  - clientdescription: descripción del cliente, si existe. - N/a
  - clientstatus: 0 = Active, 1 = Inactive - N/a
  - clientcreatedate: fecha en la que se creó el registro de cliente en el origen externo. - N/a
  - clientmodifydate: fecha del último cambio registrado en el registro de cliente en el origen externo. - N/a

</TabItem>

<TabItem value="job jacket">

<h2> Solicitud</h2>

<h3> Solicitud de Creación de un Job Jacket</h3>

Contendrá las instrucciones que la Agencia usará para crear un job jacket en Nuxeo. Este archivo se generará cuando un workflow de solicitud de orden de trabajo esté en la etapa aprobada en Skills Workflow.

<h3> Nombre del Archivo</h3>

El nombre de archivo que se usará siempre para este archivo: SP\_[JOBNUMBER]\_YYYYMMDDHHmmss.json, donde el marcador [JOBNUMBER] se sustituye por el Job Number indicado en el workflow y el sufijo YYYYMMDDHHmmss indica la fecha y hora en que se hizo la solicitud.

<h3> Directorio del Archivo</h3>

Este archivo debe colocarse en el directorio Process del servidor SFTP.

<h3> Plantilla</h3>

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

process: objeto principal

- name: siempre “CreateJobJacket”
- instructions: objeto que contiene una lista de instrucciones que debe ejecutar el procesador
  - name: siempre “CreateJobJacket”
  - parameters: objeto que contiene una lista de objetos de parámetro como pares nombre/valor
    - Primer parámetro
      - name: siempre “jobcode”
      - value: el código de job real para el que hay que crear el job jacket en Nuxeo
    - Segundo parámetro
      - name: siempre “jobjackettype”
      - value: el nombre del tipo de job jacket que se creará en Nuxeo
    - emailaddresses: objeto que contiene una lista de direcciones de correo electrónico a las que enviar el éxito o el fallo del proceso de creación del job jacket.
      - displayname: el nombre completo del aprobador
      - email: la dirección de correo electrónico del aprobador

<h2> Resultado</h2>

<h3> Resultado de la Creación de un Job Jacket</h3>

Contendrá los resultados de la creación de un Job Jacket en Nuxeo para un archivo concreto de solicitud de creación de Job Jacket.

<h3> Nombre del Archivo</h3>

El nombre de archivo que se usará siempre para este archivo: AR*[BODY]*[SUFFIX].json, donde el [BODY] y el [SUFFIX] del nombre de archivo coincidirán con el cuerpo y el sufijo del archivo de solicitud de creación de Job Jacket.

<h3> Directorio del Archivo</h3>

Este archivo debe colocarse en el directorio Process del servidor SFTP.

<h3> Plantilla</h3>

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

<h3> Descripción de la Plantilla</h3>

process_results: objeto principal

- name: siempre “CreateJobJacket”
- status: SUCCEEDED/QUEUED/FAILED
- message: mensaje que dará más detalles sobre el estado.
- process_info: objeto que contiene una lista de pares nombre/valor específicos del proceso CreateJobJacket.
  - Primer elemento de process_info
    - name: siempre “jobcode”
    - value: el Job Code que se envió en la solicitud
  - Segundo elemento de process_info
    - name: siempre “jobjackettype”
    - value: el Job Jacket Type que se envió en la solicitud
  - Tercer elemento de process_info (SOLO si el job jacket se creó correctamente)
    - name: siempre “jobjacketurl”
    - value: la url que enlaza con el job jacket concreto en Nuxeo

</TabItem>

<TabItem value="data result">

<h3> Archivo Data Results </h3>

Contendrá los resultados del proceso de transacción del archivo de datos. Se usa el mismo formato para todas las transacciones de archivos de datos.

Nombre del Archivo

El nombre de archivo que se usará siempre para este archivo: SR*[BODY]*[SUFFIX].json, donde los valores [BODY] y [SUFFIX] se sustituyen por el cuerpo y el sufijo respectivos del archivo de datos que se procesó.

Directorio del Archivo

Este archivo debe colocarse en el directorio Data del servidor SFTP.

<h3> Plantilla </h3>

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

data_results: objeto principal

- status: estado del proceso, SUCCEEDED/FAILED
- message: mensaje sobre los resultados.
- errors: objeto que contiene una lista de objetos de error (si hay errores).
  - uid: el identificador único de los datos que se están procesando. En este documento, este campo se designa con el indicador (UID).
  - error: el error específico del registro indicado por el uid

</TabItem>

</Tabs>

### Conclusión {#conclusion}

El contenido de este documento sienta las bases de la metodología de comunicación de datos y procesos entre Skills Workflow y la Agencia. Las transferencias de datos y de procesos conocidas actualmente están recogidas en este documento, pero pueden crearse más a medida que se descubran necesidades adicionales de datos y de procesos.
