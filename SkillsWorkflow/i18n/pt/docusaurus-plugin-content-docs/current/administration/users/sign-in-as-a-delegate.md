---
id: sign-in-as-a-delegate
title: Iniciar sessão como delegado
description: "Um delegado inicia sessão com o seu próprio utilizador e palavra-passe e depois trabalha no Skills Workflow como o utilizador que representa."
sidebar_label: Iniciar sessão como delegado
---

Um delegado é um utilizador autorizado a iniciar sessão em nome de outro utilizador. O delegado introduz o seu próprio utilizador e palavra-passe e depois trabalha como esse utilizador.

## Pré-requisitos {#prerequisites}

- É um dos delegados do utilizador que representa, ou é administrador do sistema. Um administrador do sistema pode iniciar sessão como qualquer utilizador ativo sem ser um dos seus delegados.
- O utilizador que representa está ativo.

## Como utilizar {#how-to-use}

1. Na página de início de sessão, introduza o seu próprio **Nome de utilizador** e a sua **Palavra passe**.
2. Assinale **Entre como delegado**. A opção aparece ao sair do campo **Nome de utilizador**.
3. Em **Utilizador Delegado**, introduza o nome de utilizador do utilizador que representa.
4. Inicie sessão.

## Regras e comportamento {#rules-and-behaviour}

- **Entre como delegado** é oferecido aos utilizadores que são delegados de pelo menos um utilizador e aos administradores do sistema.
- Durante a sessão trabalha como o utilizador que representa, com os roles e permissões desse utilizador.
- As folhas de horas alteradas durante a sessão guardam um registo do delegado que as alterou.
- O início de sessão falha quando o utilizador indicado em **Utilizador Delegado** não existe ou está inativo, ou quando não é um dos delegados desse utilizador nem administrador do sistema.
- Com **Entre como delegado** por assinalar, ou **Utilizador Delegado** vazio, inicia sessão como o próprio.

## Configuração {#configuration}

Os delegados são atribuídos no diálogo de edição em massa de uma lista de utilizadores:

1. Selecione o utilizador, ou os utilizadores, que vão ser representados.
2. Abra a ação em massa.
3. Em **Campo**, escolha **Adicionar Delegado**. Em **Valor**, escolha o utilizador que passa a ser o delegado.
4. Clique em **Aplicar**.

Para retirar um delegado, escolha **Remover Delegado** em **Campo** e siga os mesmos passos.

Adicionar um delegado requer o role `UserCreate`, e removê-lo requer `UserWrite`.

## Artigos relacionados {#related-articles}

- [Segundo passo no início de sessão](/docs/administration/users/second-sign-in-step)
- [Recuperação da palavra-passe através da opção "Forgot your password"](/docs/administration/users/forgot-your-password)
