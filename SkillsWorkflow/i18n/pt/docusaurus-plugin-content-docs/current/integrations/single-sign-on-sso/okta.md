---
id: okta
title: 'Okta'
description: "Configure o single sign-on (SSO) SAML entre o Okta e o Skills Workflow: crie a app no Okta e copie as suas definições para a página SSO."
sidebar_label: Okta
---

Ao integrar o Skills Workflow com o Okta, pode:

* Controlar no Okta quem tem acesso ao Skills Workflow.
* Permitir que os seus utilizadores iniciem sessão automaticamente no Skills Workflow com as suas contas Okta.

---
### Pré-requisitos {#prerequisites}

Para começar, precisa dos seguintes itens:

* Uma subscrição Okta.
* Uma subscrição do Skills Workflow com single sign-on (SSO) ativado.

:::note Atualmente, só é suportado o SSO iniciado pelo **SP**.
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
   <figcaption>SAML 2.0 selecionado como método de início de sessão</figcaption>

3. Em **General Settings**, configure o  **App Name** e o **App Logo**.

   ![img-box-shadow](/img/integrations/okta/3-Okta-AppNameImage.png "App Name and Logo")
   <figcaption>General Settings com o nome e o logótipo da app</figcaption>

4. Na secção **SAML Settings**, execute os seguintes passos:

    - Na caixa de texto **Single Sign-on URL**, escreva o URL: `https://auth.skillsworkflow.com/saml2/acs`
    - Na caixa de texto **Audiance URI (SP Entity ID)**, escreva o URL: `https://auth.skillsworkflow.com/saml2`
    - Deixe as outras definições com os valores por defeito

        ![img-box-shadow](/img/integrations/okta/4-Okta-Configure-SAML2.png "Sign-on URL and Audiance URI")
        <figcaption>SAML Settings com o Single sign-on URL e o Audience URI</figcaption>
        ![img-box-shadow](/img/integrations/okta/5-Okta-Complete-SAML2.png "App Name and Image")
        <figcaption>Fim do passo Configure SAML, com o botão Next</figcaption>
    
    
5. Na secção **Are you a Customer or partner**, selecione  **I'm an Okta customer adding an internal app** e, de seguida, clique em **Finish**.

	![img-box-shadow](/img/integrations/okta/6-Okta-Finish-SAML2.png "Finish")
	<figcaption>Passo Feedback com a opção de cliente Okta selecionada</figcaption>

6. Depois de a app ser criada, vá ao separador **Assignments** e atribua as pessoas ou os grupos que terão acesso à SSO App.

	![img-box-shadow](/img/integrations/okta/7-Okta-Assign-People.png "Metadata")
	<figcaption>Menu Assign no separador Assignments</figcaption>

7. No separador **Sign On**, clique em **View SAML setup instructions**.

	![img-box-shadow](/img/integrations/okta/8-Okta-SignOn-Tab-View-SAML-Instructions.png "Metadata Configuration")
	<figcaption>Botão View SAML setup instructions no separador Sign On</figcaption>

8. Copie as configurações para a configuração de SSO do sistema, acedendo a **Maintenance** e navegando até à **página SSO**.
   
      - **Identity Provider Single Sign-On URL** do Okta para o `SSO Service Url` do sistema
      - **Identity Provider Issuer** do Okta para o `Entity ID` do sistema
      - **X.509 Certificate** do Okta para o `Certificate` do sistema

    ![img-box-shadow](/img/integrations/okta/9-Okta-SignOn-Data-Configuration.png "Metadata Configuration")
    <figcaption>Instruções de configuração SAML do Okta com o URL, o emissor e o certificado</figcaption>
    ![img-box-shadow](/img/integrations/okta/10-Okta-SkillsWorkflow-SSO-Setup.png "Metadata Configuration")
    <figcaption>Configuração de SSO no Skills Workflow</figcaption>

---
### Melhorar a experiência do utilizador {#improving-user-experience}

Para proporcionar uma melhor experiência de utilização na integração entre o OKTA e o Skills Workflow, recomenda-se:

   -   Não mostrar a SSO app aos utilizadores
   -   Mas criar uma Bookmark App no OKTA que proporcione a experiência de SSO completa ao utilizador

Proceda com os seguintes passos:

1. No **separador General**, defina a **visibilidade da aplicação** como **não visível** para os utilizadores

    ![img-box-shadow](/img/integrations/okta/11-Okta-Hide-App-Icon.png "Do not display application icon to users")
    <figcaption>Do not display application icon to users selecionado em App Settings</figcaption>

3. Vá a **Applications** e crie uma **Bookmark App**. 
   
   - Defina o **Application Name** como Skills Workflow
   - Defina o **URL** com o URL do Tenant seguido de /SSOLogin
   - E atribua os utilizadores a esta nova **Bookmark App**
   - Depois de criada, volte às definições da Bookmark App e, no separador **General**, adicione um **Logo** à Bookmark App

    ![img-box-shadow](/img/integrations/okta/12-Okta-Create-Bookmark-App.png "Configuring Bookmark app")
    <figcaption>Definições gerais de Add Bookmark App</figcaption>
    ![img-box-shadow](/img/integrations/okta/13-Okta-Edit-Bookmark-App-Logo.png "Adding Bookmark app Logo")
    <figcaption>Popup Edit Logo da Bookmark App</figcaption>
    ![img-box-shadow](/img/integrations/okta/14-Okta-End-User.png "Okta End User App")
    <figcaption>App Skills Workflow no dashboard de utilizador final do Okta</figcaption>