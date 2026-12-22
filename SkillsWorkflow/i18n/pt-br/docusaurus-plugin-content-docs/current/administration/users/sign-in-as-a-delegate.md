---
id: sign-in-as-a-delegate
title: Fazer login como delegado
description: "Um delegado faz login com o seu próprio usuário e senha e depois trabalha no Skills Workflow como o usuário que representa."
sidebar_label: Fazer login como delegado
---

Um delegado é um usuário autorizado a fazer login em nome de outro usuário. O delegado informa o seu próprio usuário e senha e depois trabalha como esse usuário.

## Pré-requisitos {#prerequisites}

- Você é um dos delegados do usuário que representa. Adicionar um delegado a um usuário requer o role `UserCreate`, e removê-lo requer `UserWrite`.
- O usuário que você representa está ativo.

## Como usar {#how-to-use}

1. Na página de login, informe o seu próprio **Nome de Usuário** e a sua **Senha**.
2. Marque **Entre como delegado**. A opção aparece ao sair do campo **Nome de Usuário**.
3. Em **Usuário Delegado**, informe o nome de usuário do usuário que você representa.
4. Faça login.

## Regras e comportamento {#rules-and-behaviour}

- **Entre como delegado** é oferecido aos usuários que são delegados de pelo menos um usuário.
- Durante a sessão você trabalha como o usuário que representa, com os roles e permissões desse usuário.
- As timesheets alteradas durante a sessão guardam um registro do delegado que as alterou.
- O login falha quando o usuário informado em **Usuário Delegado** não existe ou está inativo, ou quando você não é um dos delegados desse usuário.
- Com **Entre como delegado** desmarcado, ou **Usuário Delegado** vazio, você faz login como você mesmo.

## Artigos relacionados {#related-articles}

- [Segunda etapa no login](/docs/administration/users/second-sign-in-step)
- [Recuperação de senha pela opção "Forgot your password"](/docs/administration/users/forgot-your-password)
