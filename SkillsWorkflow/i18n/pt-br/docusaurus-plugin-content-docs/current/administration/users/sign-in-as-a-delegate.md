---
id: sign-in-as-a-delegate
title: Fazer login como delegado
description: "Um delegado faz login com o seu próprio usuário e senha e depois trabalha no Skills Workflow como o usuário que representa."
sidebar_label: Fazer login como delegado
---

Um delegado é um usuário autorizado a fazer login em nome de outro usuário. O delegado informa o seu próprio usuário e senha e depois trabalha como esse usuário.

## Pré-requisitos {#prerequisites}

- Você é um dos delegados do usuário que representa, ou é administrador do sistema. Um administrador do sistema pode fazer login como qualquer usuário ativo sem ser um dos delegados dele.
- O usuário que você representa está ativo.

## Como usar {#how-to-use}

1. Na página de login, informe o seu próprio **Nome de Usuário** e a sua **Senha**.
2. Marque **Entre como delegado**. A opção aparece ao sair do campo **Nome de Usuário**.
3. Em **Usuário Delegado**, informe o nome de usuário do usuário que você representa.
4. Faça login.

## Regras e comportamento {#rules-and-behaviour}

- **Entre como delegado** é oferecido aos usuários que são delegados de pelo menos um usuário e aos administradores do sistema.
- Durante a sessão você trabalha como o usuário que representa, com os roles e permissões desse usuário.
- As timesheets alteradas durante a sessão guardam um registro do delegado que as alterou.
- O login falha quando o usuário informado em **Usuário Delegado** não existe ou está inativo, ou quando você não é um dos delegados desse usuário nem administrador do sistema.
- Com **Entre como delegado** desmarcado, ou **Usuário Delegado** vazio, você faz login como você mesmo.

## Configuração {#configuration}

Os delegados são atribuídos no diálogo de edição em massa de uma lista de usuários:

1. Selecione o usuário, ou os usuários, que serão representados.
2. Abra a ação em massa.
3. Em **Campo**, escolha **Adicionar Delegado**. Em **Valor**, escolha o usuário que passa a ser o delegado.
4. Clique em **Aplicar**.

Para retirar um delegado, escolha **Remover Delegado** em **Campo** e siga os mesmos passos.

Adicionar um delegado requer o role `UserCreate`, e removê-lo requer `UserWrite`.

## Artigos relacionados {#related-articles}

- [Segunda etapa no login](/docs/administration/users/second-sign-in-step)
- [Recuperação de senha pela opção "Forgot your password"](/docs/administration/users/forgot-your-password)
