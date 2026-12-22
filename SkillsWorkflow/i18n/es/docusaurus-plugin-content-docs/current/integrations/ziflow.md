---
id: ziflow
title: 'ZiFlow'
description: "ZiFlow es la herramienta de revisión online donde se revisa y aprueba el trabajo creativo."
sidebar_label: ZiFlow
---

:::caution Alcance corregido a partir de la exportación del Marketplace
Esta página describía solo el webhook de entrada «la decisión sobre la prueba mueve la etapa del job». El paquete exportado (Module `Ziflow`, 21 componentes tras eliminar los adjuntos repetidos) es considerablemente mayor: incluye también un **workspace Create/Edit Proof** completo integrado en el registro del Job, un panel **My Pending Proofs** / **Proofing** para revisar pruebas desde Skills Workflow, y un conjunto de automatizaciones envoltorio de REST para crear pruebas, gestionar revisores y obtener enlaces de revisión de un solo uso. La descripción de la sincronización de etapas que aparece más abajo es correcta y no ha cambiado; «Contenido del Paquete» y una sección nueva más abajo reflejan ahora la exportación completa.
:::

### Descripción {#description}

ZiFlow es la herramienta de revisión online donde se revisa y aprueba el trabajo creativo. Esta integración cierra el círculo entre la revisión y el job: cuando una prueba avanza en ZiFlow, el entregable correspondiente avanza en Skills Workflow, automáticamente.

Sin ella, alguien tiene que vigilar ZiFlow y arrastrar manualmente los jobs por sus etapas, que es exactamente el tipo de doble contabilidad que hace que el estado de los jobs no sea fiable. Con ella, la etapa en la que está un job refleja lo que los revisores hicieron realmente.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

La integración se entrega como una **automatización del Marketplace**, no como un job programado. Está basada en eventos:

1. Un revisor actúa sobre una prueba en ZiFlow.
2. ZiFlow dispara un webhook hacia Skills Workflow.
3. La automatización vuelve a leer la prueba en la API de ZiFlow para confirmar qué ocurrió.
4. El entregable correspondiente pasa a la etapa que le corresponde.

Como está basada en eventos, la actualización es prácticamente inmediata: no hay que esperar a una ejecución nocturna.

---

### Qué Dispara un Cambio de Etapa {#what-triggers-a-stage-change}

| Evento en ZiFlow | Etapa aplicada en Skills Workflow |
| --- | --- |
| La prueba termina de procesarse y está lista para revisión | **Proofing** |
| Un revisor devuelve una decisión de *cambios requeridos* | **Changes Required** |

Cualquier otro evento de la prueba se ignora, de modo que la actividad no relacionada de ZiFlow no genera ruido en el historial del job.

La automatización también comprueba la etapa actual del entregable antes de actuar. Si el job ya está en la etapa de destino, no ocurre nada, de modo que una prueba que genera varios eventos no produce una serie de transiciones duplicadas.

---

### Cómo se Vinculan las Pruebas y los Entregables {#how-proofs-and-deliverables-are-linked}

El vínculo vive en el lado de ZiFlow. Cada prueba lleva un **grupo de propiedades personalizadas llamado "Skills Workflow"** que contiene una propiedad **DeliverableId**, con el identificador del entregable en Skills Workflow.

Esa propiedad es lo que usa la automatización para encontrar el job correcto. Una prueba creada sin ella no se puede emparejar, y el evento se ignora.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- Una cuenta de ZiFlow con acceso a la API, y un token de API. El token se almacena en Skills Workflow como clave de configuración y nunca se guarda en la propia automatización.
- Un webhook configurado en ZiFlow que apunte a la automatización de Skills Workflow.
- La propiedad personalizada **Skills Workflow → DeliverableId** configurada en las pruebas, para que las pruebas se puedan emparejar con los jobs.
- Confirmación de qué etapas del workflow de la agencia corresponden a *Proofing* y *Changes Required*.

---

### Contenido del Paquete {#package-contents}

El paquete del Marketplace es más que una sola automatización. Tal como se exportó, incluye:

| Nombre | Tipo | Función |
| --- | --- | --- |
| Ziflow - Enqueue - Update proof status | Automatización (v3) | El destino real del webhook al que llama ZiFlow; pone en cola la actualización de estado como trabajo en segundo plano |
| Ziflow - Execute - Update proof status | Automatización (v1) | Ejecuta la lógica de sincronización de etapas descrita más arriba |
| Ziflow - Create Proof | Automatización (v3) | Crea la jerarquía de carpetas de cliente/job en ZiFlow (si hace falta) y la propia prueba |
| Ziflow - Delete Proof | Automatización (v1) | Elimina una prueba |
| Ziflow - Add Reviewer to Stage / Delete Reviewer from Stage / Update Reviewer by Id | Automatización (v1) | Gestionan los revisores de una etapa de la prueba |
| Ziflow - Get One Time Url | Automatización (v2) | Genera un enlace de revisión de un solo uso para un revisor y lo añade a la etapa de revisión interna/externa |
| Ziflow - Get Proof by Proof Id / Get Proofs by document id | Automatización (v2 / v1) | Buscan la prueba o las pruebas para mostrarlas en Skills Workflow |
| Ziflow - Get workflow templates | Automatización (v1) | Lista las plantillas de workflow de ZiFlow, para el panel Create Proof |
| Ziflow - Job team mappings | Automatización (v1) | Resuelve qué equipo de Skills Workflow debe revisar una prueba determinada |
| GetClientJobZiflowFolder | Consulta (v2) | Resuelve los ids de las carpetas de ZiFlow existentes del cliente y del job para `Create Proof` |
| Create Proof | Workspace (v15) | Panel en el Job para iniciar una prueba nueva (elegir plantilla de workflow, revisores) |
| Edit Proof | Workspace (v4) | Panel para editar los datos de una prueba existente |
| My Pending Proofs | Workspace (v2) | Panel que lista las pruebas pendientes del usuario actual |
| Proofing Viewer | Workspace (v2) | Integra el visor de pruebas de ZiFlow directamente en Skills Workflow |
| Proofing | Workspace (v1 job / v12 job / v5 project) | Panel de lista de pruebas, mostrado en los registros de Job y de Project |
| Ziflow | System Parameter | Contiene el `token` de la API de ZiFlow, la `url` y los `expirationDays` de la URL de un solo uso |

Origen: archivos bajo `[Ziflow] [Integrations] ...` en la exportación del Marketplace, listados en la Referencia Técnica más abajo.

---

### Supervisión y Gestión de Errores {#monitoring-and-error-handling}

La automatización registra cada ejecución, incluida la última vez que se ejecutó y si se completó correctamente. Los fallos son visibles en el registro de la automatización dentro de Skills Workflow.

Como el flujo lo dispara ZiFlow, la plataforma no reintenta un evento que llega mientras Skills Workflow no está disponible: se aplica la política de reintentos de webhook del propio ZiFlow.

---

### Crear y Gestionar Pruebas desde Skills Workflow {#creating-and-managing-proofs-from-skills-workflow}

Más allá de la sincronización de etapas de entrada, este paquete permite iniciar y gestionar pruebas de ZiFlow sin salir de Skills Workflow:

- **Crear una prueba** (`Ziflow - Create Proof`): resuelve la carpeta de ZiFlow del job (y, si hace falta, la de su cliente) mediante `GetClientJobZiflowFolder`, creando antes cualquiera de las dos carpetas en ZiFlow si todavía no existe (`POST https://api.ziflow.io/v1/folders`, con el id de la carpeta escrito de vuelta mediante `PUT /api/v3/documentUserFieldValues`), y después crea la propia prueba en esa carpeta usando el token de ZiFlow de la clave de configuración `Ziflow`.
- **Revisores**: `Ziflow - Add Reviewer to Stage`, `Ziflow - Delete Reviewer from Stage` y `Ziflow - Update Reviewer by Id` son envoltorios ligeros de los endpoints `/v1/proofs/{id}/stages/{id}/reviewers` del propio ZiFlow. `Ziflow - Get One Time Url` además añade un revisor a las etapas de revisión interna y externa y devuelve un enlace de revisión de un solo uso, que caduca tras el número de días configurado.
- **Ver pruebas**: `Ziflow - Get Proof by Proof Id` y `Ziflow - Get Proofs by document id` dan soporte a los paneles `My Pending Proofs`, `Proofing` y `Proofing Viewer` que se muestran en los registros de Job/Project.
- **Plantillas de workflow y mapeo de equipos**: `Ziflow - Get workflow templates` lista las plantillas disponibles al iniciar una prueba; `Ziflow - Job team mappings` resuelve qué equipo de Skills Workflow debe asignarse para revisarla.

**Referencia cruzada:** la integración con [Box](cloud-storage/box) incluye `Box - Ziflow - Create temporary shared link`, que crea enlaces compartidos temporales de Box para archivos; se usan para llevar vistas previas de archivos a estas pruebas de ZiFlow.

Origen: `[Ziflow] [Integrations] Ziflow - Enqueue - Update proof status v3 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Execute - Update proof status v1 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Create Proof v3 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Delete Proof v1 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Add Reviewer to Stage v1 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Delete Reviewer from Stage v1 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Update Reviewer by Id v1 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Get One Time Url v2 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Get Proof by Proof Id v2 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Get Proofs by document id v1 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Get workflow templates v1 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Job team mappings v1 (Automation) {Active} - Automation.json`, `[Ziflow] [Integrations] GetClientJobZiflowFolder v2 (Query) {Active}.json`, `[Ziflow] [Integrations] Create Proof v15 (Workspace) {Active}.json`, `[Ziflow] [Integrations] Edit Proof v4 (Workspace) {Active} - Workspace.json`, `[Ziflow] [Integrations] My Pending Proofs v2 (Workspace) {Active}.json`, `[Ziflow] [Integrations] Proofing Viewer v2 (Workspace) {Active}.json`, `[Ziflow] [Integrations] Proofing v1 (Workspace) {Active} - Workspace.json`, `[Ziflow] [Integrations] Proofing v12 (Workspace) {Active}.json`, `[Ziflow] [Integrations] Proofing v5 (Workspace) {Active}.json`, `[Ziflow] [Integrations] Ziflow v1 (System Parameter) {Active}.json`.

#### Preguntas Abiertas {#open-questions}

- Dos exportaciones casi duplicadas de `Ziflow - Job team mappings` difieren solo en una `/` que falta en la plantilla de la URL de ZiFlow (`{{url}}{{proofId}}` frente a `{{url}}/{{proofId}}`); a partir de la exportación no es posible determinar cuál está realmente en uso.

---

### Conviene Saber {#good-to-know}

- Los nombres de las etapas son configurables. Si la agencia cambia el nombre de las etapas *Proofing* o *Changes Required*, hay que actualizar la automatización para que coincida.
- La integración es unidireccional: ZiFlow dirige Skills Workflow. Mover un job a mano en Skills Workflow no cambia la prueba en ZiFlow.
- Hoy solo se gestionan los dos eventos anteriores. Otras decisiones sobre la prueba (aprobada, aprobada con cambios) se pueden añadir ampliando la automatización.
