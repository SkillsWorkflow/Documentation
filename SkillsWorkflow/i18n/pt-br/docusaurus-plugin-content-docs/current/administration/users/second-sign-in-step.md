---
id: second-sign-in-step
title: Segunda etapa no login
description: "Exigir de um usuário um código de 6 dígitos enviado por e-mail depois da senha, e o que esse usuário vê ao entrar no Skills Workflow."
sidebar_label: Segunda etapa no login
---

Um usuário com a segunda etapa do login ativada informa um código de 6 dígitos depois da senha. O Skills Workflow envia o código para o endereço de e-mail do usuário. Um administrador ativa a etapa para cada usuário.

## Disponibilidade

- A etapa vale para logins com nome de usuário e senha. Quem entra por SSO não recebe pedido de código.
- O usuário precisa de um endereço de e-mail válido em **Mail**.
- Não pode ser ativada para um usuário marcado como **Apenas SSO**.
- O tenant precisa da versão 30 ou posterior do workspace **Info**. Consulte [Instalar componentes do Marketplace](/docs/administration/system/install-from-marketplace).

## Exigir a segunda etapa de um usuário

1. Abra a **Manutenção** e entre em **Usuários**.
2. Abra o usuário.
3. Em **Info**, na aba **Detalhes**, ative **Exigir segunda etapa no login**.
4. Salve.

<figure>

![img-box-shadow-popup](/img/administration/users/second-sign-in-step-switch.png)
<figcaption>Exigir segunda etapa no login, no Info do usuário</figcaption>
</figure>

O código é pedido ao usuário no próximo login com senha.

O salvamento é recusado em dois casos:

- O usuário não tem um endereço de e-mail válido: "A segunda etapa do login requer um endereço de email válido." Preencha primeiro o **Mail**.
- O usuário é **Apenas SSO**: "A segunda etapa do login não pode ser exigida de um usuário que faz login apenas com SSO."

Enquanto a etapa estiver ativada, o **Mail** não pode ficar vazio. Os usuários não podem desativar a etapa para si mesmos.

## Entrar com o código

Depois do nome de usuário e da senha, a página de login mostra **Verifique seu e-mail** e o endereço para onde o código foi enviado, parcialmente oculto.

<figure>

![img-box-shadow](/img/administration/users/second-sign-in-step-code.png)
<figcaption>Verifique seu e-mail, com as seis caixas para o código</figcaption>
</figure>

1. Abra o e-mail com o assunto "Seu código de login".
2. Digite ou cole os 6 dígitos.
3. Selecione **Verificar**.

A página de login da aplicação web e a do portal pedem o código.

### Regras do código

- Um código vale por 10 minutos e funciona uma vez.
- Depois de 5 códigos incorretos, a página mostra "Muitos códigos incorretos. Entre novamente com sua senha."
- **Enviar um novo código** fica disponível 60 segundos depois do envio do último código. O código anterior deixa de funcionar.
- O código precisa ser informado em até 30 minutos depois da senha. Passado esse tempo, a página mostra "Este login expirou. Entre novamente com sua senha."
- Um usuário pode errar 10 códigos e receber 10 e-mails com código em uma hora. Ultrapassado um dos limites, a página mostra "Muitas tentativas. Tente novamente mais tarde." durante uma hora.

## Lembrar deste navegador

Quando o tenant permite, a página do código oferece **Lembrar deste navegador por N dias**. Com a caixa marcada, esse navegador não recebe novo pedido de código durante esse número de dias.

- Um usuário pode ter 10 navegadores lembrados. O décimo primeiro substitui o mais antigo.
- Todos os navegadores lembrados de um usuário são esquecidos quando a senha muda, quando um administrador redefine a senha e quando **Exigir segunda etapa no login** é desativado.
- Limpar os dados do site no navegador também faz esquecer esse navegador.

## Regras e comportamento

- Com **Entre como delegado**, a etapa segue a pessoa que faz o login. Um delegado sem a etapa não recebe pedido de código, mesmo quando atua por um usuário que a tem.
- Redefinir a senha não remove a etapa. O código é pedido ao usuário no próximo login.
- Uma aplicação que faz login com nome de usuário e senha também recebe o pedido de código. Use um [token de acesso pessoal](/docs/administration/users/personal-access-tokens) nas integrações que rodam sem intervenção.

## Configuração

O número de dias em que um navegador fica lembrado é definido para todo o tenant.

1. Abra o workspace **Configuração** a partir do seu perfil.
2. Na aba **Segurança**, defina **Lembrar o navegador para a segunda etapa (dias, 0 = pedir sempre)**.
3. Salve.

São aceitos valores de 0 a 90. Com 0, **Lembrar deste navegador** não é oferecido e todo login com senha pede código.

## Artigos relacionados

- [Política de senhas](/docs/administration/users/password-policy)
- [Recuperação de senha pela opção "Forgot your password"](/docs/administration/users/forgot-your-password)
- [Tokens de acesso pessoal](/docs/administration/users/personal-access-tokens)
- [Criar usuário](/docs/administration/users/create-user)
- [Instalar componentes do Marketplace](/docs/administration/system/install-from-marketplace)
