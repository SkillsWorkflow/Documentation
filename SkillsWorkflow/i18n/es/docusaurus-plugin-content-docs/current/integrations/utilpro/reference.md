---
title: "UtilPro: Referencia Técnica"
description: "Los archivos CSV se transfieren a través de un servidor SFTP."
sidebar_label: Referencia Técnica
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::info Referencia técnica
Esta página es la especificación de interfaz de la integración con UtilPro: formatos de archivo, convenciones de nomenclatura y mapeos campo a campo. Está dirigida al equipo que implementa el intercambio.

Para saber qué hace esta integración y cómo se configura, consulte **[UtilPro](./)**.
:::

### Tecnología de Transferencia de Archivos {#file-transfer-technology}

Los archivos CSV se transfieren a través de un servidor SFTP. El servidor debe configurarlo la Agencia, y las credenciales deben facilitarse a Skills Workflow. Los archivos relativos a transferencias de datos deben colocarse en el directorio Data del servidor SFTP. Los archivos relativos a solicitudes de proceso deben colocarse en el directorio Process del servidor SFTP.

---

### Convenciones de Nomenclatura de Archivos {#file-naming-conventions}

Cada nombre de archivo CSV tendrá un cuerpo y un sufijo. El nombre transmitirá tanto a la Agencia como a Skills Workflow la intención y el contenido del archivo, como se describe a continuación. El formato del nombre de archivo será el siguiente: body_suffix.csv

#### Cuerpo {#body}

El cuerpo del nombre de archivo se usa simplemente para dar un nombre descriptivo o para designar un contenido concreto.

#### Sufijo {#suffix}

El sufijo del nombre de archivo se usa para garantizar un nombre de archivo único e implica un orden de proceso cuando existen varios archivos con el mismo prefijo y cuerpo. El sufijo es simplemente la fecha y la hora relevantes para el contenido del archivo, con el siguiente formato: YYYYMMDDHHmmss.

YYYY: el año, con cuatro caracteres
MM: el mes, con dos caracteres, rellenado con un cero a la izquierda cuando es necesario (01-12)
DD: el día del mes, con dos caracteres, rellenado con un cero a la izquierda cuando es necesario (01-31)
HH: la hora, con dos caracteres, en formato de 24 horas, rellenada con un cero a la izquierda cuando es necesario (00-23)
mm: el minuto, con dos caracteres, rellenado con un cero a la izquierda cuando es necesario (00-59)
ss: el segundo, con dos caracteres, rellenado con un cero a la izquierda cuando es necesario (00-59)

#### Ejemplos de Nomenclatura de Archivos {#file-naming-examples}

A continuación se muestran ejemplos de nombres de archivo. 

- Users_20180815090119.csv: archivo originado por la Agencia, que contiene datos de Users para que los consuma Skills Workflow.

---

### Plantillas CSV {#csv-templates}

Esta sección describe las plantillas CSV de los procesos de intercambio conocidos actualmente. El consumidor de los archivos CSV moverá el archivo a la carpeta "Success" del servidor SFTP cuando se haya procesado correctamente, y a la carpeta "Failure" cuando el resultado del proceso sea un fallo.

---

### Usuarios {#users}

#### Archivo de Usuarios {#user-file}

Contendrá la información de usuarios solicitada por Skills Workflow. La frecuencia será de al menos una vez al día. Los datos de usuario se basan en la información de UltiPro.

#### Nombre del Archivo {#file-name}

El nombre de archivo que se usará siempre para este archivo: Users_YYYYMMDDHHmmss.csv, donde el sufijo YYYYMMDDHHmmss indica la fecha de referencia. Sustituye la información de cualquier archivo anterior.

#### Directorio del Archivo {#file-directory}

Este archivo debe colocarse en el directorio Data del servidor SFTP.

#### Plantilla {#template}

Descripción de la plantilla

- UserName  - El nombre de usuario del usuario - FirstName.LastName - John.Doe
- ExternalId  - El identificador único para identificar a los usuarios entre sistemas
- ExternalNumber  - El número de usuario del ERP
- CompanyCode  - El código que identifica la empresa/agencia
- CompanyName  - El nombre de la empresa/agencia
- EmployeeExternalId  - El identificador único para identificar a los usuarios del sistema ERP
- DepartmentExternalId  - El identificador único para identificar el departamento del usuario entre sistemas
- DepartmentName  - El nombre del departamento del usuario
- DivisionName  - La división a la que pertenece el departamento del usuario
- TypologyName  - La tipología del usuario, p. ej. Creative, Account, Manager, otras...
- TypoloyExternalId - El identificador único para identificar la tipología del usuario entre sistemas
- TypologyGroupName  - El nombre del grupo en el que está incluida la tipología del usuario
- UserTypeId  - El tipo de usuario actual del usuario - Full-Time, Part-Time, otro
- SsoUserName  - El SAM Account Name de AD del usuario
- Mail  - El correo electrónico del usuario para comunicaciones
- IsActive  - Estado del usuario: activo (1) o inactivo (0)
- MaximumHours  - El máximo de horas que los usuarios pueden trabajar al día
- HireDate  - La fecha de contratación del usuario
- StartDate  - La fecha de inicio del usuario para rellenar timesheets en Skills Workflow
- ExpirationDate  - La fecha de expiración del usuario
- RequiredHours  - Las horas mínimas requeridas al día
- RequiredWeeklyHours  - Las horas mínimas requeridas a la semana
- WeeklyOvertimeThresholdHours  -
- PaidOvertime  -
- Phone  - El número de teléfono del usuario
- ResponsibleId  - El id externo del responsable del usuario
