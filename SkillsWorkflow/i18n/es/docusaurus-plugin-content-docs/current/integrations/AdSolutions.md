---
id: adsolutions
title: 'AdSolutions'
description: "Integración con AdIntegra, la plataforma de AdSolutions: los datos maestros entran en Skills Workflow y los proyectos y jobs salen como campañas y piezas."
sidebar_label: AdSolutions
---

:::info No es lo mismo que "AdnNet"
A pesar de que el nombre suena parecido, esta integración no tiene relación con la integración [AdnNet](adnet) ya documentada en este sitio: las dos se conectan a sistemas externos distintos (esta a "AdIntegra", un servicio web SOAP/ASMX, según el prefijo `AdIntegraSkillsWS-` y el endpoint `AdIntegraSkills.asmx` de todos los componentes exportados).
:::

### Descripción {#description}

AdIntegra (la plataforma de AdSolutions) es el back office de gestión de publicidad y medios de la agencia: donde se registran las campañas y las piezas individuales que las componen para la planificación de medios y la facturación. Skills Workflow es donde ese trabajo se encarga mediante briefing, se produce y se sigue.

La integración se ocupa de dos tareas:

- **Traer los datos maestros**: los clientes, productos de facturación, proveedores y servicios que ya existen en AdIntegra se crean y se mantienen actualizados en Skills Workflow, de modo que los briefings se abren sobre los mismos registros que usan medios y finanzas.
- **Enviar la operación**: en cuanto un proyecto o un job es real (ha salido de borrador), se registra en AdIntegra como campaña o como pieza publicitaria, y la referencia que asigna AdIntegra se escribe de vuelta en el registro de Skills Workflow.

La idea es que un job solo tenga que describirse una vez. El productor hace el briefing en Skills Workflow; medios y finanzas lo encuentran ya esperando en AdIntegra, bajo el cliente y la campaña correctos, con una referencia compartida que ambas partes pueden citar.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El intercambio se realiza a través del servicio web de AdIntegra, con un usuario y una contraseña configurados por la agencia. Skills Workflow se autentica para obtener un token y después llama directamente a AdIntegra. No se necesitan archivos ni ninguna aplicación instalada localmente.

Funciona en dos modos:

- **El envío de salida está basado en eventos**: se dispara en el momento en que un proyecto o un job sale de la etapa de borrador.
- **La actualización de entrada de los datos maestros es una extracción por lotes**, ejecutada por empresa y por intervalo de fechas.

:::caution La actualización de los datos maestros no tiene actualmente una programación activa
Tal como se exportó, la automatización que dirige la actualización periódica de clientes, proveedores y servicios tiene su programación desactivada, por lo que esa mitad no se ejecuta por sí sola. El envío de salida de jobs y proyectos no se ve afectado y sigue activo. Consulte la Referencia Técnica para más detalle.
:::

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

Extraídos de AdIntegra, por empresa:

- **Clientes**: se crean como clientes de facturación y clientes comerciales, con el enlace a la empresa a la que pertenecen.
- **Productos de facturación**: se crean como productos de facturación y productos comerciales.
- **Proveedores**.
- **Servicios**.

---

### Intercambio de Datos (Desde Skills Workflow) {#data-exchange-from-skills-workflow}

| Enviado a AdIntegra | Cuándo |
| --- | --- |
| **Proyectos → Campanhas** (campañas) | El proyecto sale de la etapa *Rascunho* (borrador) |
| **Jobs → Peças** (piezas publicitarias) | El job sale de la etapa *Rascunho* (borrador) |

En ambos casos, la referencia que devuelve AdIntegra se guarda en el registro de Skills Workflow, de modo que a partir de entonces los dos sistemas comparten el mismo identificador.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Una dirección del servicio web de AdIntegra**, además de un usuario y una contraseña dedicados para Skills Workflow.
- **Los departamentos incluidos en el alcance** de la integración y el nombre de la etapa que significa que un cliente está confirmado; ambos se guardan en los parámetros de sistema de la integración.
- **Una etapa *Rascunho* (borrador)** en los tipos de documento Project y Job, ya que salir de ella es lo que dispara el envío.

---

### A Tener en Cuenta {#good-to-know}

- **No se envía nada mientras un proyecto o un job sigue en borrador.** Es deliberado: mantiene los briefings a medio escribir fuera del sistema de medios.
- **Los registros se emparejan por su referencia de AdIntegra**, almacenada en el registro de Skills Workflow.
- Los datos maestros entran y los documentos operativos salen: los dos sentidos son independientes y uno puede estar funcionando mientras el otro no.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| AdIntegraSkillsWS-ScheduleTask | Automatización | 2 (la más alta de 2 versiones, ambas exportadas) | **Sin disparador activo** | Pondría en cola la actualización de Clients/Suppliers/Services; las dos versiones exportadas tienen el programador desactivado |
| AdIntegraSkillsWS-Authenticate | Automatización | 1 | Activa | Auxiliar compartido: obtiene un token de la API de AdIntegra |
| AdIntegraSkillsWS-BillingClients | Automatización | 2 (la más alta de 2 versiones, ambas exportadas) | Activa | Extrae los clientes de AdIntegra para un intervalo de fechas |
| AdIntegraSkillsWS-BillingProducts | Automatización | 1 | Activa | Extrae los productos de facturación de AdIntegra |
| AdIntegraSkillsWS-Services | Automatización | 1 | Activa | Extrae los servicios de AdIntegra |
| AdIntegraSkillsWS-Suppliers | Automatización | 2 | Activa | Extrae los proveedores de AdIntegra |
| AdIntegraSkillsWS-Job-CreatePeca | Automatización | 5 (la más alta de 2 versiones, ambas exportadas) | Activa | Envía un job a AdIntegra como una "Peça" |
| AdIntegraSkillsWS-Job-Created | Webhook | 1 | Activo | Dispara `Job-CreatePeca` cuando un Deliverable sale de la etapa "Rascunho" |
| AdIntegraSkillsWS-Project-CreateCampanha | Automatización | 4 | Activa | Envía un proyecto a AdIntegra como una "Campanha" |
| AdIntegraSkillsWS-Project-Created | Webhook | 1 | Activo | Dispara `Project-CreateCampanha` cuando un Project sale de la etapa "Rascunho" |
| AdIntegraSkillsWS-Parameters | Parámetro de Sistema | 2 | Activo | Contiene el acceso a AdIntegra (`usuario`, `senha`), los departamentos incluidos en el alcance y el nombre de la etapa "client is clear" |
| AdIntegraSkillsWS-BillingClient-Get, -BillingProduct-Get, -Client-Get, -ClientesCompany-Filter, -CompaniesAndDates-Get, -Product-Get, -Service-Get, -Supplier-Get, -Job-Get, -Project-Get | Consulta | varias | Activa | Resuelven y construyen los datos que envían las automatizaciones anteriores |

Origen: archivos bajo `[AdSolutions] [Integrations] AdIntegraSkillsWS-...` en la exportación del Marketplace (26 archivos, 22 componentes distintos tras eliminar los duplicados de archivos adjuntos y del historial de versiones).

:::caution La sincronización periódica de datos maestros no tiene disparador activo
`AdIntegraSkillsWS-ScheduleTask` se exporta en dos versiones (v1 y v2) y **ambas tienen el programador con `isActive: false`**. Su función es poner en cola `AdIntegraSkillsWS-BillingClients`, `-Suppliers` y `-Services` (confirmado por la coincidencia de los ids de las automatizaciones de destino). Sin un programador activo que la llame, ninguna de esas tres extracciones de datos maestros se ejecuta actualmente por sí sola. Solo sigue activo el envío a AdIntegra de jobs y proyectos disparado por webhook.
:::

#### Cómo Funciona {#how-it-works}

**Datos maestros periódicos** (actualmente sin disparador; véase más arriba): `AdIntegraSkillsWS-ScheduleTask` se autenticaría (`AdIntegraSkillsWS-Authenticate`, `POST {host}/AdIntegraSkills.asmx/TOKEN`) y después, para cada empresa e intervalo de fechas de `AdIntegraSkillsWS-CompaniesAndDates-Get`, pondría en cola `AdIntegraSkillsWS-BillingClients`, `-Suppliers` y `-Services` como trabajo en segundo plano. Cada una de ellas consulta el endpoint correspondiente de AdIntegra (`POST {host}/AdIntegraSkills.asmx/CLIENTES` / `FORNECEDORES` / `PRODUTOS`), analiza la respuesta XML, resuelve cada registro en Skills Workflow (`AdIntegraSkillsWS-BillingClient-Get`, etc.) y lo crea o lo actualiza. `AdIntegraSkillsWS-BillingProducts` sigue el mismo patrón, pero en esta exportación no está conectada al programador en absoluto.

**Envío de jobs y proyectos** (activo, disparado por webhook): cuando un Deliverable o un Project sale de "Rascunho", el webhook correspondiente dispara `Job-CreatePeca` o `Project-CreateCampanha` (confirmado por la coincidencia de los ids de automatización). Cada una se autentica, ejecuta su propia consulta `-Get` (`AdIntegraSkillsWS-Job-Get` / `-Project-Get`) para construir los datos de AdIntegra, los envía (`POST {host}/AdIntegraSkills.asmx/PECAS` / `CAMPANHAS`) y escribe de vuelta la referencia externa devuelta (`PUT /api/v3/documentUserFieldValues` para los jobs, `PATCH /api/v3/project-companies/{id}` para los proyectos).

#### Puntos de Contacto con el Sistema Externo {#external-system-contact-points}

- Servicio SOAP/ASMX de AdIntegra (`{host}/AdIntegraSkills.asmx`, con el host pasado en cada solicitud y no fijo): `/TOKEN`, `/CLIENTES`, `/PRODUTOS`, `/FORNECEDORES`, `/PECAS`, `/CAMPANHAS`.
- API y analíticas propias de Skills Workflow: las consultas con nombre anteriores; `POST /api/v3/billing-clients`, `POST /api/v3/commercial-clients`, `POST /api/v3/commercial-client-companies`, `POST /api/v3/billing-products`, `POST /api/v3/commercial-products`, `POST /api/v3/commercial-product-companies`, `POST /api/v3/services`, `POST /api/v3/suppliers`, `PUT /api/v3/documentUserFieldValues`, `PATCH /api/v3/project-companies/{id}`.

#### Configuración {#configuration}

- Parámetro de Sistema **`AdIntegraSkillsWS-Parameters`**: `usuario`, `senha` (acceso a AdIntegra), `departamentos` (departamentos incluidos en el alcance), `etapaClienteClaro` (el nombre de la etapa que significa "client is clear/confirmed"). Los valores están ocultos en la exportación.

#### Preguntas Abiertas {#open-questions}

- A partir de la exportación no se puede determinar si es intencionado que la sincronización de datos maestros no tenga disparador (por ejemplo, porque se ejecuta manualmente o porque la ha sustituido otra cosa).
- `AdIntegraSkillsWS-ScheduleTask` no pone en cola `AdIntegraSkillsWS-BillingProducts` aunque se reactivara ese programador; no se puede determinar qué es lo que debería dispararla.
