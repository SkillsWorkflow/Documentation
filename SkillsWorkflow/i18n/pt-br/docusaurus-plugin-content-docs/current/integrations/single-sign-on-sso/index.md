---
id: sso-configuration
title: Configuração de SSO
description: "O Skills Workflow oferece suporte a SSO usando o SAML 2."
sidebar_label: Configuração de SSO
---

O Skills Workflow oferece suporte a SSO usando o **protocolo SAML 2.0**. Isso permite que os usuários se autentiquem por meio de um Identity Provider (IdP) externo, como Okta, OneLogin ou Microsoft Entra.

Para garantir uma integração bem-sucedida no **ambiente de Produção**, as seguintes condições devem ser atendidas:

- O Identity Provider deve oferecer suporte a **SAML 2.0**
- Deve ser combinado um **User Identification Claim** (de preferência o **Email** ou, como alternativa, o **AD Username**)

Os provedores com suporte atualmente incluem:

- [Google Suite](google-suite)
- [Microsoft Entra](microsoft-entra)
- [Okta](okta)

---
### Passos de Configuração {#configuration-steps}

1. Acesse os metadados SAML do sistema em:  
   [https://auth.skillsworkflow.com/saml2/metadata](https://auth.skillsworkflow.com/saml2/metadata)

2. Importe esses metadados no seu Identity Provider.

3. Defina o User Identification Claim no Identity Provider como:  
   `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier`  
   - Na maioria dos casos, isso corresponde ao AD UPN (User Principal Name) do usuário

4. Exporte o arquivo de metadados do Identity Provider.

5. Forneça esses metadados à equipe de suporte do Skills Workflow para que possam ser instalados no seu tenant.

6. Certifique-se de que os usuários estejam mapeados corretamente entre os dois sistemas (AD e Skills Workflow).

<figure>

![img-box-shadow](/img/integrations/ssoconfiguration1.png)
<figcaption>Página de login com SSO ativado</figcaption>
</figure>

:::info
O Skills Workflow **não oferece suporte a login iniciado pelo Identity Provider**. O fluxo de login deve começar na plataforma Skills Workflow.
:::

:::tip
Para simplificar o acesso dos usuários, você pode criar um favorito ou botão personalizado no painel do seu Identity Provider (ou em um portal interno) apontando para:

**`https://{tenant-name}.skillsworkflow.com/ssologin`**

Isso garante que o processo de login comece corretamente do lado do Service Provider.
:::

---
### Resumo dos Requisitos {#requirements-summary}

- Protocolo **SAML 2.0**
- Algoritmo de assinatura **SHA-1**
- **Somente login iniciado pelo Service Provider**

---
### Configuração do Ambiente de Teste {#test-environment-setup}

O SSO também pode ser configurado para o **ambiente de Teste** (não confundir com o UAT, que também é um ambiente de Produção):

- Use o **ambiente de pré-visualização** do seu Identity Provider (por exemplo, um tenant de teste no Okta, no OneLogin ou no Office 365)
- Exporte os metadados do IdP desse ambiente de teste
- Forneça os metadados ao Skills Workflow para instalação no seu **tenant de Teste**
- Os metadados SAML do ambiente de Teste estão disponíveis em:  
  [https://auth-test.skillsworkflow.com/saml2/metadata](https://auth-test.skillsworkflow.com/saml2/metadata)
