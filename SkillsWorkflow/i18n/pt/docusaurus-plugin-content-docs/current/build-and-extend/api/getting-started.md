---
id: api-getting-started
title: Primeiros passos com a API do Skills Workflow
description: "Que API do Skills Workflow usar para quê, o endereço da sua API, os documentos Swagger e OpenAPI, uma primeira chamada com um token de acesso pessoal, paginação, datas e as respostas de erro que pode receber."
sidebar_label: Primeiros passos
sidebar_position: -3
---

Uma integração lê e altera dados do Skills Workflow através da API REST do seu ambiente. Cada pedido é autenticado, corre como um utilizador do Skills Workflow e só pode fazer o que as roles desse utilizador permitem.

Para criar uma integração:

1. Crie um utilizador para a integração e um [token de acesso pessoal](/docs/administration/users/personal-access-tokens) para ele. Consulte [Autenticação da API](/docs/build-and-extend/api/api-authentication).
2. Faça uma [primeira chamada](#make-a-first-call) para confirmar o endereço e o token.
3. [Encontre os IDs](/docs/build-and-extend/api/api-finding-ids) dos utilizadores, jobs e projetos a que o seu sistema se refere.
4. Siga o guia do seu caso de utilização, como [Time Sheets](/docs/build-and-extend/api/client-api/timesheets) ou [Leave management](/docs/build-and-extend/api/client-api/leave-management).

## Que API usar

| Pretende | Use |
| --- | --- |
| Criar, ler, alterar ou eliminar registos um a um, como time sheets, licenças e documentos | A [Client API](/docs/build-and-extend/api/client-api) |
| Ler grandes quantidades de dados para relatórios, dashboards ou um data warehouse | A [Data Extraction API](/docs/build-and-extend/api/data-extraction-api) |
| Manter utilizadores e colaboradores em sincronia com outro sistema, associados por um External ID | A [Integration API](/docs/build-and-extend/api/integration-api) |
| Ser avisado quando algo acontece no Skills Workflow | [Webhooks](/docs/build-and-extend/api/webhooks) |

Os guias seguintes usam a Client API.

## O endereço da sua API {#your-api-address}

A API de um ambiente alojado está em `https://apiv2-{tenantName}.skillsworkflow.com`. Substitua `{tenantName}` pelo segmento completo atribuído ao seu ambiente, que pode incluir um sufixo de ambiente ou de região. Use o endereço da API fornecido para o seu ambiente se for diferente deste padrão.

Cada ambiente (produção, teste e outros) tem o seu próprio endereço. Um token só funciona no ambiente onde foi criado. Leia os IDs do ambiente que chama.

O endereço identifica o seu ambiente. Um pedido para um endereço que não pertence a nenhum ambiente recebe `400 Bad Request` com *Invalid hostname. There is no tenant for this hostname.*

## Explorar os endpoints

Cada endereço da API serve a sua própria referência:

| Endereço | Conteúdo |
| --- | --- |
| `/swagger` | Swagger UI, com dois documentos à escolha: **SkillsWorkflow API v2** e **SkillsWorkflow API v3**. |
| `/openapi/v2.json` | O documento OpenAPI dos endpoints sem `/v3` no caminho, como `/api/timesheets` e `/api/users/all/lookup`. |
| `/openapi/v3.json` | O documento OpenAPI dos endpoints em `/api/v3`, como `/api/v3/timesheets`. |

Importe um documento OpenAPI para o Postman ou para um gerador de código para obter todos os endpoints com os seus parâmetros e modelos.

## Fazer uma primeira chamada {#make-a-first-call}

`GET /api/users/me` devolve o utilizador como o qual o pedido corre. Use-o para confirmar que o endereço e o token funcionam.

```bash
curl https://apiv2-{tenantName}.skillsworkflow.com/api/users/me \
  -H "Authorization: Bearer <your token>"
```

`200 OK`, abreviado:

```json
{
  "UserId": "<userId>",
  "UserName": "<user name>",
  "Name": "<name>",
  "CompanyId": "<companyId>",
  "EmployeeId": "<employeeId>",
  "IsActive": true,
  "HasToFillTimesheets": false,
  "RequiredHours": 8.0
}
```

`UserId` é o ID que as outras chamadas usam para este utilizador. Para ver as roles do utilizador, chame `GET /api/v3/users/me/roles`:

```json
{
  "Roles": ["TimesheetRead", "TimesheetWrite", "TimesheetCreate", "..."],
  "IsAdministrator": false
}
```

Um `401 Unauthorized` com o corpo vazio significa que o token não foi aceite. Consulte [Erros](#errors).

## Pedidos e respostas

- Envie os corpos dos pedidos em JSON, com `Content-Type: application/json`.
- Envie as datas como `yyyy-MM-dd`.
- Os IDs são GUIDs. Os nomes das propriedades nas respostas começam por maiúscula, como em `UserId`.
- Os endpoints de listas e de lookup aceitam `skip` (registos a saltar) e `take` (registos a devolver). Envie sempre `take`: alguns lookups devolvem uma lista vazia sem ele, e alguns recusam mais de 100 com `400` e *take cannot exceed 100.*

## Erros {#errors}

| Estado | Corpo | Significado | O que fazer |
| --- | --- | --- | --- |
| `400 Bad Request` | `Message` e `ModelState` (abaixo) | O pedido foi compreendido e recusado por uma regra de validação. | Leia as mensagens em `ModelState`, corrija os dados e envie de novo. |
| `401 Unauthorized` | Vazio | Sem token, um token desconhecido, expirado ou revogado, um token sem `Bearer `, ou um token enviado noutro cabeçalho. | Envie `Authorization: Bearer <token>` com um token ativo. |
| `403 Forbidden` | Uma string JSON, como `"User doesn't have permissions to get user."` | O utilizador como o qual o pedido corre não tem uma role necessária para esta chamada. | Atribua a role ao utilizador, ou use outra chamada. Consulte [System Roles and Profiles](/docs/administration/system-roles-profiles). |
| `404 Not Found` | Vazio, uma string JSON como `"'user' not found."`, ou um objeto com `"title": "Not Found"` | O ID ou o valor que procurou não existe. | Verifique o ID e se pertence a este ambiente. |
| `429 Too Many Requests` | *Too many failed personal access token attempts from this address. Try again later.* | Chegaram do seu endereço demasiados pedidos com tokens inválidos num minuto. | Espere os segundos indicados no cabeçalho `Retry-After` e corrija o token antes de tentar de novo. |

Um `400` lista cada campo recusado em `ModelState`:

```json
{
  "Message": "The request is invalid.",
  "ModelState": {
    "Timesheet": ["Can only insert hours within the document dates."]
  }
}
```

Quando um pedido envia vários registos, `ModelState` tem também `ErrorRowIndexes`, as posições (a partir de zero) dos registos recusados no seu array:

```json
{
  "Message": "The request is invalid.",
  "ModelState": {
    "Timesheet": ["User doesn't have permissions to insert timesheets."],
    "ErrorRowIndexes": ["0"]
  }
}
```

Registe o corpo completo do `400` com o registo que o causou. As mensagens indicam a regra que o recusou.

## Artigos relacionados

- [Tokens de acesso pessoal](/docs/administration/users/personal-access-tokens)
- [Autenticação da API](/docs/build-and-extend/api/api-authentication)
- [Encontrar IDs com a API](/docs/build-and-extend/api/api-finding-ids)
- [Time Sheets](/docs/build-and-extend/api/client-api/timesheets)
- [Client API](/docs/build-and-extend/api/client-api)
- [Data Extraction API](/docs/build-and-extend/api/data-extraction-api)
