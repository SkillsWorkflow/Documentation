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

**Action Types:** `BlockDocuments`, `UnblockDocuments`, `Block`, `Unblock`, `BlockChildren`, `UnblockChildren`

| Parámetro de la consulta | Tipo | Descripción |
|----------------|------|-------------|
| `CurrentDocumentId` | Uniqueidentifier | El ID del documento que ejecuta la transición. |

---

#### Cambiar la etapa de documentos {#change-documents-stage}

Cambia la etapa de los documentos devueltos por una consulta a una etapa de destino especificada.

**Action Types:** `ChangeDocumentsStage`, `ChangeChildTaskStage`, `ChangeJobsStage`, `ChangeProjectStage`, `ChangeProjectsStage`, `ChangeEstimatesStage`, `ChangePurchaseOrderStage`, `ChangeBillStage`, `ChangeRelatedEstimateStage`, `SetChildrenStage`, `SetParentStage`, `UpdateParentStage`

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

**Action Types:** `AssignTeam`, `Assign`, `RequiredAssign`, `AssignDepartmentTeam`, `AssignJobTypeTeam`, `AssignCreatedByTeam`, `AssignCommercialClientProjectManagerTeam`, `AssignTeamFromClientMarkets`, `AssignTeamFromClientBrands`, `AssignAdminResponsible`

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
| `CompleteState` | Marca el estado actual como completado. | — |
| `ChangeDependentTaskStatusTo` | Cambia el estado de las tareas dependientes. | `StageName`: nombre de la etapa de destino. El valor predeterminado es `Ready` si está vacío. |
| `ChangeChildTaskStage` | Cambia la etapa de las tareas hijas. | — (usa la etapa de destino de la transición) |
| `ChangeJobsStage` | Cambia la etapa de los trabajos relacionados. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: el primer valor es la etapa de destino; los valores restantes son etapas que se omiten. **Obligatorio.** |
| `ChangeProjectStage` | Cambia la etapa del proyecto padre. | `StageName`: etapa de destino del proyecto. |
| `ChangeProjectsStage` | Cambia la etapa de varios proyectos. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: mismo patrón que ChangeJobsStage. |
| `ChangeEstimatesStage` | Cambia la etapa de los presupuestos relacionados. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: mismo patrón que ChangeJobsStage. |
| `ChangePurchaseOrderStage` | Cambia la etapa de las órdenes de compra relacionadas. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: mismo patrón que ChangeJobsStage. |
| `ChangeBillStage` | Cambia la etapa de las facturas relacionadas. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: mismo patrón que ChangeJobsStage. **Obligatorio.** |
| `UpdateParentStage` | Actualiza la etapa del documento padre. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: mismo patrón que ChangeJobsStage. **Obligatorio.** |
| `ChildrenStageIn` | **Solo validación**: bloquea la transición si algún hijo NO está en una de las etapas indicadas. | `StageName1;StageName2;...`: nombres de las etapas permitidas. **Obligatorio.** |
| `SetChildrenStage` | Pone todos los hijos en una etapa concreta. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: mismo patrón que ChangeJobsStage. **Obligatorio.** |
| `SetParentStage` | Pone el documento padre en una etapa concreta. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: mismo patrón que ChangeJobsStage. |
| `ChangeDocumentsStage` | Cambia la etapa de los documentos devueltos por una consulta. | `QueryName1;QueryName2;...`: nombres de consultas separados por punto y coma. Cada consulta debe devolver `DocumentTypeName`, `DocumentId`, `ToWorkflowStageName`. |
| `ChangeRelatedEstimateStage` | Cambia la etapa del presupuesto relacionado. | `ExternalId`: el ExternalId de la transición de etapa con el que hay que coincidir. |
| `ChangeRelatedQuoteStatus` | Cambia el estado de las cotizaciones relacionadas. | `true` o `false`: `true` aprueba y `false` desaprueba los elementos de la cotización. |
| `ChangeEstimateExternalStatusTo` | Actualiza el estado externo de un presupuesto. | `StatusValue`: el valor de estado externo que se establece. |
| `ChangeDeliverableExternalStatusTo` | Actualiza el estado externo de un deliverable. | `StatusValue`: el valor de estado externo que se establece. |
| `ChangeDeliverableOrEstimateExternalStatusTo` | Actualiza el estado externo de un deliverable o de un presupuesto. | `StatusValue`: el valor de estado externo que se establece. |

#### Equipo y asignación {#team--assignment}

| Action Type | Descripción | Options |
|-------------|-------------|---------|
| `Assign` | Asigna usuarios a equipos (se gestiona en la interfaz). | — |
| `RequiredAssign` | Valida que existan asignaciones de equipo; si no, bloquea la transición. | — |
| `AssignAdminResponsible` | Asigna el usuario responsable administrativo. | `TeamName1;TeamName2;...`: equipos en los que se asignan los responsables administrativos. |
| `UpdateProjectAssignments` | Sincroniza las asignaciones de equipo del proyecto. | — |
| `CopyTeamFromRequest` | Copia el equipo de la solicitud vinculada. | `TeamName1;TeamName2;...`: nombres de los equipos que se copian. **Obligatorio.** |
| `CopyTeamFromParent` | Copia el equipo del documento padre. | `TeamName1;TeamName2;...`: nombres de los equipos que se copian. **Obligatorio.** |
| `AssignTeamFromClientMarkets` | Asigna equipos según la configuración de mercados del cliente. | `ColumnName;TeamName1;TeamName2;...`: el primer valor es el nombre de la columna en la tabla de mercados del cliente; los restantes son nombres de equipos. **Obligatorio.** |
| `CopyFromTeamToTeam` | Copia miembros de un equipo a otro. | `FromTeam;ToTeam;RemoveFrom;RemoveTo`: los dos primeros son **obligatorios**; `RemoveFrom` / `RemoveTo` son booleanos opcionales (`true`/`false`). |
| `MoveFromTeamToTeam` | Mueve miembros de un equipo a otro. | `FromTeam;ToTeam`: ambos **obligatorios**. |
| `RemoveTeam` | Quita todos los miembros de un equipo. | `TeamName`: el equipo que se vacía. **Obligatorio.** |
| `CopyTeamToFinancialCreatedDocuments` | Copia el equipo a los documentos financieros recién creados. | `FromTeam;ToTeam`: se usa como complemento de Invoice/InvoiceJob. |
| `CopyTeamToCreatedPurchaseOrders` | Copia el equipo a las órdenes de compra recién creadas. | `FromTeam;ToTeam`: se usa como complemento de Buy. |
| `AssignTeamFromClientBrands` | Asigna equipos según la configuración de marcas del cliente. | `ColumnName;TeamName1;TeamName2;...`: mismo patrón que AssignTeamFromClientMarkets. **Obligatorio.** |
| `AssignTeam` | Asigna usuarios a equipos mediante una consulta (acción de origen de datos). | `QueryName1;QueryName2;...`: las consultas deben devolver `UserId`, `TeamId`. |
| `CopyFromTeamToTeamByQuery` | Copia miembros de equipo usando una consulta para determinar el origen y el destino. | `QueryName;FromTeam;ToTeam;RemoveFrom;RemoveTo`: QueryName y FromTeam son **obligatorios**; ToTeam, RemoveFrom (bool) y RemoveTo (bool) son opcionales. |
| `AssignDepartmentTeam` | Asigna automáticamente el equipo predeterminado del departamento. | `QueryName;TeamName1;TeamName2;...`: consulta que devuelve `UserId`, `TeamId`, más nombres de equipos opcionales. |
| `AssignJobTypeTeam` | Asigna automáticamente el equipo predeterminado del tipo de trabajo. | `QueryName;TeamName1;TeamName2;...`: igual que AssignDepartmentTeam. |
| `AssignCreatedByTeam` | Asigna el creador del documento a un equipo. | `QueryName;TeamName1;TeamName2;...`: igual que AssignDepartmentTeam. |
| `AssignCommercialClientProjectManagerTeam` | Asigna el gestor de proyecto del cliente comercial. | `QueryName;TeamName1;TeamName2;...`: igual que AssignDepartmentTeam. |

#### Bloquear y desbloquear {#block--unblock}

| Action Type | Descripción | Options |
|-------------|-------------|---------|
| `Block` | Bloquea el documento actual. | `type1;type2;...`: tipos de bloqueo: `document`, `team`, `workflow`, `comment`. El valor predeterminado es `document` si está vacío. |
| `Unblock` | Desbloquea el documento actual. | `type1;type2;...`: igual que Block. |
| `BlockChildren` | Bloquea todos los documentos hijos. | `type1;type2;...`: igual que Block. |
| `UnblockChildren` | Desbloquea todos los documentos hijos. | `type1;type2;...`: igual que Block. |
| `BlockDocuments` | Bloquea los documentos devueltos por una consulta. | `QueryName;type1;type2;...`: el primer valor es el nombre de la consulta; los restantes son tipos de bloqueo. El valor predeterminado es `document` si no se especifica ningún tipo. |
| `UnblockDocuments` | Desbloquea los documentos devueltos por una consulta. | `QueryName;type1;type2;...`: igual que BlockDocuments. |

#### Presupuestos y finanzas {#estimates--financial}

| Action Type | Descripción | Options |
|-------------|-------------|---------|
| `CreateEstimate` | Crea un presupuesto a partir del documento actual. | — |
| `Buy` | Desencadena una operación de compra. | `CancelWorkflowStageName`: nombre de la etapa para cancelar las órdenes de compra existentes antes de volver a comprar. Opcional. |
| `Invoice` | Desencadena la generación de una factura. | — |
| `InvoiceJob` | Genera una factura para un trabajo concreto. | `CanInvoiceQueryName;InvoiceSeveral`: nombre de consulta opcional para validar; `InvoiceSeveral` es un booleano que permite varias facturas. |
| `Credit` | Crea una nota de crédito. | — |
| `ApproveItems` | Aprueba las líneas del presupuesto. | — |
| `DisapproveItems` | Rechaza (desaprueba) las líneas del presupuesto. | — |
| `SynchronizeEstimateStageAndHistory` | Sincroniza la etapa del presupuesto con su historial. | — |
| `CreateEstimateVersion` | Crea una nueva versión del presupuesto. | — |
| `CloseProjectEstimates` | Cierra todos los presupuestos del proyecto. | — |
| `EstimateMerge` | Combina varios presupuestos. | `DeleteOnCancel;IgnoreStage1;...`: el primer elemento puede ser `DeleteOnCancel` (sin distinguir mayúsculas de minúsculas) o un nombre de etapa; los restantes son etapas que se ignoran. Opcional. |
| `EstimateUnmerge` | Revierte una combinación de presupuestos. | — |
| `CreateEstimatesFromRequest` | Crea presupuestos a partir de un documento de solicitud. | `QueryName;UpdateValuesQueryName`: primero = nombre de la consulta (el valor predeterminado es `CreateEstimatesFromRequest`); segundo = consulta opcional para actualizar valores de campos. |
| `ExceedsBudget` | Comprueba si el documento supera el presupuesto. | `QueryName;RoleName`: consulta que devuelve un booleano + un mensaje de error; nombre de rol opcional para omitir el permiso. |
| `UpdateRealPlannedCost` | Recalcula los costes reales frente a los planificados. | — |

#### Tiempo planificado y cargas de trabajo {#planned-time--workloads}

| Action Type | Descripción | Options |
|-------------|-------------|---------|
| `CreatePlannedHoursFromEstimateItemDetails` | Crea horas planificadas a partir de los elementos del presupuesto. | — |
| `DeletePlannedHoursFromEstimateItemDetails` | Quita las horas planificadas de los elementos del presupuesto. | — |
| `CreatePlannedCostsFromEstimateItemDetails` | Crea costes planificados a partir de los elementos del presupuesto. | — |
| `DeletePlannedCostsFromEstimateItemDetails` | Quita los costes planificados de los elementos del presupuesto. | — |
| `CreatePlannedDeliverables` | Crea deliverables planificados a partir del presupuesto. | `JobSubjectAs`: controla el formato del asunto del trabajo. El valor predeterminado es `EstimateItemDescription` si está vacío. |
| `AddHoursToTimesheet` | Añade horas a la hoja de tiempo del usuario. | `FromWorkflowStateName`: el nombre de la etapa del workflow a partir de la cual se calculan las horas. **Obligatorio.** |
| `CreatePlannedHoursDeliverableFromEstimateItemDetails` | Crea horas planificadas a nivel de deliverable. | — |
| `DeletePlannedHoursDeliverableFromEstimateItemDetails` | Quita las horas planificadas a nivel de deliverable. | — |
| `DeleteDailyWorkloads` | Elimina las entradas de carga de trabajo diaria. | — |
| `CreateJobPlannedHoursFromEstimateItemDetails` | Crea horas planificadas a nivel de trabajo a partir de los elementos del presupuesto. | — |
| `DeleteJobPlannedHoursFromEstimateItemDetails` | Quita las horas planificadas a nivel de trabajo de los elementos del presupuesto. | — |

#### Interacción con el usuario y ventanas emergentes {#user-interaction--popups}

| Action Type | Descripción | Options |
|-------------|-------------|---------|
| `RequestMotive` | Muestra una ventana emergente de selección de motivo. | `MotiveId1;MotiveId2;...`: (opcional) restringe los motivos seleccionables a los ID indicados. Si está vacío, todos los motivos están disponibles. |
| `RequestReference` | Pide al usuario que introduzca una referencia. | — |
| `RequestMotiveWithRequestedDate` | Muestra una ventana emergente de motivo que también pide una fecha solicitada. | — |
| `RequestComment` | Pide al usuario que introduzca un comentario. | — |
| `RequestFlaggedAssignment` | Pide la selección de una asignación marcada. | `AssignmentType1;AssignmentType2;...`: (opcional) restringe los tipos de asignación seleccionables. |
| `RemoveFlaggedAssignments` | Quita las asignaciones marcadas existentes. | — |
| `RequestClientUserFields` | Muestra una ventana emergente con los campos de usuario del documento, donde los obligatorios los define el cliente del documento. | `ColumnName1;ColumnName2;...`: (opcional) limita la ventana emergente a los campos indicados. Si está vacío, se muestran todos los campos. Este valor no hace obligatorio un campo: un campo es obligatorio cuando el cliente tiene un campo adicional de sí/no con el mismo nombre de columna establecido en sí. Vea [Campos adicionales en una transición](/docs/administration/workflows/workflow-management#additional-fields-on-a-transition). |
| `RequestUserFields` | Muestra una ventana emergente con los campos de usuario del documento. El movimiento se marca como **Required** solo cuando un campo de la ventana emergente es obligatorio; en caso contrario es **Suggested**. | `ColumnName1;ColumnName2;...`: (opcional) limita la ventana emergente a los campos indicados. Si está vacío, se muestran todos los campos. Este valor no hace obligatorio un campo: eso lo determina la opción **Required** del propio campo en Maintenance > Additional Information. Vea [Campos adicionales en una transición](/docs/administration/workflows/workflow-management#additional-fields-on-a-transition). |

#### Gestión de documentos y campos {#document--field-management}

| Action Type | Descripción | Options |
|-------------|-------------|---------|
| `CreateVersion` | Crea una nueva versión del documento. | `IncrementParent`: si se establece en `IncrementParent` en presupuestos, versiona el presupuesto padre en su lugar. Opcional. |
| `FileUpload` | Abre un cuadro de diálogo de subida de archivos. | — |
| `Returned` | Marca el documento como devuelto. | — |
| `Request` | Crea una solicitud a partir del documento actual. | — |
| `ActivateDocument` | Activa un documento desactivado. | — |
| `Canceled` | Marca el documento como cancelado. | — |
| `ResetUserFields` | Restablece todos los campos definidos por el usuario a sus valores predeterminados. | — |
| `ChangeClassification` | Cambia la clasificación del documento. | `ClassificationName`: el nombre de la clasificación de destino. **Obligatorio.** |
| `SyncApprovalStatus` | Sincroniza el estado de aprobación. | — |
| `ChangeEndDateToCurrentDay` | Establece la fecha de fin del documento en el día de hoy. | — |
| `IncreaseVersionDigit` | Incrementa el número de versión. | `Digit;UserFieldColumnName`: `Digit` es la posición empezando en 1; `UserFieldColumnName` es el campo de usuario que se actualiza (p. ej. `uf_version`). **Obligatorio.** |
| `DecreaseVersionDigit` | Decrementa el número de versión. | `Digit;UserFieldColumnName`: igual que IncreaseVersionDigit. **Obligatorio.** |
| `UnlinkRequest` | Quita el vínculo con la solicitud de origen. | — |
| `CustomTableWrite` | Escribe datos en una tabla personalizada. | `CustomTableName;QueryName`: ambos **obligatorios**. Primero = nombre de la tabla personalizada; segundo = consulta que devuelve las filas que se escriben. |
| `UpdateUserFields` | Actualiza los campos definidos por el usuario mediante una consulta. | `QueryName1;QueryName2;...`: las consultas deben devolver `ColumnName`, `Value`, `DataTypeId` y, opcionalmente, `DocumentId` + `DocumentTypeName`. |
| `UpdateFields` | Actualiza los campos del documento mediante una consulta. | `QueryName`: la consulta debe devolver `DocumentId`, `DocumentTypeName`, `FieldName`, `FieldValue`. |
| `UpdateFieldsValues` | Actualiza valores de campos concretos. | `QueryName1;QueryName2;...`: las consultas deben devolver nombres de columna, valores, `ActionType` y `DocumentTypeName`. |

#### Creación de documentos y automatización {#document-creation--automation}

| Action Type | Descripción | Options |
|-------------|-------------|---------|
| `CreateJobsFromEstimateDeliverableQuantity` | Crea trabajos según las cantidades de deliverables del presupuesto. | `FromTeam;ToTeam;UpdateValuesQueryName`: opcional. FromTeam/ToTeam para copiar asignaciones; nombre de consulta para actualizar valores de campos en los trabajos creados. |
| `CreateTasksFromJobType` | Crea tareas según la plantilla del tipo de trabajo. | `TemplateName;FromTeam;ToTeam;CheckQuery;CreateQuery`: el primer valor es el nombre de la plantilla (**obligatorio**); los restantes son opcionales. |
| `CreateDeliverablesFromRequest` | Crea deliverables a partir de una solicitud. | `QueryName`: el valor predeterminado es `CreateDeliverablesFromRequest` si está vacío. |
| `CreateProjectFrom` | Crea un proyecto a partir del documento actual. | `QueryName`: el valor predeterminado es `CreateProjectFromRequestWorkflowAction` si está vacío. |
| `CopyDescriptionFrom` | Copia la descripción de un documento relacionado. | `QueryName`: la consulta debe devolver `DocumentId`, `DocumentTypeName`. **Obligatorio.** |
| `Automation` | Ejecuta una regla de automatización. | `AutomationId;QueryName`: primero = GUID de la automatización (**obligatorio**); segundo = nombre de consulta opcional que proporciona el JSON del payload. |
| `SetCompanies` | Establece las empresas del documento. | `QueryName`: consulta que devuelve filas de `CompanyId`. |

#### Integración externa {#external-integration}

| Action Type | Descripción | Options |
|-------------|-------------|---------|
| `SendToExternal` | Envía datos a una integración externa. | — |
| `ToIntegrate` | Marca el documento para el procesamiento de integración. | — |
| `SendToExternalKeepOnError` | Envía a la integración externa, pero conserva el documento en caso de error (no revierte). | — |

#### Integración con SAP {#sap-integration}

| Action Type | Descripción | Options |
|-------------|-------------|---------|
| `SendToSap` | Envía el documento a SAP. | — |
| `ApproveOnSap` | Aprueba el documento en SAP. | — |
| `RejectOnSap` | Rechaza el documento en SAP. | — |
| `SendApproveOnSap` | Envía y aprueba en SAP en un solo paso. | — |
| `ApproveProductionOnSap` | Aprueba la producción en SAP. | — |
| `CancelOnSap` | Cancela el documento en SAP. | — |
| `ActivateOnSap` | Activa el documento en SAP. | — |
