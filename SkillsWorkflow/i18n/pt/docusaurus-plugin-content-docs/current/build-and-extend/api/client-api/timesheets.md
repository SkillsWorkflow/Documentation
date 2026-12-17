---
id: timesheets
title: Time Sheets
description: "Use a Client API para registar, ler, alterar e eliminar horas de time sheets para o seu próprio utilizador ou para outros colaboradores: os campos que cada registo precisa, o campo que define o colaborador, as roles e as regras que recusam um registo."
sidebar_label: Time Sheets
sidebar_position: 3
---

Um sistema de registo de tempo, de projetos ou de salários pode registar as horas dos colaboradores no Skills Workflow através da Client API. Um pedido regista as horas de um colaborador, num dia, contra um job, um projeto ou um cliente. Um utilizador de integração com a role certa regista horas de todos os colaboradores com o mesmo token.

Nos exemplos, os IDs e os nomes de pessoas são substituídos por marcadores como `<userId>`.

## Antes de começar {#before-you-start}

- Um [token de acesso pessoal](/docs/administration/users/personal-access-tokens) do utilizador de integração. Consulte [Autenticação da API](/docs/build-and-extend/api/api-authentication).
- O endereço da sua API. Consulte [Primeiros passos com a API](/docs/build-and-extend/api/api-getting-started).
- As roles abaixo no utilizador de integração. Verifique-as com `GET /api/v3/users/me/roles`. Um utilizador com `"IsAdministrator": true` tem todas as roles.

| Chamada | Roles |
| --- | --- |
| `POST /api/timesheets`, `POST /api/v3/timesheets` | `TimesheetCreate`, mais `TimesheetCreateForAnyUser` para registar horas de outro utilizador |
| `GET /api/timesheets`, `GET /api/timesheets/{id}/details` | `TimesheetRead` |
| `PUT /api/timesheets/{id}` | `TimesheetWrite` |
| `DELETE /api/timesheets/{id}` | `TimesheetRead` |

Consulte [System Roles and Profiles](/docs/administration/system-roles-profiles) para atribuir roles a um utilizador.

## 1. Encontrar o colaborador

Cada registo indica o colaborador dono das horas pelo seu **User ID**. Encontre-o com `GET /api/users/all/lookup?userName={name}`, que não precisa de role, ou por e-mail ou External ID com `UserRead`. Consulte [Encontrar IDs com a API](/docs/build-and-extend/api/api-finding-ids#users).

Envie o `Id` do utilizador, nunca o `EmployeeId`.

## 2. Encontrar aquilo a que as horas são imputadas

Um registo é imputado a um job, um projeto ou um cliente e, opcionalmente, a um tipo de trabalho.

| Conhece | Chamada | Use |
| --- | --- | --- |
| O número ou o nome do job | `GET /api/jobs/lookup?number={number}` | `Id` como `jobId` |
| O nome do projeto | `GET /api/projects/lookup?name={name}&take=20` | `Id` como `projectId`, `ClientId` como `clientId` |
| O job, e precisa do seu projeto, cliente e datas | `GET /api/jobs/{id}` | `ProjectId`, `ClientId`, `EntryDate`, `AgreedDate` |
| O seu código de atividade | `GET /api/worktypes/lookup?skip=0&take=100` | `Id` como `workTypeId` |

Consulte [Encontrar IDs com a API](/docs/build-and-extend/api/api-finding-ids#jobs).

## 3. Registar tempo

`POST /api/timesheets` regista um registo.

| Campo | Tipo | Obrigatório | Significado |
| --- | --- | --- | --- |
| `createdById` | GUID | Sim | O **User ID** do colaborador a quem as horas pertencem. Envie-o sempre, também quando as horas são do próprio utilizador de integração. |
| `date` | data | Sim | O dia, como `yyyy-MM-dd`. |
| `jobId`, `projectId`, `clientId` | GUID | Pelo menos um destes, ou `workTypeId` | Aquilo a que as horas são imputadas. Só com `jobId`, o projeto e o cliente vêm do job. |
| `workTypeId` | GUID | Quando a empresa o exige | O tipo de trabalho. |
| `durationHours`, `durationMinutes` | inteiro | Sim | A duração, superior a 0 no total. Apenas números inteiros. Os minutos acima de 59 passam para as horas: `0` horas e `90` minutos são 1:30. |
| `description` | string | Não | O texto do registo. |
| `companyId` | GUID | Não | A empresa. Quando omitido, é a empresa do job ou a do colaborador. |
| `realCreatedById` | GUID | Não | Ignorado. O Skills Workflow regista o utilizador como o qual o pedido corre. |

<details>
<summary>Pedido e resposta: duas horas num job</summary>

```http
POST https://apiv2-{tenantName}.skillsworkflow.com/api/timesheets
Authorization: Bearer <your token>
Content-Type: application/json

{
  "createdById": "<userId>",
  "jobId": "<jobId>",
  "date": "2026-11-20",
  "durationHours": 2,
  "durationMinutes": 0,
  "description": "Revisão dos posts com o cliente"
}
```

`200 OK`. `TimesheetId` é o ID do novo registo:

```json
{
  "TimesheetId": "<timesheetId>",
  "Details": "<br>Description: <br>Revisão dos posts com o cliente<br>",
  "HasDetails": true,
  "HasToFillTimesheets": false,
  "CanRequestApproval": true,
  "CanCancelApproval": true
}
```

</details>

O registo é criado como New (`StatusNumber` 0), sem aprovação pedida (`RequestedApproval` false).

## Registar tempo para outro utilizador {#log-time-for-another-user}

Use a mesma chamada, com o User ID do outro colaborador em `createdById`. O utilizador de integração precisa de `TimesheetCreateForAnyUser` além de `TimesheetCreate`.

Sem `TimesheetCreateForAnyUser`, a resposta é `400 Bad Request`, não `403`:

```json
{
  "Message": "The request is invalid.",
  "ModelState": {
    "Timesheet": ["User doesn't have permissions to insert timesheets."]
  }
}
```

A role tem efeito na chamada seguinte, com o mesmo token.

O Skills Workflow mantém os dois utilizadores no registo: o colaborador em `CreatedById` e o utilizador de integração, que o introduziu, em `RealCreatedById`. `realCreatedById` no corpo do pedido é ignorado. O departamento e a tipologia do registo são os do colaborador.

## 4. Ler os registos

`GET /api/timesheets?fromDate={yyyy-MM-dd}&untilDate={yyyy-MM-dd}&userId={userId}` devolve os registos do utilizador entre as duas datas, ambas incluídas. Aceita também `jobId`, `projectId`, `clientId`, `companyId` e `workTypeId`.

<details>
<summary>Resposta, abreviada: um registo introduzido pelo utilizador de integração para um colaborador</summary>

```json
[
  {
    "Id": "<timesheetId>",
    "Date": "2026-11-20T00:00:00",
    "CreatedById": "<employee userId>",
    "CreatedByName": "<employee name>",
    "RealCreatedById": "<integration userId>",
    "RealCreatedByName": "<integration user name>",
    "ClientId": "<clientId>",
    "ProjectId": "<projectId>",
    "JobId": "<jobId>",
    "JobName": "2026 / 00114 - Posts e stories da semana de abertura",
    "WorkTypeId": "00000000-0000-0000-0000-000000000000",
    "DurationHours": 1,
    "DurationMinutes": 30,
    "DurationHoursMinutes": "01:30",
    "Description": "Copy dos posts da semana de abertura",
    "StatusNumber": 0,
    "RequestedApproval": false,
    "Billable": true
  }
]
```

</details>

| Campo | É |
| --- | --- |
| `CreatedById`, `CreatedByName` | O colaborador dono das horas. |
| `RealCreatedById`, `RealCreatedByName` | O utilizador que as introduziu. |

`GET /api/timesheets/{id}/details` devolve a descrição de um registo. Para ler time sheets para relatórios ou de muitos utilizadores de uma só vez, use a [query Timesheets](/docs/build-and-extend/api/data-extraction/de-timesheets) da Data Extraction API.

## 5. Alterar as horas

Um colaborador tem um registo por dia para o mesmo job, projeto, cliente e tipo de trabalho. Para alterar as suas horas, altere esse registo: um segundo `POST` é recusado.

`PUT /api/timesheets/{id}` com `"timesheetPutActions": "Hours"` substitui a duração. Não a soma.

<details>
<summary>Pedido e resposta: alterar para 2:45</summary>

```http
PUT https://apiv2-{tenantName}.skillsworkflow.com/api/timesheets/<timesheetId>
Authorization: Bearer <your token>
Content-Type: application/json

{
  "timesheetPutActions": "Hours",
  "timesheetHoursPutModel": {
    "durationHours": 2,
    "durationMinutes": 45
  }
}
```

`200 OK` com a mesma forma da resposta do `POST`.

</details>

Para alterar a descrição, envie `"timesheetPutActions": "Details"` com `"timesheetDetailsPutModel": { "description": "..." }`.

## 6. Eliminar um registo

`DELETE /api/timesheets/{id}` elimina um registo e devolve `200 OK`. Um ID que não existe, ou que já foi eliminado, devolve `404 Not Found`.

## Vários registos num só pedido

`POST /api/v3/timesheets` aceita um `operationType` e os registos nos mesmos campos que `POST /api/timesheets`:

| `operationType` | Corpo | Faz |
| --- | --- | --- |
| `Create` | `createModel`: um registo | O mesmo que `POST /api/timesheets`, com a mesma resposta. |
| `CreateMany` | `createManyModel`: um array de registos | Cria todos os registos, ou nenhum se um for recusado. |
| `UpsertMany` | `upsertManyModel`: um array de registos | Cria os registos que não existem e substitui as horas e a descrição dos que existem. Seguro para reenviar. |

`CreateMany` e `UpsertMany` respondem `200 OK` com o corpo vazio. Leia os IDs de volta com `GET /api/timesheets`. Precisam também de `clientId` e `projectId` em cada registo, mesmo com um `jobId`; sem eles a resposta é *'client' must be defined.* e *'project' must be defined.*

<details>
<summary>UpsertMany: pedido</summary>

```http
POST https://apiv2-{tenantName}.skillsworkflow.com/api/v3/timesheets
Authorization: Bearer <your token>
Content-Type: application/json

{
  "operationType": "UpsertMany",
  "upsertManyModel": [
    {
      "createdById": "<userId>",
      "clientId": "<clientId>",
      "projectId": "<projectId>",
      "jobId": "<jobId>",
      "date": "2026-11-12",
      "durationHours": 4,
      "durationMinutes": 30,
      "description": "Copy para posts (revisto)"
    }
  ]
}
```

`200 OK`, corpo vazio. O registo de 12 de novembro, registado antes com 3 horas, passa a ter 4:30.

</details>

Um registo recusado é indicado com a sua posição no array, em `ErrorRowIndexes`:

```json
{
  "Message": "The request is invalid.",
  "ModelState": {
    "Timesheet": ["User doesn't have permissions to insert timesheets."],
    "ErrorRowIndexes": ["0"]
  }
}
```

## Regras que recusam um registo

Um registo recusado recebe `400 Bad Request` com a mensagem em `ModelState`. As definições da empresa decidem várias destas regras, por isso o mesmo registo pode ser aceite numa empresa e recusado noutra.

| Mensagem | Causa | O que fazer |
| --- | --- | --- |
| *User cannot be null or empty!* | Falta `createdById`. | Envie o User ID do colaborador. |
| *The Timesheet must be associated with a document!* | Sem `jobId`, `projectId`, `clientId` nem `workTypeId`. | Envie pelo menos um. |
| *Invalid Hours - It's not possible to insert timesheets without time.* | A duração é 0. | Envie `durationHours` ou `durationMinutes`. |
| *'job' not found.*, *'work type' not found.*, *'created by' not found.* | O ID não existe neste ambiente. | Procure o ID de novo. Consulte [Encontrar IDs com a API](/docs/build-and-extend/api/api-finding-ids). |
| *'client' must be defined.*, *'project' must be defined.* | `CreateMany` ou `UpsertMany` sem `clientId` ou `projectId`. | Envie ambos em cada registo. |
| *User doesn't have permissions to insert timesheets.* (`400`) | `createdById` é outro utilizador e o utilizador de integração não tem `TimesheetCreateForAnyUser`. | Atribua a role ao utilizador de integração. |
| *User doesn't have permissions to insert timesheets.* (`403`) | O utilizador de integração não tem `TimesheetCreate`. | Atribua a role ao utilizador de integração. |
| *Only one timesheet occurrence allowed.* | O colaborador já tem um registo nesse dia para o mesmo job, projeto, cliente e tipo de trabalho. | Altere esse registo com `PUT`, ou use `UpsertMany`. |
| *Can only insert hours within the document dates.* | A data está fora das datas do job (`EntryDate` a `AgreedDate`) ou do projeto. | Registe as horas dentro das datas, ou peça para alterar as datas do job. Leia-as com `GET /api/jobs/{id}`. |
| *Adding future Timesheets is not allowed in the User's Company!*, *Cannot insert hours on future days.* | A data é posterior a hoje e a empresa não permite horas futuras. | Registe horas até hoje. |
| *Cannot insert hours on locked day.* | O dia é igual ou anterior à data de bloqueio de time sheets do colaborador, ou anterior à data de início do colaborador. | Não é possível adicionar horas em dias bloqueados. Pergunte aos administradores se o período tem de ser reaberto. |
| *Cannot add a Timesheet for a blocked day. Please verify your company closed periods.* | O dia está num período fechado da empresa. | Contacte os administradores. |
| *The timesheet user does not have a defined start date.* | O colaborador não tem data de início. | Peça aos administradores que a definam. |
| *Cannot insert hours on a holiday.*, *Cannot insert hours on a leave.*, *Cannot insert hours on weekends.* | A empresa não permite horas em feriados, dias de licença ou fins de semana. | Deixe esses dias de fora. |
| *You cannot insert these hours - You have leave hours that will take you over N hours for the day* | A licença do colaborador mais estas horas excedem as horas do dia. | Reduza as horas. |
| *You can only insert increments of N minutes when saving a Timesheet.* | A empresa do colaborador regista tempo em intervalos de N minutos. | Arredonde a duração para um múltiplo de N. |
| *You cannot insert more than N% of administrative hours for this week.* | As horas administrativas da semana excedem o limite da empresa. | Registe as horas contra um job ou projeto de cliente. |
| *The Work Type is required.* | A empresa exige um tipo de trabalho. | Envie `workTypeId`. |
| *The current document Stage doesn't allow Time Sheets insertion.* | A etapa atual do job não aceita horas. | Registe as horas quando o job estiver noutra etapa, ou noutro job. |
| *Cannot insert hours for this document. It does not allow timesheets.*, *Can't insert hours for a job with AllowsTimesheet set to false.* | O job, o projeto ou o cliente não aceita horas. | Registe as horas noutro job ou projeto. |
| *Cannot insert hours on a draft or cancelled document.*, *Cannot insert hours on a blocked document.* | O job ou o projeto é um rascunho, está cancelado ou bloqueado. | Registe as horas noutro job ou projeto. |

## Lista de verificação

- [ ] O utilizador de integração tem `TimesheetCreate`, e `TimesheetCreateForAnyUser` para registar horas de outros.
- [ ] Cada colaborador do seu sistema corresponde a um **User ID** do Skills Workflow, não a um Employee ID.
- [ ] Cada registo tem `createdById`, `date`, uma duração e um job, projeto ou cliente.
- [ ] As datas são enviadas como `yyyy-MM-dd`.
- [ ] As horas que já existem são alteradas com `PUT` ou `UpsertMany`, não enviadas de novo.
- [ ] Cada resposta `400` é registada com o seu `ModelState`, colaborador, data e job.

## Artigos relacionados

- [Primeiros passos com a API](/docs/build-and-extend/api/api-getting-started)
- [Autenticação da API](/docs/build-and-extend/api/api-authentication)
- [Encontrar IDs com a API](/docs/build-and-extend/api/api-finding-ids)
- [Tokens de acesso pessoal](/docs/administration/users/personal-access-tokens)
- [Leave management](/docs/build-and-extend/api/client-api/leave-management)
- [Preencher Time Sheets](/docs/product/time/timesheets/filling-time-sheets)
- [Aprovar Time Sheets](/docs/product/time/timesheets/approving-time-sheets)
