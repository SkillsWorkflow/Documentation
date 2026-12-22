---
title: "Reach: Referencia Técnica"
description: "Especificación de la interfaz de la integración con Reach (SAP SuccessFactors): transferencia SFTP, nombres de archivos CSV y plantilla de cuentas de usuario."
sidebar_label: Referencia Técnica
sidebar_position: 2
---


:::info Referencia técnica
Esta página es la especificación de interfaz de la integración con Reach: formatos de archivo, convenciones de nomenclatura y mapeos campo a campo. Está dirigida al equipo que implementa el intercambio.

Para saber qué hace esta integración y cómo se configura, consulte **[Reach](./)**.
:::


### Descripción {#description}

Reach (SAP SuccessFactors) y Skills Workflow intercambian datos como se especifica a continuación.

---
### Componentes {#components}

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| Reach users integration | Automatización | 1 | Activa | Job programado que lee el CSV AD_UserAccounts desde SFTP y da de alta, actualiza o desactiva usuarios |

Origen: `[Reach] [Integrations] Users v1 (Automation) {Active}.json`.

---
### Tecnología de Transferencia de Archivos {#file-transfer-technology}

- Los archivos .csv se transferirán a través de un servidor SFTP.
- El servidor debe configurarlo la Agencia, y las credenciales deben facilitarse a Skills Workflow.
- Los archivos relativos a transferencias de datos deben colocarse en el directorio Data del servidor SFTP.
- Los archivos relativos a solicitudes de proceso deben colocarse en el directorio Process del servidor SFTP.

---
### Convenciones de Nomenclatura de Archivos {#file-naming-conventions}

Cada nombre de archivo tendrá un prefijo, un cuerpo y un sufijo. El nombre transmitirá tanto a la Agencia como a Skills Workflow la intención y el contenido del archivo, como se describe a continuación. El formato del nombre de archivo será el siguiente: prefix_body_suffix.csv

#### Prefijo {#prefix}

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

A continuación se muestran ejemplos de nombres de archivo. Los detalles de la plantilla CSV vienen después.

- AD_UserAccounts_20180815090119.csv: archivo originado por la Agencia, que contiene datos de Users Accounts para que los consuma Skills Workflow

---
### Plantillas CSV {#csv-templates}

Esta sección describe las plantillas CSV de los procesos de intercambio conocidos actualmente. El consumidor de los archivos CSV eliminará el archivo del servidor SFTP cuando se haya procesado, sea cual sea el resultado del proceso: éxito, fallo u otro.


#### User Accounts {#user-accounts}

Contendrá la información de usuarios solicitada por Skills Workflow. La frecuencia será de al menos una vez al día, pero puede ser de varias veces al día. Los datos de usuario se basan en una combinación de información de Reach. Los datos de Reach solo se capturan una vez al día. El archivo contendrá la lista de usuarios cuyos datos han cambiado.

#### Nombre del Archivo {#file-name}

El nombre de archivo que se usará siempre para este archivo: AD_UserAccounts_YYYYMMDDHHmmss.csv, donde el sufijo YYYYMMDDHHmmss indica la fecha de referencia. Sustituye la información de cualquier archivo anterior.

#### Directorio del Archivo {#file-directory}

Este archivo debe colocarse en el directorio Data del servidor SFTP.

#### Plantilla {#template}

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
### Descripción de la Plantilla {#template-description}

users: objeto que contiene una lista de datos de usuarios, que solo contiene los usuarios que han cambiado (archivos delta)

- companyCode - El código de la agencia
- divisionid - El código de la división del usuario
- departmentid - El código del departamento del usuario
- userTypologyGroup - La descripción del puesto del usuario (no el código) - Si el grupo de tipología no existe en el sistema, se creará.
- resourceType - El cargo profesional del usuario - Si el resourceType/tipología no existe para el departamento correspondiente en el sistema, se creará asociado al grupo de tipología
- userType - Este campo debe rellenarse con el valor del campo Regular/Permanent o Temporary de Reach. El userType debe existir en el sistema para que el usuario pueda crearse con el userType correspondiente
- name - Este campo debe rellenarse con el nombre y el apellido del usuario
- externalId - El id de usuario de Reach 
- externalNumber - Este campo debe rellenarse con el número de expediente ADP del usuario 
- responsible - Este campo debe rellenarse con el userId del usuario "Reports To"
- administrativeResponsible - Este campo debe rellenarse con el userId del usuario "Reports To"
- planningResponsible - Este campo debe rellenarse con el userId del resource manager del usuario (hay que encontrar un campo en Reach para introducir esta información)
- leavesResponsible - Este campo debe rellenarse con el userId del usuario que aprobará las ausencias (hay que encontrar un campo en Reach para introducir esta información si es distinto de administrativeResponsible)
- workphone - El teléfono de trabajo del usuario
- email - El correo electrónico del usuario
- ssoUsername - El correo electrónico del usuario
- username - La primera parte del correo electrónico del usuario (la dirección de correo profesional antes de "@")
- weeklyRequiredHours - Las horas contratadas del usuario
- hireDate - Este campo debe rellenarse con la fecha de contratación del usuario (fecha de servicio ajustada de la agencia)
- expirationDate - La fecha de finalización del contrato del usuario
- workLocation - Indica cuál es la ciudad de la Agencia en la que trabaja el usuario
- fslaStatus - Indica si el usuario tiene la marca Overtime habilitada o no
- isActive - Indica si el usuario está activo o inactivo
- employeeClass - Para identificar el tipo de empleado Temporary, concatenado con userType
- Temporary - Freelancer
- Temporary - Intern
Además de lo anterior, se gestiona otro campo:

- Timesheet Required
- Se define como True - Cuando el userType es Regular/Permanent
- Se define como False - Cuando el userType es Temporary

---
### Cómo Funciona (Lógica de la Automatización) {#how-it-works-automation-logic}

La automatización `Reach users integration` (`[Reach] [Integrations] Users v1 (Automation) {Active}.json`) se ejecuta a diario a las 04:00 UTC y dirige todo el intercambio:

1. Lee los datos de la conexión SFTP de la clave de configuración `SFTP-GSPSF` (`GET /api/configuration-keys/SFTP-GSPSF`).
2. Lista los archivos del directorio Data del SFTP y recorre cada uno de los que encuentra.
3. Para cada archivo: lo descarga por SFTP, lo lee como un CSV con encabezado y después recorre cada fila.
4. Para cada fila (un registro de usuario):
   - Busca el usuario en Skills Workflow por `externalId` (`GET /api/users/external?externalId=...`).
   - Si no se encuentra e `isActive` es `false`, la fila se omite (no se crea ningún usuario para una nueva incorporación inactiva).
   - Si se encuentra e `isActive` es `false`, se aplica al usuario un patch con la fecha de expiración y después se desactiva (`PATCH /api/users/{id}`, definiendo `isActive: false` y renombrando `userName`/`SsoUserName` con el sufijo `externalId` para que el inicio de sesión quede libre).
   - En caso contrario, el usuario se crea o se actualiza: el departamento se busca por `externalId` (`GET /api/companies/{companyId}/departments/external?externalId=...`) y el grupo de tipología y la tipología del puesto se crean si faltan (`POST /api/usertypologygroups`, `POST /api/usertypologies`); los freelancers (`employeeClass = Freelancer`) reciben un nombre de grupo con el prefijo `FREELANCE `.
   - El usuario se crea mediante `POST /api/users`; los freelancers se crean primero inactivos y después se activan en una segunda pasada.
   - Si `responsible` (el ID externo del responsable) está presente, se busca el responsable (`GET /api/users/external?externalId=...`) y se aplica al usuario como `ResponsibleId`, junto con `PaidOvertime` a partir de `fslaStatus` y, cuando está presente, `CityId` a partir de `workLocation`.
   - Si la búsqueda del responsable falla, el usuario se crea igualmente, y el payload de resultado de la automatización indica que se creó sin responsable.
5. Una vez procesadas todas las filas de un archivo, el archivo se mueve a la subcarpeta de éxito o de fallo del SFTP (`ftpToPathSuccess` / `ftpToPathFailure`, ambas leídas de la misma clave de configuración `SFTP-GSPSF`).

La automatización solo envía notificaciones de error (al equipo de integraciones de Skills Workflow); no notifica cuando la ejecución es correcta.

---
### Puntos de Contacto con Sistemas Externos {#external-system-contact-points}

- **SFTP**: el host, las credenciales y las rutas no están escritos en el código; todos se resuelven en tiempo de ejecución a partir de la clave de configuración `SFTP-GSPSF` de Skills Workflow.
- **Skills Workflow Integration API** (`integration-api-eastus.skillsworkflow.com`): la automatización la llama para leer y escribir datos de usuarios, departamentos y tipologías:
  - `GET /api/users/external?externalId=`
  - `POST /api/users`
  - `PATCH /api/users/{id}`
  - `GET /api/companies/{companyId}/departments/external?externalId=`
  - `POST /api/usertypologygroups`
  - `POST /api/usertypologies`
  - `GET /api/usertypes/name?name=`

### Configuración {#configuration}

- Clave de configuración **`SFTP-GSPSF`**: contiene `ftpHostIp`, `ftpUsername`, `ftpPassword`, `ftpPath`, `ftpToPathSuccess`, `ftpToPathFailure` y `fileNameContains`. Sus valores no forman parte de la exportación.
- Programador: diario, a partir del 2023-11-16 04:00 UTC; las notificaciones de error se envían al equipo de integraciones de Skills Workflow.

### Preguntas Abiertas {#open-questions}

- La plantilla CSV anterior documenta `divisionid`, `administrativeResponsible`, `planningResponsible` y `leavesResponsible`, pero ninguno de estos campos se lee en ningún punto de la automatización exportada; a partir de la exportación no es posible determinar si Reach los sigue produciendo o si simplemente no se usan.
- La regla exacta de emparejamiento que usa Skills Workflow para decidir entre crear y actualizar (más allá de la búsqueda por `externalId`) no se puede determinar a partir de la exportación.
