---
id: okta
title: 'Okta'
description: "Configure el SSO con SAML entre Okta y Skills Workflow: cree la aplicación en Okta y copie sus ajustes en la página de SSO."
sidebar_label: Okta
---

Al integrar Skills Workflow con Okta, puede:

* Controlar en Okta quién tiene acceso a Skills Workflow.
* Permitir que sus usuarios inicien sesión automáticamente en Skills Workflow con sus cuentas de Okta.

---
### Requisitos previos {#prerequisites}

Para empezar, necesita lo siguiente:

* Una suscripción a Okta.
* Una suscripción a Skills Workflow con el inicio de sesión único (SSO) habilitado.

:::note Actualmente solo se admite el SSO iniciado por el **SP**.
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
### Instalación {#installation}

Siga estos pasos para habilitar el SSO de Okta en el Admin center.

1. En el **Admin center**, en el panel izquierdo vaya a **Applications** y haga clic en **Create App Integration**.   

    ![img-box-shadow](/img/integrations/okta/1-Okta-Applications.png "Create New App")
    <figcaption>Botón Create New App en el catálogo de integraciones de aplicaciones</figcaption>
    ![img-box-shadow](/img/integrations/okta/1-Okta-Create-App-Integration.png "Create New App")
    <figcaption>Página Applications con el botón Create App Integration</figcaption>

2. En Sign-in method, seleccione **SAML 2.0** y haga clic en **Next**.   

   ![img-box-shadow](/img/integrations/okta/2-Okta-Create-New-App-SAML2.png "Sign-in method")
   <figcaption>SAML 2.0 seleccionado como método de inicio de sesión</figcaption>

3. En **General Settings**, configure el **App Name** y el **App Logo**.

   ![img-box-shadow](/img/integrations/okta/3-Okta-AppNameImage.png "App Name and Logo")
   <figcaption>General Settings con el nombre y el logotipo de la aplicación</figcaption>

4. En la sección **SAML Settings**, siga estos pasos:

    - En el cuadro de texto **Single Sign-on URL**, escriba la URL: `https://auth.skillsworkflow.com/saml2/acs`
    - En el cuadro de texto **Audiance URI (SP Entity ID)**, escriba la URL: `https://auth.skillsworkflow.com/saml2`
    - Deje los demás ajustes con los valores por defecto

        ![img-box-shadow](/img/integrations/okta/4-Okta-Configure-SAML2.png "Sign-on URL and Audiance URI")
        <figcaption>SAML Settings con la Single sign-on URL y la Audience URI</figcaption>
        ![img-box-shadow](/img/integrations/okta/5-Okta-Complete-SAML2.png "App Name and Image")
        <figcaption>Final del paso Configure SAML, con el botón Next</figcaption>
    
    
5. En la sección **Are you a Customer or partner**, seleccione **I'm an Okta customer adding an internal app** y después haga clic en **Finish**.

	![img-box-shadow](/img/integrations/okta/6-Okta-Finish-SAML2.png "Finish")
	<figcaption>Paso Feedback con la opción de cliente de Okta seleccionada</figcaption>

6. Una vez creada la aplicación, vaya a la pestaña **Assignments** y asigne las personas o los grupos que tendrán acceso a la aplicación de SSO.

	![img-box-shadow](/img/integrations/okta/7-Okta-Assign-People.png "Metadata")
	<figcaption>Menú Assign en la pestaña Assignments</figcaption>

7. En la pestaña **Sign On**, haga clic en **View SAML setup instructions**.

	![img-box-shadow](/img/integrations/okta/8-Okta-SignOn-Tab-View-SAML-Instructions.png "Metadata Configuration")
	<figcaption>Botón View SAML setup instructions en la pestaña Sign On</figcaption>

8. Copie las configuraciones en la configuración de SSO del sistema, accediendo a **Maintenance** y navegando a la **página SSO**.
   
      - **Identity Provider Single Sign-On URL** de Okta en el `SSO Service Url` del sistema
      - **Identity Provider Issuer** de Okta en el `Entity ID` del sistema
      - **X.509 Certificate** de Okta en el `Certificate` del sistema

    ![img-box-shadow](/img/integrations/okta/9-Okta-SignOn-Data-Configuration.png "Metadata Configuration")
    <figcaption>Instrucciones de configuración SAML de Okta con la URL, el emisor y el certificado</figcaption>
    ![img-box-shadow](/img/integrations/okta/10-Okta-SkillsWorkflow-SSO-Setup.png "Metadata Configuration")
    <figcaption>Configuración de SSO en Skills Workflow</figcaption>

---
### Mejorar la experiencia de usuario {#improving-user-experience}

Para ofrecer una mejor experiencia de usuario con la integración entre OKTA y Skills Workflow, se recomienda:

   -   No mostrar la aplicación de SSO a los usuarios
   -   Crear en su lugar una Bookmark App dentro de OKTA que ofrezca la experiencia de usuario de SSO completa

Siga estos pasos:

1. En la **pestaña General**, defina la **visibilidad de la aplicación** como **no visible** para los usuarios

    ![img-box-shadow](/img/integrations/okta/11-Okta-Hide-App-Icon.png "Do not display application icon to users")
    <figcaption>Do not display application icon to users seleccionado en App Settings</figcaption>

3. Vaya a **Applications** y cree una **Bookmark App**. 
   
   - Defina el **Application Name** como Skills Workflow
   - Defina la **URL** con la URL del Tenant seguida de /SSOLogin
   - Y asigne los usuarios a esta nueva **Bookmark App**
   - Una vez creada, vuelva a los ajustes de la Bookmark App y, en la pestaña **General**, añada un **Logo** a la Bookmark App

    ![img-box-shadow](/img/integrations/okta/12-Okta-Create-Bookmark-App.png "Configuring Bookmark app")
    <figcaption>Ajustes generales de Add Bookmark App</figcaption>
    ![img-box-shadow](/img/integrations/okta/13-Okta-Edit-Bookmark-App-Logo.png "Adding Bookmark app Logo")
    <figcaption>Popup Edit Logo de la Bookmark App</figcaption>
    ![img-box-shadow](/img/integrations/okta/14-Okta-End-User.png "Okta End User App")
    <figcaption>Aplicación Skills Workflow en el panel de usuario final de Okta</figcaption>
