---
id: sso-configuration
title: Configuración de SSO
description: "Skills Workflow admite SSO mediante SAML 2."
sidebar_label: Configuración de SSO
---

Skills Workflow admite SSO mediante el **protocolo SAML 2.0**. Esto permite a los usuarios autenticarse a través de un proveedor de identidad (IdP) externo, como Okta, OneLogin o Microsoft Entra.

Para garantizar una integración correcta en el **entorno de Producción**, deben cumplirse las siguientes condiciones:

- El proveedor de identidad debe admitir **SAML 2.0**
- Debe acordarse un **User Identification Claim** (preferiblemente **Email** o, como alternativa, **AD Username**)

Los proveedores admitidos actualmente son:

- [Google Suite](google-suite)
- [Microsoft Entra](microsoft-entra)
- [Okta](okta)

---
### Pasos de Configuración {#configuration-steps}

1. Acceda a los metadatos SAML del sistema en:  
   [https://auth.skillsworkflow.com/saml2/metadata](https://auth.skillsworkflow.com/saml2/metadata)

2. Importe estos metadatos en su proveedor de identidad.

3. Defina el User Identification Claim en el proveedor de identidad como:  
   `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier`  
   - En la mayoría de los casos, corresponde al UPN (User Principal Name) de AD del usuario

4. Exporte el archivo de metadatos del proveedor de identidad.

5. Facilite estos metadatos al equipo de soporte de Skills Workflow para que se instalen en su tenant.

6. Asegúrese de que los usuarios están correctamente asociados entre ambos sistemas (AD y Skills Workflow).

<figure>

![img-box-shadow](/img/integrations/ssoconfiguration1.png)
<figcaption>Página de inicio de sesión con SSO habilitado</figcaption>
</figure>

:::info
Skills Workflow **no admite el inicio de sesión iniciado por el proveedor de identidad**. El flujo de inicio de sesión debe comenzar en la plataforma Skills Workflow.
:::

:::tip
Para simplificar el acceso de los usuarios, puede crear un marcador o un botón personalizado en el panel de su proveedor de identidad (o en su portal interno) que apunte a:

**`https://{tenant-name}.skillsworkflow.com/ssologin`**

Esto garantiza que el proceso de inicio de sesión comienza correctamente desde el lado del Service Provider.
:::

---
### Resumen de Requisitos {#requirements-summary}

- Protocolo **SAML 2.0**
- Algoritmo de firma **SHA-1**
- **Solo inicio de sesión iniciado por el Service Provider**

---
### Configuración del Entorno de Test {#test-environment-setup}

El SSO también se puede configurar para el **entorno de Test** (no debe confundirse con UAT, que también es un entorno de Producción):

- Use el **entorno de vista previa** de su proveedor de identidad (p. ej., un tenant de pruebas en Okta, OneLogin u Office 365)
- Exporte los metadatos del IdP de ese entorno de pruebas
- Facilite los metadatos a Skills Workflow para su instalación en su **tenant de Test**
- Los metadatos SAML del entorno de Test están disponibles en:  
  [https://auth-test.skillsworkflow.com/saml2/metadata](https://auth-test.skillsworkflow.com/saml2/metadata)
