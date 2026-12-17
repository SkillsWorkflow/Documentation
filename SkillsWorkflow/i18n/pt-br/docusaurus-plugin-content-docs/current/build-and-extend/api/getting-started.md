---
id: api-getting-started
title: Primeiros passos com a API do Skills Workflow
description: "Qual API do Skills Workflow usar para cada fim, o endereço da sua API, os documentos Swagger e OpenAPI, uma primeira chamada com um token de acesso pessoal, paginação, datas e as respostas de erro que você pode receber."
sidebar_label: Primeiros passos
sidebar_position: -3
---

Uma integração lê e altera dados do Skills Workflow pela API REST do seu ambiente. Toda requisição é autenticada, roda como um usuário do Skills Workflow e só pode fazer o que as roles desse usuário permitem.

Para criar uma integração:

1. Crie um usuário para a integração e um [token de acesso pessoal](/docs/administration/users/personal-access-tokens) para ele. Consulte [Autenticação da API](/docs/build-and-extend/api/api-authentication).
2. Faça uma [primeira chamada](#make-a-first-call) para conferir o endereço e o token.
3. [Encontre os IDs](/docs/build-and-extend/api/api-finding-ids) dos usuários, jobs e projetos a que o seu sistema se refere.
4. Siga o guia do seu caso de uso, como [Timesheets](/docs/build-and-extend/api/client-api/timesheets) ou [Leave management](/docs/build-and-extend/api/client-api/leave-management).

## Qual API usar

| Você quer | Use |
| --- | --- |
| Criar, ler, alterar ou excluir registros um a um, como timesheets, ausências e documentos | A [Client API](/docs/build-and-extend/api/client-api) |
| Ler grandes volumes de dados para relatórios, dashboards ou um data warehouse | A [Data Extraction API](/docs/build-and-extend/api/data-extraction-api) |
| Manter usuários e colaboradores em sincronia com outro sistema, usando um External ID como chave | A [Integration API](/docs/build-and-extend/api/integration-api) |
| Ser avisado quando algo acontece no Skills Workflow | [Webhooks](/docs/build-and-extend/api/webhooks) |

Os guias abaixo usam a Client API.

## O endereço da sua API {#your-api-address}

A API de um ambiente hospedado fica em `https://apiv2-{tenantName}.skillsworkflow.com`. Troque `{tenantName}` pelo segmento completo atribuído ao seu ambiente, que pode incluir um sufixo de ambiente ou de região. Use o endereço da API informado para o seu ambiente se ele for diferente desse padrão.

Cada ambiente (produção, teste e outros) tem o seu próprio endereço. Um token funciona apenas no ambiente em que foi criado. Leia os IDs do ambiente que você chama.

O endereço identifica o seu ambiente. Uma requisição para um endereço que não pertence a nenhum ambiente recebe `400 Bad Request` com *Invalid hostname. There is no tenant for this hostname.*

## Explorar os endpoints

Todo endereço de API serve a sua própria referência:

| Endereço | Conteúdo |
| --- | --- |
| `/swagger` | O Swagger UI, com dois documentos à escolha: **SkillsWorkflow API v2** e **SkillsWorkflow API v3**. |
| `/openapi/v2.json` | O documento OpenAPI dos endpoints sem `/v3` no caminho, como `/api/timesheets` e `/api/users/all/lookup`. |
| `/openapi/v3.json` | O documento OpenAPI dos endpoints em `/api/v3`, como `/api/v3/timesheets`. |

Importe um documento OpenAPI no Postman ou em um gerador de código para obter todos os endpoints com seus parâmetros e modelos.

## Fazer uma primeira chamada {#make-a-first-call}

`GET /api/users/me` retorna o usuário como o qual a requisição roda. Use-o para conferir se o endereço e o token funcionam.

```bash
curl https://apiv2-{tenantName}.skillsworkflow.com/api/users/me \
  -H "Authorization: Bearer <your token>"
```

`200 OK`, resumido:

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

`UserId` é o ID que as outras chamadas esperam para esse usuário. Para ver as roles do usuário, chame `GET /api/v3/users/me/roles`:

```json
{
  "Roles": ["TimesheetRead", "TimesheetWrite", "TimesheetCreate", "..."],
  "IsAdministrator": false
}
```

Um `401 Unauthorized` com o corpo vazio significa que o token não foi aceito. Consulte [Erros](#errors).

## Requisições e respostas

- Envie o corpo das requisições em JSON, com `Content-Type: application/json`.
- Envie as datas como `yyyy-MM-dd`.
- Os IDs são GUIDs. Os nomes das propriedades nas respostas começam com letra maiúscula, como em `UserId`.
- Os endpoints de lista e de lookup aceitam `skip` (registros a pular) e `take` (registros a retornar). Envie sempre `take`: alguns lookups retornam uma lista vazia sem ele, e alguns recusam mais de 100 com `400` e *take cannot exceed 100.*

## Erros {#errors}

| Status | Corpo | Significado | O que fazer |
| --- | --- | --- | --- |
| `400 Bad Request` | `Message` e `ModelState` (abaixo) | A requisição foi entendida e recusada por uma regra de validação. | Leia as mensagens em `ModelState`, corrija os dados e envie de novo. |
| `401 Unauthorized` | Vazio | Sem token, token desconhecido, expirado ou revogado, token sem `Bearer ` ou token enviado em outro cabeçalho. | Envie `Authorization: Bearer <token>` com um token ativo. |
| `403 Forbidden` | Uma string JSON, como `"User doesn't have permissions to get user."` | O usuário como o qual a requisição roda não tem uma role necessária para esta chamada. | Dê a role ao usuário ou use outra chamada. Consulte [System Roles and Profiles](/docs/administration/system-roles-profiles). |
| `404 Not Found` | Vazio, uma string JSON como `"'user' not found."` ou um objeto com `"title": "Not Found"` | O ID ou o valor que você procurou não existe. | Confira o ID e se ele pertence a este ambiente. |
| `429 Too Many Requests` | *Too many failed personal access token attempts from this address. Try again later.* | Chegaram do seu endereço, em um minuto, muitas requisições com tokens inválidos. | Aguarde os segundos indicados no cabeçalho `Retry-After` e corrija o token antes de tentar de novo. |

Um `400` lista cada campo recusado em `ModelState`:

```json
{
  "Message": "The request is invalid.",
  "ModelState": {
    "Timesheet": ["Can only insert hours within the document dates."]
  }
}
```

Quando uma requisição envia vários registros, `ModelState` também tem `ErrorRowIndexes`, as posições (começando em zero) dos registros recusados no seu array:

```json
{
  "Message": "The request is invalid.",
  "ModelState": {
    "Timesheet": ["User doesn't have permissions to insert timesheets."],
    "ErrorRowIndexes": ["0"]
  }
}
```

Registre o corpo inteiro do `400` junto com o registro que o causou. As mensagens indicam a regra que o recusou.

## Artigos relacionados

- [Tokens de acesso pessoal](/docs/administration/users/personal-access-tokens)
- [Autenticação da API](/docs/build-and-extend/api/api-authentication)
- [Encontrar IDs com a API](/docs/build-and-extend/api/api-finding-ids)
- [Timesheets](/docs/build-and-extend/api/client-api/timesheets)
- [Client API](/docs/build-and-extend/api/client-api)
- [Data Extraction API](/docs/build-and-extend/api/data-extraction-api)
