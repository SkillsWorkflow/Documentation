---
id: azure-ad-blocker
title: Azure AD Blocker
description: "El tiempo sin registrar es una de las cosas más difíciles de corregir para una agencia."
sidebar_label: Azure AD Blocker
---

### Descripción {#description}

El tiempo sin registrar es una de las cosas más difíciles de corregir para una agencia. Los timesheets son la última prioridad de todo el mundo, los recordatorios se ignoran y, cuando la carencia se ve en un informe, ya tiene semanas, y con ella se pierde la capacidad de facturar con precisión, medir la utilización o confiar en el coste de un proyecto.

Esta integración da consecuencias a ese problema. A cualquier persona obligada a completar timesheets que se retrase se le **desactiva el inicio de sesión de Microsoft 365**, y lo recupera enviando una solicitud de desbloqueo una vez que está al día. Es un instrumento deliberadamente contundente y funciona porque convierte el registro del tiempo en el camino más fácil y no en algo que siempre puede esperar a mañana.

Las dos mitades son automáticas: el bloqueo y la restauración.

---

### Cómo Funciona {#how-it-works}

**Bloqueo**

Skills Workflow identifica a los usuarios activos que están obligados a completar timesheets y van retrasados, y desactiva la cuenta de Microsoft correspondiente. Después, el usuario se marca en Skills Workflow como bloqueado, de modo que el estado es visible en ambos sistemas.

**Desbloqueo**

El usuario (o su responsable) abre una **solicitud de desbloqueo** en Skills Workflow. Crear esa solicitud es el disparador (ningún administrador tiene que tramitarla) y la cuenta de Microsoft se vuelve a activar automáticamente.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Un registro de aplicación en Microsoft Entra ID**, con los permisos y el secreto de cliente descritos más abajo, para que Skills Workflow pueda activar y desactivar cuentas.
- **Un acuerdo sobre quién está incluido en el alcance**: la integración solo tiene en cuenta a los usuarios marcados como obligados a completar timesheets.
- **Un proceso para las solicitudes de desbloqueo**, ya que abrir una es lo que restaura el acceso.

---

### A Tener en Cuenta {#good-to-know}

- **Solo se ven afectados los usuarios obligados a completar timesheets.** Cualquiera que no tenga esa obligación queda totalmente fuera del alcance.
- **El bloqueo desactiva la cuenta de Microsoft, no la cuenta de Skills Workflow**: quita el acceso al correo y a todo lo demás que hay detrás del inicio de sesión corporativo, que es lo que le da su efecto.
- **El desbloqueo es inmediato y de autoservicio.** Abrir la solicitud vuelve a activar la cuenta; nadie tiene que esperar a IT.
- La conexión depende del secreto de cliente de Entra ID indicado más abajo, que caduca. Si el bloqueo o el desbloqueo dejan de funcionar sin avisar, esa credencial es lo primero que hay que comprobar.

---

## Configuración en Azure Portal {#azure-portal-configuration}

Con Microsoft Entra ID es necesario crear un registro de aplicación para habilitar la autenticación de la Integración con AD, lo que permite actualizar usuarios:

### Crear un Nuevo Registro de Aplicación {#create-new-app-registration}

- Vaya a **App Registration**
- Pulse **New Registration**
- Establezca el nombre como se Muestra Abajo
- Pulse **Register**

![img-box-shadow](/img/integrations/azure-ad-blocker/adblocker-app-registrations.png)
<figcaption>Página App registrations con el botón New registration</figcaption>

![img-box-shadow](/img/integrations/azure-ad-blocker/adblocker-register.png)
<figcaption>Formulario Register an application con el nombre rellenado</figcaption>

### Permisos de Api para Graph Api {#api-permissions-for-graph-api}

- Vaya a **Api permissions**
- Añada los siguientes permisos para Graph Api:
  - User.ManageIdentities.All
  - User.ReadWrite.All
- Conceda el consentimiento de administrador para "Tenant Name"

![img-box-shadow](/img/integrations/azure-ad-blocker/adblocker-api-permissions.png)
<figcaption>API permissions con los dos permisos de Microsoft Graph concedidos</figcaption>

> Tenga en cuenta que todos los permisos deben tener un **Status** en verde.

### Secreto de Cliente {#client-secret}

- Vaya a **Certificates & secrets**
- Vaya a la pestaña **Client Secrets**
- Añada un nuevo Client Secret con la fecha de caducidad más lejana

![img-box-shadow](/img/integrations/azure-ad-blocker/adblocker-client-secret.png)
<figcaption>Pestaña Client secrets en Certificates & secrets</figcaption>

> Copie el valor de la clave justo después de crearla, ya que solo se muestra una vez

### Definiciones {#definitions}

La creación del App Registration debe dar una combinación de lo siguiente:

- TenantId
- ClientId
- Client Secret (creado en el paso anterior)

![img-box-shadow](/img/integrations/azure-ad-blocker/adblocker-definitions.png)
<figcaption>Vista general del registro de aplicación con el client ID y el tenant ID</figcaption>

---

## Instalación {#installation}

Para Instalar la integración Azure AD Blocker, vaya al Marketplace e instale el Paquete Azure AD Blocker

### Contenido del Paquete {#package-content}

El paquete exportado (archivos de origen del Marketplace más abajo) consta de:

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| Office365 - Block Missing TimeSheets | Automatización | 0 | Activa | Busca a los usuarios con timesheets atrasados y desactiva su cuenta de Azure AD |
| Office365 - Unblock Missing Timesheets | Automatización | 0 | Activa | Vuelve a activar una cuenta de Azure AD cuando se crea una solicitud de desbloqueo |
| Get Delinquent Users | Consulta | 1 | Activa | Lista los usuarios obligados a rellenar timesheets, activos y con un nombre de usuario de AD válido |
| Office365-ShouldBlockUser-Get | Consulta | 1 | Activa | Comprueba si un nombre de usuario concreto sigue teniendo que bloquearse |
| Office365 - UnblockUserRequest | Webhook | 1 | Activo | Dispara la automatización de desbloqueo cuando se crea un `UnblockUserRequest` |
| Office365 - UnblockUserRequest.Create | Webhook | (sin versión) | Activo | Un segundo webhook que apunta directamente a la URL de ejecución de la misma automatización, en un tenant `playground-dev`; parece un resto de pruebas o un duplicado y no el disparador de producción |

Origen: `[Azure AD Blocker] [Integrations] Block Missing Time Sheets v0 (Automation) {Active}.json`, `[Azure AD Blocker] [Integrations] Unblock Missing Timesheets v0 (Automation) {Active}.json`, `[Azure AD Blocker] [Integrations] Get Delinquent Users v1 (Query) {Active}.json`, `[Azure AD Blocker] [Integrations] Office365-ShouldBlockUser-Get v1 (Query) {Active}.json`, `[Azure AD Blocker] [Integrations] Unblock User Request v1 (Webhook) {Active}.json`, `[Azure AD Blocker] [Integrations] Unblock User Request Create v1 (Webhook) {Active}.json`.

Esto es una Consulta y un Webhook más que las "2 Automations, 1 Query, 1 Webhook" documentadas aquí anteriormente; se mantiene arriba y no se elimina, ya que nada en la exportación contradice el recuento original, solo está incompleto.

### Cómo Funciona {#how-it-works-1}

1. **Bloqueo** (`Office365 - Block Missing TimeSheets`, disparada bajo demanda mediante una solicitud HTTP que lleva un `TenantName`; en esta exportación no hay ningún programador, por lo que no se muestra qué la invoca realmente de forma periódica): se autentica en Azure AD, llama al endpoint de analíticas propio de Skills Workflow para ejecutar `GetDelinquentUsers` (usuarios que deben rellenar timesheets, están activos y tienen un nombre de usuario de AD válido) y después, para cada uno, desactiva la cuenta de Azure AD (`PATCH https://graph.microsoft.com/beta/users/{AdUserName}`, `accountEnabled: false`) y, si tiene éxito, modifica en Skills Workflow el indicador "is blocked in AD" del propio usuario.
2. **Desbloqueo**: el webhook `Office365 - UnblockUserRequest` dispara `Office365 - Unblock Missing Timesheets` (confirmado por la coincidencia del id de automatización `e9c93597-a950-4176-8ae5-00e5e95b0d34`) cada vez que se crea un documento `UnblockUserRequest`. La automatización vuelve a activar la cuenta de Azure AD correspondiente (`PATCH https://graph.microsoft.com/beta/users/{userName}`, `accountEnabled: true`).

### Configuración {#configuration}

En las dos Automatizaciones es necesario establecer los parámetros de Azure AD obtenidos en la Acción **AzureAdAuthentication**:

- tenantId
- clientId
- clientSecret

:::danger Credenciales encontradas en la exportación
Las automatizaciones exportadas `Block Missing Time Sheets` y `Unblock Missing Timesheets` incluyen directamente en la acción `AzureAdAuthentication` un `tenantId`/`clientId`/`clientSecret` con aspecto de ser reales, sin leerlos de una clave de configuración, y los dos archivos de Webhook incluyen sus propios valores de `secret` compartido en texto plano. Ninguno de estos valores se reproduce aquí. Si esta exportación es auténtica, considere comprometidos la credencial de la aplicación de Azure AD y los dos secretos de webhook, y sustitúyalos.
:::

### Preguntas Abiertas {#open-questions}

- En esta exportación no hay ningún programador en `Block Missing Time Sheets`, por lo que no se puede determinar qué dispara realmente el análisis periódico (ni con qué frecuencia); solo se sabe que espera una solicitud HTTP con un parámetro de consulta `TenantName`.
- `Office365 - UnblockUserRequest.Create` apunta a la URL de un tenant `playground-dev` y no tiene `automationId`; a partir de la exportación no se puede determinar si sigue activo o si es un resto de pruebas.
