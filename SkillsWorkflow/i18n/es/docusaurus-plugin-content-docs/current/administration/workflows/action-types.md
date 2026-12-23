---
id: workflow-actions
title: Acciones de workflow
description: "Referencia de los tipos de acción que puede ejecutar una transición de workflow, agrupados por lo que hacen, con una descripción de una línea de cada uno."
sidebar_label: Acciones de workflow
sidebar_position: 8
---

Una acción de workflow es algo que la plataforma hace cuando un documento pasa por una [transición](/docs/administration/workflows/transitions): cambiar la etapa de documentos relacionados, asignar personas, crear documentos, pedir información al usuario o enviar el documento a otro sistema. Una transición puede tener varias acciones.

Las acciones se añaden en [Workflow Management](/docs/administration/workflows/workflow-management), en **Maintenance**: seleccione la transición en el diagrama, abra la pestaña **Acciones** y elija la acción en **Añadir acción…**. Las acciones que necesitan configuración muestran un campo **Valor** debajo de su nombre. Cuando un valor tiene varias partes, las partes se separan con punto y coma (`;`).

Esta página indica lo que hace cada acción. Para el formato de cada valor y las columnas que debe devolver una consulta, vea [Referencia de todos los tipos de acción](/docs/administration/workflows/transitions#all-action-types-reference).

La mayoría de las acciones solo actúan en algunos tipos de documento. En cualquier otro tipo de documento no hacen nada y la transición continúa.

## Cambios de etapa

| Acción | Qué hace |
|---|---|
| `ChangeChildTaskStage` | En un trabajo, mueve sus trabajos hijos no cancelados a la etapa en la que entra el trabajo, cuando su workflow tiene una transición a esa etapa. |
| `ChangeDependentTaskStatusTo` | En un trabajo, mueve los trabajos que dependen de él a la etapa indicada en el valor (`Ready` si el valor está vacío), cuando su workflow tiene una transición a esa etapa. |
| `ChangeJobsStage` | En un proyecto, pone sus trabajos no cancelados en la primera etapa indicada en el valor. En un presupuesto, hace lo mismo con los trabajos vinculados a sus líneas. |
| `ChangeProjectStage` | En un trabajo o un presupuesto, mueve su proyecto a la etapa indicada en el valor. No se ejecuta cuando la misma transición tiene ChangeJobsStage. |
| `ChangeProjectsStage` | En un contrato, mueve sus proyectos no cancelados a la etapa indicada en el valor. |
| `ChangeEstimatesStage` | En un proyecto o un trabajo, mueve sus presupuestos no cancelados a la primera etapa indicada en el valor. |
| `ChangePurchaseOrderStage` | En un presupuesto, o en un trabajo vinculado a una línea de presupuesto, mueve las órdenes de compra relacionadas a la primera etapa indicada en el valor. |
| `ChangeBillStage` | En un presupuesto, o en un trabajo vinculado a una línea de presupuesto, mueve las facturas relacionadas a la primera etapa indicada en el valor. |
| `ChangeDocumentsStage` | Ejecuta las consultas indicadas en el valor y mueve cada documento que devuelven a la etapa que la consulta indica para él. |
| `ChangeRelatedEstimateStage` | En un presupuesto o una orden de compra, ejecuta en los presupuestos relacionados la transición cuyo **Id en el otro sistema** es igual al valor. |
| `ChangeRelatedQuoteStatus` | En una orden de compra, marca las líneas correspondientes del presupuesto relacionado como aprobadas cuando el valor es `true`, y como no aprobadas en caso contrario. |
| `ChildrenStageIn` | En un trabajo, bloquea la transición cuando uno de sus trabajos hijos directos está en una etapa que no figura en el valor. No cambia nada. |
| `SetChildrenStage` | En un trabajo o un presupuesto, pone sus trabajos hijos o presupuestos hijos en la primera etapa indicada en el valor, excepto los cancelados o los que están en una de las otras etapas indicadas. |
| `SetParentStage` | En un trabajo o un presupuesto, pone su trabajo padre o presupuesto padre en la primera etapa indicada en el valor, salvo que el padre esté cancelado o en una de las otras etapas indicadas. |
| `UpdateParentStage` | En un trabajo, mueve su trabajo padre a la primera etapa indicada en el valor. Un trabajo sin trabajo padre mueve su proyecto, y un trabajo sin proyecto mueve su presupuesto vinculado. |
| `SyncApprovalStatus` | En un elemento de gasto, define su estado de aprobación según el tipo de la etapa en la que entra, y mueve el gasto al que pertenece a la etapa correspondiente cuando existe una transición. |
| `SynchronizeEstimateStageAndHistory` | En un trabajo, mueve el presupuesto no cancelado más reciente del trabajo a la etapa de presupuesto con el mismo nombre que la nueva etapa del trabajo. |
| `CloseProjectEstimates` | En un proyecto, mueve a la etapa cancelada los presupuestos del proyecto que siguen en una etapa de tipo New. |

## Equipo y asignaciones

| Acción | Qué hace |
|---|---|
| `Assign` | Sugiere asignar personas en la publicación que mueve el documento. |
| `RequiredAssign` | Bloquea la transición salvo que la publicación que mueve el documento asigne también al menos a una persona. |
| `AssignTeam` | Asigna al documento las personas devueltas por las consultas indicadas en el valor. Cada fila indica un usuario y el equipo en el que se le coloca. |
| `AssignDepartmentTeam` | Asigna al documento los usuarios y equipos devueltos por una consulta. El valor es el nombre de la consulta seguido de los nombres de equipo que se pasan a la consulta. |
| `AssignJobTypeTeam` | Funciona como AssignDepartmentTeam. La consulta indicada en el valor decide a quién se asigna. |
| `AssignCreatedByTeam` | Funciona como AssignDepartmentTeam. La consulta indicada en el valor decide a quién se asigna. |
| `AssignCommercialClientProjectManagerTeam` | Funciona como AssignDepartmentTeam. La consulta indicada en el valor decide a quién se asigna. |
| `AssignAdminResponsible` | En un gasto, asigna a los responsables administrativos activos de la persona que lo creó, en cada equipo indicado en el valor. |
| `AssignTeamFromClientMarkets` | En una solicitud, asigna en los equipos indicados en el valor a los usuarios activos del cliente cuyo campo de usuario contiene uno de los mercados de la solicitud. El valor empieza por el nombre de columna de ese campo. |
| `AssignTeamFromClientBrands` | En una solicitud, asigna en los equipos indicados en el valor a los usuarios activos del cliente cuyo campo de usuario contiene la marca de la solicitud. El valor empieza por el nombre de columna de ese campo. |
| `CopyTeamFromRequest` | En un proyecto creado a partir de una solicitud, copia al proyecto las personas asignadas en la solicitud, para cada equipo indicado en el valor. |
| `CopyTeamFromParent` | En un trabajo o un presupuesto, copia las personas asignadas en su trabajo padre o presupuesto padre, para cada equipo indicado en el valor. |
| `CopyFromTeamToTeam` | Copia las personas del documento del primer equipo indicado en el valor al segundo. |
| `CopyFromTeamToTeamByQuery` | Asigna al equipo de destino los usuarios devueltos por una consulta. El valor es el nombre de la consulta, el equipo de origen y el equipo de destino. |
| `MoveFromTeamToTeam` | Mueve las personas del documento del primer equipo indicado en el valor al segundo: se añaden al segundo equipo y se quitan del primero. |
| `RemoveTeam` | Quita del documento a todas las personas asignadas en el equipo indicado en el valor. |
| `RemoveFlaggedAssignments` | Quita del documento las asignaciones marcadas del equipo llamado Responsible. La asignación del creador se mantiene cuando es la única que tiene en ese equipo. |
| `RequestFlaggedAssignment` | Envía un correo electrónico con los archivos del documento a las personas con una asignación marcada en el equipo llamado Responsible. |
| `UpdateProjectAssignments` | Alinea el equipo del proyecto con sus documentos: añade las personas asignadas en sus trabajos, presupuestos, órdenes de compra, facturas y notas de crédito, y quita las asignaciones no protegidas del proyecto que no están en ninguno de ellos. |
| `CopyTeamToCreatedPurchaseOrders` | Solo funciona con Buy en la misma transición: copia las personas del presupuesto del primer equipo indicado en el valor al segundo equipo en las órdenes de compra que crea Buy. |
| `CopyTeamToFinancialCreatedDocuments` | Solo funciona con Invoice o InvoiceJob en la misma transición: copia las personas del presupuesto del primer equipo indicado en el valor al segundo equipo en las facturas y notas de crédito de cliente que crean esas acciones. |

## Bloquear y desbloquear

| Acción | Qué hace |
|---|---|
| `Block` | Bloquea el documento actual. El valor indica qué se bloquea: `document`, `team`, `workflow`, `comment`, `description`. Un valor vacío bloquea `document`. |
| `Unblock` | Quita bloqueos del documento actual. El valor indica qué se desbloquea, con las mismas palabras que Block. Un valor vacío desbloquea `document`. |
| `BlockChildren` | Bloquea los hijos del documento actual: los trabajos y presupuestos de un proyecto, los trabajos hijos directos de un trabajo, o los trabajos y presupuestos hijos de un presupuesto. El valor indica qué se bloquea: `document`, `team`, `workflow`, `description`. |
| `UnblockChildren` | Quita bloqueos de los mismos hijos que BlockChildren. El valor indica qué se desbloquea: `document`, `team`, `workflow`, `comment`, `description`. |
| `BlockDocuments` | Bloquea los documentos devueltos por una consulta. El valor es el nombre de la consulta seguido de lo que se bloquea. |
| `UnblockDocuments` | Quita bloqueos de los documentos devueltos por una consulta. El valor es el nombre de la consulta seguido de lo que se desbloquea. |

## Presupuestos, compras y facturación

| Acción | Qué hace |
|---|---|
| `ApproveItems` | En un presupuesto, marca todas las líneas como aprobadas. En un gasto, pone todos los elementos de gasto como aprobados y mueve cada uno a su etapa aprobada cuando existe una transición. |
| `DisapproveItems` | En un gasto, pone todos los elementos de gasto como no aprobados y mueve cada uno a su etapa no aprobada cuando existe una transición. |
| `Buy` | En un presupuesto, crea órdenes de compra a partir de las líneas de coste de proveedor que aún están por comprar. El valor opcional indica la etapa de orden de compra a la que se mueven antes las órdenes existentes de esas líneas. |
| `Invoice` | En un presupuesto, crea facturas de cliente a partir de sus líneas aprobadas y condiciones de facturación, y notas de crédito de cliente por los importes facturados de más. En una orden de compra, crea facturas de proveedor y notas de proveedor. |
| `InvoiceJob` | En un trabajo vinculado a una línea de presupuesto, o en un presupuesto, crea facturas de cliente a partir de las condiciones de facturación del presupuesto cuando el tipo de esas condiciones lo permite. |
| `Credit` | En una factura de cliente, crea una nota de crédito de cliente a partir de esa factura. La transición falla cuando el usuario no puede crear notas de crédito de cliente o la factura está cancelada. |
| `Request` | En un presupuesto con líneas de coste suministradas por otra empresa del grupo, crea o actualiza un presupuesto relacionado en borrador en esa empresa y bloquea esas líneas. En el presupuesto relacionado, escribe sus precios en el presupuesto original como costes. |
| `UnlinkRequest` | En un presupuesto con un presupuesto relacionado, quita el vínculo entre ambos. |
| `EstimateMerge` | En un presupuesto con presupuesto padre, copia sus líneas al presupuesto padre, actualiza las líneas copiadas anteriormente y recalcula el padre. |
| `EstimateUnmerge` | En un presupuesto con presupuesto padre, marca como no aprobadas las líneas del padre que se copiaron de él y recalcula los totales del padre. Las líneas se mantienen. |
| `CreateEstimateVersion` | En un trabajo, crea una nueva versión del presupuesto vinculado al trabajo, cuando el trabajo tiene exactamente un presupuesto no cancelado y su empresa tiene una integración configurada. |
| `CreateEstimatesFromRequest` | En un presupuesto, crea un presupuesto hijo en borrador por cada tipo de trabajo devuelto por una consulta, con una línea por cada detalle de la solicitud. El valor es el nombre de la consulta (`CreateEstimatesFromRequest` si está vacío) y, opcionalmente, una segunda consulta que define campos en los presupuestos nuevos. |
| `CreateDeliverablesFromRequest` | En un presupuesto, añade una línea por cada detalle de la solicitud y servicio devueltos por una consulta, y elimina las líneas sin detalle de solicitud, cancelando sus trabajos. El valor es el nombre de la consulta (`CreateDeliverablesFromRequest` si está vacío). |
| `ExceedsBudget` | En un presupuesto, bloquea la transición cuando el coste total del presupuesto supera el presupuesto de su proyecto, o cuando la consulta indicada en el valor así lo indica. Los usuarios con el rol indicado en segundo lugar en el valor no quedan bloqueados. |
| `RequestReference` | En un presupuesto, o en un trabajo con presupuesto, escribe la referencia enviada con el movimiento en las condiciones de facturación del presupuesto. La transición falla cuando no se envía ninguna referencia. |
| `UpdateRealPlannedCost` | En una orden de compra con proyecto, crea o actualiza los registros de costes planificados del proyecto con el coste real de las líneas de coste de proveedor y de gasto del presupuesto vinculado. |

## Horas planificadas, costes y hojas de tiempo

| Acción | Qué hace |
|---|---|
| `CreatePlannedHoursFromEstimateItemDetails` | En un presupuesto con proyecto, añade las horas de las líneas del presupuesto a las horas contratadas y planificadas del proyecto, y al trabajo del presupuesto cuando lo tiene. |
| `DeletePlannedHoursFromEstimateItemDetails` | En un presupuesto, resta las horas de sus líneas de las horas contratadas de su proyecto y trabajo, y elimina las líneas de horas que quedan sin horas planificadas. |
| `CreateJobPlannedHoursFromEstimateItemDetails` | En un presupuesto, añade las horas de cada línea a las horas contratadas y planificadas de los trabajos creados a partir de esa línea. |
| `DeleteJobPlannedHoursFromEstimateItemDetails` | En un presupuesto, resta las horas de cada línea de las horas contratadas de los trabajos creados a partir de esa línea, y elimina las líneas de horas que quedan sin horas planificadas. |
| `CreatePlannedHoursDeliverableFromEstimateItemDetails` | En un presupuesto con proyecto, crea o actualiza una línea por cada línea del presupuesto en las horas planificadas por entregable del proyecto, con las horas de la línea repartidas por mes. |
| `DeletePlannedHoursDeliverableFromEstimateItemDetails` | En un presupuesto, pone a cero las horas contratadas de sus líneas en las horas planificadas por entregable del proyecto, y elimina las líneas sin horas planificadas. |
| `CreatePlannedCostsFromEstimateItemDetails` | En un presupuesto con proyecto, crea o actualiza una línea de coste planificado en el proyecto por cada línea de coste de proveedor y cada línea de gasto del presupuesto. |
| `DeletePlannedCostsFromEstimateItemDetails` | En un presupuesto con proyecto, pone a cero el coste planificado de las líneas creadas a partir del presupuesto. Las líneas se mantienen. |
| `DeleteDailyWorkloads` | Elimina todos los registros de workload diario del documento. |
| `AddHoursToTimesheet` | En un presupuesto, trabajo, proyecto o cliente comercial, registra horas en la hoja de tiempo del usuario actual por el tiempo de trabajo transcurrido desde que el documento entró por última vez en la etapa indicada en el valor. El valor es obligatorio. |

## Solicitudes al usuario al mover el documento

| Acción | Qué hace |
|---|---|
| `RequestMotive` | Pide al usuario que elija un motivo en la publicación que mueve el documento. En un gasto, el motivo elegido se guarda también como motivo de no aprobación del gasto. |
| `RequestMotiveWithRequestedDate` | Pide al usuario un motivo y una fecha en la publicación que mueve el documento. En un trabajo, esa fecha pasa a ser la fecha solicitada y la fecha acordada del trabajo. |
| `RequestComment` | Sugiere añadir un comentario en la publicación que mueve el documento. |
| `FileUpload` | Sugiere adjuntar archivos en la publicación que mueve el documento. |
| `RequestUserFields` | Muestra una ventana emergente con los campos adicionales del documento cuando el usuario mueve el documento. Vea [Campos adicionales en una transición](/docs/administration/workflows/workflow-management#additional-fields-on-a-transition). |
| `RequestClientUserFields` | Muestra la misma ventana emergente que RequestUserFields, con los campos obligatorios definidos por el cliente del documento. |

## Documento y campos

| Acción | Qué hace |
|---|---|
| `ActivateDocument` | Convierte un documento en borrador en un documento activo: lo valida y le asigna su número de documento cuando el tipo de documento está numerado. La transición falla cuando falla la validación. |
| `CreateVersion` | En un trabajo, presupuesto o solicitud, guarda el documento como una versión y aumenta su número de versión. En un presupuesto, el valor `IncrementParent` versiona el presupuesto padre. |
| `IncreaseVersionDigit` | Suma 1 a una parte de un número de versión como 1.0.0 guardado en un campo adicional del documento. El valor es la posición de la parte y el nombre de columna del campo. |
| `DecreaseVersionDigit` | Resta 1 a una parte de un número de versión guardado en un campo adicional del documento. El valor es la posición de la parte y el nombre de columna del campo. |
| `ChangeClassification` | En un proyecto o un trabajo, define la clasificación con la indicada en el valor. |
| `ChangeEndDateToCurrentDay` | En un trabajo, define la fecha acordada con la fecha y hora actuales. |
| `ResetUserFields` | Rellena los campos adicionales de tipo lookup del documento que están vacíos y tienen una regla de valor por defecto con el valor que da esa regla. |
| `UpdateUserFields` | Actualiza valores de campos adicionales en los documentos devueltos por las consultas indicadas en el valor. Cada fila indica el documento, el campo y el valor. |
| `UpdateFields` | Actualiza campos estándar en los documentos devueltos por la consulta indicada en el valor. Cada fila indica el documento, el campo y el valor. |
| `UpdateFieldsValues` | Inserta, actualiza o elimina registros según indiquen las filas de las consultas indicadas en el valor. La transición falla cuando falla uno de los cambios. |
| `CustomTableWrite` | Inserta o actualiza filas en una tabla personalizada a partir de las filas de una consulta. El valor es el nombre de la tabla personalizada y el nombre de la consulta. |
| `CopyDescriptionFrom` | Copia la última descripción del documento devuelto por la consulta indicada en el valor al documento actual, como una nueva versión de la descripción. |
| `SetCompanies` | En un proyecto, hace que las empresas del proyecto coincidan con las empresas devueltas por la consulta indicada en el valor. La transición falla cuando la consulta no devuelve ninguna. |

## Creación de documentos y automatización

| Acción | Qué hace |
|---|---|
| `CreateProjectFrom` | En una solicitud, crea un proyecto a partir de la solicitud, copia su descripción y mueve el proyecto por su primera transición. El valor es un nombre de consulta (`CreateProjectFromRequestWorkflowAction` si está vacío). |
| `CreatePlannedDeliverables` | En un presupuesto con proyecto, crea un trabajo en borrador por cada línea aprobada cuyo servicio corresponde a un tipo de trabajo, y actualiza las horas contratadas del proyecto. El valor define el asunto del trabajo: `EstimateItemDescription` (por defecto) o `EstimateItemName`. |
| `CreateJobsFromEstimateDeliverableQuantity` | En un presupuesto, crea un trabajo por cada unidad de la cantidad de cada línea, con el tipo de trabajo de la línea. Las unidades que ya tienen un trabajo activo se omiten. |
| `CreateTasksFromJobType` | En un trabajo, crea trabajos hijos a partir de la plantilla de tareas indicada en primer lugar en el valor para el tipo de trabajo del trabajo. |
| `Automation` | Ejecuta la automatización cuyo ID es la primera parte del valor. La segunda parte, opcional, indica una consulta cuyo resultado se envía a la automatización. La transición falla cuando la automatización devuelve un error. |

## Integración con otro sistema

| Acción | Qué hace |
|---|---|
| `SendToExternal` | Pone el documento en cola para enviarlo al sistema integrado. No se añade nada cuando el documento ya está en la cola. |
| `SendToExternalKeepOnError` | Funciona como SendToExternal, y marca el documento en cola para que permanezca en su nueva etapa cuando la integración falla. |
| `SendToSap` | Funciona como SendToExternal. |
| `ToIntegrate` | En un trabajo, marca el trabajo como por integrar. Las integraciones usan esta marca para seleccionar los trabajos que envían. |
| `ApproveOnSap` | En un presupuesto, o en un trabajo con presupuesto vinculado, pone en cola una solicitud para aprobar el presupuesto en el sistema integrado. |
| `SendApproveOnSap` | En un presupuesto, o en un trabajo con presupuesto vinculado, pone en cola la solicitud `EstimateSendApprove` del presupuesto para el sistema integrado. |
| `ApproveProductionOnSap` | En un presupuesto, o en un trabajo con presupuesto vinculado, pone en cola una solicitud para aprobar el presupuesto para producción en el sistema integrado. |
| `RejectOnSap` | En un presupuesto, o en un trabajo con presupuesto vinculado, pone en cola una solicitud para rechazar el presupuesto en el sistema integrado. |
| `CancelOnSap` | Pone en cola una solicitud para cancelar el presupuesto, o el presupuesto vinculado al trabajo, en el sistema integrado. Un trabajo sin presupuesto se cancela él mismo, cuando ya tiene un Id en el otro sistema. |
| `ActivateOnSap` | Pone en cola una solicitud para activar el presupuesto, o el presupuesto vinculado al trabajo, en el sistema integrado. Un trabajo sin presupuesto se activa él mismo, cuando ya tiene un Id en el otro sistema. |
| `ChangeEstimateExternalStatusTo` | En un presupuesto, o en un trabajo con presupuesto vinculado, pone en cola una solicitud para cambiar el estado del presupuesto en el sistema integrado al estado indicado en el valor. El presupuesto necesita un Id en el otro sistema. |
| `ChangeDeliverableExternalStatusTo` | En un trabajo que tiene un Id en el otro sistema, pone en cola una solicitud para cambiar el estado del trabajo en el sistema integrado al estado indicado en el valor. |
| `ChangeDeliverableOrEstimateExternalStatusTo` | Pone en cola una solicitud para cambiar el estado en el sistema integrado al estado indicado en el valor: para el presupuesto cuando el documento es un presupuesto o un trabajo con presupuesto vinculado, y para el trabajo en caso contrario. |

## Acciones sin descripción

Todavía no hay una descripción disponible para estas acciones:

- `Canceled`
- `CompleteState`
- `CreateEstimate`
- `RequestConfirmation`
- `Returned`
- `SendEmail`

## Artículos relacionados

- [Transiciones](/docs/administration/workflows/transitions)
- [Workflow Management](/docs/administration/workflows/workflow-management)
- [Etapas](/docs/administration/workflows/stages)
