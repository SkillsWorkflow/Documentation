---
id: transitions
title: Transitions
description: "Uma transição define um caminho que move um documento de uma etapa para outra dentro do mesmo workflow."
sidebar_label: Transitions
sidebar_position: 4
---

## O que é uma Transition? {#what-is-a-transition}

Uma **transição** (transition) define um caminho que move um documento de uma [etapa](/docs/administration/workflows/stages) para outra dentro do mesmo workflow. Por exemplo, "Submit for Review" pode mover um documento de *Draft* para *In Review*.

As transições são o mecanismo central para controlar **como** e **quando** os documentos avançam ao longo do ciclo de vida.

---

## Propriedades {#properties}

| Propriedade | Descrição |
|----------|-------------|
| **Name** | O nome de exibição mostrado aos usuários (por exemplo, "Approve", "Reject"). |
| **From Stage** | A etapa em que o documento precisa estar para executar esta transição. |
| **To Stage** | A etapa para a qual o documento vai depois da execução. |
| **Order** | Ordem de exibição na interface quando há várias transições disponíveis. |
| **Icon** | Um ícone opcional exibido ao lado do botão da transição. |
| **Is Default** | Se esta é a transição padrão (pré-selecionada na interface). |
| **Request Confirmation** | Se ativado, mostra uma caixa de diálogo de confirmação antes de executar. |
| **Message Text** | Mensagem personalizada mostrada na caixa de diálogo de confirmação. |
| **Comment Required** | O usuário precisa digitar um comentário para executar a transição. |
| **Hours Required** | O usuário precisa registrar horas antes de executar a transição. |
| **File Upload Required** | O usuário precisa enviar um arquivo antes de executar a transição. |
| **File Upload Folder** | A pasta de destino dos envios de arquivo obrigatórios. |
| **User Must Be In Team** | Só os usuários que estão na equipe do documento podem executar a transição. |
| **Must Send Notification** | Uma notificação é enviada quando a transição é executada. |

<figure>

![img-box-shadow-sm](/img/workflow-management/transition-settings.png)
<figcaption>Propriedades da transição no Workflow Management. Message Text aparece como Confirmation text e as opções obrigatórias ficam em Requirements.</figcaption>
</figure>

---

## Papéis da transição {#transition-roles}

As transições podem ser **restringidas por papel de segurança**. Só os usuários que têm um dos papéis permitidos podem executar a transição.

| Propriedade | Descrição |
|----------|-------------|
| **Role** | O papel de segurança com permissão para executar a transição. |
| **Check Limits** | Se ativado, o papel só é válido dentro de um intervalo de valores. |
| **Start Value / End Value** | O intervalo de valores para restrições baseadas em limites (por exemplo, limites de valor de aprovação). |

<figure>

![img-box-shadow-sm](/img/workflow-management/transition-roles.png)
<figcaption>Papéis da transição no Workflow Management. Check value limits mostra os valores From e To.</figcaption>
</figure>

:::tip Exemplo
Você pode configurar uma transição "Approve" disponível apenas para usuários com o papel "Manager" e uma transição separada "Approve (Senior)" para valores acima de € 50.000, que exige o papel "Director" com os valores de limite adequados.
:::

---

## Motivos da transição {#transition-motives}

Um **motivo** (motive) é uma razão que o usuário precisa selecionar ao executar uma transição. Os motivos costumam ser usados em rejeições ou cancelamentos para coletar feedback estruturado.

| Propriedade | Descrição |
|----------|-------------|
| **Description** | O texto do motivo mostrado ao usuário (por exemplo, "Budget exceeded", "Client request"). |
| **Active** | Se este motivo está disponível para seleção no momento. |

<figure>

![img-box-shadow-sm](/img/workflow-management/transition-motives.png)
<figcaption>Motivos da transição no Workflow Management.</figcaption>
</figure>

---

## Ações personalizadas da transição {#transition-custom-actions}

As **ações personalizadas** (custom actions) são scripts ou plugins executados quando uma transição é disparada. Elas estendem o workflow com lógica de negócio personalizada, além dos tipos de ação nativos.

---

## Query de validação {#validation-query}

Uma transição pode ter uma **query de validação** que verifica se a transição pode prosseguir. A query recebe o ID do documento atual e precisa retornar `1` se a transição puder ser executada.

Isso é útil para aplicar regras de negócio que vão além das verificações simples de papel e de etapa.

| Parâmetro | Tipo | Descrição |
|-----------|------|-------------|
| `CurrentDocumentId` | Uniqueidentifier | O ID do documento que tenta fazer a transição. |

A query deve retornar `1` se for válida. Se for inválida, ela pode retornar uma mensagem explicando por que a transição foi bloqueada.

:::note
Configure a query de validação no campo **Validate Query Name** da transição.
:::

---

## Ações da transição {#transition-actions}

As **ações** são operações automatizadas disparadas quando uma transição é executada. Cada ação tem um **tipo** que determina o que ela faz. Uma transição pode ter várias ações, executadas em sequência.

### Como usar {#how-to-use}

Ao configurar uma ação de transição:
1. Selecione o **Action Type** na lista abaixo
2. Algumas ações exigem um valor em **Options** (normalmente o nome de uma query)
3. A ação é disparada automaticamente quando a transição é executada

<figure>

![img-box-shadow-sm](/img/workflow-management/transition-actions.png)
<figcaption>Uma ação de transição no Workflow Management, com o campo de valor abaixo do tipo de ação.</figcaption>
</figure>

Para editar transições em um diagrama, use o [Workflow Management](/docs/administration/workflows/workflow-management).

### Ações com fonte de dados {#data-source-actions}

Estas ações executam uma query e usam os resultados para realizar operações. Configure-as definindo no campo Options o nome da sua query.

#### Bloquear / desbloquear documentos {#block--unblock-documents}

Bloqueia ou desbloqueia uma lista de documentos retornada por uma query.

**Action Types:** `BlockDocuments`, `UnblockDocuments`, `Block`, `Unblock`, `BlockChildren`, `UnblockChildren`

| Parâmetro da query | Tipo | Descrição |
|----------------|------|-------------|
| `CurrentDocumentId` | Uniqueidentifier | O ID do documento que executa a transição. |

---

#### Alterar a etapa de documentos {#change-documents-stage}

Altera a etapa dos documentos retornados por uma query para uma etapa de destino especificada.

**Action Types:** `ChangeDocumentsStage`, `ChangeChildTaskStage`, `ChangeJobsStage`, `ChangeProjectStage`, `ChangeProjectsStage`, `ChangeEstimatesStage`, `ChangePurchaseOrderStage`, `ChangeBillStage`, `ChangeRelatedEstimateStage`, `SetChildrenStage`, `SetParentStage`, `UpdateParentStage`

A query precisa retornar estas colunas:

| Coluna | Tipo | Descrição |
|--------|------|-------------|
| `DocumentTypeName` | String | O tipo de documento (por exemplo, "Deliverable", "Project"). |
| `DocumentId` | Uniqueidentifier | O ID do documento a atualizar. |
| `WorkflowStageId` | Uniqueidentifier | O ID da etapa de destino. |

<details>
<summary>Exemplo de SQL: cancelar os deliverables filhos quando o pai é cancelado</summary>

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

#### Atribuir equipe {#assign-team}

Atribui usuários a equipes no documento atual com base nos resultados de uma query.

**Action Types:** `AssignTeam`, `Assign`, `RequiredAssign`, `AssignDepartmentTeam`, `AssignJobTypeTeam`, `AssignCreatedByTeam`, `AssignCommercialClientProjectManagerTeam`, `AssignTeamFromClientMarkets`, `AssignTeamFromClientBrands`, `AssignAdminResponsible`

| Parâmetro da query | Tipo | Obrigatório | Descrição |
|----------------|------|----------|-------------|
| `CurrentDocumentId` | Uniqueidentifier | Sim | O documento que executa a transição. |
| `CurrentUserId` | Uniqueidentifier | Não | O usuário que dispara a transição. |

A query precisa retornar:

| Coluna | Tipo | Descrição |
|--------|------|-------------|
| `UserId` | Uniqueidentifier | O usuário a atribuir. |
| `TeamId` | Uniqueidentifier | O tipo de atribuição (equipe) em que o usuário será colocado. |

---

### Referência de todos os tipos de ação {#all-action-types-reference}

Abaixo está a lista completa dos tipos de ação disponíveis para transições, organizada por categoria.

:::info Convenções de Options
- Vários valores são separados por **ponto e vírgula** (`;`)
- Nomes de etapas, de equipes e de queries **diferenciam maiúsculas de minúsculas**
- Um travessão (—) na coluna Options significa que nenhuma configuração é necessária
:::

#### Mudanças de etapa e de status {#stage--status-changes}

| Action Type | Descrição | Options |
|-------------|-------------|---------|
| `CompleteState` | Marca o estado atual como concluído. | — |
| `ChangeDependentTaskStatusTo` | Altera o status das tarefas dependentes. | `StageName`: nome da etapa de destino. Usa `Ready` por padrão se estiver vazio. |
| `ChangeChildTaskStage` | Altera a etapa das tarefas filhas. | — (usa a etapa de destino da transição) |
| `ChangeJobsStage` | Altera a etapa dos jobs relacionados. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: o primeiro valor é a etapa de destino; os demais valores são etapas a ignorar. **Obrigatório.** |
| `ChangeProjectStage` | Altera a etapa do projeto pai. | `StageName`: etapa de destino do projeto. |
| `ChangeProjectsStage` | Altera a etapa de vários projetos. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: mesmo padrão de ChangeJobsStage. |
| `ChangeEstimatesStage` | Altera a etapa dos orçamentos relacionados. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: mesmo padrão de ChangeJobsStage. |
| `ChangePurchaseOrderStage` | Altera a etapa dos pedidos de compra relacionados. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: mesmo padrão de ChangeJobsStage. |
| `ChangeBillStage` | Altera a etapa das faturas (bills) relacionadas. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: mesmo padrão de ChangeJobsStage. **Obrigatório.** |
| `UpdateParentStage` | Atualiza a etapa do documento pai. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: mesmo padrão de ChangeJobsStage. **Obrigatório.** |
| `ChildrenStageIn` | **Somente validação**: bloqueia a transição se algum filho NÃO estiver em uma das etapas listadas. | `StageName1;StageName2;...`: nomes das etapas permitidas. **Obrigatório.** |
| `SetChildrenStage` | Define todos os filhos para uma etapa específica. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: mesmo padrão de ChangeJobsStage. **Obrigatório.** |
| `SetParentStage` | Define o documento pai para uma etapa específica. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: mesmo padrão de ChangeJobsStage. |
| `ChangeDocumentsStage` | Altera a etapa dos documentos retornados por uma query. | `QueryName1;QueryName2;...`: nomes de queries separados por ponto e vírgula. Cada query precisa retornar `DocumentTypeName`, `DocumentId`, `ToWorkflowStageName`. |
| `ChangeRelatedEstimateStage` | Altera a etapa do orçamento relacionado. | `ExternalId`: o ExternalId da transição de etapa a corresponder. |
| `ChangeRelatedQuoteStatus` | Altera o status das cotações relacionadas. | `true` ou `false`: `true` aprova e `false` desaprova os itens da cotação. |
| `ChangeEstimateExternalStatusTo` | Atualiza o status externo de um orçamento. | `StatusValue`: o valor de status externo a definir. |
| `ChangeDeliverableExternalStatusTo` | Atualiza o status externo de um deliverable. | `StatusValue`: o valor de status externo a definir. |
| `ChangeDeliverableOrEstimateExternalStatusTo` | Atualiza o status externo de um deliverable ou de um orçamento. | `StatusValue`: o valor de status externo a definir. |

#### Equipe e atribuição {#team--assignment}

| Action Type | Descrição | Options |
|-------------|-------------|---------|
| `Assign` | Atribui usuários a equipes (tratado na interface). | — |
| `RequiredAssign` | Valida que existem atribuições de equipe e bloqueia a transição se não existirem. | — |
| `AssignAdminResponsible` | Atribui o usuário responsável administrativo. | `TeamName1;TeamName2;...`: equipes às quais atribuir os responsáveis administrativos. |
| `UpdateProjectAssignments` | Sincroniza as atribuições de equipe do projeto. | — |
| `CopyTeamFromRequest` | Copia a equipe do request vinculado. | `TeamName1;TeamName2;...`: nomes das equipes a copiar. **Obrigatório.** |
| `CopyTeamFromParent` | Copia a equipe do documento pai. | `TeamName1;TeamName2;...`: nomes das equipes a copiar. **Obrigatório.** |
| `AssignTeamFromClientMarkets` | Atribui equipes com base na configuração de mercados do cliente. | `ColumnName;TeamName1;TeamName2;...`: o primeiro valor é o nome da coluna na tabela de mercados do cliente; os demais são nomes de equipes. **Obrigatório.** |
| `CopyFromTeamToTeam` | Copia membros de uma equipe para outra. | `FromTeam;ToTeam;RemoveFrom;RemoveTo`: os dois primeiros são **obrigatórios**; `RemoveFrom` / `RemoveTo` são booleanos opcionais (`true`/`false`). |
| `MoveFromTeamToTeam` | Move membros de uma equipe para outra. | `FromTeam;ToTeam`: ambos **obrigatórios**. |
| `RemoveTeam` | Remove todos os membros de uma equipe. | `TeamName`: a equipe a esvaziar. **Obrigatório.** |
| `CopyTeamToFinancialCreatedDocuments` | Copia a equipe para os documentos financeiros recém-criados. | `FromTeam;ToTeam`: usado como complemento de Invoice/InvoiceJob. |
| `CopyTeamToCreatedPurchaseOrders` | Copia a equipe para os pedidos de compra recém-criados. | `FromTeam;ToTeam`: usado como complemento de Buy. |
| `AssignTeamFromClientBrands` | Atribui equipes com base na configuração de marcas do cliente. | `ColumnName;TeamName1;TeamName2;...`: mesmo padrão de AssignTeamFromClientMarkets. **Obrigatório.** |
| `AssignTeam` | Atribui usuários a equipes por meio de uma query (ação com fonte de dados). | `QueryName1;QueryName2;...`: as queries precisam retornar `UserId`, `TeamId`. |
| `CopyFromTeamToTeamByQuery` | Copia membros de equipe usando uma query para determinar origem/destino. | `QueryName;FromTeam;ToTeam;RemoveFrom;RemoveTo`: QueryName e FromTeam são **obrigatórios**; ToTeam, RemoveFrom (bool) e RemoveTo (bool) são opcionais. |
| `AssignDepartmentTeam` | Atribui automaticamente a equipe padrão do departamento. | `QueryName;TeamName1;TeamName2;...`: query que retorna `UserId`, `TeamId`, mais nomes de equipes opcionais. |
| `AssignJobTypeTeam` | Atribui automaticamente a equipe padrão do tipo de job. | `QueryName;TeamName1;TeamName2;...`: igual a AssignDepartmentTeam. |
| `AssignCreatedByTeam` | Atribui o criador do documento a uma equipe. | `QueryName;TeamName1;TeamName2;...`: igual a AssignDepartmentTeam. |
| `AssignCommercialClientProjectManagerTeam` | Atribui o gerente de projeto do cliente comercial. | `QueryName;TeamName1;TeamName2;...`: igual a AssignDepartmentTeam. |

#### Bloquear e desbloquear {#block--unblock}

| Action Type | Descrição | Options |
|-------------|-------------|---------|
| `Block` | Bloqueia o documento atual. | `type1;type2;...`: tipos de bloqueio: `document`, `team`, `workflow`, `comment`. Usa `document` por padrão se estiver vazio. |
| `Unblock` | Desbloqueia o documento atual. | `type1;type2;...`: igual a Block. |
| `BlockChildren` | Bloqueia todos os documentos filhos. | `type1;type2;...`: igual a Block. |
| `UnblockChildren` | Desbloqueia todos os documentos filhos. | `type1;type2;...`: igual a Block. |
| `BlockDocuments` | Bloqueia os documentos retornados por uma query. | `QueryName;type1;type2;...`: o primeiro valor é o nome da query; os demais são tipos de bloqueio. Usa `document` por padrão se nenhum tipo for especificado. |
| `UnblockDocuments` | Desbloqueia os documentos retornados por uma query. | `QueryName;type1;type2;...`: igual a BlockDocuments. |

#### Orçamentos e financeiro {#estimates--financial}

| Action Type | Descrição | Options |
|-------------|-------------|---------|
| `CreateEstimate` | Cria um orçamento a partir do documento atual. | — |
| `Buy` | Dispara uma operação de compra. | `CancelWorkflowStageName`: nome da etapa para cancelar os pedidos de compra existentes antes de comprar novamente. Opcional. |
| `Invoice` | Dispara a geração de uma fatura. | — |
| `InvoiceJob` | Gera uma fatura para um job específico. | `CanInvoiceQueryName;InvoiceSeveral`: nome de query opcional para validar; `InvoiceSeveral` é um booleano que permite várias faturas. |
| `Credit` | Cria uma nota de crédito. | — |
| `ApproveItems` | Aprova os itens de linha do orçamento. | — |
| `DisapproveItems` | Rejeita (desaprova) os itens de linha do orçamento. | — |
| `SynchronizeEstimateStageAndHistory` | Sincroniza a etapa do orçamento com o histórico dele. | — |
| `CreateEstimateVersion` | Cria uma nova versão do orçamento. | — |
| `CloseProjectEstimates` | Fecha todos os orçamentos do projeto. | — |
| `EstimateMerge` | Mescla vários orçamentos. | `DeleteOnCancel;IgnoreStage1;...`: o primeiro elemento pode ser `DeleteOnCancel` (sem diferenciar maiúsculas de minúsculas) ou um nome de etapa; os demais são etapas a ignorar. Opcional. |
| `EstimateUnmerge` | Reverte uma mesclagem de orçamentos. | — |
| `CreateEstimatesFromRequest` | Cria orçamentos a partir de um documento de request. | `QueryName;UpdateValuesQueryName`: primeiro = nome da query (por padrão, `CreateEstimatesFromRequest`); segundo = query opcional para atualizar valores de campos. |
| `ExceedsBudget` | Verifica se o documento excede o orçamento (budget). | `QueryName;RoleName`: query que retorna um booleano + mensagem de erro; nome de papel opcional para ignorar a permissão. |
| `UpdateRealPlannedCost` | Recalcula os custos reais em relação aos planejados. | — |

#### Tempo planejado e cargas de trabalho {#planned-time--workloads}

| Action Type | Descrição | Options |
|-------------|-------------|---------|
| `CreatePlannedHoursFromEstimateItemDetails` | Cria horas planejadas a partir dos itens do orçamento. | — |
| `DeletePlannedHoursFromEstimateItemDetails` | Remove as horas planejadas dos itens do orçamento. | — |
| `CreatePlannedCostsFromEstimateItemDetails` | Cria custos planejados a partir dos itens do orçamento. | — |
| `DeletePlannedCostsFromEstimateItemDetails` | Remove os custos planejados dos itens do orçamento. | — |
| `CreatePlannedDeliverables` | Cria deliverables planejados a partir do orçamento. | `JobSubjectAs`: controla o formato do assunto do job. Usa `EstimateItemDescription` por padrão se estiver vazio. |
| `AddHoursToTimesheet` | Adiciona horas ao timesheet do usuário. | `FromWorkflowStateName`: o nome da etapa do workflow a partir da qual calcular as horas. **Obrigatório.** |
| `CreatePlannedHoursDeliverableFromEstimateItemDetails` | Cria horas planejadas no nível do deliverable. | — |
| `DeletePlannedHoursDeliverableFromEstimateItemDetails` | Remove as horas planejadas no nível do deliverable. | — |
| `DeleteDailyWorkloads` | Exclui as entradas de carga de trabalho diária. | — |
| `CreateJobPlannedHoursFromEstimateItemDetails` | Cria horas planejadas no nível do job a partir dos itens do orçamento. | — |
| `DeleteJobPlannedHoursFromEstimateItemDetails` | Remove as horas planejadas no nível do job dos itens do orçamento. | — |

#### Interação com o usuário e popups {#user-interaction--popups}

| Action Type | Descrição | Options |
|-------------|-------------|---------|
| `RequestMotive` | Mostra um popup de seleção de motivo. | `MotiveId1;MotiveId2;...`: (opcional) restringe os motivos selecionáveis aos IDs listados. Se estiver vazio, todos os motivos ficam disponíveis. |
| `RequestReference` | Pede ao usuário que informe uma referência. | — |
| `RequestMotiveWithRequestedDate` | Mostra um popup de motivo que também pede uma data solicitada. | — |
| `RequestComment` | Pede ao usuário que digite um comentário. | — |
| `RequestFlaggedAssignment` | Pede a seleção de uma atribuição sinalizada. | `AssignmentType1;AssignmentType2;...`: (opcional) restringe os tipos de atribuição selecionáveis. |
| `RemoveFlaggedAssignments` | Remove as atribuições sinalizadas existentes. | — |
| `RequestClientUserFields` | Mostra um popup com os campos de usuário do documento, com os obrigatórios definidos pelo cliente do documento. | `ColumnName1;ColumnName2;...`: (opcional) limita o popup aos campos listados. Se estiver vazio, todos os campos são mostrados. Este valor não torna um campo obrigatório: um campo é obrigatório quando o cliente tem um campo adicional sim/não com o mesmo nome de coluna marcado como sim. Veja [Campos adicionais em uma transição](/docs/administration/workflows/workflow-management#additional-fields-on-a-transition). |
| `RequestUserFields` | Mostra um popup com os campos de usuário do documento. A mudança só é marcada como **Required** quando um campo do popup é obrigatório; caso contrário, é **Suggested**. | `ColumnName1;ColumnName2;...`: (opcional) limita o popup aos campos listados. Se estiver vazio, todos os campos são mostrados. Este valor não torna um campo obrigatório: isso é definido pela opção **Required** do próprio campo em Maintenance > Additional Information. Veja [Campos adicionais em uma transição](/docs/administration/workflows/workflow-management#additional-fields-on-a-transition). |

#### Gestão de documentos e campos {#document--field-management}

| Action Type | Descrição | Options |
|-------------|-------------|---------|
| `CreateVersion` | Cria uma nova versão do documento. | `IncrementParent`: se definido como `IncrementParent` em orçamentos, versiona o orçamento pai. Opcional. |
| `FileUpload` | Abre uma caixa de diálogo de envio de arquivo. | — |
| `Returned` | Marca o documento como devolvido. | — |
| `Request` | Cria um request a partir do documento atual. | — |
| `ActivateDocument` | Ativa um documento desativado. | — |
| `Canceled` | Marca o documento como cancelado. | — |
| `ResetUserFields` | Redefine todos os campos definidos pelo usuário para os valores padrão. | — |
| `ChangeClassification` | Altera a classificação do documento. | `ClassificationName`: o nome da classificação de destino. **Obrigatório.** |
| `SyncApprovalStatus` | Sincroniza o status de aprovação. | — |
| `ChangeEndDateToCurrentDay` | Define a data de término do documento como hoje. | — |
| `IncreaseVersionDigit` | Incrementa o número da versão. | `Digit;UserFieldColumnName`: `Digit` é a posição, começando em 1; `UserFieldColumnName` é o campo de usuário a atualizar (por exemplo, `uf_version`). **Obrigatório.** |
| `DecreaseVersionDigit` | Decrementa o número da versão. | `Digit;UserFieldColumnName`: igual a IncreaseVersionDigit. **Obrigatório.** |
| `UnlinkRequest` | Remove o vínculo com o request de origem. | — |
| `CustomTableWrite` | Grava dados em uma tabela personalizada. | `CustomTableName;QueryName`: ambos **obrigatórios**. Primeiro = nome da tabela personalizada; segundo = query que retorna as linhas a gravar. |
| `UpdateUserFields` | Atualiza campos definidos pelo usuário por meio de uma query. | `QueryName1;QueryName2;...`: as queries precisam retornar `ColumnName`, `Value`, `DataTypeId` e, opcionalmente, `DocumentId` + `DocumentTypeName`. |
| `UpdateFields` | Atualiza campos do documento por meio de uma query. | `QueryName`: a query precisa retornar `DocumentId`, `DocumentTypeName`, `FieldName`, `FieldValue`. |
| `UpdateFieldsValues` | Atualiza valores de campos específicos. | `QueryName1;QueryName2;...`: as queries precisam retornar nomes de colunas, valores, `ActionType` e `DocumentTypeName`. |

#### Criação de documentos e automação {#document-creation--automation}

| Action Type | Descrição | Options |
|-------------|-------------|---------|
| `CreateJobsFromEstimateDeliverableQuantity` | Cria jobs com base nas quantidades de deliverables do orçamento. | `FromTeam;ToTeam;UpdateValuesQueryName`: opcional. FromTeam/ToTeam para copiar atribuições; nome da query para atualizar valores de campos nos jobs criados. |
| `CreateTasksFromJobType` | Cria tarefas com base no modelo do tipo de job. | `TemplateName;FromTeam;ToTeam;CheckQuery;CreateQuery`: o primeiro valor é o nome do modelo (**obrigatório**); os demais são opcionais. |
| `CreateDeliverablesFromRequest` | Cria deliverables a partir de um request. | `QueryName`: usa `CreateDeliverablesFromRequest` por padrão se estiver vazio. |
| `CreateProjectFrom` | Cria um projeto a partir do documento atual. | `QueryName`: usa `CreateProjectFromRequestWorkflowAction` por padrão se estiver vazio. |
| `CopyDescriptionFrom` | Copia a descrição de um documento relacionado. | `QueryName`: a query precisa retornar `DocumentId`, `DocumentTypeName`. **Obrigatório.** |
| `Automation` | Executa uma regra de automação. | `AutomationId;QueryName`: primeiro = GUID da automação (**obrigatório**); segundo = nome de query opcional que fornece o JSON do payload. |
| `SetCompanies` | Define as empresas no documento. | `QueryName`: query que retorna linhas de `CompanyId`. |

#### Integração externa {#external-integration}

| Action Type | Descrição | Options |
|-------------|-------------|---------|
| `SendToExternal` | Envia dados para uma integração externa. | — |
| `ToIntegrate` | Marca o documento para processamento de integração. | — |
| `SendToExternalKeepOnError` | Envia para o sistema externo, mas mantém o documento em caso de erro (não faz rollback). | — |

#### Integração com SAP {#sap-integration}

| Action Type | Descrição | Options |
|-------------|-------------|---------|
| `SendToSap` | Envia o documento para o SAP. | — |
| `ApproveOnSap` | Aprova o documento no SAP. | — |
| `RejectOnSap` | Rejeita o documento no SAP. | — |
| `SendApproveOnSap` | Envia e aprova no SAP em um único passo. | — |
| `ApproveProductionOnSap` | Aprova a produção no SAP. | — |
| `CancelOnSap` | Cancela o documento no SAP. | — |
| `ActivateOnSap` | Ativa o documento no SAP. | — |
