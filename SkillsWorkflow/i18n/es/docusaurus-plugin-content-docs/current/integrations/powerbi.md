---
id:  powerbi
title: Integración de PowerBI con archivos CSV
description: "Genera un Workspace de Power BI a partir de datos obtenidos de SkillsWorkflow."
sidebar_label: PowerBI
---

### Descripción {#description}
Genera un Workspace de Power BI a partir de datos obtenidos de SkillsWorkflow.<br />
Los datos se extraen de una Query instalada en el Tenant. El servicio Analytics ejecuta la Query y la envía a un archivo CSV. Después, el archivo CSV se añade como Data Source en el Workspace de Power BI.

---

### Configuración {#configuration}

#### Skills Workflow {#skills-workflow}
 - Entre en el tenant en Maintenance y cree una Query.
   - Dé a la Query un nombre con el prefijo "Power BI - " (p. ej., Power BI - Active Jobs)
   - Defina la Categoty como "Power BI"
 - Cree un nuevo Schedule para ejecutar la Query usando la Configuration.
   - Defina las horas de ejecución de la generación del archivo en función de la Query que se ejecuta
   - Defina el nombre del archivo que se va a generar. No se permiten espacios (p. ej., PowerBI-ActiveJobs)
 - El Schedule generará una URL para el archivo generado.
 - Ejecución
   - Se puede forzar la ejecución manual de la Query.
   - Entre en la Configuration y ejecute el Schedule indicado.
   - Esto ejecutará la Query y generará el archivo.


#### Workspaces {#workspaces}
Los Workspaces de Power BI tendrán Data Sources que apuntan a la URL de los archivos. <br/>La URL de los archivos se muestra en los Schedules creados en Configuration.<br/>La actualización de datos (es decir, cuándo Power BI lee los datos de los archivos) se puede definir con un mínimo de cada 30 minutos.
##### Configuración inicial {#setup}
  - En Power BI, cree un Workspace.
  - Entre en la sección Data Source y añada un nuevo origen de datos Web.
  - Obtenga la URL del archivo generado en la generación del Schedule y péguela aquí.
  - Los datos estarán disponibles para su uso en las páginas del Report.

#### Programar las actualizaciones en Power BI {#schedule-updates-on-power-bi}
Después de publicar su dashboard de Power BI, tiene que programar las actualizaciones en el entorno de Office365.
Tiene que pedir al equipo de Skills Workflow que le envíe las credenciales de cada datasource.
Cuando las tenga, en el portal de Power BI vaya al Dataset deseado y haga clic en dataset credentials.

<figure>

![img-box-shadow](/img/integrations/powerbi-0.png)
<figcaption>Actualizar cada Data Source</figcaption>
</figure>
<figure>

![img-box-shadow](/img/integrations/powerbi-1.jpg)
<figcaption>Cambie la configuración de Privacy a Private, el modo de Authentication a SAS y añada el token proporcionado.</figcaption>
</figure>

Después de cambiar la configuración de todos los datasets, vaya a Scheduled Update:
- Elija Activate y defina la hora a la que quiere ejecutar la actualización
- Haga clic en Apply

<figure>

![img-box-shadow](/img/integrations/powerbi-update3.png)
<figcaption>Definición de la programación.</figcaption>
</figure>

---
### Integración de Power Bi con la API {#power-bi-integration-with-api}

#### Visión general {#overview}
Había la necesidad de exportar datos de jobs del sistema a Power Bi
#### Intercambio de Datos {#data-exchange}
El alcance de este artículo incluye una explicación de cómo obtener datos del sistema.<br/>
Skills Workflow dispone de APIs específicas para extraer información preparada para usarse en dashboards de Power BI, por lo que puede usarlas para sacar los datos del sistema. Puede obtener los datos mediante llamadas REST.<br/>
En cuanto a Power BI, debe solicitar al equipo la URL correspondiente para exportar datos, es decir:
- [https://apiv2-demo.skillsworkflow.com/api/integration-workflows/0bdc05b7-3b3d-41f3-9e84-b6f75d3a6307/execute](https://apiv2-demo.skillsworkflow.com/api/integration-workflows/0bdc05b7-3b3d-41f3-9e84-b6f75d3a6307/execute)

#### Configuración {#configuration-1}
Hay 2 formas de usar las APIs de Skills en PowerBI; en ambas tiene que pedir al equipo de Skills las credenciales para acceder a los datos.<br/>
El equipo de Skills le enviará la información siguiente:
- Partes de la URL
- Parámetros de las cabeceras de la solicitud HTTP
- X-AppTenant
- X-AppId
- X-AppSecret

Si usa un endpoint de API REST (GET):
<figure>

![img-box-shadow](/img/integrations/powerbi-3.png)
<figcaption>Obtención desde un endpoint web</figcaption>
</figure>
<figure>

![img-box-shadow](/img/integrations/powerbi-2.png)
<figcaption>Formulario avanzado</figcaption>
</figure>

Las APIs de APIv2 se crean normalmente con un POST.
En este escenario, abra una consulta en blanco y añada los comandos siguientes para obtener los datos:
``` javascript
let
body = "{}",
Data= Web.Contents("URL Provided", [Content=Text.ToBinary(body)
in
#"Data"
```
Una vez extraídos los datos, tiene que transformarlos para crear su dashboard. 

#### Transformar los Datos {#transform-your-data}
Para poder gestionar sus datos en Power Bi, tendrá que seguir algunos pasos:
- Transformar la columna en json:

<figure>

![img-box-shadow](/img/integrations/powerbi3.png)
<figcaption>Transformar la columna en json</figcaption>
</figure>

- Transformar la lista en json

<figure>

![img-box-shadow](/img/integrations/powerbi4.png)
<figcaption>Transformar la lista en json</figcaption>
</figure>

- Convertir los datos en tabla

<figure>

![img-box-shadow](/img/integrations/powerbi-8.png)
<figcaption>Convertir los datos en tabla</figcaption>
</figure>

- Definir la configuración para abrir como Json
- Dividir los datos en columnas

<figure>

![img-box-shadow](/img/integrations/powerbi-5.png)
<figcaption>Dividir los datos en columnas</figcaption>
</figure>

- Los datos estarán en columnas

<figure>

![img-box-shadow](/img/integrations/powerbi-9.png)
<figcaption>Los datos estarán en columnas</figcaption>
</figure>
