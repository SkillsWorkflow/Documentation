---
id: api
title: API
description: "Todas as outras integrações desta seção são, no fundo, esta API sendo usada."
sidebar_label: API
sidebar_position: 1
---

## Descrição {#description}

Todas as outras integrações desta seção são, no fundo, a **API do Skills Workflow** sendo usada. É a interface que qualquer sistema externo usa para ler e gravar dados do Skills Workflow diretamente (clientes, fornecedores, usuários, jobs, projetos, propostas, despesas, arquivos e mais), sem que uma pessoa os digite manualmente.

Ela existe para os casos que as integrações empacotadas não cobrem. Quando uma agência usa um sistema para o qual ninguém construiu um conector, ou quer automatizar algo específico da sua forma de trabalhar, a API é o que torna isso possível sem esperar por uma mudança no produto. É também assim que um parceiro de implementação carrega dados durante o onboarding e que os sistemas do próprio cliente podem ser conectados à plataforma.

Duas coleções são publicadas:

- **Integration API**: os endpoints para provisionar e manter dados mestres, como usuários e funcionários.
- **Client API**: o modelo de objetos mais amplo do dia a dia: jobs, projetos, contratos, solicitações, propostas, despesas, atribuições, comentários, arquivos e workflow.

A API é versionada e aditiva: continua crescendo, mas sem quebrar o que já funciona, de modo que uma integração construída sobre ela não precisa ser revista a cada versão.

---

## Autenticação {#authentication}

URLs da API:

- API: https://integration-api-we.skillsworkflow.com/
- Docs: https://integration-api-we.skillsworkflow.com/swagger/ui/index

Você pode experimentar a API diretamente pela documentação ou usar outro aplicativo (por exemplo, PostMan)

Para usar a API, você precisará enviar 3 Headers na requisição, conforme exigido na documentação: X-AppTenant, X-AppId e X-AppSecret

Você também pode consultar o nosso site de código aberto e ver alguns exemplos de uso da API: https://github.com/SkillsWorkflow/api-demos

Se precisar, solicite as credenciais do ambiente de teste (UAT) da sua Agência:

- X-AppTenant
- X-AppId
- X-AppSecret

Exemplo de como obter todas as empresas:

<figure>

![img-box-shadow](/img/integrations/technical1.png)

<figcaption>Chamada GET para todas as empresas </figcaption>
</figure>

A API está em constante evolução (mas nunca com alterações que quebrem a compatibilidade):

- Se você precisar de algo que não encontra na API, não hesite em pedir, e analisaremos a viabilidade de adicioná-lo à API

<figure>

![img-box-shadow](/img/integrations/technical2.png)

<figcaption>Documentação da API</figcaption>
</figure>

## Billing Client {#billing-client}

### Adicionar um novo billing client {#adding-new-billing-client}

Para adicionar um novo Billing Client, você deve especificar as seguintes propriedades:
- ExternalId
- CompanyCode
- Name

O External Id deve corresponder ao identificador único do Billing Client no sistema externo. Se o cliente já existir, ele será atualizado usando o External Id e o Company Code como chave.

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

### Adicionar um novo commercial client {#adding-new-commercial-client}

:::caution 
Um Commercial Client deve ser criado depois que todos os Billing Clients de uma determinada empresa tiverem sido criados. 
:::

Os Billing Clients são agrupados e criados com base no seu Company Code. Depois que todos os Billing Clients e o Commercial Client tiverem sido criados, o Commercial Client deve ser associado a cada Billing Client correspondente (mapeamento um para um com base no Company Code). 

Para criar um Commercial Client, você deve especificar as seguintes propriedades
- Name
- ExternalId.

O External Id usado para o Commercial Client deve corresponder ao identificador único do Billing Client no sistema externo (o mesmo External Id usado ao criar o Billing Client).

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

### Associar a um billing client {#associate-with-billing-client}

Para associar um commercial client a um billing client, você deve indicar o id da resposta de criação do commercial client e o id e o companyId da resposta de criação do billing client, de modo que seja único por empresa.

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

### Adicionar um novo supplier {#adding-new-supplier}

Para criar um supplier, você deve especificar as seguintes propriedades:
- ExternalId
- CompanyCode
- Name
 
O externalId deve corresponder ao identificador único do supplier no sistema externo. Se o supplier já existir, ele será atualizado usando o externalId e o companyCode como chave.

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

## Referência da Exportação do Marketplace {#marketplace-export-reference}

Duas coleções do Postman são publicadas no Marketplace em `API`: `Client API` (v15) e `Integration API` (v2). Origem: `[API] [Integrations] Client API v15 (Postman) {Active}.json`, `[API] [Integrations] Integration API v2 (Postman) {Active}.json`.

### Integration API (v2) {#integration-api-v2}

Conforme exportada, esta coleção tem três requisições, um conjunto mais restrito do que os endpoints de Billing/Commercial Client e Supplier documentados acima, que não fazem parte desta exportação em particular (não é possível determinar se eles foram movidos para outro lugar ou se simplesmente não foram incluídos quando esta coleção foi exportada):

| Requisição | Método e Endpoint | Notas |
| --- | --- | --- |
| User | `PATCH /api/users/{id}` | Atualização parcial; envie apenas os campos que deseja alterar |
| User | `POST /api/users` | Cria ou atualiza: envie `Id` ou `ExternalId` para decidir qual; `UserName`, `Name`, `ExternalId`, `CompanyCode`, `DepartmentExternalId`, `TypologyExternalId`, `IsActive` são obrigatórios |
| Employee | `POST /api/employees` | Cria ou atualiza: envie `Id` ou `ExternalId`; `Name`, `ExternalId`, `CompanyId` obrigatórios |

Host: `https://integration-api-{Environment}.skillsworkflow.com`.

### Client API (v15) {#client-api-v15}

Uma coleção muito maior que cobre o modelo de objetos do dia a dia (host `https://apiv2-{Tenant}.skillsworkflow.com`, uma requisição por pasta mostrada; alguns exemplos específicos de ambiente usam um tenant fixo):

| Área | Endpoints |
| --- | --- |
| Additional Information | `PUT /api/v3/documentUserFieldValues` |
| Assignments | `POST /api/assignments/batch` |
| Comment | `POST /api/posts` (comentário), `POST /api/posts` (vincular arquivo) |
| Commercial Client | `POST /api/v3/commercial-clients` |
| Description | `POST /api/documentBriefs` |
| Estimate | `POST /api/v3/estimates`, `PUT /api/estimates/{id}/items`, `POST /api/estimates/details/thirdparty`, `POST /api/estimates/details/resources`, `POST /api/estimates/details/expenses`, `POST /api/billing-conditions` |
| Expense / Expense Sheet | `POST /api/expenses`, `POST /api/expenses/{ExpenseSheetId}/items` |
| File | `POST /api/v3/file-system/folders/{folderId}/links` |
| Job | `PATCH /api/jobs/{jobId}`, `POST /api/v3/jobs` |
| Project | `PATCH /api/projects/{id}` (e a variante de informações adicionais), `GET /api/contracts/{id}/projects/new`, `POST /api/posts` |
| Contract | `PATCH /api/contracts/{id}` (e a variante de informações adicionais), `POST /api/posts` |
| Typology | `POST /api/v3/user-typology-histories`, `PATCH /api/v3/user-typology-histories/{id}` |
| Request | `POST /api/v3/requests`, `GET /api/v3/requests/{id}` |
| User | `POST /api/v3/users` (criar/duplicar), `PATCH /api/users/{id}`, `POST /api/v3/commercial-client-users` |
| Workflow | `GET /api/v3/document-types/{id}/workflows?expandTransitions=true` |

### Questões em Aberto {#open-questions}

- A exportação da Integration API (v2) tem muito menos endpoints do que esta página já documentava (Billing Client, Supplier, associação de Commercial Client); não é possível determinar pela exportação se eles foram movidos para outra coleção, para outra versão, ou se estão simplesmente desatualizados; foram mantidos acima, já que nada aqui os contradiz.
