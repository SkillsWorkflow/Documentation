---
id: sign-in-as-a-delegate
title: Iniciar sessão como delegado
description: "Um delegado inicia sessão com o seu próprio utilizador e palavra-passe e depois trabalha no Skills Workflow como o utilizador que representa."
sidebar_label: Iniciar sessão como delegado
---

Um delegado é um utilizador autorizado a iniciar sessão em nome de outro utilizador. O delegado introduz o seu próprio utilizador e palavra-passe e depois trabalha como esse utilizador.

## Pré-requisitos {#prerequisites}

- É um dos delegados do utilizador que representa. Adicionar um delegado a um utilizador requer o role `UserCreate`, e removê-lo requer `UserWrite`.
- O utilizador que representa está ativo.

## Como utilizar {#how-to-use}

1. Na página de início de sessão, introduza o seu próprio **Nome de utilizador** e a sua **Palavra passe**.
2. Assinale **Entre como delegado**. A opção aparece ao sair do campo **Nome de utilizador**.
3. Em **Utilizador Delegado**, introduza o nome de utilizador do utilizador que representa.
4. Inicie sessão.

## Regras e comportamento {#rules-and-behaviour}

- **Entre como delegado** é oferecido aos utilizadores que são delegados de pelo menos um utilizador.
- Durante a sessão trabalha como o utilizador que representa, com os roles e permissões desse utilizador.
- As folhas de horas alteradas durante a sessão guardam um registo do delegado que as alterou.
- O início de sessão falha quando o utilizador indicado em **Utilizador Delegado** não existe ou está inativo, ou quando não é um dos delegados desse utilizador.
- Com **Entre como delegado** por assinalar, ou **Utilizador Delegado** vazio, inicia sessão como o próprio.

## Artigos relacionados {#related-articles}

- [Segundo passo no início de sessão](/docs/administration/users/second-sign-in-step)
- [Recuperação da palavra-passe através da opção "Forgot your password"](/docs/administration/users/forgot-your-password)
