---
id: second-sign-in-step
title: Segundo passo no início de sessão
description: "Exigir a um utilizador um código de 6 dígitos enviado por e-mail depois da palavra-passe, e o que esse utilizador vê ao iniciar sessão no Skills Workflow."
sidebar_label: Segundo passo no início de sessão
---

Um utilizador com o segundo passo do início de sessão ativo introduz um código de 6 dígitos depois da palavra-passe. O Skills Workflow envia o código para o endereço de e-mail do utilizador. Um administrador ativa o passo para cada utilizador.

## Disponibilidade

- O passo aplica-se aos inícios de sessão com nome de utilizador e palavra-passe. A quem inicia sessão por SSO não é pedido código.
- O utilizador precisa de um endereço de e-mail válido em **Mail**.
- Não pode ser ativado para um utilizador marcado como **Apenas SSO**.
- O tenant precisa da versão 30 ou posterior do workspace **Info**. Consulte [Instalar componentes do Marketplace](/docs/administration/system/install-from-marketplace).

## Exigir o segundo passo a um utilizador

1. Abra a **Manutenção** e entre em **Utilizadores**.
2. Abra o utilizador.
3. Em **Info**, no separador **Detalhes**, ative **Exigir segundo passo no início de sessão**.
4. Grave.

<figure>

![img-box-shadow-popup](/img/administration/users/second-sign-in-step-switch.png)
<figcaption>Exigir segundo passo no início de sessão, no Info do utilizador</figcaption>
</figure>

O código é pedido ao utilizador no início de sessão seguinte com palavra-passe.

A gravação é recusada em dois casos:

- O utilizador não tem um endereço de e-mail válido: "O segundo passo do início de sessão requer um endereço de email válido." Preencha primeiro o **Mail**.
- O utilizador é **Apenas SSO**: "O segundo passo do início de sessão não pode ser exigido a um utilizador que inicia sessão apenas com SSO."

Enquanto o passo estiver ativo, o **Mail** não pode ficar vazio. Os utilizadores não podem desativar o passo para si próprios.

## Iniciar sessão com o código

Depois do nome de utilizador e da palavra-passe, a página de início de sessão mostra **Verifique o seu e-mail** e o endereço para onde o código foi enviado, parcialmente oculto.

<figure>

![img-box-shadow](/img/administration/users/second-sign-in-step-code.png)
<figcaption>Verifique o seu e-mail, com as seis caixas para o código</figcaption>
</figure>

1. Abra o e-mail com o assunto "O seu código de início de sessão".
2. Escreva ou cole os 6 dígitos.
3. Selecione **Verificar**.

A página de início de sessão da aplicação web e a do portal pedem ambas o código.

### Regras do código

- Um código é válido durante 10 minutos e funciona uma vez.
- Depois de 5 códigos errados, a página mostra "Demasiados códigos errados. Inicie sessão novamente com a sua palavra-passe."
- **Enviar um novo código** fica disponível 60 segundos depois do envio do último código. O código anterior deixa de funcionar.
- O código tem de ser introduzido até 30 minutos depois da palavra-passe. Passado esse tempo, a página mostra "Este início de sessão expirou. Inicie sessão novamente com a sua palavra-passe."
- Um utilizador pode errar 10 códigos e receber 10 e-mails com código numa hora. Ultrapassado um dos limites, a página mostra "Demasiadas tentativas. Tente novamente mais tarde." durante uma hora.

## Memorizar este browser

Quando o tenant o permite, a página do código oferece **Memorizar este browser durante N dias**. Com a caixa assinalada, a esse browser não volta a ser pedido código durante esse número de dias.

- Um utilizador pode ter 10 browsers memorizados. O décimo primeiro substitui o mais antigo.
- Todos os browsers memorizados de um utilizador são esquecidos quando a palavra-passe muda, quando um administrador repõe a palavra-passe e quando **Exigir segundo passo no início de sessão** é desativado.
- Limpar os dados do site no browser também faz esquecer esse browser.

## Regras e comportamento

- Com **Entre como delegado**, o passo segue a pessoa que inicia sessão. A um delegado sem o passo não é pedido código, mesmo quando atua por um utilizador que o tem.
- Repor a palavra-passe não retira o passo. O código é pedido ao utilizador no início de sessão seguinte.
- A uma aplicação que inicia sessão com nome de utilizador e palavra-passe também é pedido o código. Use um [token de acesso pessoal](/docs/administration/users/personal-access-tokens) nas integrações que correm sem intervenção.

## Configuração

O número de dias durante os quais um browser fica memorizado é definido para todo o tenant.

1. Abra o workspace **Configuração** a partir do seu perfil.
2. No separador **Segurança**, defina **Lembrar o navegador para o segundo passo (dias, 0 = pedir sempre)**.
3. Grave.

São aceites valores de 0 a 90. Com 0, **Memorizar este browser** não é oferecido e todos os inícios de sessão com palavra-passe pedem código.

## Artigos relacionados

- [Política de palavras-passe](/docs/administration/users/password-policy)
- [Recuperação da palavra-passe pela opção "Forgot your password"](/docs/administration/users/forgot-your-password)
- [Tokens de acesso pessoal](/docs/administration/users/personal-access-tokens)
- [Criar utilizador](/docs/administration/users/create-user)
- [Instalar componentes do Marketplace](/docs/administration/system/install-from-marketplace)
