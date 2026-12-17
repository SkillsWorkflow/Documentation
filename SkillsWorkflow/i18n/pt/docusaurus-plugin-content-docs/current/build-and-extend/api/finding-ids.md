---
id: api-finding-ids
title: Encontrar IDs com a API
description: "Obtenha através da API os IDs do Skills Workflow de utilizadores, jobs, projetos, clientes e tipos de trabalho, associe-os aos registos do seu próprio sistema e distinga um User ID de um Employee ID."
sidebar_label: Encontrar IDs
sidebar_position: -1
---

As chamadas à API referem-se a utilizadores, jobs, projetos e outros registos pelo seu ID, um GUID. O seu sistema conhece-os por um nome de utilizador, um e-mail, um número de job ou um código próprio. Procure os IDs uma vez, guarde a correspondência no seu sistema e procure-os de novo quando uma correspondência falhar.

Leia os IDs do ambiente que chama. Consulte [Primeiros passos com a API](/docs/build-and-extend/api/api-getting-started).

Nos exemplos, os nomes e os IDs são substituídos por marcadores.

## Utilizadores {#users}

| Chamada | Encontra | Role necessária |
| --- | --- | --- |
| `GET /api/users/me` | O utilizador como o qual o pedido corre. O ID está em `UserId`. | Nenhuma |
| `GET /api/users/all/lookup?userName={text}` | Utilizadores cujo nome de utilizador ou nome contém o texto. | Nenhuma |
| `GET /api/users/all/lookupWithCompany?userName={text}` | Os mesmos utilizadores, com e-mail, empresa, departamento e divisão. | Nenhuma |
| `GET /api/users/email?email={email}` | O utilizador com esse e-mail. | `UserRead` |
| `GET /api/users/external?externalId={id}` | O utilizador com esse External ID. | `UserRead` |
| `GET /api/users/{id}` | Um utilizador, por ID. | `UserRead`, exceto para si próprio |

Os dois lookups aceitam `skip` e `take`, devolvem apenas utilizadores ativos a menos que envie `showActiveOnly=false`, e não devolvem administradores de sistema a quem não o é. `userName` corresponde ao nome de utilizador e ao nome, não ao e-mail.

<details>
<summary>Lookup por nome: pedido e resposta</summary>

```bash
curl "https://apiv2-{tenantName}.skillsworkflow.com/api/users/all/lookup?userName=Cordeiro&skip=0&take=10" \
  -H "Authorization: Bearer <your token>"
```

`200 OK`:

```json
[
  {
    "Id": "<userId>",
    "Name": "<name>",
    "UserName": "<user name>",
    "HasImage": true,
    "CompanyName": "<company>",
    "Active": true
  }
]
```

</details>

<details>
<summary>Lookup com empresa: resposta, abreviada</summary>

```json
[
  {
    "Id": "<userId>",
    "Mail": "<email>",
    "UserName": "<user name>",
    "Name": "<name>",
    "Active": true,
    "CompanyId": "<companyId>",
    "CompanyName": "<company>",
    "DepartmentId": "<departmentId>",
    "DepartmentName": "<department>",
    "DivisionId": "<divisionId>",
    "DivisionName": "<division>"
  }
]
```

</details>

<details>
<summary>Por e-mail: respostas</summary>

`200 OK`, abreviado:

```json
{
  "Id": "<userId>",
  "Oid": "<userId>",
  "UserName": "<user name>",
  "Name": "<name>",
  "Mail": "<email>",
  "IsActive": true,
  "CompanyId": "<companyId>",
  "EmployeeId": "<employeeId>",
  "HireDate": "2025-01-06T00:00:00",
  "StartDate": "2025-01-06T00:00:00",
  "RequiredHours": 8.0
}
```

`403 Forbidden` sem `UserRead`:

```json
"User doesn't have permissions to get user."
```

`404 Not Found` quando nenhum utilizador corresponde, o mesmo em `/api/users/external`:

```json
"'user' not found."
```

</details>

Para associar os seus colaboradores, escolha um valor que seja único nos dois sistemas: o nome de utilizador, o e-mail ou o External ID. A [Data Extraction API](/docs/build-and-extend/api/data-extraction-api) também lista todos os utilizadores com `UserId`, `Email`, `UserName` e `ExternalId` na sua [query Users](/docs/build-and-extend/api/data-extraction/de-users).

### User ID e Employee ID

Um utilizador tem um **User ID** (`Id`, `Oid` ou `UserId`, o mesmo valor) e um **Employee ID** (`EmployeeId`). São valores diferentes. As chamadas que recebem um utilizador, como `createdById` em [Time Sheets](/docs/build-and-extend/api/client-api/timesheets) ou `UserId` em [Leave management](/docs/build-and-extend/api/client-api/leave-management), recebem o **User ID**. Nunca envie aí o `EmployeeId`.

## Jobs {#jobs}

`GET /api/jobs/lookup` encontra jobs por `number` ou `name` (uma parte basta) e filtra por `clientId` e `projectId`. `take` é 100 quando omitido e não pode ser superior a 100.

<details>
<summary>Lookup por número: pedido e resposta</summary>

```bash
curl "https://apiv2-{tenantName}.skillsworkflow.com/api/jobs/lookup?number=00114&skip=0&take=10" \
  -H "Authorization: Bearer <your token>"
```

`200 OK`:

```json
[
  {
    "Id": "<jobId>",
    "Name": "Posts e stories da semana de abertura",
    "ProjectId": "<projectId>",
    "NameAndExternalId": "2026 / 00114 - Posts e stories da semana de abertura",
    "ParentJobId": "00000000-0000-0000-0000-000000000000",
    "DivisionId": "<divisionId>",
    "Number": "2026 / 00114"
  }
]
```

</details>

`GET /api/jobs/{id}` devolve um job, com os IDs e as datas que importam quando regista tempo nele: `ClientId`, `ProjectId`, `CompanyId`, `EntryDate`, `AgreedDate`, `ProjectBeginDate`, `ProjectEndDate`, `AllowsTimesheet`, `StageAllowsTimesheet`, `IsDraft` e `Blocked`, em `Job`.

## Projetos e clientes

`GET /api/projects/lookup` encontra projetos por `name` (uma parte basta), `clientId` ou `clientName`. Envie sempre `take`: sem ele a lista volta vazia.

<details>
<summary>Lookup por nome: pedido e resposta</summary>

```bash
curl "https://apiv2-{tenantName}.skillsworkflow.com/api/projects/lookup?name=Campanha&skip=0&take=20" \
  -H "Authorization: Bearer <your token>"
```

`200 OK`:

```json
[
  {
    "Id": "<projectId>",
    "ClientId": "<clientId>",
    "ClientName": "<client>",
    "ClientCode": "<client code>",
    "Name": "Campanha Verão 2026",
    "NameAndExternalId": "2026 / 00001 - Campanha Verão 2026",
    "Number": "2026 / 00001",
    "BeginDateUtc": "2026-04-01T09:00:00",
    "EndDateUtc": "2026-10-01T11:45:47.143"
  }
]
```

</details>

O cliente de um projeto está no seu `ClientId`. O projeto e o cliente de um job estão em `ProjectId` e `ClientId` de `GET /api/jobs/{id}`.

## Tipos de trabalho

`GET /api/worktypes/lookup` lista os tipos de trabalho, cada um com `Id`, `Name`, `Description` e `ExternalId`. Filtre com `companyId` e `businessObjectTypeId`, e pagine com `skip` e `take`. Associe os seus códigos de atividade aos tipos de trabalho por `ExternalId` ou `Name`.

## Artigos relacionados

- [Primeiros passos com a API](/docs/build-and-extend/api/api-getting-started)
- [Autenticação da API](/docs/build-and-extend/api/api-authentication)
- [Time Sheets](/docs/build-and-extend/api/client-api/timesheets)
- [Leave management](/docs/build-and-extend/api/client-api/leave-management)
- [Data Extraction API](/docs/build-and-extend/api/data-extraction-api)
