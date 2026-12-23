---
id: transitions
title: Transiciones
description: "Una transición define un camino que lleva un documento de una etapa a otra dentro del mismo workflow."
sidebar_label: Transiciones
sidebar_position: 4
---

## ¿Qué es una transición? {#what-is-a-transition}

Una **transición** define un camino que lleva un documento de una [etapa](/docs/administration/workflows/stages) a otra dentro del mismo workflow. Por ejemplo, "Submit for Review" puede llevar un documento de *Draft* a *In Review*.

Las transiciones son el mecanismo central para controlar **cómo** y **cuándo** avanzan los documentos a lo largo de su ciclo de vida.

---

## Propiedades {#properties}

| Propiedad | Descripción |
|----------|-------------|
| **Name** | El nombre visible que se muestra a los usuarios (p. ej. "Approve", "Reject"). |
| **From Stage** | La etapa en la que debe estar el documento para ejecutar esta transición. |
| **To Stage** | La etapa a la que pasará el documento después de la ejecución. |
| **Order** | Orden de visualización en la interfaz cuando hay varias transiciones disponibles. |
| **Icon** | Un icono opcional que se muestra junto al botón de la transición. |
| **Is Default** | Si esta es la transición predeterminada (preseleccionada en la interfaz). |
| **Request Confirmation** | Si está activado, muestra un cuadro de diálogo de confirmación antes de ejecutar. |
| **Message Text** | Mensaje personalizado que se muestra en el cuadro de diálogo de confirmación. |
| **Comment Required** | El usuario debe introducir un comentario para ejecutar la transición. |
| **Hours Required** | El usuario debe registrar horas antes de ejecutar la transición. |
| **File Upload Required** | El usuario debe subir un archivo antes de ejecutar la transición. |
| **File Upload Folder** | La carpeta de destino de las subidas de archivos obligatorias. |
| **User Must Be In Team** | Solo los usuarios que están en el equipo del documento pueden ejecutar la transición. |
| **Must Send Notification** | Se envía una notificación cuando se ejecuta la transición. |

<figure>

![img-box-shadow-sm](/img/workflow-management/transition-settings.png)
<figcaption>Propiedades de la transición en Workflow Management. Message Text se muestra como Confirmation text y las opciones obligatorias, en Requirements.</figcaption>
</figure>

---

## Roles de la transición {#transition-roles}

Las transiciones se pueden **restringir por rol de seguridad**. Solo los usuarios que tienen uno de los roles permitidos pueden ejecutar la transición.

| Propiedad | Descripción |
|----------|-------------|
| **Role** | El rol de seguridad autorizado a ejecutar la transición. |
| **Check Limits** | Si está activado, el rol solo es válido dentro de un intervalo de valores. |
| **Start Value / End Value** | El intervalo de valores para las restricciones basadas en límites (p. ej. límites de importe de aprobación). |

<figure>

![img-box-shadow-sm](/img/workflow-management/transition-roles.png)
<figcaption>Roles de la transición en Workflow Management. Check value limits muestra los valores From y To.</figcaption>
</figure>

:::tip Ejemplo
Puede configurar una transición "Approve" que solo esté disponible para los usuarios con el rol "Manager", y una transición aparte "Approve (Senior)" para importes superiores a 50 000 € que requiera el rol "Director" con los valores de límite adecuados.
:::

---

## Motivos de la transición {#transition-motives}

Un **motivo** (motive) es una razón que el usuario debe seleccionar al ejecutar una transición. Los motivos se usan normalmente en los rechazos o las cancelaciones para recoger comentarios estructurados.

| Propiedad | Descripción |
|----------|-------------|
| **Description** | El texto del motivo que se muestra al usuario (p. ej. "Budget exceeded", "Client request"). |
| **Active** | Si este motivo está disponible actualmente para su selección. |

<figure>

![img-box-shadow-sm](/img/workflow-management/transition-motives.png)
<figcaption>Motivos de la transición en Workflow Management.</figcaption>
</figure>

---

## Acciones personalizadas de la transición {#transition-custom-actions}

Las **acciones personalizadas** son scripts o plugins que se ejecutan cuando se dispara una transición. Amplían el workflow con lógica de negocio personalizada más allá de los tipos de acción integrados.

---

## Consulta de validación {#validation-query}

Una transición puede tener una **consulta de validación** que comprueba si la transición puede continuar. La consulta recibe el ID del documento actual y debe devolver `1` si la transición se puede ejecutar.

Esto es útil para aplicar reglas de negocio que van más allá de las simples comprobaciones de rol y de etapa.

| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `CurrentDocumentId` | Uniqueidentifier | El ID del documento que intenta la transición. |

La consulta debe devolver `1` si es válida. Si no es válida, puede devolver un mensaje que explique por qué se bloqueó la transición.

:::note
Configure la consulta de validación en el campo **Validate Query Name** de la transición.
:::

---

## Acciones de la transición {#transition-actions}

Las **acciones** son operaciones automatizadas que se disparan cuando se ejecuta una transición. Cada acción tiene un **tipo** que determina lo que hace. Una transición puede tener varias acciones que se ejecutan en secuencia.

### Cómo usarlas {#how-to-use}

Al configurar una acción de transición:
1. Seleccione el **Action Type** en la lista siguiente
2. Algunas acciones requieren un valor de **Options** (normalmente el nombre de una consulta)
3. La acción se dispara automáticamente cuando se ejecuta la transición

<figure>

![img-box-shadow-sm](/img/workflow-management/transition-actions.png)
<figcaption>Una acción de transición en Workflow Management, con su campo de valor debajo del tipo de acción.</figcaption>
</figure>

Para editar transiciones en un diagrama, use [Workflow Management](/docs/administration/workflows/workflow-management).

### Acciones de origen de datos {#data-source-actions}

Estas acciones ejecutan una consulta y usan los resultados para realizar operaciones. Configúrelas estableciendo en el campo Options el nombre de su consulta.

#### Bloquear / desbloquear documentos {#block--unblock-documents}

Bloquea o desbloquea una lista de documentos devuelta por una consulta.

**Action Types:** `BlockDocuments`, `UnblockDocuments`

| Parámetro de la consulta | Tipo | Descripción |
|----------------|------|-------------|
| `CurrentDocumentId` | Uniqueidentifier | El ID del documento que ejecuta la transición. |

---

#### Cambiar la etapa de documentos {#change-documents-stage}

Cambia la etapa de los documentos devueltos por una consulta a una etapa de destino especificada.

**Action Types:** `ChangeDocumentsStage`

La consulta debe devolver estas columnas:

| Columna | Tipo | Descripción |
|--------|------|-------------|
| `DocumentTypeName` | String | El tipo de documento (p. ej. "Deliverable", "Project"). |
| `DocumentId` | Uniqueidentifier | El ID del documento que se va a actualizar. |
| `WorkflowStageId` | Uniqueidentifier | El ID de la etapa de destino. |

<details>
<summary>Ejemplo de SQL: cancelar los deliverables hijos cuando se cancela el padre</summary>

```sql
SELECT 'Deliverable' AS DocumentTypeName,
       sd.Oid AS DocumentId,
       ws.Oid AS WorkflowStageId
FROM   Deliverable d
       JOIN WorkflowState dws ON dws.Oid = d.WorkflowState
       JOIN Deliverable sd ON sd.Parent = d.Oid
       JOIN WorkflowState sdws ON sdws.Oid = sd.WorkflowState
       JOIN Document doc ON doc.TypeName = 'Skill.Module.BusinessObjects.Deliverable'
       JOIN WorkflowState ws ON ws.Document = doc.Oid AND ws.Name = 'Cancelled'
WHERE  d.Oid = @CurrentDocumentId
       AND sdws.Name NOT IN ('Delivered', 'Completed', 'Cancelled')
```

</details>

---

#### Asignar equipo {#assign-team}

Asigna usuarios a equipos en el documento actual en función de los resultados de una consulta.

**Action Types:** `AssignTeam`, `AssignDepartmentTeam`, `AssignJobTypeTeam`, `AssignCreatedByTeam`, `AssignCommercialClientProjectManagerTeam`

| Parámetro de la consulta | Tipo | Obligatorio | Descripción |
|----------------|------|----------|-------------|
| `CurrentDocumentId` | Uniqueidentifier | Sí | El documento que ejecuta la transición. |
| `CurrentUserId` | Uniqueidentifier | No | El usuario que desencadena la transición. |

La consulta debe devolver:

| Columna | Tipo | Descripción |
|--------|------|-------------|
| `UserId` | Uniqueidentifier | El usuario que se va a asignar. |
| `TeamId` | Uniqueidentifier | El tipo de asignación (equipo) en el que se coloca al usuario. |

---

### Referencia de todos los tipos de acción {#all-action-types-reference}

A continuación figura la lista completa de los tipos de acción disponibles para las transiciones, organizada por categoría.

:::info Convenciones de Options
- Los valores múltiples se separan con **punto y coma** (`;`)
- Los nombres de etapas, de equipos y de consultas **distinguen entre mayúsculas y minúsculas**
- Un guion (—) en la columna Options significa que no se necesita ninguna configuración
:::

#### Cambios de etapa y de estado {#stage--status-changes}

| Action Type | Descripción | Options |
|-------------|-------------|---------|
| `ChangeDependentTaskStatusTo` | En un trabajo, mueve los trabajos que dependen de él a la etapa indicada en el valor (`Ready` si el valor está vacío), cuando su workflow tiene una transición a esa etapa. | `StageName`: nombre de la etapa de destino. El valor predeterminado es `Ready` si está vacío. |
| `ChangeChildTaskStage` | En un trabajo, mueve sus trabajos hijos no cancelados a la etapa en la que entra el trabajo, cuando su workflow tiene una transición a esa etapa. | — (usa la etapa de destino de la transición) |
| `ChangeJobsStage` | En un proyecto, pone sus trabajos no cancelados en la primera etapa indicada en el valor. En un presupuesto, hace lo mismo con los trabajos vinculados a sus líneas. | `ToStageName;StopStage1;StopStage2;...`: el primer valor es la etapa de destino. La acción se detiene en el primer trabajo que encuentra en una de las etapas restantes, y los trabajos siguientes no se cambian. **Obligatorio.** |
| `ChangeProjectStage` | En un trabajo o un presupuesto, mueve su proyecto a la etapa indicada en el valor. No se ejecuta cuando la misma transición tiene ChangeJobsStage. | `StageName`: etapa de destino del proyecto. |
| `ChangeProjectsStage` | En un contrato, mueve sus proyectos no cancelados a la etapa indicada en el valor. | `StageName`: la etapa de destino de los proyectos. |
| `ChangeEstimatesStage` | En un proyecto o un trabajo, mueve sus presupuestos no cancelados a la primera etapa indicada en el valor. | `ToStageName;StopStage1;StopStage2;...`: mismo patrón que ChangeJobsStage. |
| `ChangePurchaseOrderStage` | En un presupuesto, o en un trabajo vinculado a una línea de presupuesto, mueve las órdenes de compra relacionadas a la primera etapa indicada en el valor. | `ToStageName;StopStage1;StopStage2;...`: mismo patrón que ChangeJobsStage. El valor debe contener un punto y coma, también cuando solo tiene la etapa de destino (`ToStageName;`). |
| `ChangeBillStage` | En un presupuesto, o en un trabajo vinculado a una línea de presupuesto, mueve las facturas relacionadas a la primera etapa indicada en el valor. | `ToStageName;StopStage1;StopStage2;...`: mismo patrón que ChangeJobsStage. El valor debe contener un punto y coma, también cuando solo tiene la etapa de destino (`ToStageName;`). **Obligatorio.** |
| `UpdateParentStage` | En un trabajo, mueve su trabajo padre a la primera etapa indicada en el valor. Un trabajo sin trabajo padre mueve su proyecto, y un trabajo sin proyecto mueve su presupuesto vinculado. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: el primer valor es la etapa de destino. El padre no se cambia cuando está en una de las etapas restantes. **Obligatorio.** |
| `ChildrenStageIn` | En un trabajo, bloquea la transición cuando uno de sus trabajos hijos directos está en una etapa que no figura en el valor. No cambia nada. | `StageName1;StageName2;...`: nombres de las etapas permitidas. **Obligatorio.** |
| `SetChildrenStage` | En un trabajo o un presupuesto, pone sus trabajos hijos o presupuestos hijos en la primera etapa indicada en el valor, excepto los cancelados o los que están en una de las otras etapas indicadas. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: el primer valor es la etapa de destino. Los hijos que están en una de las etapas restantes no se cambian. **Obligatorio.** |
| `SetParentStage` | En un trabajo o un presupuesto, pone su trabajo padre o presupuesto padre en la primera etapa indicada en el valor, salvo que el padre esté cancelado o en una de las otras etapas indicadas. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: el primer valor es la etapa de destino. El padre no se cambia cuando está en una de las etapas restantes. |
| `ChangeDocumentsStage` | Ejecuta las consultas indicadas en el valor y mueve cada documento que devuelven a la etapa que la consulta indica para él. | `QueryName1;QueryName2;...`: nombres de consulta separados por punto y coma. Cada consulta debe devolver `DocumentTypeName`, `DocumentId`, `WorkflowStageId`. |
| `ChangeRelatedEstimateStage` | En un presupuesto o una orden de compra, ejecuta en los presupuestos relacionados la transición cuyo **Id en el otro sistema** es igual al valor. | `ExternalId`: el ExternalId de la transición de etapa con el que hay que coincidir. |
| `ChangeRelatedQuoteStatus` | En una orden de compra, marca las líneas correspondientes del presupuesto relacionado como aprobadas cuando el valor es `true`, y como no aprobadas en caso contrario. | `true` o `false`: `true` aprueba y `false` desaprueba los elementos de la cotización. |
| `ChangeEstimateExternalStatusTo` | En un presupuesto, o en un trabajo con presupuesto vinculado, pone en cola una solicitud para cambiar el estado del presupuesto en el sistema integrado al estado indicado en el valor. El presupuesto necesita un Id en el otro sistema. | `StatusValue`: el valor de estado externo que se establece. |
| `ChangeDeliverableExternalStatusTo` | En un trabajo que tiene un Id en el otro sistema, pone en cola una solicitud para cambiar el estado del trabajo en el sistema integrado al estado indicado en el valor. | `StatusValue`: el valor de estado externo que se establece. |
| `ChangeDeliverableOrEstimateExternalStatusTo` | Pone en cola una solicitud para cambiar el estado en el sistema integrado al estado indicado en el valor: para el presupuesto cuando el documento es un presupuesto o un trabajo con presupuesto vinculado, y para el trabajo en caso contrario. | `StatusValue`: el valor de estado externo que se establece. |

#### Equipo y asignación {#team--assignment}

| Action Type | Descripción | Options |
|-------------|-------------|---------|
| `Assign` | Sugiere asignar personas en la publicación que mueve el documento. | — |
| `RequiredAssign` | Bloquea la transición salvo que la publicación que mueve el documento asigne también al menos a una persona. | — |
| `AssignAdminResponsible` | En un gasto, asigna a los responsables administrativos activos de la persona que lo creó, en cada equipo indicado en el valor. | `TeamName1;TeamName2;...`: equipos en los que se asignan los responsables administrativos. |
| `UpdateProjectAssignments` | Alinea el equipo del proyecto con sus documentos: añade las personas asignadas en sus trabajos, presupuestos, órdenes de compra, facturas y notas de crédito, y quita las asignaciones no protegidas del proyecto que no están en ninguno de ellos. | — |
| `CopyTeamFromRequest` | En un proyecto creado a partir de una solicitud, copia al proyecto las personas asignadas en la solicitud, para cada equipo indicado en el valor. | `TeamName1;TeamName2;...`: nombres de los equipos que se copian. **Obligatorio.** |
| `CopyTeamFromParent` | En un trabajo o un presupuesto, copia las personas asignadas en su trabajo padre o presupuesto padre, para cada equipo indicado en el valor. | `TeamName1;TeamName2;...`: nombres de los equipos que se copian. **Obligatorio.** |
| `AssignTeamFromClientMarkets` | En una solicitud, asigna en los equipos indicados en el valor a los usuarios activos del cliente cuyo campo de usuario contiene uno de los mercados de la solicitud. El valor empieza por el nombre de columna de ese campo. | `ColumnName;TeamName1;TeamName2;...`: el primer valor es el nombre de la columna en la tabla de mercados del cliente; los restantes son nombres de equipos. **Obligatorio.** |
| `CopyFromTeamToTeam` | Copia las personas del documento del primer equipo indicado en el valor al segundo. | `FromTeam;ToTeam;RemoveFrom;RemoveTo`: los dos primeros son **obligatorios**; `RemoveFrom` / `RemoveTo` son booleanos opcionales (`true`/`false`). |
| `MoveFromTeamToTeam` | Mueve las personas del documento del primer equipo indicado en el valor al segundo: se añaden al segundo equipo y se quitan del primero. | `FromTeam;ToTeam`: ambos **obligatorios**. |
| `RemoveTeam` | Quita del documento a todas las personas asignadas en el equipo indicado en el valor. | `TeamName`: el equipo que se vacía. **Obligatorio.** |
| `CopyTeamToFinancialCreatedDocuments` | Solo funciona con Invoice o InvoiceJob en la misma transición: copia las personas del presupuesto del primer equipo indicado en el valor al segundo equipo en las facturas y notas de crédito de cliente que crean esas acciones. | `FromTeam;ToTeam`: se usa como complemento de Invoice/InvoiceJob. |
| `CopyTeamToCreatedPurchaseOrders` | Solo funciona con Buy en la misma transición: copia las personas del presupuesto del primer equipo indicado en el valor al segundo equipo en las órdenes de compra que crea Buy. | `FromTeam;ToTeam`: se usa como complemento de Buy. |
| `AssignTeamFromClientBrands` | En una solicitud, asigna en los equipos indicados en el valor a los usuarios activos del cliente cuyo campo de usuario contiene la marca de la solicitud. El valor empieza por el nombre de columna de ese campo. | `ColumnName;TeamName1;TeamName2;...`: mismo patrón que AssignTeamFromClientMarkets. **Obligatorio.** |
| `AssignTeam` | Asigna al documento las personas devueltas por las consultas indicadas en el valor. Cada fila indica un usuario y el equipo en el que se le coloca. | `QueryName1;QueryName2;...`: las consultas deben devolver `UserId`, `TeamId`. |
| `CopyFromTeamToTeamByQuery` | Asigna al equipo de destino los usuarios devueltos por una consulta. El valor es el nombre de la consulta, el equipo de origen y el equipo de destino. | `QueryName;FromTeam;ToTeam;RemoveFrom;RemoveTo`: QueryName y FromTeam son **obligatorios**; ToTeam, RemoveFrom (bool) y RemoveTo (bool) son opcionales. |
| `AssignDepartmentTeam` | Asigna al documento los usuarios y equipos devueltos por una consulta. El valor es el nombre de la consulta seguido de los nombres de equipo que se pasan a la consulta. | `QueryName;TeamName1;TeamName2;...`: consulta que devuelve `UserId`, `TeamId`, más nombres de equipos opcionales. |
| `AssignJobTypeTeam` | Funciona como AssignDepartmentTeam. La consulta indicada en el valor decide a quién se asigna. | `QueryName;TeamName1;TeamName2;...`: igual que AssignDepartmentTeam. |
| `AssignCreatedByTeam` | Funciona como AssignDepartmentTeam. La consulta indicada en el valor decide a quién se asigna. | `QueryName;TeamName1;TeamName2;...`: igual que AssignDepartmentTeam. |
| `AssignCommercialClientProjectManagerTeam` | Funciona como AssignDepartmentTeam. La consulta indicada en el valor decide a quién se asigna. | `QueryName;TeamName1;TeamName2;...`: igual que AssignDepartmentTeam. |

#### Bloquear y desbloquear {#block--unblock}

| Action Type | Descripción | Options |
|-------------|-------------|---------|
| `Block` | Bloquea el documento actual. El valor indica qué se bloquea: `document`, `team`, `workflow`, `comment`, `description`. Un valor vacío bloquea `document`. | `type1;type2;...`: lo que se bloquea: `document`, `team`, `workflow`, `comment`, `description`. El valor predeterminado es `document` si está vacío. |
| `Unblock` | Quita bloqueos del documento actual. El valor indica qué se desbloquea, con las mismas palabras que Block. Un valor vacío desbloquea `document`. | `type1;type2;...`: igual que Block. |
| `BlockChildren` | Bloquea los hijos del documento actual: los trabajos y presupuestos de un proyecto, los trabajos hijos directos de un trabajo, o los trabajos y presupuestos hijos de un presupuesto. El valor indica qué se bloquea: `document`, `team`, `workflow`, `description`. | `type1;type2;...`: lo que se bloquea: `document`, `team`, `workflow`, `description`. El valor predeterminado es `document` si está vacío. |
| `UnblockChildren` | Quita bloqueos de los mismos hijos que BlockChildren. El valor indica qué se desbloquea: `document`, `team`, `workflow`, `comment`, `description`. | `type1;type2;...`: igual que Block. |
| `BlockDocuments` | Bloquea los documentos devueltos por una consulta. El valor es el nombre de la consulta seguido de lo que se bloquea. | `QueryName;type1;type2;...`: el nombre de la consulta y después lo que se bloquea, con las mismas palabras que Block. Se requiere al menos una: el nombre de la consulta por sí solo no bloquea nada. La consulta debe devolver `DocumentId` y `DocumentTypeName`. |
| `UnblockDocuments` | Quita bloqueos de los documentos devueltos por una consulta. El valor es el nombre de la consulta seguido de lo que se desbloquea. | `QueryName;type1;type2;...`: igual que BlockDocuments. |

#### Presupuestos y finanzas {#estimates--financial}

| Action Type | Descripción | Options |
|-------------|-------------|---------|
| `Buy` | En un presupuesto, crea órdenes de compra a partir de las líneas de coste de proveedor que aún están por comprar. El valor opcional indica la etapa de orden de compra a la que se mueven antes las órdenes existentes de esas líneas. | `CancelWorkflowStageName`: nombre de la etapa para cancelar las órdenes de compra existentes antes de volver a comprar. Opcional. |
| `Invoice` | En un presupuesto, crea facturas de cliente a partir de sus líneas aprobadas y condiciones de facturación, y notas de crédito de cliente por los importes facturados de más. En una orden de compra, crea facturas de proveedor y notas de proveedor. | `FieldName`: opcional. Un campo adicional de las líneas del presupuesto. Las facturas se separan por su valor. |
| `InvoiceJob` | En un trabajo vinculado a una línea de presupuesto, o en un presupuesto, crea facturas de cliente a partir de las condiciones de facturación del presupuesto cuando el tipo de esas condiciones lo permite. | `CanInvoiceQueryName;InvoiceSeveral`: nombre de consulta opcional para validar; `InvoiceSeveral` es un booleano que permite varias facturas. |
| `Credit` | En una factura de cliente, crea una nota de crédito de cliente a partir de esa factura. La transición falla cuando el usuario no puede crear notas de crédito de cliente o la factura está cancelada. | — |
| `ApproveItems` | En un presupuesto, marca todas las líneas como aprobadas. En un gasto, pone todos los elementos de gasto como aprobados y mueve cada uno a su etapa aprobada cuando existe una transición. | — |
| `DisapproveItems` | En un gasto, pone todos los elementos de gasto como no aprobados y mueve cada uno a su etapa no aprobada cuando existe una transición. | — |
| `SynchronizeEstimateStageAndHistory` | En un trabajo, mueve el presupuesto no cancelado más reciente del trabajo a la etapa de presupuesto con el mismo nombre que la nueva etapa del trabajo. | — |
| `CreateEstimateVersion` | En un trabajo, crea una nueva versión del presupuesto vinculado al trabajo, cuando el trabajo tiene exactamente un presupuesto no cancelado y su empresa tiene una integración configurada. | — |
| `CloseProjectEstimates` | En un proyecto, mueve a la etapa cancelada los presupuestos del proyecto que siguen en una etapa de tipo New. | — |
| `EstimateMerge` | En un presupuesto con presupuesto padre, copia sus líneas al presupuesto padre, actualiza las líneas copiadas anteriormente y recalcula el padre. | `DeleteOnCancel;IgnoreStage1;...`: el primer elemento puede ser `DeleteOnCancel` (sin distinguir mayúsculas de minúsculas) o un nombre de etapa; los restantes son etapas que se ignoran. Opcional. |
| `EstimateUnmerge` | En un presupuesto con presupuesto padre, marca como no aprobadas las líneas del padre que se copiaron de él y recalcula los totales del padre. Las líneas se mantienen. | — |
| `CreateEstimatesFromRequest` | En un presupuesto, crea un presupuesto hijo en borrador por cada tipo de trabajo devuelto por una consulta, con una línea por cada detalle de la solicitud. El valor es el nombre de la consulta (`CreateEstimatesFromRequest` si está vacío) y, opcionalmente, una segunda consulta que define campos en los presupuestos nuevos. | `QueryName;UpdateValuesQueryName`: primero = nombre de la consulta (el valor predeterminado es `CreateEstimatesFromRequest`); segundo = consulta opcional para actualizar valores de campos. |
| `ExceedsBudget` | En un presupuesto, bloquea la transición cuando el coste total del presupuesto supera el presupuesto de su proyecto, o cuando la consulta indicada en el valor así lo indica. Los usuarios con el rol indicado en segundo lugar en el valor no quedan bloqueados. | `QueryName;RoleName`: consulta que devuelve un booleano + un mensaje de error; nombre de rol opcional para omitir el permiso. |
| `UpdateRealPlannedCost` | En una orden de compra con proyecto, crea o actualiza los registros de costes planificados del proyecto con el coste real de las líneas de coste de proveedor y de gasto del presupuesto vinculado. | — |

#### Tiempo planificado y cargas de trabajo {#planned-time--workloads}

| Action Type | Descripción | Options |
|-------------|-------------|---------|
| `CreatePlannedHoursFromEstimateItemDetails` | En un presupuesto con proyecto, añade las horas de las líneas del presupuesto a las horas contratadas y planificadas del proyecto, y al trabajo del presupuesto cuando lo tiene. | — |
| `DeletePlannedHoursFromEstimateItemDetails` | En un presupuesto, resta las horas de sus líneas de las horas contratadas de su proyecto y trabajo, y elimina las líneas de horas que quedan sin horas planificadas. | — |
| `CreatePlannedCostsFromEstimateItemDetails` | En un presupuesto con proyecto, crea o actualiza una línea de coste planificado en el proyecto por cada línea de coste de proveedor y cada línea de gasto del presupuesto. | — |
| `DeletePlannedCostsFromEstimateItemDetails` | En un presupuesto con proyecto, pone a cero el coste planificado de las líneas creadas a partir del presupuesto. Las líneas se mantienen. | — |
| `CreatePlannedDeliverables` | En un presupuesto con proyecto, crea un trabajo en borrador por cada línea aprobada cuyo servicio corresponde a un tipo de trabajo, y actualiza las horas contratadas del proyecto. El valor define el asunto del trabajo: `EstimateItemDescription` (por defecto) o `EstimateItemName`. | `JobSubjectAs`: controla el formato del asunto del trabajo. El valor predeterminado es `EstimateItemDescription` si está vacío. |
| `AddHoursToTimesheet` | En un presupuesto, trabajo, proyecto o cliente comercial, registra horas en la hoja de tiempo del usuario actual por el tiempo de trabajo transcurrido desde que el documento entró por última vez en la etapa indicada en el valor. El valor es obligatorio. | `FromWorkflowStateName`: el nombre de la etapa del workflow a partir de la cual se calculan las horas. **Obligatorio.** |
| `CreatePlannedHoursDeliverableFromEstimateItemDetails` | En un presupuesto con proyecto, crea o actualiza una línea por cada línea del presupuesto en las horas planificadas por entregable del proyecto, con las horas de la línea repartidas por mes. | — |
| `DeletePlannedHoursDeliverableFromEstimateItemDetails` | En un presupuesto, pone a cero las horas contratadas de sus líneas en las horas planificadas por entregable del proyecto, y elimina las líneas sin horas planificadas. | — |
| `DeleteDailyWorkloads` | Elimina todos los registros de workload diario del documento. | — |
| `CreateJobPlannedHoursFromEstimateItemDetails` | En un presupuesto, añade las horas de cada línea a las horas contratadas y planificadas de los trabajos creados a partir de esa línea. | — |
| `DeleteJobPlannedHoursFromEstimateItemDetails` | En un presupuesto, resta las horas de cada línea de las horas contratadas de los trabajos creados a partir de esa línea, y elimina las líneas de horas que quedan sin horas planificadas. | — |

#### Interacción con el usuario y ventanas emergentes {#user-interaction--popups}

| Action Type | Descripción | Options |
|-------------|-------------|---------|
| `RequestMotive` | Pide al usuario que elija un motivo en la publicación que mueve el documento. En un gasto, el motivo elegido se guarda también como motivo de no aprobación del gasto. | — |
| `RequestReference` | En un presupuesto, o en un trabajo con presupuesto, escribe la referencia enviada con el movimiento en las condiciones de facturación del presupuesto. La transición falla cuando no se envía ninguna referencia. | — |
| `RequestMotiveWithRequestedDate` | Pide al usuario un motivo y una fecha en la publicación que mueve el documento. En un trabajo, esa fecha pasa a ser la fecha solicitada y la fecha acordada del trabajo. | — |
| `RequestComment` | Sugiere añadir un comentario en la publicación que mueve el documento. | — |
| `RequestFlaggedAssignment` | Envía un correo electrónico con los archivos del documento a las personas con una asignación marcada en el equipo llamado Responsible. | — |
| `RemoveFlaggedAssignments` | Quita del documento las asignaciones marcadas del equipo llamado Responsible. La asignación del creador se mantiene cuando es la única que tiene en ese equipo. | — |
| `RequestClientUserFields` | Muestra una ventana emergente con los campos de usuario del documento, donde los obligatorios los define el cliente del documento. | `ColumnName1;ColumnName2;...`: (opcional) limita la ventana emergente a los campos indicados. Si está vacío, se muestran todos los campos. Este valor no hace obligatorio un campo: un campo es obligatorio cuando el cliente tiene un campo adicional de sí/no con el mismo nombre de columna establecido en sí. Vea [Campos adicionales en una transición](/docs/administration/workflows/workflow-management#additional-fields-on-a-transition). |
| `RequestUserFields` | Muestra una ventana emergente con los campos de usuario del documento. El movimiento se marca como **Required** solo cuando un campo de la ventana emergente es obligatorio; en caso contrario es **Suggested**. | `ColumnName1;ColumnName2;...`: (opcional) limita la ventana emergente a los campos indicados. Si está vacío, se muestran todos los campos. Este valor no hace obligatorio un campo: eso lo determina la opción **Required** del propio campo en Maintenance > Additional Information. Vea [Campos adicionales en una transición](/docs/administration/workflows/workflow-management#additional-fields-on-a-transition). |

#### Gestión de documentos y campos {#document--field-management}

| Action Type | Descripción | Options |
|-------------|-------------|---------|
| `CreateVersion` | En un trabajo, presupuesto o solicitud, guarda el documento como una versión y aumenta su número de versión. En un presupuesto, el valor `IncrementParent` versiona el presupuesto padre. | `IncrementParent`: si se establece en `IncrementParent` en presupuestos, versiona el presupuesto padre en su lugar. Opcional. |
| `FileUpload` | Sugiere adjuntar archivos en la publicación que mueve el documento. | — |
| `Request` | En un presupuesto con líneas de coste suministradas por otra empresa del grupo, crea o actualiza un presupuesto relacionado en borrador en esa empresa y bloquea esas líneas. En el presupuesto relacionado, escribe sus precios en el presupuesto original como costes. | — |
| `ActivateDocument` | Convierte un documento en borrador en un documento activo: lo valida y le asigna su número de documento cuando el tipo de documento está numerado. La transición falla cuando falla la validación. | — |
| `ResetUserFields` | Rellena los campos adicionales de tipo lookup del documento que están vacíos y tienen una regla de valor por defecto con el valor que da esa regla. | — |
| `ChangeClassification` | En un proyecto o un trabajo, define la clasificación con la indicada en el valor. | `ClassificationName`: el nombre de la clasificación de destino. **Obligatorio.** |
| `SyncApprovalStatus` | En un elemento de gasto, define su estado de aprobación según el tipo de la etapa en la que entra, y mueve el gasto al que pertenece a la etapa correspondiente cuando existe una transición. | — |
| `ChangeEndDateToCurrentDay` | En un trabajo, define la fecha acordada con la fecha y hora actuales. | — |
| `IncreaseVersionDigit` | Suma 1 a una parte de un número de versión como 1.0.0 guardado en un campo adicional del documento. El valor es la posición de la parte y el nombre de columna del campo. | `Digit;UserFieldColumnName`: `Digit` es la posición empezando en 1; `UserFieldColumnName` es el campo de usuario que se actualiza (p. ej. `uf_version`). **Obligatorio.** |
| `DecreaseVersionDigit` | Resta 1 a una parte de un número de versión guardado en un campo adicional del documento. El valor es la posición de la parte y el nombre de columna del campo. | `Digit;UserFieldColumnName`: igual que IncreaseVersionDigit. **Obligatorio.** |
| `UnlinkRequest` | En un presupuesto con un presupuesto relacionado, quita el vínculo entre ambos. | — |
| `CustomTableWrite` | Inserta o actualiza filas en una tabla personalizada a partir de las filas de una consulta. El valor es el nombre de la tabla personalizada y el nombre de la consulta. | `CustomTableName;QueryName`: ambos **obligatorios**. Primero = nombre de la tabla personalizada; segundo = consulta que devuelve las filas que se escriben. |
| `UpdateUserFields` | Actualiza valores de campos adicionales en los documentos devueltos por las consultas indicadas en el valor. Cada fila indica el documento, el campo y el valor. | `QueryName1;QueryName2;...`: las consultas deben devolver `ColumnName`, `Value`, `DataTypeId` y, opcionalmente, `DocumentId` + `DocumentTypeName`. |
| `UpdateFields` | Actualiza campos estándar en los documentos devueltos por la consulta indicada en el valor. Cada fila indica el documento, el campo y el valor. | `QueryName`: la consulta debe devolver `DocumentId`, `DocumentTypeName`, `FieldName`, `FieldValue`. |
| `UpdateFieldsValues` | Inserta, actualiza o elimina registros según indiquen las filas de las consultas indicadas en el valor. La transición falla cuando falla uno de los cambios. | `QueryName1;QueryName2;...`: las consultas deben devolver nombres de columna, valores, `ActionType` y `DocumentTypeName`. |

#### Creación de documentos y automatización {#document-creation--automation}

| Action Type | Descripción | Options |
|-------------|-------------|---------|
| `CreateJobsFromEstimateDeliverableQuantity` | En un presupuesto, crea un trabajo por cada unidad de la cantidad de cada línea, con el tipo de trabajo de la línea. Las unidades que ya tienen un trabajo activo se omiten. | `FromTeam;ToTeam;UpdateValuesQueryName`: opcional. FromTeam/ToTeam para copiar asignaciones; nombre de consulta para actualizar valores de campos en los trabajos creados. |
| `CreateTasksFromJobType` | En un trabajo, crea trabajos hijos a partir de la plantilla de tareas indicada en primer lugar en el valor para el tipo de trabajo del trabajo. | `TemplateName;FromTeam;ToTeam;CheckQuery;CreateQuery`: el primer valor es el nombre de la plantilla (**obligatorio**); los restantes son opcionales. |
| `CreateDeliverablesFromRequest` | En un presupuesto, añade una línea por cada detalle de la solicitud y servicio devueltos por una consulta, y elimina las líneas sin detalle de solicitud, cancelando sus trabajos. El valor es el nombre de la consulta (`CreateDeliverablesFromRequest` si está vacío). | `QueryName`: el valor predeterminado es `CreateDeliverablesFromRequest` si está vacío. |
| `CreateProjectFrom` | En una solicitud, crea un proyecto a partir de la solicitud, copia su descripción y mueve el proyecto por su primera transición. El valor es un nombre de consulta (`CreateProjectFromRequestWorkflowAction` si está vacío). | `QueryName`: el valor predeterminado es `CreateProjectFromRequestWorkflowAction` si está vacío. |
| `CopyDescriptionFrom` | Copia la última descripción del documento devuelto por la consulta indicada en el valor al documento actual, como una nueva versión de la descripción. | `QueryName`: la consulta debe devolver `DocumentId`, `DocumentTypeName`. **Obligatorio.** |
| `Automation` | Ejecuta la automatización cuyo ID es la primera parte del valor. La segunda parte, opcional, indica una consulta cuyo resultado se envía a la automatización. La transición falla cuando la automatización devuelve un error. | `AutomationId;QueryName`: primero = GUID de la automatización (**obligatorio**); segundo = nombre de consulta opcional que proporciona el JSON del payload. |
| `SetCompanies` | En un proyecto, hace que las empresas del proyecto coincidan con las empresas devueltas por la consulta indicada en el valor. La transición falla cuando la consulta no devuelve ninguna. | `QueryName`: consulta que devuelve filas de `CompanyId`. |

#### Integración externa {#external-integration}

| Action Type | Descripción | Options |
|-------------|-------------|---------|
| `SendToExternal` | Pone el documento en cola para enviarlo al sistema integrado. No se añade nada cuando el documento ya está en la cola. | — |
| `ToIntegrate` | En un trabajo, marca el trabajo como por integrar. Las integraciones usan esta marca para seleccionar los trabajos que envían. | — |
| `SendToExternalKeepOnError` | Funciona como SendToExternal, y marca el documento en cola para que permanezca en su nueva etapa cuando la integración falla. | — |

#### Integración con SAP {#sap-integration}

| Action Type | Descripción | Options |
|-------------|-------------|---------|
| `SendToSap` | Funciona como SendToExternal. | — |
| `ApproveOnSap` | En un presupuesto, o en un trabajo con presupuesto vinculado, pone en cola una solicitud para aprobar el presupuesto en el sistema integrado. | — |
| `RejectOnSap` | En un presupuesto, o en un trabajo con presupuesto vinculado, pone en cola una solicitud para rechazar el presupuesto en el sistema integrado. | — |
| `SendApproveOnSap` | En un presupuesto, o en un trabajo con presupuesto vinculado, pone en cola la solicitud `EstimateSendApprove` del presupuesto para el sistema integrado. | — |
| `ApproveProductionOnSap` | En un presupuesto, o en un trabajo con presupuesto vinculado, pone en cola una solicitud para aprobar el presupuesto para producción en el sistema integrado. | — |
| `CancelOnSap` | Pone en cola una solicitud para cancelar el presupuesto, o el presupuesto vinculado al trabajo, en el sistema integrado. Un trabajo sin presupuesto se cancela él mismo, cuando ya tiene un Id en el otro sistema. | — |
| `ActivateOnSap` | Pone en cola una solicitud para activar el presupuesto, o el presupuesto vinculado al trabajo, en el sistema integrado. Un trabajo sin presupuesto se activa él mismo, cuando ya tiene un Id en el otro sistema. | — |
