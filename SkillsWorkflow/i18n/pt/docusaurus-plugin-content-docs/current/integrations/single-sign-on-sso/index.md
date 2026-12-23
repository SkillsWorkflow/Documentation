---
id: sso-configuration
title: Configuração de SSO
description: "O Skills Workflow suporta SSO através do SAML 2."
sidebar_label: Configuração de SSO
---

O Skills Workflow suporta SSO através do **protocolo SAML 2.0**. Isto permite que os utilizadores se autentiquem através de um Identity Provider (IdP) externo, como o Okta, o OneLogin ou o Microsoft Entra.

Para garantir uma integração bem-sucedida no **ambiente de Produção**, têm de ser cumpridas as seguintes condições:

- O Identity Provider tem de suportar **SAML 2.0**
- Tem de ser acordado um **User Identification Claim** (de preferência o **Email** ou, em alternativa, o **AD Username**)

Os fornecedores atualmente suportados incluem:

- [Google Suite](google-suite)
- [Microsoft Entra](microsoft-entra)
- [Okta](okta)

---
### Passos de Configuração {#configuration-steps}

1. Aceda aos metadados SAML do sistema em:  
   [https://auth.skillsworkflow.com/saml2/metadata](https://auth.skillsworkflow.com/saml2/metadata)

2. Importe estes metadados para o seu Identity Provider.

3. Defina o User Identification Claim no Identity Provider como:  
   `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier`  
   - Na maioria dos casos, corresponde ao AD UPN (User Principal Name) do utilizador

4. Exporte o ficheiro de metadados do Identity Provider.

5. Forneça estes metadados à equipa de suporte do Skills Workflow para que possam ser instalados no seu tenant.

6. Certifique-se de que os utilizadores estão corretamente mapeados entre os dois sistemas (AD e Skills Workflow).

<figure>

![img-box-shadow](/img/integrations/ssoconfiguration1.png)
<figcaption>Página de início de sessão com SSO ativado</figcaption>
</figure>

:::info
O Skills Workflow **não suporta o início de sessão iniciado pelo Identity Provider**. O fluxo de início de sessão tem de começar na plataforma Skills Workflow.
:::

:::tip
Para simplificar o acesso dos utilizadores, pode criar um marcador ou um botão personalizado no dashboard do seu Identity Provider (ou no portal interno) a apontar para:

**`https://{tenant-name}.skillsworkflow.com/ssologin`**

Isto garante que o processo de início de sessão começa corretamente do lado do Service Provider.
:::

---
### Resumo dos Requisitos {#requirements-summary}

- Protocolo **SAML 2.0**
- Algoritmo de assinatura **SHA-1**
- **Apenas início de sessão iniciado pelo Service Provider**

---
### Configuração do Ambiente de Teste {#test-environment-setup}

O SSO também pode ser configurado para o **ambiente de Teste** (não confundir com UAT, que é também um ambiente de Produção):

- Utilize o **ambiente de pré-visualização** do seu Identity Provider (por exemplo, um tenant de teste no Okta, no OneLogin ou no Office 365)
- Exporte os metadados do IdP a partir desse ambiente de teste
- Forneça os metadados ao Skills Workflow para instalação no seu **tenant de Teste**
- Os metadados SAML do ambiente de Teste estão disponíveis em:  
  [https://auth-test.skillsworkflow.com/saml2/metadata](https://auth-test.skillsworkflow.com/saml2/metadata)