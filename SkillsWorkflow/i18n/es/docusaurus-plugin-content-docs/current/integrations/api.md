---
id: api
title: API
description: "Todas las demás integraciones de esta sección son, en el fondo, esta API en uso."
sidebar_label: API
sidebar_position: 1
---

## Descripción {#description}

Todas las demás integraciones de esta sección son, en el fondo, la **API de Skills Workflow** en uso. Es la interfaz que cualquier sistema externo utiliza para leer y escribir directamente los datos de Skills Workflow (clientes, proveedores, usuarios, jobs, proyectos, presupuestos, gastos, archivos y más) sin que una persona los introduzca a mano.

Existe para los casos que las integraciones empaquetadas no cubren. Cuando una agencia usa un sistema para el que nadie ha construido un conector, o quiere automatizar algo específico de su forma de trabajar, la API es lo que lo hace posible sin esperar a un cambio en el producto. También es la forma en que un partner de implementación carga los datos durante la incorporación y en que los sistemas propios de un cliente se pueden conectar a la plataforma.

Se publican dos colecciones:

- **Integration API**: los endpoints para dar de alta y mantener los datos maestros, como los usuarios y los empleados.
- **Client API**: el modelo de objetos más amplio del día a día: jobs, proyectos, contratos, solicitudes, presupuestos, gastos, asignaciones, comentarios, archivos y workflow.

La API está versionada y es aditiva: sigue creciendo, pero sin romper lo que ya funciona, de modo que una integración construida sobre ella no necesita revisarse en cada versión.

---

## Autenticación {#authentication}

URL de la API:

- API: https://integration-api-we.skillsworkflow.com/
- Documentación: https://integration-api-we.skillsworkflow.com/swagger/ui/index

Puede probar la API directamente desde la documentación o usar otra aplicación (por ejemplo, PostMan)

Para usar la API tendrá que enviar 3 cabeceras en la solicitud, tal como exige la documentación: X-AppTenant, X-AppId y X-AppSecret

También puede consultar nuestro sitio de código abierto y ver algunos ejemplos de uso de la API: https://github.com/SkillsWorkflow/api-demos

Si lo necesita, solicite las credenciales del entorno de pruebas (UAT) de su Agencia:

- X-AppTenant
- X-AppId
- X-AppSecret

Ejemplo de cómo obtener todas las empresas:

<figure>

![img-box-shadow](/img/integrations/technical1.png)

<figcaption>Llamada GET para todas las empresas </figcaption>
</figure>

La API evoluciona constantemente (pero nunca con cambios incompatibles):

- Si necesita algo que no encuentra en la API, no dude en pedirlo y analizaremos la viabilidad de añadirlo a la API

<figure>

![img-box-shadow](/img/integrations/technical2.png)

<figcaption>Documentación de la API</figcaption>
</figure>

## Billing Client {#billing-client}

### Añadir un nuevo billing client {#adding-new-billing-client}

Para añadir un nuevo Billing Client, debe especificar las siguientes propiedades:
- ExternalId
- CompanyCode
- Name

El External Id debe coincidir con el identificador único del Billing Client en el sistema externo. Si el cliente ya existe, se actualizará usando el External Id y el Company Code como clave.

``` json
Method: POST
Endpoint: /api/billingclients
Payload:
{
    "name": "string",
    "companyId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "companyCode": "string",
    "externalId": "string",
    "code": "string",
    "number": "string",
    "street": "string",
    "street2": "string",
    "stateProvince": "string",
    "city": "string",
    "cityId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "zipPostal": "string",
    "country": "string",
    "countryId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "active": true,
    "taxpayerNumber": "string",
    "paymentConditionExternalId": "string",
    "setFirstPaymentConditionIfExternalIdIsNull": true,
    "applyDefaultPaymentCondition": true,
    "currencyExternalId": "string",
    "applyDefaultCurrency": true,
    "otherDebtor": true
}
```

## Commercial Client {#commercial-client}

### Añadir un nuevo commercial client {#adding-new-commercial-client}

:::caution 
Un Commercial Client debe crearse después de que se hayan creado todos los Billing Clients de una empresa determinada. 
:::

Los Billing Clients se agrupan y se crean según su Company Code. Una vez creados todos los Billing Clients y el Commercial Client, el Commercial Client debe asociarse con cada Billing Client correspondiente (correspondencia uno a uno basada en el Company Code). 

Para crear un Commercial Client, debe especificar las siguientes propiedades
- Name
- ExternalId.

El External Id usado para el Commercial Client debe coincidir con el identificador único del Billing Client en el sistema externo (el mismo External Id usado al crear el Billing Client).

``` json
Method: POST
Endpoint: /api/commercialclients
Payload:
{
    "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "name": "string",
    "externalId": "string",
    "nameAndExternalId": "string",
    "code": "string",
    "number": "string",
    "street": "string",
    "street2": "string",
    "stateProvince": "string",
    "blocked": true,
    "taxpayerNumber": "string",
    "country": "string",
    "countryId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "zipPostal": "string",
    "city": "string",
    "cityId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "commercialPaymentConditionExternalId": "string",
    "clientGroupExternalId": "string",
    "projectOwnerExternalId": "string",
    "setFirstPaymentConditionIfExternalIdIsNull": true,
    "applyDefaultPaymentCondition": true,
    "companyId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "timesheetLevelId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "insertUpdateCheckOnlyId": true,
    "_options": {
    "ignoreCode": true,
    "linkDefaultCompany": true
    }
}
```

### Asociar con un billing client {#associate-with-billing-client}

Para asociar un commercial client con un billing client, debe indicar el id de la respuesta de creación del commercial client, y el id y el companyId de la respuesta de creación del billing client, de modo que sea único por empresa.

``` json
Method: POST
Endpoint: /api/commercial-client-companies
Payload:
{
    "companyId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "commercialClientId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "billingClientId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "externalId": "string",
    "vatExternalId": "string"
}
```

## Supplier {#supplier}

### Añadir un nuevo supplier {#adding-new-supplier}

Para crear un supplier, debe especificar las siguientes propiedades:
- ExternalId
- CompanyCode
- Name
 
El externalId debe coincidir con el identificador único del supplier en el sistema externo. Si el supplier ya existe, se actualizará usando el externalId y el companyCode como clave.

``` json
Method: POST
Endpoint: /api/suppliers
Payload:
{
    "name": "string",
    "externalId": "string",
    "companyId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "companyCode": "string",
    "taxpayerNumber": "string",
    "active": true,
    "street": "string",
    "street2": "string",
    "countryId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "city": "string",
    "cityId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "zipPostal": "string",
    "stateProvince": "string",
    "otherCreditor": true,
    "paymentConditionExternalId": "string",
    "applyDefaultPaymentCondition": true,
    "currencyExternalId": "string",
    "applyDefaultCurrency": true,
    "vatExternalId": "string",
    "applyDefaultVat": true,
    "_options": {
    "disableVatUpdate": true
    }
}
```

---

## Referencia de la Exportación del Marketplace {#marketplace-export-reference}

En el Marketplace se publican dos colecciones de Postman bajo `API`: `Client API` (v15) e `Integration API` (v2). Origen: `[API] [Integrations] Client API v15 (Postman) {Active}.json`, `[API] [Integrations] Integration API v2 (Postman) {Active}.json`.

### Integration API (v2) {#integration-api-v2}

Tal como se exportó, esta colección tiene tres solicitudes, menos que los endpoints de Billing/Commercial Client y Supplier documentados arriba, que no forman parte de esta exportación concreta (no se puede determinar si se han movido a otro lugar o si simplemente no se incluyeron cuando se exportó esta colección):

| Solicitud | Método y Endpoint | Notas |
| --- | --- | --- |
| User | `PATCH /api/users/{id}` | Actualización parcial; envíe solo los campos que quiera cambiar |
| User | `POST /api/users` | Crea o actualiza: envíe `Id` o `ExternalId` para decidir cuál; `UserName`, `Name`, `ExternalId`, `CompanyCode`, `DepartmentExternalId`, `TypologyExternalId`, `IsActive` son obligatorios |
| Employee | `POST /api/employees` | Crea o actualiza: envíe `Id` o `ExternalId`; `Name`, `ExternalId`, `CompanyId` son obligatorios |

Host: `https://integration-api-{Environment}.skillsworkflow.com`.

### Client API (v15) {#client-api-v15}

Una colección mucho mayor que cubre el modelo de objetos del día a día (host `https://apiv2-{Tenant}.skillsworkflow.com`, se muestra una solicitud por carpeta; algunos ejemplos específicos de un entorno usan un tenant fijo):

| Área | Endpoints |
| --- | --- |
| Additional Information | `PUT /api/v3/documentUserFieldValues` |
| Assignments | `POST /api/assignments/batch` |
| Comment | `POST /api/posts` (comentario), `POST /api/posts` (enlazar archivo) |
| Commercial Client | `POST /api/v3/commercial-clients` |
| Description | `POST /api/documentBriefs` |
| Estimate | `POST /api/v3/estimates`, `PUT /api/estimates/{id}/items`, `POST /api/estimates/details/thirdparty`, `POST /api/estimates/details/resources`, `POST /api/estimates/details/expenses`, `POST /api/billing-conditions` |
| Expense / Expense Sheet | `POST /api/expenses`, `POST /api/expenses/{ExpenseSheetId}/items` |
| File | `POST /api/v3/file-system/folders/{folderId}/links` |
| Job | `PATCH /api/jobs/{jobId}`, `POST /api/v3/jobs` |
| Project | `PATCH /api/projects/{id}` (y la variante de información adicional), `GET /api/contracts/{id}/projects/new`, `POST /api/posts` |
| Contract | `PATCH /api/contracts/{id}` (y la variante de información adicional), `POST /api/posts` |
| Typology | `POST /api/v3/user-typology-histories`, `PATCH /api/v3/user-typology-histories/{id}` |
| Request | `POST /api/v3/requests`, `GET /api/v3/requests/{id}` |
| User | `POST /api/v3/users` (crear/duplicar), `PATCH /api/users/{id}`, `POST /api/v3/commercial-client-users` |
| Workflow | `GET /api/v3/document-types/{id}/workflows?expandTransitions=true` |

### Preguntas Abiertas {#open-questions}

- La exportación de la Integration API (v2) tiene muchos menos endpoints de los que esta página ya documentaba (Billing Client, Supplier, asociación de Commercial Client); a partir de la exportación no se puede determinar si se movieron a otra colección, a otra versión o si simplemente están desactualizados; se dejan arriba tal como estaban, ya que nada de lo que hay aquí los contradice.
