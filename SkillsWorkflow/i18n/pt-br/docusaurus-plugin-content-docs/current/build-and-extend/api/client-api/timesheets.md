---
id: timesheets
title: Timesheets
description: "Use a Client API para lançar, ler, alterar e excluir horas de timesheet do seu próprio usuário ou de outros colaboradores: os campos de cada lançamento, qual campo define o colaborador, as roles e as regras que recusam um lançamento."
sidebar_label: Timesheets
sidebar_position: 3
---

Um sistema de controle de horas, de projetos ou de folha de pagamento pode lançar as horas dos colaboradores no Skills Workflow pela Client API. Uma requisição lança as horas de um colaborador, em um dia, em um job, um projeto ou um cliente. Um usuário de integração com a role certa lança horas de todos os colaboradores com o mesmo token.

Nos exemplos, IDs e nomes de pessoas são substituídos por placeholders como `<userId>`.

## Antes de começar {#before-you-start}

- Um [token de acesso pessoal](/docs/administration/users/personal-access-tokens) do usuário de integração. Consulte [Autenticação da API](/docs/build-and-extend/api/api-authentication).
- O endereço da sua API. Consulte [Primeiros passos com a API](/docs/build-and-extend/api/api-getting-started).
- As roles abaixo no usuário de integração. Confira-as com `GET /api/v3/users/me/roles`. Um usuário com `"IsAdministrator": true` tem todas as roles.

| Chamada | Roles |
| --- | --- |
| `POST /api/timesheets`, `POST /api/v3/timesheets` | `TimesheetCreate`, mais `TimesheetCreateForAnyUser` para lançar horas de outro usuário |
| `GET /api/timesheets`, `GET /api/timesheets/{id}/details` | `TimesheetRead` |
| `PUT /api/timesheets/{id}` | `TimesheetWrite` |
| `DELETE /api/timesheets/{id}` | `TimesheetRead` |

Consulte [System Roles and Profiles](/docs/administration/system-roles-profiles) para dar roles a um usuário.

## 1. Encontre o colaborador

Todo lançamento indica o colaborador dono das horas pelo seu **User ID**. Encontre-o com `GET /api/users/all/lookup?userName={name}`, que não exige role, ou por e-mail ou External ID com `UserRead`. Consulte [Encontrar IDs com a API](/docs/build-and-extend/api/api-finding-ids#users).

Envie o `Id` do usuário, nunca o `EmployeeId`.

## 2. Encontre o que receberá as horas

Um lançamento é feito em um job, um projeto ou um cliente e, opcionalmente, em um tipo de trabalho.

| Você sabe | Chamada | Use |
| --- | --- | --- |
| O número ou o nome do job | `GET /api/jobs/lookup?number={number}` | `Id` como `jobId` |
| O nome do projeto | `GET /api/projects/lookup?name={name}&take=20` | `Id` como `projectId`, `ClientId` como `clientId` |
| O job, e precisa do projeto, do cliente e das datas dele | `GET /api/jobs/{id}` | `ProjectId`, `ClientId`, `EntryDate`, `AgreedDate` |
| O seu código de atividade | `GET /api/worktypes/lookup?skip=0&take=100` | `Id` como `workTypeId` |

Consulte [Encontrar IDs com a API](/docs/build-and-extend/api/api-finding-ids#jobs).

## 3. Lance o tempo

`POST /api/timesheets` lança um lançamento.

| Campo | Tipo | Obrigatório | Significado |
| --- | --- | --- | --- |
| `createdById` | GUID | Sim | O **User ID** do colaborador a quem as horas pertencem. Envie-o sempre, também quando as horas são do próprio usuário de integração. |
| `date` | data | Sim | O dia, como `yyyy-MM-dd`. |
| `jobId`, `projectId`, `clientId` | GUID | Pelo menos um destes, ou `workTypeId` | O que recebe as horas. Só com `jobId`, o projeto e o cliente vêm do job. |
| `workTypeId` | GUID | Quando a empresa exige | O tipo de trabalho. |
| `durationHours`, `durationMinutes` | inteiro | Sim | A duração, maior que 0 no total. Apenas números inteiros. Minutos acima de 59 passam para as horas: `0` hora e `90` minutos são 1:30. |
| `description` | string | Não | O texto do lançamento. |
| `companyId` | GUID | Não | A empresa. Quando omitido, é a empresa do job ou a empresa do colaborador. |
| `realCreatedById` | GUID | Não | Ignorado. O Skills Workflow registra o usuário como o qual a requisição roda. |

<details>
<summary>Requisição e resposta: duas horas em um job</summary>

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

`200 OK`. `TimesheetId` é o ID do novo lançamento:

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

O lançamento é criado como Novo (`StatusNumber` 0), sem aprovação solicitada (`RequestedApproval` false).

## Lançar tempo para outro usuário {#log-time-for-another-user}

Use a mesma chamada, com o User ID do outro colaborador em `createdById`. O usuário de integração precisa de `TimesheetCreateForAnyUser` além de `TimesheetCreate`.

Sem `TimesheetCreateForAnyUser`, a resposta é `400 Bad Request`, não `403`:

```json
{
  "Message": "The request is invalid.",
  "ModelState": {
    "Timesheet": ["User doesn't have permissions to insert timesheets."]
  }
}
```

A role vale a partir da chamada seguinte, com o mesmo token.

O Skills Workflow mantém os dois usuários no lançamento: o colaborador em `CreatedById` e o usuário de integração, que o registrou, em `RealCreatedById`. O `realCreatedById` do corpo da requisição é ignorado. O departamento e a tipologia do lançamento são os do colaborador.

## 4. Leia os lançamentos de volta

`GET /api/timesheets?fromDate={yyyy-MM-dd}&untilDate={yyyy-MM-dd}&userId={userId}` retorna os lançamentos do usuário entre as duas datas, ambas incluídas. Ele também aceita `jobId`, `projectId`, `clientId`, `companyId` e `workTypeId`.

<details>
<summary>Resposta, resumida: um lançamento feito pelo usuário de integração para um colaborador</summary>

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
| `RealCreatedById`, `RealCreatedByName` | O usuário que as registrou. |

`GET /api/timesheets/{id}/details` retorna a descrição de um lançamento. Para ler timesheets em relatórios ou de muitos usuários de uma vez, use a [consulta Timesheets](/docs/build-and-extend/api/data-extraction/de-timesheets) da Data Extraction API.

## 5. Altere as horas

Um colaborador tem um lançamento por dia para o mesmo job, projeto, cliente e tipo de trabalho. Para alterar as horas, altere esse lançamento: um segundo `POST` é recusado.

`PUT /api/timesheets/{id}` com `"timesheetPutActions": "Hours"` substitui a duração. Ele não soma à duração existente.

<details>
<summary>Requisição e resposta: alterar para 2:45</summary>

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

`200 OK` com o mesmo formato da resposta do `POST`.

</details>

Para alterar a descrição, envie `"timesheetPutActions": "Details"` com `"timesheetDetailsPutModel": { "description": "..." }`.

## 6. Exclua um lançamento

`DELETE /api/timesheets/{id}` exclui um lançamento e retorna `200 OK`. Um ID que não existe, ou que já foi excluído, retorna `404 Not Found`.

## Vários lançamentos em uma requisição

`POST /api/v3/timesheets` aceita um `operationType` e os lançamentos nos mesmos campos de `POST /api/timesheets`:

| `operationType` | Corpo | Faz |
| --- | --- | --- |
| `Create` | `createModel`: um lançamento | O mesmo que `POST /api/timesheets`, com a mesma resposta. |
| `CreateMany` | `createManyModel`: um array de lançamentos | Cria todos os lançamentos, ou nenhum se um for recusado. |
| `UpsertMany` | `upsertManyModel`: um array de lançamentos | Cria os lançamentos que não existem e substitui as horas e a descrição dos que existem. Pode ser enviado de novo sem risco. |

`CreateMany` e `UpsertMany` respondem `200 OK` com o corpo vazio. Leia os IDs de volta com `GET /api/timesheets`. Eles também exigem `clientId` e `projectId` em todos os lançamentos, mesmo com um `jobId`; sem eles a resposta é *'client' must be defined.* e *'project' must be defined.*

<details>
<summary>UpsertMany: requisição</summary>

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

`200 OK`, corpo vazio. O lançamento de 12 de novembro, feito antes com 3 horas, passa a ter 4:30.

</details>

Um lançamento recusado é informado com a sua posição no array, em `ErrorRowIndexes`:

```json
{
  "Message": "The request is invalid.",
  "ModelState": {
    "Timesheet": ["User doesn't have permissions to insert timesheets."],
    "ErrorRowIndexes": ["0"]
  }
}
```

## Regras que recusam um lançamento

Um lançamento recusado recebe `400 Bad Request` com a mensagem em `ModelState`. As configurações da empresa definem várias dessas regras, então o mesmo lançamento pode ser aceito em uma empresa e recusado em outra.

| Mensagem | Causa | O que fazer |
| --- | --- | --- |
| *User cannot be null or empty!* | Falta `createdById`. | Envie o User ID do colaborador. |
| *The Timesheet must be associated with a document!* | Nenhum `jobId`, `projectId`, `clientId` ou `workTypeId`. | Envie pelo menos um. |
| *Invalid Hours - It's not possible to insert timesheets without time.* | A duração é 0. | Envie `durationHours` ou `durationMinutes`. |
| *'job' not found.*, *'work type' not found.*, *'created by' not found.* | O ID não existe neste ambiente. | Consulte o ID de novo. Consulte [Encontrar IDs com a API](/docs/build-and-extend/api/api-finding-ids). |
| *'client' must be defined.*, *'project' must be defined.* | `CreateMany` ou `UpsertMany` sem `clientId` ou `projectId`. | Envie os dois em todos os lançamentos. |
| *User doesn't have permissions to insert timesheets.* (`400`) | `createdById` é outro usuário e o usuário de integração não tem `TimesheetCreateForAnyUser`. | Dê a role ao usuário de integração. |
| *User doesn't have permissions to insert timesheets.* (`403`) | O usuário de integração não tem `TimesheetCreate`. | Dê a role ao usuário de integração. |
| *Only one timesheet occurrence allowed.* | O colaborador já tem um lançamento nesse dia para o mesmo job, projeto, cliente e tipo de trabalho. | Altere esse lançamento com `PUT` ou use `UpsertMany`. |
| *Can only insert hours within the document dates.* | A data está fora das datas do job (`EntryDate` a `AgreedDate`) ou do projeto. | Lance as horas dentro das datas, ou peça que as datas do job sejam alteradas. Leia-as com `GET /api/jobs/{id}`. |
| *Adding future Timesheets is not allowed in the User's Company!*, *Cannot insert hours on future days.* | A data é posterior a hoje e a empresa não permite horas futuras. | Lance horas até hoje. |
| *Cannot insert hours on locked day.* | O dia é igual ou anterior à data de bloqueio de timesheets do colaborador, ou anterior à data de início do colaborador. | Não é possível adicionar horas em dias bloqueados. Pergunte aos administradores se o período deve ser reaberto. |
| *Cannot add a Timesheet for a blocked day. Please verify your company closed periods.* | O dia está em um período fechado da empresa. | Fale com os administradores. |
| *The timesheet user does not have a defined start date.* | O colaborador não tem data de início. | Peça aos administradores que a definam. |
| *Cannot insert hours on a holiday.*, *Cannot insert hours on a leave.*, *Cannot insert hours on weekends.* | A empresa não permite horas em feriados, dias de ausência ou fins de semana. | Deixe esses dias de fora. |
| *You cannot insert these hours - You have leave hours that will take you over N hours for the day* | A ausência do colaborador somada a estas horas excede as horas do dia. | Reduza as horas. |
| *You can only insert increments of N minutes when saving a Timesheet.* | A empresa do colaborador lança tempo em intervalos de N minutos. | Arredonde a duração para um múltiplo de N. |
| *You cannot insert more than N% of administrative hours for this week.* | As horas administrativas da semana excedem o limite da empresa. | Lance as horas em um job ou projeto de cliente. |
| *The Work Type is required.* | A empresa exige um tipo de trabalho. | Envie `workTypeId`. |
| *The current document Stage doesn't allow Time Sheets insertion.* | A etapa atual do job não aceita horas. | Lance as horas quando o job estiver em outra etapa, ou em outro job. |
| *Cannot insert hours for this document. It does not allow timesheets.*, *Can't insert hours for a job with AllowsTimesheet set to false.* | O job, o projeto ou o cliente não aceita horas. | Lance as horas em outro job ou projeto. |
| *Cannot insert hours on a draft or cancelled document.*, *Cannot insert hours on a blocked document.* | O job ou o projeto é um rascunho, está cancelado ou bloqueado. | Lance as horas em outro job ou projeto. |

## Checklist

- [ ] O usuário de integração tem `TimesheetCreate`, e `TimesheetCreateForAnyUser` para lançar horas de outros.
- [ ] Cada colaborador do seu sistema corresponde a um **User ID** do Skills Workflow, não a um Employee ID.
- [ ] Todo lançamento tem `createdById`, `date`, uma duração e um job, projeto ou cliente.
- [ ] As datas são enviadas como `yyyy-MM-dd`.
- [ ] As horas que já existem são alteradas com `PUT` ou `UpsertMany`, não enviadas de novo com `POST`.
- [ ] Toda resposta `400` é registrada com o seu `ModelState`, o colaborador, a data e o job.

## Artigos relacionados

- [Primeiros passos com a API](/docs/build-and-extend/api/api-getting-started)
- [Autenticação da API](/docs/build-and-extend/api/api-authentication)
- [Encontrar IDs com a API](/docs/build-and-extend/api/api-finding-ids)
- [Tokens de acesso pessoal](/docs/administration/users/personal-access-tokens)
- [Leave management](/docs/build-and-extend/api/client-api/leave-management)
- [Preencher Time Sheets](/docs/product/time/timesheets/filling-time-sheets)
- [Aprovar Time Sheets](/docs/product/time/timesheets/approving-time-sheets)
