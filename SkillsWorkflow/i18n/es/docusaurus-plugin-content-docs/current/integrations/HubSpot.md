---
id: hubspot
title: 'HubSpot'
description: "HubSpot es donde vive el nuevo negocio de la agencia: el pipeline de negocios, las empresas, el valor y la fecha de cierre prevista."
sidebar_label: HubSpot
---

### Descripción {#description}

HubSpot es donde vive el nuevo negocio de la agencia: el pipeline de negocios (deals), las empresas que hay detrás de ellos, el valor y la fecha de cierre prevista. Skills Workflow es donde un negocio se convierte en trabajo real una vez que se concreta.

Esta integración traslada el negocio en el momento en que cambia, de modo que el equipo comercial nunca tiene que volver a crear en producción lo que ya construyó en el CRM.

El problema que resuelve es el propio traspaso. Tradicionalmente, se gana un negocio y alguien reenvía los datos para que se abra un proyecto, lo que supone un retraso, volver a escribirlo todo y un proyecto cuyo valor, fechas y datos del cliente son una instantánea de lo que había en el CRM en el momento del correo. Aquí el proyecto se crea a partir del negocio y lo sigue: cuando el valor, la etapa o la fecha de cierre del negocio cambian en HubSpot, el proyecto cambia también. El cliente se crea automáticamente si la agencia no ha trabajado antes con esa empresa.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El intercambio se realiza a través de la API de HubSpot, autenticada con un token de aplicación privada de HubSpot. No se necesitan archivos ni ninguna aplicación instalada localmente.

Está **basado en eventos**: HubSpot notifica a Skills Workflow cuando cambia un negocio y Skills Workflow vuelve a leer el negocio en HubSpot para obtener su estado actual antes de actuar.

La integración se limita a **un pipeline concreto de HubSpot**. Los negocios de cualquier otro pipeline se ignoran, por lo que el resto de la actividad del CRM no crea proyectos.

El intercambio es **unidireccional**: HubSpot es la fuente de verdad del negocio y Skills Workflow lo sigue.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

**Empresas → Clientes**

La primera vez que se ve un negocio de una empresa con la que la agencia no ha trabajado, esa empresa se crea como cliente, emparejada por su sitio web para reutilizar un cliente existente y no duplicarlo.

**Negocios → Proyectos**

| Recibido de HubSpot | Se convierte en Skills Workflow en |
| --- | --- |
| Nombre del negocio | Nombre del proyecto |
| Empresa asociada | El cliente al que pertenece el proyecto |
| Fecha de creación | Inicio del proyecto |
| Etapa del negocio | La etapa del proyecto |
| Importe | El valor del proyecto |
| Fecha de cierre prevista | La fecha acordada |
| Tipo de negocio y los campos personalizados propios del pipeline | Se registran en el proyecto |

La primera vez que se ve un negocio, el proyecto se crea y pasa a su etapa de apertura; en cada cambio posterior se actualiza el mismo proyecto y no se crea un segundo.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Un token de aplicación privada de HubSpot** con acceso a negocios, empresas y pipelines.
- **El pipeline** cuyos negocios deben convertirse en proyectos; la integración se limita deliberadamente a uno.
- **Webhooks configurados en HubSpot** para notificar a Skills Workflow cuando cambia un negocio.
- **Un acuerdo sobre cómo corresponden las etapas de los negocios** a las etapas de los proyectos.

---

### Supervisión y Gestión de Errores {#monitoring-and-error-handling}

Un negocio **sin ninguna empresa asociada** no se puede convertir en un proyecto, porque no hay cliente al que vincularlo. Cuando esto ocurre, la integración se detiene y envía una alerta por correo electrónico, sin crear un proyecto huérfano; la solución es asociar la empresa en HubSpot.

---

### A Tener en Cuenta {#good-to-know}

- **Solo se integra un pipeline.** Los negocios de otras partes de HubSpot se ignoran por diseño.
- **Los proyectos se emparejan con los negocios por el identificador del negocio de HubSpot**, de modo que un negocio solo produce un proyecto por muchas veces que cambie.
- **Los clientes se emparejan por el sitio web de la empresa.** Una empresa cuyo sitio web difiera del que figura en el registro del cliente existente creará un segundo cliente.
- La integración es unidireccional: cambiar el proyecto en Skills Workflow no actualiza el negocio en HubSpot.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| HubSpot-WebhookReceived | Automatización | 10 | Activa | Punto de entrada: lee el negocio de HubSpot modificado y decide entre crear cliente, crear proyecto o actualizar proyecto |
| HubSpot-CreateClient | Automatización | 3 | Activa | Crea el cliente comercial a partir de la empresa de HubSpot asociada al negocio |
| HubSpot-CreateProject | Automatización | 10 | Activa | Crea el proyecto de Skills Workflow a partir del negocio y le aplica la transición "Novo Projecto" (nuevo proyecto) |
| HubSpot-UpdateProject | Automatización | 9 | Activa | Actualiza los campos y la etapa de un proyecto existente a partir del negocio |
| HubSpot-ClientExists | Consulta | 6 | Activa | Comprueba si existe un cliente por sitio web |
| HubSpot-ProjectExists | Consulta | 6 | Activa | Comprueba si existe un proyecto por el id del negocio de HubSpot (campo personalizado `hubspotId`) |
| HubSpot-GetProjectDetails | Consulta | 9 | Activa | Resuelve los ids de empresa, cliente, etc., necesarios para crear un proyecto |
| HubSpot-GetProjectUpdateDetails | Consulta | 6 | Activa | Resuelve el proyecto existente y su etapa actual para una actualización |
| HubSpot-GetNovoProjectoTransition | Consulta | 9 | Activa | Busca la transición de workflow "new project" que se aplica en la creación |
| HubSpot-GetTransitionDetails | Consulta | 10 | Activa | Busca una transición de workflow; se usa durante la creación del proyecto |

Origen: `[HubSpot] [Integrations] Webhook Received v10 (Automation) {Active}.json`, `[HubSpot] [Integrations] Create Client v3 (Automation) {Active}.json`, `[HubSpot] [Integrations] Create Project v10 (Automation) {Active}.json`, `[HubSpot] [Integrations] Update Project v9 (Automation) {Active}.json`, `[HubSpot] [Integrations] Client Exists v6 (Query) {Active}.json`, `[HubSpot] [Integrations] Project Exists v6 (Query) {Active}.json`, `[HubSpot] [Integrations] Get Project Details v9 (Query) {Active}.json`, `[HubSpot] [Integrations] Get Project Update Details v6 (Query) {Active}.json`, `[HubSpot] [Integrations] Get Novo Projecto Transition v9 (Query) {Active}.json`, `[HubSpot] [Integrations] Get Transition Details v10 (Query) {Active}.json`.

#### Cómo Funciona {#how-it-works}

1. `HubSpot-WebhookReceived` recibe los datos de un webhook de HubSpot (un evento de cambio de propiedad) y, para el negocio modificado, llama a la API de HubSpot para obtenerlo (`GET /deals/v1/deal/{objectId}`).
2. Solo continúa si el `pipeline` del negocio es `{pipelineId}`: esta integración se limita a un pipeline concreto de HubSpot.
3. Si el negocio no tiene ninguna empresa de HubSpot asociada, se envía un correo electrónico ("... - Deal has no associated Companies") al equipo de integraciones de Skills Workflow y el procesamiento se detiene. En caso contrario, obtiene la lista de etapas del pipeline y la empresa asociada (`GET /crm/v3/pipelines/deals/{pipelineId}`, `GET /companies/v2/companies/{id}`).
4. `HubSpot-ClientExists` comprueba si existe un cliente por el sitio web de la empresa; si no existe ninguno, se pone en cola `HubSpot-CreateClient` como trabajo en segundo plano con los datos de la empresa (codificados en Base64).
5. El negocio se convierte en un objeto normalizado (id, nombre, empresa, fechas, pipeline/etapa, importe, tipo de negocio, campos personalizados como `temperatura`, `tipoDeCampanha`, `tipoDeProposta`, `produtos`) y después `HubSpot-ProjectExists` comprueba si existe un proyecto por el id del negocio. Según el resultado, se pone en cola `HubSpot-CreateProject` o `HubSpot-UpdateProject` como trabajo en segundo plano con el negocio convertido (codificado en Base64).
6. `HubSpot-CreateProject` construye el proyecto (con `HubSpot-GetProjectDetails`), lo crea (`POST /api/Projects`), busca y aplica la transición "new project" (`HubSpot-GetTransitionDetails`, `POST /api/posts`) y establece los campos personalizados (`PUT /api/v3/documentUserFieldValues`). `HubSpot-UpdateProject` sigue el mismo patrón sobre el proyecto existente (`HubSpot-GetProjectUpdateDetails`, equivalente a `PATCH /api/projects/{id}`, `HubSpot-GetNovoProjectoTransition`).

#### Puntos de Contacto con el Sistema Externo {#external-system-contact-points}

- API de HubSpot (`api.hubapi.com`): `GET /deals/v1/deal/{id}`, `GET /crm/v3/pipelines/deals/{pipelineId}`, `GET /companies/v2/companies/{id}`. Autenticada con un token bearer de Private App incluido directamente en la automatización (véase Configuración).
- API y analíticas propias de Skills Workflow: consultas con nombre `HubSpot-ClientExists`, `HubSpot-ProjectExists`, `HubSpot-GetProjectDetails`, `HubSpot-GetProjectUpdateDetails`, `HubSpot-GetNovoProjectoTransition`, `HubSpot-GetTransitionDetails`; `POST /api/v3/commercial-clients`, `POST /api/Projects`, `POST /api/posts`, `PUT /api/v3/documentUserFieldValues`.

#### Configuración {#configuration}

:::danger Credencial encontrada en la exportación
`HubSpot-WebhookReceived` llama a la API de HubSpot con un Private App Access Token `Bearer` escrito directamente en las cabeceras de la solicitud, y no con una clave de configuración. El valor no se reproduce aquí. Si esta exportación es auténtica, considere comprometido este token de HubSpot y sustitúyalo.
:::

- El id de pipeline `{pipelineId}` y campos personalizados específicos del cliente están escritos directamente en la automatización y no configurados: esta integración está hecha para un pipeline o un cliente concreto de HubSpot, no es de uso general.

#### Preguntas Abiertas {#open-questions}

- Lo que suscribe o envía este webhook en HubSpot (un workflow de HubSpot, una suscripción nativa de webhook) no forma parte de esta exportación; solo lo es la automatización receptora.
