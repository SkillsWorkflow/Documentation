---
title: "JAM: Referencia Técnica"
description: "Especificación de interfaz de la integración con JAM: el intercambio REST de clientes, productos, proyectos, jobs y archivos, con mapeos de campos."
sidebar_label: Referencia Técnica
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::info Referencia técnica
Esta página es la especificación de interfaz de la integración con JAM: formatos de archivo, convenciones de nomenclatura y mapeos campo a campo. Está dirigida al equipo que implementa el intercambio.

Para saber qué hace esta integración y cómo se configura, consulte **[JAM](./)**.
:::

### Descripción {#description}

Había la necesidad de intercambiar datos entre JAM y Skills Workflow

---
### Tecnología de Intercambio de Datos {#data-exchange-technology}

Servicio REST.

El alcance de los datos intercambiados en esta integración incluye:

- OAuth
- Datos maestros
- Clientes y productos
- De Skills Workflow a JAM
- Proyectos y jobs
- De Skills Workflow a JAM
- De JAM a Skills Workflow
- Archivos
- De Skills Workflow a JAM
- De JAM a Skills Workflow
- Cargados en el feed del job de Skills Workflow

---
### Intercambio de Datos {#data-exchange}

<Tabs
  groupId="actions"
  defaultValue="oauth"
  values={[
    {label: 'OAuth', value: 'oauth'},
    {label: 'Clientes', value: 'clients'},
    {label: 'Productos', value: 'products'},
    {label: 'Proyectos', value: 'projects'},
    {label: 'Jobs', value: 'jobs'},
    {label: 'Archivos', value: 'files'},
  ]
}>

<TabItem value="oauth">

#### Skills Workflow Integration API {#skills-workflow-integration-api}

Para usar cualquier endpoint de la Skills Workflow Integration API, es necesario enviar las siguientes cabeceras:

- X-AppSecret -Proporcionado por el equipo de Skills Workflow
- X-AppId -Proporcionado por el equipo de Skills Workflow
- X-AppUser 
- No es obligatorio
- Use este parámetro para suplantar a un usuario, enviando el UserId de Skills Workflow
- Vea cómo obtener el UserId a partir del ExternalId del usuario en la pestaña Jobs, paso 1.
- Tendrá en cuenta los permisos del usuario y publicará como si fuera el usuario

</TabItem>

<TabItem value="clients">

Los clientes se gestionan en Skills Workflow. 

- Los clientes nuevos creados en Skills Workflow se crean automáticamente en JAM.
- Cualquier cambio en los datos del cliente también se sincroniza con JAM.
- El cliente se conoce como "Anunciante"
- En JAM solo es obligatorio el nombre del cliente

:::note 
No es posible editar los datos del cliente en JAM, ya que debe hacerse en Skills Workflow. Este módulo de JAM se desactiva cuando la integración con Skills Workflow está habilitada.
:::

#### Datos de Cliente Intercambiados {#client-data-exchanged}

Trabajo en curso

Mapeos

```
Work in Progress
```

</TabItem>

<TabItem value="products">

Los productos se gestionan en Skills Workflow. 

- Los productos nuevos creados en Skills Workflow se crean automáticamente en JAM.
- Cualquier cambio en los datos del producto también se sincroniza con JAM.
- El producto se conoce como "Produto"
- Para crear un producto nuevo es obligatorio enviar el código del cliente, el nombre del producto y el código del producto

:::note
No es posible editar los datos del producto en JAM, ya que debe hacerse en Skills Workflow. Este módulo de JAM se desactiva cuando la integración con Skills Workflow está habilitada.
:::

#### Datos de Producto Intercambiados {#product-data-exchanged}

Trabajo en curso

Plantilla

```
Work in Progress
```

</TabItem>

<TabItem value="projects">

Los proyectos se gestionan en Skills Workflow. 

- Los proyectos nuevos creados en Skills Workflow se envían automáticamente a JAM.
- El proyecto se conoce como "Campanha"
- Para crear un job nuevo es obligatorio enviar el Project

#### Datos de Proyecto Intercambiados {#project-data-exchanged}

Trabajo en curso

Plantilla

```
Work in Progress
```
</TabItem>

<TabItem value="jobs">

Los jobs se crean en Skills Workflow y se envían a JAM.

- Los jobs se enviarán a JAM cuando se haga una transición de estado en Skills Workflow.
- En Skills Workflow es posible configurar determinadas acciones cuando los jobs pasan de un estado a otro.
- Si la acción "SendToExternal" está configurada en esa transición, los jobs se exportarán a JAM.

#### Cambiar el Estado del Job en Skills Workflow {#change-job-status-in-skills-workflow}

Para cambiar el estado del job es necesario enviar:

- UserEmail- El correo electrónico del usuario que cambió el estado en JAM
- DocumentTypeName - El tipo de documento - "Skill.Module.BusinessObjects.Deliverable"
- JobNumber- El número del job
- IsVisibleToClient - Enviar como "True"
- Text - La descripción del post

- Action - Lista de acciones; en este caso, la acción que hay que usar es Transition
- Transition - Obligatorio enviar el
- ExternalId - El código externo del estado al que debe pasar el job 
- Assignments 
- userEmail - Correo electrónico del usuario que se añade al equipo o se quita del equipo
- assign - Para añadir el usuario al equipo envíe "true"; para quitarlo del equipo envíe "false"
- Files
- fileLink- El enlace para abrir el archivo. 
- fileName - El nombre del archivo que se mostrará 
-  Dates
- requestedDate - La fecha debe tener el formato 2020-03-23T12:03:21

Consulte a continuación cómo obtener cada campo.

#### Pasos para cambiar el estado del job {#steps-to-change-the-jobs-status}

1. Cambiar el estado del job, asignar usuarios, añadir enlaces

```
POST /api/posts 
Host: integration-api.example.com
Content-Type: application/json
X-AppId: {{X-AppId}}
X-AppSecret: {{X-AppSecret}}

{
 "companyCode": "{companyCode}",
 "userEmail": "{userEmail}",
 "documentTypeName": "Deliverable",
 "documentNumber": "{jobNumber}",
 "isVisibleToClient": true,
 "Text": "{text}"
 "actions": {
   "transition": {
     "externalId": "{externalId}"
     }
   },
   "assignments": [
     {
       "userEmail": "{userEmail}",
       "assignmentTypeName": "Executor",
       "assign": true
     },
     {
       "userEmail": "{userEmail}",
       "assignmentTypeName": "Executor",
       "assign": false
     }
   ],
   "files": [
     {
       "name": "{fileName}",
       "link": "{fileLink}",
       "isTemp": true,
       "isFlagged": false
     },
     {
       "name": "{fileName}",
       "link": "{fileLink}",
       "isTemp": true,
       "isFlagged": false
     }
  ],
  "Dates":
    {
      "RequestedDateUtc": "{requestedDate}"
    }
 }
}
```

2. Actualizar JobStatusCode

```
PUT /api/documentUserFieldValues 
Host: integration-api.example.com
Content-Type: application/json
X-AppId: {{X-AppId}}
X-AppSecret: {{X-AppSecret}}

{
   "documentTypeName": "Deliverable",
   "documentId": "{jobId}",
   "documentUserFieldValues": [
     {
       "columnName": "JamStatusCode",
       "value": "{JamStatusCode}"
     }
    ]
}
```

</TabItem>

<TabItem value="files">

#### Archivos {#files}

Trabajo en curso

#### Intercambio de Datos de Archivos {#files-data-exchange}

Trabajo en curso

#### Plantilla {#template}

```
Work in Progress
```
</TabItem>

</Tabs>

#### Conclusión {#conclusion}

El contenido de este documento sienta las bases de la metodología de comunicación de datos y procesos entre Skills Workflow y las Agencias. Las transferencias de datos y de procesos conocidas actualmente están recogidas en este documento, pero pueden crearse más a medida que se descubran necesidades adicionales de datos y de procesos.
