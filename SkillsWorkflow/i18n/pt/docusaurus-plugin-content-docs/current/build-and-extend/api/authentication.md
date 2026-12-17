---
id: api-authentication
title: Autenticação da API
description: "Autentique as chamadas à API do Skills Workflow com um token de acesso pessoal de um utilizador de integração dedicado, ou com credenciais de aplicação, e saiba como que utilizador corre cada chamada e que roles exige."
sidebar_label: Autenticação
sidebar_position: -2
---

Cada pedido à API corre como um utilizador do Skills Workflow e só pode fazer o que as roles desse utilizador permitem. As credenciais que envia decidem qual é esse utilizador.

| Envia | O pedido corre como | Com as roles de |
| --- | --- | --- |
| `Authorization: Bearer <personal access token>` | O utilizador que criou o token | Esse utilizador, tal como está no momento da chamada |
| `X-AppTenant`, `X-AppId`, `X-AppSecret` | O utilizador administrador do tenant | O administrador, que tem todas as roles |
| `X-AppTenant`, `X-AppId`, `X-AppSecret` e `X-AppUser: <user ID>` | O utilizador em `X-AppUser` | Esse utilizador |

Use um token de acesso pessoal para uma integração nova.

## Token de acesso pessoal

Um token de acesso pessoal pertence a um utilizador. Envie-o no cabeçalho `Authorization`, depois de `Bearer `, em cada pedido:

```bash
curl https://apiv2-{tenantName}.skillsworkflow.com/api/users/me \
  -H "Authorization: Bearer <your token>"
```

O token só funciona nesse cabeçalho e só com o prefixo `Bearer `. Enviado sem `Bearer `, ou noutro cabeçalho, o pedido recebe `401 Unauthorized`.

### Configurar um utilizador de integração

Dê à integração o seu próprio utilizador, só com as roles de que a integração precisa. As time sheets que registar para outros colaboradores mostram então esse utilizador como quem as introduziu.

1. Crie um utilizador para a integração. Consulte [Criar Utilizador](/docs/administration/users/create-user).
2. Atribua-lhe um perfil ou roles que permitam as chamadas que a sua integração faz. Cada guia lista as roles das suas chamadas, por exemplo [Time Sheets](/docs/build-and-extend/api/client-api/timesheets#before-you-start). Consulte [System Roles and Profiles](/docs/administration/system-roles-profiles).
3. Inicie sessão na aplicação web como esse utilizador. Iniciar sessão com **Entre como delegado** não funciona: os tokens não podem ser geridos numa sessão delegada.
4. Crie o token no perfil do utilizador, em **Tokens de acesso pessoal**. Consulte [Tokens de acesso pessoal](/docs/administration/users/personal-access-tokens).
5. Guarde o token no cofre de segredos da sua integração e anote a data de expiração. Um token dura no máximo 365 dias: crie o seguinte antes de expirar.

Para verificar o utilizador e as suas roles, chame `GET /api/users/me` e `GET /api/v3/users/me/roles` com o token. Um utilizador com `"IsAdministrator": true` passa todas as verificações de roles.

Quando as roles do utilizador de integração mudam, o token recebe a alteração na chamada seguinte. Não precisa de um novo token.

### Agir sobre os registos de outros utilizadores

O token age sempre como o seu próprio utilizador. Para criar ou alterar registos que pertencem a outros utilizadores, como as time sheets ou as licenças de outros colaboradores, envie o ID do outro utilizador no corpo do pedido e atribua ao utilizador de integração a role que permite agir por outros. Cada guia indica essa role:

| Registos | Campo que indica o outro utilizador | Role adicional |
| --- | --- | --- |
| Time Sheets | `createdById` | `TimesheetCreateForAnyUser` |
| Licenças | `UserId` | `CanManageOthersLeaves` |

Os registos mantêm o utilizador de integração como quem os introduziu. Consulte [Time Sheets](/docs/build-and-extend/api/client-api/timesheets#log-time-for-another-user).

### O que um token não pode fazer

Um pedido feito com um token de acesso pessoal não pode:

- criar nem revogar tokens de acesso pessoal;
- alterar o nome de utilizador, o e-mail nem os nomes de início de sessão de um utilizador.

Estes pedidos recebem `403 Forbidden` com *This operation is not available with a personal access token.*

## Credenciais de aplicação

As credenciais de aplicação pertencem ao tenant, não a um utilizador. O suporte do Skills Workflow fornece-as a pedido.

Envie-as como cabeçalhos em cada pedido:

```http
X-AppTenant: <TenantId>
X-AppId: <AppId>
X-AppSecret: <AppSecret>
X-AppUser: <userId>
```

`X-AppTenant` é o ID do tenant fornecido com as credenciais, não o `{tenantName}` do endereço. `X-AppUser` é opcional e aceita um ID de utilizador (um GUID):

- Sem `X-AppUser`, o pedido corre como o utilizador administrador do tenant, que tem todas as roles.
- Com `X-AppUser`, corre como esse utilizador, com as roles dele.

Quem tiver as credenciais de aplicação pode agir como qualquer utilizador do tenant. Mantenha-as fora de scripts que outras pessoas possam ler.

## Artigos relacionados

- [Tokens de acesso pessoal](/docs/administration/users/personal-access-tokens)
- [Primeiros passos com a API](/docs/build-and-extend/api/api-getting-started)
- [Encontrar IDs com a API](/docs/build-and-extend/api/api-finding-ids)
- [System Roles and Profiles](/docs/administration/system-roles-profiles)
- [Segundo passo no início de sessão](/docs/administration/users/second-sign-in-step)
