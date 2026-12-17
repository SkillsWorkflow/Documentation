---
id: personal-access-tokens
title: Tokens de acesso pessoal
description: "Crie, copie e revogue um token de acesso pessoal no seu perfil do Skills Workflow e use-o para chamar a API do Skills Workflow em seu nome a partir de um script ou de uma integração."
sidebar_label: Tokens de acesso pessoal
sidebar_position: 5
---

Um token de acesso pessoal permite que um script ou uma integração chame a API do Skills Workflow em seu nome, sem a sua senha. Toda chamada feita com o token roda como o seu usuário, com as roles que você tem no momento da chamada. Quando um administrador adiciona ou remove uma das suas roles, os tokens que você já criou recebem a mudança na hora.

Quem tiver o token pode agir como você. Guarde-o com o mesmo cuidado que uma senha.

Para uma integração que roda sem intervenção, crie um usuário dedicado a ela, dê a esse usuário as roles de que a integração precisa, entre como esse usuário e crie o token lá. Consulte [Autenticação da API](/docs/build-and-extend/api/api-authentication).

## Criar um token

1. Abra o menu embaixo da sua foto, no canto superior direito, e escolha **Perfil**.

    <figure>

    ![img-box-shadow-sm](/img/administration/users/personal-access-tokens/profile-menu.png)
    <figcaption>Perfil no menu embaixo da sua foto.</figcaption>

    </figure>

2. Abra a aba **Tokens de acesso pessoal**.
3. Clique em **Criar token**.
4. Digite um **Nome** que diga onde o token será usado.
5. Escolha quando ele expira em **Expira em**: **30 dias**, **90 dias**, **1 ano** ou **Data personalizada…**. O formulário abre com **90 dias** e mostra a data de expiração embaixo do campo.

    <figure>

    ![img-box-shadow-popup](/img/administration/users/personal-access-tokens/create-token.png)
    <figcaption>O nome do token e a sua duração. A data embaixo do campo é a data de expiração, em UTC.</figcaption>

    </figure>

6. Clique em **Criar token**.

O token aparece uma única vez, já copiado para a área de transferência. Cole-o onde o seu script ou a sua integração guarda os segredos antes de clicar em **Concluído**. Use **Copiar de novo** se a área de transferência foi sobrescrita.

<figure>

![img-box-shadow-popup](/img/administration/users/personal-access-tokens/copy-token.png)
<figcaption>O novo token, exibido só desta vez. O valor está oculto nesta imagem.</figcaption>

</figure>

Depois que você fechar a janela, ninguém mais pode ver o token, nem você. Se ele for perdido, revogue-o e crie um novo.

Quando o seu usuário tem um endereço de e-mail válido, o Skills Workflow envia um e-mail a você cada vez que um token é criado para a sua conta, e de novo quando um token está a sete dias de expirar.

## Usar o token

Envie o token no cabeçalho `Authorization` de todas as requisições, depois de `Bearer `:

```http
Authorization: Bearer <your token>
```

O token começa com `swp_`. Ele funciona apenas no cabeçalho `Authorization` e apenas com o prefixo `Bearer `. Consulte [Primeiros passos com a API](/docs/build-and-extend/api/api-getting-started) para uma primeira chamada.

## Ver os seus tokens

A aba **Tokens de acesso pessoal** lista todos os tokens que você criou.

<figure>

![img-box-shadow](/img/administration/users/personal-access-tokens/token-list.png)
<figcaption>Os seus tokens, do mais novo para o mais antigo.</figcaption>

</figure>

| Coluna | Mostra |
| --- | --- |
| **Nome** | O nome que você deu ao token. |
| **Token** | `swp_` e os últimos quatro caracteres, o bastante para reconhecê-lo. |
| **Estado** | **Ativo**, **Expirado** ou **Revogado**. |
| **Criado** | O dia em que você o criou. |
| **Expira (UTC)** | O dia em que ele deixa de funcionar. |
| **Último uso** | Quando foi usado pela última vez, ou **Nunca**. |

## Revogar um token

1. Na aba **Tokens de acesso pessoal**, clique no ícone de revogar no fim da linha do token.
2. Confirme com **Revogar**.

<figure>

![img-box-shadow-popup](/img/administration/users/personal-access-tokens/revoke-confirm.png)
<figcaption>Tudo o que usa um token revogado para de funcionar na hora.</figcaption>

</figure>

O token continua na lista com o estado **Revogado**. Uma requisição enviada com ele recebe `401 Unauthorized`.

Revogue um token assim que achar que outra pessoa pode tê-lo, e quando o script ou a integração que o usava for desativado.

## Regras e limites

- Um token dura no máximo 365 dias e, no mínimo, até amanhã. Para manter uma integração funcionando, crie um novo token antes de o antigo expirar e substitua-o onde é usado.
- O nome é obrigatório, tem no máximo 100 caracteres e precisa ser diferente dos nomes dos seus outros tokens ativos.
- Um usuário pode ter no máximo 50 tokens ativos.
- Um token deixa de funcionar quando expira, quando é revogado e quando o seu usuário é desativado.
- Os tokens são criados e revogados apenas na aplicação web, com login feito como você mesmo. Uma requisição feita com um token não pode criar nem revogar tokens, e você não pode gerenciar tokens enquanto estiver conectado com **Entre como delegado**.
- Uma requisição feita com um token não pode alterar o nome de usuário, o e-mail nem os nomes de login de um usuário. Ela recebe `403` com *This operation is not available with a personal access token.*

## Quando a aba não aparece

Os tokens de acesso pessoal dependem do ambiente. Se o seu perfil não tem a aba **Tokens de acesso pessoal**, ou se a aba mostra *Os tokens de acesso pessoal não estão disponíveis neste ambiente.*, entre em contato com o suporte do Skills Workflow.

## Artigos relacionados

- [Primeiros passos com a API](/docs/build-and-extend/api/api-getting-started)
- [Autenticação da API](/docs/build-and-extend/api/api-authentication)
- [Segunda etapa no login](/docs/administration/users/second-sign-in-step)
- [System Roles and Profiles](/docs/administration/system-roles-profiles)
