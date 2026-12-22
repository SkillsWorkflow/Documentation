---
id: okta
title: 'Okta'
description: "Configure o single sign-on (SSO) SAML entre o Okta e o Skills Workflow: crie o app no Okta e copie as configurações para a página SSO."
sidebar_label: Okta
---

Ao integrar o Skills Workflow com o Okta, você pode:

* Controlar no Okta quem tem acesso ao Skills Workflow.
* Permitir que os seus usuários façam login automaticamente no Skills Workflow com as suas contas do Okta.

---
### Pré-requisitos {#prerequisites}

Para começar, você precisa dos seguintes itens:

* Uma assinatura do Okta.
* Uma assinatura do Skills Workflow com single sign-on (SSO) ativado.

:::note Atualmente, só há suporte a SSO iniciado pelo **SP**.
:::

<!-- to be added once app is available on Okta App Gallery

 ## Add Skills Workflow from the gallery

To configure the integration, you will need to access the Admin Center and configure a new App.

1. Sign in to the Okta account and access the Admin center.
2. On the left navigation pane, select the **Applications**.
3. Search for Skills Workflow.
4. In the **Add from the gallery** section, type **Skills Workflow** in the search box.
5. Select **Skills Workflow** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.
6. -->

<!-- 
## Configure and test Okta SSO for Skills Workflow

Configure and test Okta SSO using a testing user. 

- For SSO to work, you need to establish a link relationship between an Okta user and the related user in the system. 
- Use the e-mail to map the SSO Username field on the user profile.

To configure and test Okta SSO, perform the following steps:

1. **[Configure Okta SSO](#configure-okta-sso)** - to enable your users to use this feature.
    1. **[Create an Azure AD test user](#create-an-azure-ad-test-user)** - to test Azure AD single sign-on with B.Simon.
    2. **[Assign the Azure AD test user](#assign-the-azure-ad-test-user)** - to enable B.Simon to use Azure AD single sign-on.
2. **[Configure Skills Workflow SSO](#configure-skills-workflow-sso)** - to configure the single sign-on settings on application side.
    1. **[Create Skills Workflow test user](#create-skills-workflow-test-user)** - to have a counterpart of B.Simon in Skills Workflow that is linked to the Azure AD representation of user.
3. **[Test SSO](#test-sso)** - to verify whether the configuration works. -->

---
### Instalação {#installation}

Siga estes passos para ativar o SSO do Okta no Admin center.

1. No **Admin center**, no painel esquerdo, navegue até **Applications** e clique em **Create App Integration**.   

    ![img-box-shadow](/img/integrations/okta/1-Okta-Applications.png "Create New App")
    <figcaption>Botão Create New App no catálogo de integrações de apps</figcaption>
    ![img-box-shadow](/img/integrations/okta/1-Okta-Create-App-Integration.png "Create New App")
    <figcaption>Página Applications com o botão Create App Integration</figcaption>

2. Em Sign-in method, selecione **SAML 2.0** e clique em **Next**.   

   ![img-box-shadow](/img/integrations/okta/2-Okta-Create-New-App-SAML2.png "Sign-in method")
   <figcaption>SAML 2.0 selecionado como método de login</figcaption>

3. Em **General Settings**, configure o **App Name** e o **App Logo**.

   ![img-box-shadow](/img/integrations/okta/3-Okta-AppNameImage.png "App Name and Logo")
   <figcaption>General Settings com o nome e o logotipo do app</figcaption>

4. Na seção **SAML Settings**, execute os seguintes passos:

    - Na caixa de texto **Single Sign-on URL**, digite a URL: `https://auth.skillsworkflow.com/saml2/acs`
    - Na caixa de texto **Audiance URI (SP Entity ID)**, digite a URL: `https://auth.skillsworkflow.com/saml2`
    - Deixe as demais configurações com os valores padrão

        ![img-box-shadow](/img/integrations/okta/4-Okta-Configure-SAML2.png "Sign-on URL and Audiance URI")
        <figcaption>SAML Settings com a Single sign-on URL e a Audience URI</figcaption>
        ![img-box-shadow](/img/integrations/okta/5-Okta-Complete-SAML2.png "App Name and Image")
        <figcaption>Fim do passo Configure SAML, com o botão Next</figcaption>
    
    
5. Na seção **Are you a Customer or partner**, selecione **I'm an Okta customer adding an internal app** e, em seguida, clique em **Finish**.

	![img-box-shadow](/img/integrations/okta/6-Okta-Finish-SAML2.png "Finish")
	<figcaption>Passo Feedback com a opção de cliente Okta selecionada</figcaption>

6. Depois que o app for criado, vá até a aba **Assignments** e atribua as pessoas ou os grupos que terão acesso para usar o App de SSO.

	![img-box-shadow](/img/integrations/okta/7-Okta-Assign-People.png "Metadata")
	<figcaption>Menu Assign na aba Assignments</figcaption>

7. Na aba **Sign On**, clique em **View SAML setup instructions**.

	![img-box-shadow](/img/integrations/okta/8-Okta-SignOn-Tab-View-SAML-Instructions.png "Metadata Configuration")
	<figcaption>Botão View SAML setup instructions na aba Sign On</figcaption>

8. Copie as configurações para a configuração de SSO do sistema, acessando **Maintenance** e navegando até a **página SSO**.
   
      - **Identity Provider Single Sign-On URL** do Okta para o `SSO Service Url` do sistema
      - **Identity Provider Issuer** do Okta para o `Entity ID` do sistema
      - **X.509 Certificate** do Okta para o `Certificate` do sistema

    ![img-box-shadow](/img/integrations/okta/9-Okta-SignOn-Data-Configuration.png "Metadata Configuration")
    <figcaption>Instruções de configuração SAML do Okta com a URL, o emissor e o certificado</figcaption>
    ![img-box-shadow](/img/integrations/okta/10-Okta-SkillsWorkflow-SSO-Setup.png "Metadata Configuration")
    <figcaption>Configuração de SSO no Skills Workflow</figcaption>

---
### Melhorar a experiência do usuário {#improving-user-experience}

Para oferecer uma experiência melhor ao usuário na integração entre o OKTA e o Skills Workflow, recomenda-se:

   -   Não exibir o app de SSO para os usuários
   -   Mas criar um Bookmark App dentro do OKTA que oferecerá a experiência completa de SSO ao usuário

Siga os seguintes passos:

1. Na **aba General**, defina a **visibilidade do aplicativo** como **não visível** para os usuários

    ![img-box-shadow](/img/integrations/okta/11-Okta-Hide-App-Icon.png "Do not display application icon to users")
    <figcaption>Do not display application icon to users selecionado em App Settings</figcaption>

3. Vá até **Applications** e crie um **Bookmark App**. 
   
   - Defina o **Application Name** como Skills Workflow
   - Defina a **URL** com a URL do Tenant seguida de /SSOLogin
   - E atribua os usuários a este novo **Bookmark App**
   - Depois de criado, volte às configurações do Bookmark App e, na aba **General**, adicione um **Logo** ao Bookmark App

    ![img-box-shadow](/img/integrations/okta/12-Okta-Create-Bookmark-App.png "Configuring Bookmark app")
    <figcaption>Configurações gerais de Add Bookmark App</figcaption>
    ![img-box-shadow](/img/integrations/okta/13-Okta-Edit-Bookmark-App-Logo.png "Adding Bookmark app Logo")
    <figcaption>Popup Edit Logo do Bookmark App</figcaption>
    ![img-box-shadow](/img/integrations/okta/14-Okta-End-User.png "Okta End User App")
    <figcaption>App Skills Workflow no painel do usuário final do Okta</figcaption>
