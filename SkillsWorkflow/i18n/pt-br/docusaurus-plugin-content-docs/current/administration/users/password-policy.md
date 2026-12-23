---
id: password-policy
title: Política de Senhas
description: "Configurar a política de senhas do Skills Workflow para que os logins nativos atendam aos requisitos de segurança da empresa."
sidebar_label: Política de Senhas
---

A política de senhas do Skills Workflow deve ser configurada corretamente para estar em conformidade com a política específica da empresa (ex.: conformidade com SOX).

Isso garante que os usuários possam entrar no Skills Workflow usando seu login nativo de forma segura.
Ela deve ser configurada mesmo que sua empresa use o login por SSO. 

As políticas de senha ficam na Configuration:

- Navegue até a Configuration a partir do seu Perfil e abra o Workspace Configuration.
- Role até o final da página, até a aba Security.

<figure>

![img-box-shadow](/img/integrations/password-policy1.png)
<figcaption>Aba Security no Workspace Configuration </figcaption>
</figure>


Acima está um exemplo das configurações de política que podem ser definidas:

- Comprimento mínimo da senha de 8 caracteres
- Deve ter dígitos
- Deve ter letras maiúsculas e minúsculas
- Deve ter caracteres não alfanuméricos
- Texto de força de senha insuficiente:

    - “Password must have a minimum 8 characters and must contain at least one digit and one special character.”
