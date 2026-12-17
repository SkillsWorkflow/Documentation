---
id: api-authentication
title: Autenticação da API
description: "Autentique as chamadas à API do Skills Workflow com um token de acesso pessoal de um usuário de integração dedicado, ou com credenciais de aplicação, e saiba como qual usuário cada chamada roda e de quais roles ela precisa."
sidebar_label: Autenticação
sidebar_position: -2
---

Toda requisição à API roda como um usuário do Skills Workflow e só pode fazer o que as roles desse usuário permitem. As credenciais que você envia definem qual é esse usuário.

| Você envia | A requisição roda como | Com as roles de |
| --- | --- | --- |
| `Authorization: Bearer <personal access token>` | O usuário que criou o token | Esse usuário, como ele está no momento da chamada |
| `X-AppTenant`, `X-AppId`, `X-AppSecret` | O usuário administrador do tenant | O administrador, que tem todas as roles |
| `X-AppTenant`, `X-AppId`, `X-AppSecret` e `X-AppUser: <user ID>` | O usuário indicado em `X-AppUser` | Esse usuário |

Use um token de acesso pessoal em uma integração nova.

## Token de acesso pessoal

Um token de acesso pessoal pertence a um usuário. Envie-o no cabeçalho `Authorization`, depois de `Bearer `, em todas as requisições:

```bash
curl https://apiv2-{tenantName}.skillsworkflow.com/api/users/me \
  -H "Authorization: Bearer <your token>"
```

O token funciona apenas nesse cabeçalho e apenas com o prefixo `Bearer `. Enviado sem `Bearer `, ou em qualquer outro cabeçalho, a requisição recebe `401 Unauthorized`.

### Configurar um usuário de integração

Dê à integração o seu próprio usuário, com apenas as roles de que ela precisa. Os timesheets que ela lançar para outros colaboradores mostram então esse usuário como quem os registrou.

1. Crie um usuário para a integração. Consulte [Create User](/docs/administration/users/create-user).
2. Dê a ele um perfil ou roles que permitam as chamadas que a sua integração faz. Cada guia lista as roles das suas chamadas, por exemplo [Timesheets](/docs/build-and-extend/api/client-api/timesheets#before-you-start). Consulte [System Roles and Profiles](/docs/administration/system-roles-profiles).
3. Entre na aplicação web como esse usuário. Entrar com **Entre como delegado** não funciona: os tokens não podem ser gerenciados em uma sessão delegada.
4. Crie o token no perfil do usuário, em **Tokens de acesso pessoal**. Consulte [Tokens de acesso pessoal](/docs/administration/users/personal-access-tokens).
5. Guarde o token no cofre de segredos da sua integração e anote a data de expiração. Um token dura no máximo 365 dias: crie o próximo antes de ele expirar.

Para conferir o usuário e as suas roles, chame `GET /api/users/me` e `GET /api/v3/users/me/roles` com o token. Um usuário com `"IsAdministrator": true` passa em toda verificação de role.

Quando as roles do usuário de integração mudam, o token recebe a mudança na chamada seguinte. Você não precisa de um token novo.

### Agir sobre registros de outros usuários

O token sempre age como o seu próprio usuário. Para criar ou alterar registros que pertencem a outros usuários, como timesheets ou ausências de outros colaboradores, envie o ID do outro usuário no corpo da requisição e dê ao usuário de integração a role que permite agir por outros. Cada guia indica esse role:

| Registros | Campo que indica o outro usuário | Role extra |
| --- | --- | --- |
| Timesheets | `createdById` | `TimesheetCreateForAnyUser` |
| Ausências | `UserId` | `CanManageOthersLeaves` |

Os registros mantêm o usuário de integração como quem os registrou. Consulte [Timesheets](/docs/build-and-extend/api/client-api/timesheets#log-time-for-another-user).

### O que um token não pode fazer

Uma requisição feita com um token de acesso pessoal não pode:

- criar nem revogar tokens de acesso pessoal;
- alterar o nome de usuário, o e-mail nem os nomes de login de um usuário.

Essas requisições recebem `403 Forbidden` com *This operation is not available with a personal access token.*

## Credenciais de aplicação

As credenciais de aplicação pertencem ao tenant, não a um usuário. O suporte do Skills Workflow as fornece sob solicitação.

Envie-as como cabeçalhos em todas as requisições:

```http
X-AppTenant: <TenantId>
X-AppId: <AppId>
X-AppSecret: <AppSecret>
X-AppUser: <userId>
```

`X-AppTenant` é o ID do tenant informado junto com as credenciais, não o `{tenantName}` do endereço. `X-AppUser` é opcional e aceita o ID de um usuário (um GUID):

- Sem `X-AppUser`, a requisição roda como o usuário administrador do tenant, que tem todas as roles.
- Com `X-AppUser`, ela roda como esse usuário, com as roles dele.

Quem tiver as credenciais de aplicação pode agir como qualquer usuário do tenant. Mantenha-as fora de scripts que outras pessoas possam ler.

## Artigos relacionados

- [Tokens de acesso pessoal](/docs/administration/users/personal-access-tokens)
- [Primeiros passos com a API](/docs/build-and-extend/api/api-getting-started)
- [Encontrar IDs com a API](/docs/build-and-extend/api/api-finding-ids)
- [System Roles and Profiles](/docs/administration/system-roles-profiles)
- [Segunda etapa no login](/docs/administration/users/second-sign-in-step)
