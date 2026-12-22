---
id: 7log
title: '7Log'
description: "7Log es donde se registran y se siguen comercialmente las solicitudes de los clientes de la agencia."
sidebar_label: 7Log
---

### Descripción {#description}

7Log es donde se registran y se siguen comercialmente las solicitudes de los clientes de la agencia. Skills Workflow es donde se planifica, se dota de recursos y se entrega el trabajo en el que se convierten esas solicitudes. Esta integración conecta ambos sistemas, de modo que una solicitud aceptada en 7Log se convierte por sí sola en un proyecto activo en Skills Workflow y se mantiene alineada a medida que avanza.

Sin ella, alguien lee las solicitudes del día en 7Log y vuelve a crear cada una a mano: escribe de nuevo el cliente, la descripción, las fechas, el centro de coste y el responsable, y después tiene que acordarse de mover el proyecto cada vez que la solicitud cambia de fase. Es lento y se desajusta sin que nadie lo note: los dos sistemas acaban discrepando sobre qué jobs existen y en qué estado están.

Con ella, el equipo comercial sigue trabajando en 7Log, el equipo de entrega sigue trabajando en Skills Workflow y ninguno tiene que mantener la lista del otro.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El intercambio se realiza a través de la API web de 7Log. Skills Workflow se autentica con un usuario de API dedicado y después llama directamente a 7Log. No se necesitan archivos, servidores FTP ni ninguna aplicación instalada localmente.

La integración es **programada, no basada en eventos**. Cada 15 minutos pide a 7Log las solicitudes que han cambiado en la hora anterior y procesa cada una. La ventana solapada hace que una solicitud se recoja igualmente si una ejecución se retrasa o si falla una llamada concreta.

El intercambio es **unidireccional**: 7Log es la fuente de verdad de la solicitud y Skills Workflow la sigue. Cambiar un proyecto en Skills Workflow no escribe nada de vuelta en 7Log.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

**Solicitudes → Proyectos**

Cada solicitud de 7Log corresponde a un proyecto de Skills Workflow, emparejado por el número de solicitud. Se traslada la siguiente información:

| Recibido de 7Log | Se convierte en Skills Workflow en |
| --- | --- |
| Número de solicitud | Número de proyecto, la clave que enlaza los dos registros |
| Código de cliente | El cliente al que pertenece el proyecto |
| Descripción | Nombre del proyecto |
| Fecha de creación | Fecha de inicio del proyecto (la fecha de fin es por defecto 30 días después) |
| Marca | El producto del cliente |
| Tipo de intervención | Naturaleza del proyecto |
| Fase | Etapa del proyecto |
| Centro de coste | El campo **Centro_Custo** del proyecto |
| Creado por | Responsable del proyecto, que además queda asignado al proyecto |

**Qué hace cada fase**

La fase registrada en 7Log decide lo que ocurre, de modo que solo llegan a Skills Workflow las solicitudes que representan trabajo real:

| Fase en 7Log | Resultado |
| --- | --- |
| Registo, Faturação, Orçamentação | Se crea el proyecto, si todavía no existe |
| Concluído | Se ignora: una solicitud que ya está terminada no abre un proyecto |
| Cualquier otra fase | Se ignora |

Una vez que existe un proyecto, un cambio de fase posterior en 7Log mueve el proyecto a la etapa correspondiente en Skills Workflow. Si el proyecto ya está en esa etapa, no ocurre nada, de modo que una solicitud que genera varias actualizaciones no produce una serie de transiciones duplicadas.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Una dirección de la API de 7Log y un usuario de API dedicado** con el que Skills Workflow se autentique.
- **Clientes registrados en Skills Workflow, con su código de cliente de 7Log.** Este es el enlace entre los dos sistemas; consulte *A Tener en Cuenta* más abajo.
- **Naturalezas de proyecto** en Skills Workflow que coincidan con los tipos de intervención usados en 7Log.
- **Etapas de workflow** en el tipo de documento Project que coincidan con las fases de 7Log, con transiciones válidas entre ellas.
- **Una dirección de correo electrónico de notificación** para recibir las alertas de la integración.

---

### Supervisión y Gestión de Errores {#monitoring-and-error-handling}

La integración no hace suposiciones cuando algo no encaja. Omite la solicitud y lo comunica, de modo que la carencia es visible y se puede corregir, y no queda mal en silencio. Se envía un correo electrónico cuando:

- el tipo de intervención de la solicitud no coincide con ninguna naturaleza de proyecto en Skills Workflow;
- no se ha podido crear el proyecto;
- la solicitud ha pasado a una fase para la que Skills Workflow no tiene ninguna transición disponible.

Un problema con una solicitud no detiene la ejecución: las solicitudes restantes se procesan igualmente y la omitida se recoge en una ejecución posterior, una vez que exista la correspondencia que faltaba.

---

### A Tener en Cuenta {#good-to-know}

- **El cliente tiene que existir primero en Skills Workflow.** Una solicitud de un cliente que no está registrado, o que está registrado sin su código de cliente de 7Log, se omite. Es el motivo más habitual por el que una solicitud no aparece y conviene comprobarlo antes de la puesta en marcha.
- **Solo se consulta la última hora, cada 15 minutos.** Una solicitud registrada en 7Log aparece en Skills Workflow en unos minutos, no al instante.
- **Las solicitudes terminadas nunca se importan.** Si una solicitud se registra y se completa en 7Log sin que se haya consultado entre medias, no se crea ningún proyecto para ella.
- **Los proyectos se emparejan por el número de solicitud**, que no debe editarse a mano.
- La integración es unidireccional: mover un proyecto en Skills Workflow no cambia la solicitud en 7Log.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| 7Logs-Scheduler | Automatización | 2 | Activa | Se ejecuta cada 15 minutos; pone en cola `7Logs-GetJobsByPeriod` para la última hora |
| 7Logs-GetJobsByPeriod | Automatización | 2 | Activa | Se autentica en 7Log, obtiene los jobs de un periodo y crea o actualiza el proyecto correspondiente de Skills Workflow |
| 7Logs-ProjectByNumber-Get | Consulta | 3 | Activa | Decide, para cada job, si hay que crear, actualizar o ignorar, o señalar que falta la correspondencia del cliente |
| 7Logs-TransitionByProjectAndName-Get | Consulta | 1 | Activa | Busca la transición de workflow necesaria para mover un proyecto a una etapa determinada |

Origen: `[7Log] [Integrations] 7Logs-Scheduler v2 (Automation) {Active}.json`, `[7Log] [Integrations] 7Logs-GetJobsByPeriod v2 (Automation) {Active}.json`, `[7Log] [Integrations] 7Logs-ProjectByNumber-Get v3 (Query) {Active}.json`, `[7Log] [Integrations] 7Logs-TransitionByProjectAndName-Get v1 (Query) {Active}.json`.

#### Cómo Funciona {#how-it-works}

1. **`7Logs-Scheduler`** se ejecuta cada 15 minutos. Calcula una ventana `Start`/`End` (desde hace una hora hasta ahora) y pone en cola `7Logs-GetJobsByPeriod` (el id de su propia automatización) como trabajo en segundo plano con esa ventana.
2. **`7Logs-GetJobsByPeriod`** se autentica en la API de 7Log (`POST {host}/Token`, concesión por contraseña, con el host leído de la clave de configuración `7log-api`) y obtiene los jobs modificados en la ventana (`POST {host}/API/Pedidos/GetJobs`, `tipoData: 1`).
3. Para cada job devuelto, llama a **`7Logs-ProjectByNumber-Get`** (`POST /api/v3/analytics/named-query/7Logs-ProjectByNumber-Get/execute`), que devuelve una `action`:
   - `Client`: el cliente de 7Log (`codEntidade`) no tiene correspondencia con un cliente de Skills Workflow (emparejado por `commercialClient.externalId`) → el job se omite.
   - `Exists`: el proyecto ya coincide con la etapa entrante → se omite.
   - `Ignore`: la etapa entrante no es una de las que Skills Workflow sigue (incluida `Concluído`) → se omite.
   - `Create`: todavía no existe ningún proyecto:
     - Si la consulta no ha podido resolver un `projectNatureId`, se envía un correo electrónico ("Project Nature '...' Not Found") y el job se omite.
     - En caso contrario, `POST /api/v3/projects` lo crea, `PUT /api/v3/documentUserFieldValues` establece el campo personalizado `Centro_Custo` y `POST /api/v3/posts` asigna el responsable del proyecto (id de tipo de asignación `f00eff4d-a086-4d9c-bd9a-ee4df79fd401`). Un `400/401/403/404` de la llamada de creación envía un correo electrónico ("Create Project '...' Error").
   - `Update`: existe un proyecto, pero su etapa es distinta:
     - **`7Logs-TransitionByProjectAndName-Get`** busca la transición hacia la etapa de destino. Si no hay ninguna disponible, se envía un correo electrónico ("Transition Not Available For Stage '...'"); en caso contrario, `POST /api/posts` aplica la transición.
4. Todos los correos de error u omisión se envían al equipo de integraciones de Skills Workflow, con el remitente "7Jobs | Skills Workflow". El programador notifica solo en caso de error, no cuando la ejecución termina bien.

Correspondencia de campos realizada dentro de `7Logs-ProjectByNumber-Get`: `numeroPedido` → número de proyecto, `codEntidade` → cliente (mediante `externalId`), `descricao` → nombre (sin comillas ni espacios de no separación), `dataCriacao` → fecha de inicio (la fecha de fin es por defecto +30 días), `marca` → `commercialClientProduct`, `tipoIntervencao` → `projectNature` (con `Faturação` asignada a la naturaleza llamada `Projeto`), `fase` → estado de workflow, `centroCustos` → `Centro_Custo`, `criadoPor`/`atualizadoPor` (correos electrónicos) → usuarios, recurriendo al usuario `internal process` si no se encuentran.

#### Puntos de Contacto con el Sistema Externo {#external-system-contact-points}

- API de 7Log (host leído de la clave de configuración `7log-api`):
  - `POST {host}/Token`: concesión por contraseña de OAuth2.
  - `POST {host}/API/Pedidos/GetJobs`: `{Start, End, tipoData: 1}`, con autenticación bearer.
- API y analíticas propias de Skills Workflow: `POST /api/v3/projects`, `PUT /api/v3/documentUserFieldValues`, `POST /api/v3/posts`, `POST /api/posts`, consultas con nombre `7Logs-ProjectByNumber-Get` y `7Logs-TransitionByProjectAndName-Get`.

#### Configuración {#configuration}

- Clave de configuración **`7log-api`**: contiene el host de la API de 7Log. En esta exportación las credenciales están escritas en el cuerpo de la automatización y no en la clave de configuración; consulte Preguntas Abiertas.
- Campo personalizado **`Centro_Custo`** en Project.
- Id de tipo de asignación `f00eff4d-a086-4d9c-bd9a-ee4df79fd401`: se usa para asignar el responsable del proyecto.

#### Preguntas Abiertas {#open-questions}

- La contraseña de la API de 7Log aparece en texto plano en el cuerpo de la automatización exportada y no en una clave de configuración. A partir de la exportación no se puede determinar si esto refleja el sistema en producción o es un artefacto de la exportación.
- El conjunto completo de reglas de naturaleza de proyecto y de correspondencia de clientes está dentro del SQL de `7Logs-ProjectByNumber-Get` y depende de los datos de las tablas propias de Skills Workflow. Solo con la exportación no se puede enumerar qué valores concretos de 7Log corresponden a qué registros.
