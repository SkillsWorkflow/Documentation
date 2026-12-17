---
id: personal-access-tokens
title: Tokens de acesso pessoal
description: "Crie, copie e revogue um token de acesso pessoal no seu perfil do Skills Workflow e use-o para chamar a API do Skills Workflow como si próprio, a partir de um script ou de uma integração."
sidebar_label: Tokens de acesso pessoal
sidebar_position: 5
---

Um token de acesso pessoal permite que um script ou uma integração chame a API do Skills Workflow como si, sem a sua palavra-passe. Cada chamada feita com o token corre como o seu utilizador, com as roles que tem no momento da chamada. Quando um administrador adiciona ou retira uma das suas roles, os tokens que já criou recebem a alteração de imediato.

Quem tiver o token pode agir como si. Guarde-o com o mesmo cuidado que uma palavra-passe.

Para uma integração que corre sem intervenção, crie um utilizador dedicado, atribua-lhe as roles de que a integração precisa, inicie sessão como esse utilizador e crie o token aí. Consulte [Autenticação da API](/docs/build-and-extend/api/api-authentication).

## Criar um token

1. Abra o menu sob a sua fotografia, no canto superior direito, e escolha **Perfil**.

    <figure>

    ![img-box-shadow-sm](/img/administration/users/personal-access-tokens/profile-menu.png)
    <figcaption>Perfil no menu sob a sua fotografia.</figcaption>

    </figure>

2. Abra o separador **Tokens de acesso pessoal**.
3. Clique em **Criar token**.
4. Escreva um **Nome** que indique onde o token vai ser usado.
5. Escolha quando expira em **Expira em**: **30 dias**, **90 dias**, **1 ano** ou **Data personalizada…**. O formulário abre com **90 dias** e mostra a data de expiração sob o campo.

    <figure>

    ![img-box-shadow-popup](/img/administration/users/personal-access-tokens/create-token.png)
    <figcaption>O nome do token e a sua duração. A data sob o campo é a data de expiração, em UTC.</figcaption>

    </figure>

6. Clique em **Criar token**.

O token aparece uma única vez, já copiado para a área de transferência. Cole-o onde o seu script ou a sua integração guarda os segredos antes de clicar em **Concluído**. Use **Copiar de novo** se a área de transferência tiver sido substituída.

<figure>

![img-box-shadow-popup](/img/administration/users/personal-access-tokens/copy-token.png)
<figcaption>O novo token, mostrado só esta vez. O valor está oculto nesta imagem.</figcaption>

</figure>

Depois de fechar a janela, ninguém volta a ver o token, nem sequer você. Se o perder, revogue-o e crie um novo.

Quando o seu utilizador tem um endereço de e-mail válido, o Skills Workflow envia-lhe um e-mail sempre que é criado um token para a sua conta e novamente quando falta sete dias para um token expirar.

## Usar o token

Envie o token no cabeçalho `Authorization` de cada pedido, depois de `Bearer `:

```http
Authorization: Bearer <your token>
```

O token começa por `swp_`. Só funciona no cabeçalho `Authorization` e só com o prefixo `Bearer `. Consulte [Primeiros passos com a API](/docs/build-and-extend/api/api-getting-started) para uma primeira chamada.

## Ver os seus tokens

O separador **Tokens de acesso pessoal** lista todos os tokens que criou.

<figure>

![img-box-shadow](/img/administration/users/personal-access-tokens/token-list.png)
<figcaption>Os seus tokens, do mais recente para o mais antigo.</figcaption>

</figure>

| Coluna | Mostra |
| --- | --- |
| **Nome** | O nome que deu ao token. |
| **Token** | `swp_` e os últimos quatro carateres, o suficiente para o reconhecer. |
| **Estado** | **Ativo**, **Expirado** ou **Revogado**. |
| **Criado** | O dia em que o criou. |
| **Expira (UTC)** | O dia em que deixa de funcionar. |
| **Última utilização** | Quando foi usado pela última vez, ou **Nunca**. |

## Revogar um token

1. No separador **Tokens de acesso pessoal**, clique no ícone de revogar no fim da linha do token.
2. Confirme com **Revogar**.

<figure>

![img-box-shadow-popup](/img/administration/users/personal-access-tokens/revoke-confirm.png)
<figcaption>Tudo o que usa um token revogado deixa de funcionar de imediato.</figcaption>

</figure>

O token continua na lista com o estado **Revogado**. Um pedido enviado com ele recebe `401 Unauthorized`.

Revogue um token assim que pensar que outra pessoa o pode ter, e quando o script ou a integração que o usava for desativado.

## Regras e limites

- Um token dura no máximo 365 dias e, no mínimo, até amanhã. Para manter uma integração a funcionar, crie um novo token antes de o antigo expirar e substitua-o onde é usado.
- O nome é obrigatório, tem no máximo 100 carateres e tem de ser diferente dos nomes dos seus outros tokens ativos.
- Um utilizador pode ter no máximo 50 tokens ativos.
- Um token deixa de funcionar quando expira, quando é revogado e quando o seu utilizador é desativado.
- Os tokens são criados e revogados apenas na aplicação web, com a sessão iniciada como o próprio utilizador. Um pedido feito com um token não pode criar nem revogar tokens, e não pode gerir tokens enquanto tiver a sessão iniciada com **Entre como delegado**.
- Um pedido feito com um token não pode alterar o nome de utilizador, o e-mail nem os nomes de início de sessão de um utilizador. Recebe `403` com *This operation is not available with a personal access token.*

## Quando o separador não existe

Os tokens de acesso pessoal dependem do ambiente. Se o seu perfil não tiver o separador **Tokens de acesso pessoal**, ou se o separador mostrar *Os tokens de acesso pessoal não estão disponíveis neste ambiente.*, contacte o suporte do Skills Workflow.

## Artigos relacionados

- [Primeiros passos com a API](/docs/build-and-extend/api/api-getting-started)
- [Autenticação da API](/docs/build-and-extend/api/api-authentication)
- [Segundo passo no início de sessão](/docs/administration/users/second-sign-in-step)
- [System Roles and Profiles](/docs/administration/system-roles-profiles)
