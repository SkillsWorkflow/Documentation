---
id: vbd
title: 'VBD'
description: "VBD es donde se abren comercialmente los jobs de la agencia: se registra un cliente, se numera un job y se le asocia una campaña."
sidebar_label: VBD
---

:::caution Dirección corregida a partir de la exportación del Marketplace
Esta página describía antes VBD como un endpoint de solo lectura que **Skills Workflow publica** para que un consumidor externo lea de él («Out»). Los componentes exportados (Module `SQL Server` en la exportación del Marketplace, todos con el nombre `VBD - ...`) muestran lo contrario: Skills Workflow **consulta periódicamente un endpoint externo de VBD** cada pocos minutos y crea clientes y proyectos a partir de lo que este devuelve («In»). Todas las automatizaciones exportadas leen de `{host}/vbd-skills/client-jobs?since=...&token=...` (una clave de configuración llamada `VBD-Integration`) y escriben en Skills Workflow mediante `/api/v3/commercial-clients`, `/api/v3/billing-clients` y `/api/v3/projects`, nunca al revés. La descripción anterior, «publica un endpoint protegido», no está respaldada por nada de esta exportación; se ha sustituido más abajo. Si también existe un servicio de publicación de VBD aparte y realmente de salida, no formaba parte de esta exportación.
:::

### Descripción {#description}

VBD es donde se abren comercialmente los jobs de la agencia: se registra un cliente, se numera un job y se le asocia una campaña. Skills Workflow es donde ese job se planifica, se dota de personal y se entrega después.

Esta integración elimina el paso de preparación intermedio. Nadie tiene que leer los jobs nuevos del día en VBD y crear a mano el cliente y el proyecto correspondientes: el cliente y el proyecto aparecen por sí solos, con el número de job, la campaña, la categoría, el responsable y el centro de coste que VBD ya tiene.

El beneficio es rapidez y fidelidad al mismo tiempo. El trabajo puede empezar casi inmediatamente después de abrirse comercialmente, y el proyecto lleva los datos de referencia propios de VBD y no una aproximación tecleada de nuevo, de modo que los dos sistemas coinciden desde el principio en qué job es cuál.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El intercambio se realiza a través del servicio web de VBD, usando una dirección y un token de acceso configurados por la agencia. Skills Workflow consulta VBD; VBD no necesita llamar a Skills Workflow, y no se requieren archivos ni ninguna aplicación instalada localmente.

La integración se ejecuta en un **ciclo corto** (comprueba si hay jobs nuevos cada pocos minutos), de modo que un job abierto en VBD aparece en Skills Workflow en cuestión de minutos y no de un día para otro.

El intercambio es **unidireccional**: VBD es la fuente de verdad del cliente y del job, y Skills Workflow lo sigue.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

Cada registro que devuelve VBD contiene tanto el cliente como el job, y ambos se crean si todavía no existen.

**Clientes**

| Recibido de VBD | Se convierte en Skills Workflow en |
| --- | --- |
| Identificación fiscal | El número fiscal del cliente |
| Razón social registrada | Billing client |
| Nombre comercial | Commercial client |
| Código de cliente | La referencia externa del cliente |

El commercial client, el billing client y el vínculo entre ellos y la empresa se crean juntos, de modo que el cliente llega listo para usarse y no a medio formar.

**Jobs → Proyectos**

| Recibido de VBD | Se convierte en Skills Workflow en |
| --- | --- |
| Número de job | Número del proyecto |
| Campaña | Nombre del proyecto |
| Fecha y hora de apertura | Inicio del proyecto |
| Categoría del job | La clasificación del proyecto |
| Responsable del job | El responsable del proyecto |
| Indicador de concurso | Se registra en el proyecto |

Una vez creado, el proyecto pasa automáticamente a su primera etapa disponible, de modo que llega listo para trabajar en él.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Una dirección del servicio de VBD y un token de acceso** con los que Skills Workflow pueda autenticarse.
- **Confirmación de qué clasificación de proyecto** corresponde a cada categoría de job de VBD.
- **Un workflow en el tipo de documento Project** con una transición de apertura válida, ya que los proyectos nuevos pasan automáticamente a su primera etapa.

---

### Conviene Saber {#good-to-know}

- **Los clientes y proyectos existentes se reutilizan, no se duplican.** La integración comprueba si cada uno ya existe antes de crear nada, de modo que el mismo job que aparece en consultas consecutivas no produce un segundo proyecto.
- **El cliente se crea a partir del job.** No hay un feed de clientes aparte: un cliente llega la primera vez que se abre un job para él.
- La integración es unidireccional: renombrar o reclasificar un proyecto en Skills Workflow no cambia el job en VBD.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| VBD - Clients and Projects | Automatización | 3 | Activa | Programador actual: consulta VBD cada 5 minutos y delega la creación en `VBD - Create Client` / `VBD - Create Project` |
| VBD - Create Client | Automatización | 3 | Activa | Crea (o reutiliza) el commercial/billing client de un registro de VBD |
| VBD - Create Project | Automatización | 3 | Activa | Crea el proyecto y lo mueve a su primera etapa disponible |
| VBD - Daily Clients and Project Creation | Automatización | 2 | Activa | Versión anterior y autónoma del mismo flujo: consulta cada 4 minutos y crea clientes/proyectos en línea, sin delegar |
| VBD-GetClient | Consulta | 4 | Activa | Comprueba si ya existe un commercial client para el registro entrante |
| VBD-GetProject | Consulta | 4 | Activa | Comprueba si ya existe un proyecto para el registro entrante |

Origen: `[SQL Server] [Integrations] VBD - Clients and Projects v3 (Automation) {Active}.json`, `[SQL Server] [Integrations] VBD - Create Client v3 (Automation) {Active}.json`, `[SQL Server] [Integrations] VBD - Create Project v3 (Automation) {Active}.json`, `[SQL Server] [Integrations] Daily Job Creation v2 (Automation) {Active}.json` (nombre del componente `VBD - Daily Clients and Project Creation`), `[SQL Server] [Integrations] Get Client v4 (Query) {Active}.json`, `[SQL Server] [Integrations] Get Project v4 (Query) {Active}.json`.

**Tanto la automatización monolítica v2 como la división v3 en programador + Create Client/Create Project están Activas a la vez**, cada una con su propia programación de pocos minutos, leyendo el mismo feed. Cada ruta comprueba si existe un cliente o un proyecto antes de crear uno, por lo que parece seguro frente a duplicados, pero ejecutar dos programadores solapados contra el mismo feed externo es redundante; consulte Preguntas Abiertas.

#### Cómo Funciona {#how-it-works}

1. Cada 4–5 minutos, el programador (`VBD - Daily Clients and Project Creation` o `VBD - Clients and Projects`) lee la clave de configuración `VBD-Integration` y llama a `GET {host}/vbd-skills/client-jobs?since=<yesterday>&token=<token>` en el sistema externo VBD.
2. Para cada registro devuelto (los campos incluyen `CNPJ_CLIENTE`, `RAZAO_SOCIAL`, `NM_FANTASIA`, `COD_CLIENTE`, `NR_JOB`, `DT_INCLUSAO`, `HORA_INCLUSAO`, `STATUS_JOB`, `CATEGORIA_JOB`, `CAMPANHA_JOB`, `RESPONSAVEL_JOB`, `CONCORRENCIA`: campos en portugués de Brasil para el id fiscal del cliente, la razón social, el nombre comercial, el código de cliente, el número de job, la fecha y hora de creación, el estado, la categoría, la campaña, el responsable y una marca de concurso):
   - `VBD-GetClient` comprueba si el cliente ya existe; si no, `VBD - Create Client` lo crea (`POST /api/v3/commercial-clients`, `POST /api/v3/billing-clients`, y después los vincula mediante `POST /api/v3/commercial-clients/{id}/billing-clients`).
   - `VBD-GetProject` comprueba si el proyecto ya existe; si no, `VBD - Create Project` lo crea (`POST /api/v3/projects`), busca su primera transición de workflow disponible (`GET /api/workflowStateTransitions?...`) y la aplica (`POST /api/posts`): el mismo patrón de «crear y después mover a la primera etapa» que se ve en las integraciones [7Log](./7log) y [Automations](./automations).
3. En la ruta v3, el programador pone en cola `VBD - Create Client` y `VBD - Create Project` como trabajo en segundo plano (espera de 30 segundos) y no los ejecuta en línea.

#### Puntos de Contacto con Sistemas Externos {#external-system-contact-points}

- Endpoint externo de VBD: `GET {host}/vbd-skills/client-jobs?since=&token=`, con el host y el token de la clave de configuración `VBD-Integration`.
- La API propia de Skills Workflow: `POST /api/v3/commercial-clients`, `POST /api/v3/billing-clients`, `POST /api/v3/commercial-clients/{id}/billing-clients`, `POST /api/v3/projects`, `GET /api/workflowStateTransitions`, `POST /api/posts`; consultas con nombre `VBD-GetClient`, `VBD-GetProject`.

#### Configuración {#configuration}

- Clave de configuración **`VBD-Integration`**: contiene `host` (el endpoint externo de VBD) y `token`. Los valores no forman parte de la exportación.

#### Preguntas Abiertas {#open-questions}

- Dos programadores (`VBD - Daily Clients and Project Creation` v2 y `VBD - Clients and Projects` v3, este último dividido en `Create Client`/`Create Project`) están ambos Activos y leen el mismo feed con cadencias solapadas; no es posible determinar si la v2 debía haberse retirado y simplemente no se desactivó, o si ambas se mantienen en ejecución de forma intencionada.
- A partir de esta exportación no es posible determinar si existe en algún lugar un servicio realmente de salida en el que «Skills Workflow publica un endpoint de VBD» (como describía antes esta página); nada en los archivos exportados hace eso.
