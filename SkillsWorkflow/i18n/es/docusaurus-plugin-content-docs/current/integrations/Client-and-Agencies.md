---
id: client-and-agencies
title: 'Cliente y Agencias'
description: "Algunos clientes utilizan Skills Workflow ellos mismos."
sidebar_label: Cliente y Agencias
---

:::info Integración entre dos tenants
Esto no es una conexión con un producto externo: es un puente entre **dos tenants de Skills Workflow separados**, el tenant propio de una agencia y el tenant propio de su cliente. La exportación del Marketplace lo entrega como dos paquetes, `Client and Agencies (Agency)` y `Client and Agencies (Client)`, uno instalado en cada lado. Las dos mitades se documentan juntas en esta página.
:::

### Descripción {#description}

Algunos clientes utilizan Skills Workflow ellos mismos. Cuando es así, el equipo de marketing del cliente y la agencia que entrega el trabajo están en el mismo producto, pero en entornos separados, cada uno con sus propios usuarios, datos y seguridad. Esa separación es precisamente el objetivo: ninguna de las partes quiere a la otra dentro de su tenant.

Esta integración une los dos sin fusionarlos. El cliente abre y sigue el trabajo en su propio entorno; la agencia lo planifica y lo entrega en el suyo; y el job, su etapa y la conversación que lo rodea se mantienen al mismo paso a ambos lados de la frontera.

Lo que sustituye es el correo de estado. Sin ella, el cliente pregunta cómo va algo, alguien de la agencia lo comprueba y responde, y el sistema del cliente guarda una copia desactualizada de la realidad. Con ella, el cliente ve en su propio entorno cómo se mueve la etapa y cómo aparece el comentario, en el momento en que ocurre, sin que la agencia tenga que decírselo.

El puente es deliberadamente selectivo: solo cruza lo que la agencia marca como visible para el cliente, y solo para las etapas que la agencia ha decidido compartir.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

Cada lado instala su propio paquete: uno en el entorno de la agencia y otro en el del cliente. Los dos se llaman directamente a través de la web, y cada uno se autentica con un secreto compartido que el otro comprueba antes de aceptar nada.

El intercambio está **basado en eventos en ambos sentidos**: se ejecuta cuando cambia la etapa de un job o cuando se publica un comentario, no según una programación.

---

### Intercambio de Datos (Cliente → Agencia) {#data-exchange-client--agency}

Cuando la etapa de un job cambia en el entorno del cliente, se envía a la agencia, donde:

- se **crea el proyecto** si la agencia todavía no tiene uno para él;
- se **crea o se actualiza el job** dentro de ese proyecto;
- se le **asigna el miembro del equipo** adecuado.

Así es como el trabajo abierto por el cliente llega al entorno de la agencia listo para que alguien lo recoja.

---

### Intercambio de Datos (Agencia → Cliente) {#data-exchange-agency--client}

Cuando alguien de la agencia publica un comentario en un job, se envía al entorno del cliente, donde aparece como comentario en su copia del job; y, si el job también ha pasado a una etapa que la agencia ha decidido compartir, su job pasa también a esa etapa.

Solo cruzan los comentarios marcados como visibles para el cliente, y solo las etapas incluidas en la configuración de la agencia. La discusión interna y las etapas internas siguen siendo internas.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Las direcciones de ambos entornos** y un secreto compartido acordado entre ellos.
- **La lista de etapas** del lado de la agencia que se pueden compartir con el cliente.
- **Registros de cliente, empresa y producto correspondientes** en el lado de la agencia para el trabajo que envía el cliente; consulte *A Tener en Cuenta*.

---

### Supervisión y Gestión de Errores {#monitoring-and-error-handling}

Si llega trabajo del cliente para una empresa o un registro de cliente que el entorno de la agencia no reconoce, la integración no hace suposiciones. Se detiene y envía una alerta por correo electrónico, de modo que se pueda añadir la correspondencia que falta y volver a enviar el trabajo, sin que se cree un proyecto en el cliente equivocado.

---

### A Tener en Cuenta {#good-to-know}

- **El cliente y la empresa tienen que tener primero su correspondencia en el lado de la agencia.** Es el motivo más habitual por el que el trabajo no llega.
- **Nada cruza por defecto.** Un comentario solo se comparte si está marcado como visible para el cliente, y un cambio de etapa solo se comparte si esa etapa está en la lista acordada.
- **Cada lado mantiene su propia seguridad.** Los usuarios de un entorno nunca obtienen acceso al otro; solo se intercambian los registros concretos indicados arriba.
- Cada entorno se puede actualizar, configurar y administrar de forma independiente: el puente solo depende de que los dos estén de acuerdo en el secreto compartido y en la lista de etapas.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

**Lado de la agencia** (`[Client and Agencies (Agency)] [Integrations] ...`):

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| CA-Agency-HandleActivity | Automatización | 2 | Activa | Endpoint de recepción: acepta una actualización de job o de proyecto enviada desde el tenant del cliente y la aplica |
| CA-Agency-JobUpdated | Automatización | 1 | Activa | Lado emisor: envía al tenant del cliente una actualización de comentario o de etapa visible para el cliente cuando se crea un Post |
| CA-Agency-Post-Created | Webhook | 1 | Activo | Dispara `CA-Agency-JobUpdated` cada vez que se crea un Post |
| CA-Agency-Integration | Parámetro de Sistema | 1 | Activo | Contiene el secreto compartido de la integración, los datos de conexión del tenant del cliente y las etapas que se envían al cliente |
| CA-Agency-Project-Get | Consulta | 2 | Activa | Resuelve qué hacer con una actualización de proyecto entrante: existe / crear / empresa o cliente no encontrado |
| CA-Agency-Job-Get | Consulta | 2 | Activa | Resuelve qué hacer con una actualización de job entrante |
| CA-Agency-JobDetails-Get | Consulta | 1 | Activa | Construye los datos de salida que describen un job o un post para el tenant del cliente |
| CA-Agency-ProjectAssignment-Get | Consulta | 2 | Activa | Busca el usuario o el equipo que hay que asignar a un job recién creado |

**Lado del cliente** (`[Client and Agencies (Client)] [Integrations] ...`):

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| CA-Client-Job-StageUpdated | Automatización | 3 | Activa | Lado emisor: envía los datos de un job al tenant de la agencia cuando cambia su etapa |
| CA-Client-Job-StageUpdated | Webhook | 2 | Activo | Dispara la automatización anterior en `StageUpdated` para un Deliverable |
| CA-Client-ReceivedActivity | Automatización | 1 | Activa | Endpoint de recepción: acepta una actualización de actividad o de etapa enviada desde el tenant de la agencia y la aplica |
| CA-Client-Integration | Parámetro de Sistema | 1 | Activo | Contiene los datos de conexión del tenant de la agencia, el id del webhook receptor y el secreto compartido de la integración |
| CA-Client-Job-Get | Consulta | 2 | Activa | Construye los datos de salida que describen un job para el tenant de la agencia |
| CA-Client-JobUpdateFromRequest-Get | Consulta | 2 | Activa | Resuelve una actualización entrante de la agencia con el job y el workflow propios del cliente |

Origen: `[Client and Agencies (Agency)] [Integrations] CA-Agency-HandleActivity v2 (Automation) {Active}.json`, `[Client and Agencies (Agency)] [Integrations] CA-Agency-JobUpdated v1 (Automation) {Active}.json`, `[Client and Agencies (Agency)] [Integrations] CA-Agency-Post-Created v1 (Webhook) {Active}.json`, `[Client and Agencies (Agency)] [Integrations] CA-Agency-Integration v1 (System Parameter) {Active}.json`, `[Client and Agencies (Agency)] [Integrations] CA-Agency-Project-Get v2 (Query) {Active}.json`, `[Client and Agencies (Agency)] [Integrations] CA-Agency-Job-Get v2 (Query) {Active}.json`, `[Client and Agencies (Agency)] [Integrations] CA-Agency-JobDetails-Get v1 (Query) {Active}.json`, `[Client and Agencies (Agency)] [Integrations] CA-Agency-ProjectAssignment-Get v2 (Query) {Active}.json`, `[Client and Agencies (Client)] [Integrations] CA-Client-Job-StageUpdated v3 (Automation) {Active}.json`, `[Client and Agencies (Client)] [Integrations] CA-Client-Job-StageUpdated v2 (Webhook) {Active}.json`, `[Client and Agencies (Client)] [Integrations] CA-Client-ReceivedActivity v1 (Automation) {Active}.json`, `[Client and Agencies (Client)] [Integrations] CA-Client-Integration v1 (System Parameter) {Active}.json`, `[Client and Agencies (Client)] [Integrations] CA-Client-Job-Get v2 (Query) {Active}.json`, `[Client and Agencies (Client)] [Integrations] CA-Client-JobUpdateFromRequest-Get v1 (Query) {Active} - Query.json`.

#### Cómo Funciona {#how-it-works}

**Cliente → Agencia:**
1. En el tenant del cliente, el webhook de `CA-Client-Job-StageUpdated` se dispara en `StageUpdated` para un `Deliverable`.
2. La automatización lee la clave de configuración `ca-client-integration`, busca el job mediante `CA-Client-Job-Get` y, si lo encuentra, construye la URL de destino a partir del campo de tenant del propio job: `https://apiv2-{job.tenant}.skillsworkflow.com/api/integration-workflows/{Config.webhook}/execute`.
3. Envía con `POST` los datos del job, codificados en Base64, a esa URL con la cabecera `x-integrationsecret: {Config.integrationSecret}`, y llegan a `CA-Agency-HandleActivity` en el tenant de la agencia.
4. `CA-Agency-HandleActivity` valida la cabecera `x-integrationsecret` con su propia clave de configuración `ca-agency-integration`; si no coincide, termina sin procesar nada.
5. Decodifica de Base64 el cuerpo de la solicitud y ejecuta `CA-Agency-Project-Get`, que devuelve una `action`: `EXISTS` (el job ya tiene su proyecto: pasa directamente a la creación o actualización del job), `CREATE` (primero hay que crear el proyecto) o `COMPANYNOTFOUND` / `CLIENTNOTFOUND` (la empresa o el cliente entrante no se reconoce en el tenant de la agencia).
6. Con `COMPANYNOTFOUND` / `CLIENTNOTFOUND`, se envía una alerta por correo electrónico ("BB Error - ...") al equipo de integraciones de Skills Workflow y el procesamiento se detiene.
7. En caso contrario, se crea el proyecto si hace falta, después se crea o se actualiza el job (subflujo `CreateJob`, que usa `CA-Agency-Job-Get`) y `AddJobAssignment` asigna el usuario o el equipo adecuado mediante `CA-Agency-ProjectAssignment-Get` y `POST /api/posts`.

**Agencia → Cliente:**
1. En el tenant de la agencia, `CA-Agency-Post-Created` se dispara con cada `Post` creado.
2. `CA-Agency-JobUpdated` solo continúa para los posts del tipo de documento correcto y después llama a `CA-Agency-JobDetails-Get` con el id del post o del evento y la lista de "valid stages" de la clave de configuración `ca-agency-integration`.
3. Si la consulta indica que el job o el post subyacente está `found`, los datos resultantes se envían con `POST` al endpoint de webhook propio del tenant del cliente (`https://apiv2-{Config.client.tenant}.skillsworkflow.com/api/integration-workflows/{Config.client.automationId}/execute`), autenticados con una cabecera `x-api-auth`, y llegan a `CA-Client-ReceivedActivity` en el tenant del cliente.
4. `CA-Client-ReceivedActivity` ejecuta `CA-Client-JobUpdateFromRequest-Get` con los datos entrantes. Si el estado es `found` (se aplica una transición de etapa), crea un comentario visible para el cliente **y** cambia la etapa del Deliverable en una sola llamada (`POST /api/v3/posts`, `isVisibleToClient: true`, con una acción `transition`). Si el estado es `found Job` (el job coincide, pero no se aplica ninguna transición válida), publica solo el comentario, sin cambiar la etapa. En caso contrario, termina sin crear nada.

#### Puntos de Contacto con el Sistema Externo {#external-system-contact-points}

- Agencia → tenant del cliente: `POST https://apiv2-{client.tenant}.skillsworkflow.com/api/integration-workflows/{client.automationId}/execute`, cabecera `x-api-auth`, con llegada a `CA-Client-ReceivedActivity`.
- Cliente → tenant de la agencia: `POST https://apiv2-{job.tenant}.skillsworkflow.com/api/integration-workflows/{webhook}/execute`, cabecera `x-integrationsecret`, con llegada a `CA-Agency-HandleActivity`.
- API y analíticas propias de Skills Workflow en cada lado: consultas con nombre `CA-Agency-Project-Get`, `CA-Agency-Job-Get`, `CA-Agency-JobDetails-Get`, `CA-Agency-ProjectAssignment-Get`, `CA-Client-Job-Get`, `CA-Client-JobUpdateFromRequest-Get`; `POST /api/v3/posts`, `POST /api/posts`.

#### Configuración {#configuration}

- Lado de la agencia, clave de configuración **`ca-agency-integration`**: `integrationSecret` (valida las llamadas entrantes del cliente), `client` (el nombre del tenant del cliente y el id de su automatización, usados en las llamadas de salida, `x-api-auth`) y `stages` (las etapas de workflow del lado de la agencia que se pueden enviar al cliente).
- Lado del cliente, clave de configuración **`ca-client-integration`**: `agency` (contexto del lado de la agencia), `webhook` (el id de la automatización de la agencia a la que hay que llamar) e `integrationSecret`.
- Los valores de ambas no forman parte de la exportación.

#### Preguntas Abiertas {#open-questions}

- En ninguna parte de la exportación se indica qué significa "BB" en el asunto del correo de error del lado de la agencia.
- El conjunto exacto de campos de los datos de job y de proyecto intercambiados entre los tenants depende del SQL completo de `CA-Agency-JobDetails-Get`, `CA-Agency-Project-Get`, `CA-Agency-Job-Get` y `CA-Client-Job-Get`, que aquí no se ha explorado por completo.
