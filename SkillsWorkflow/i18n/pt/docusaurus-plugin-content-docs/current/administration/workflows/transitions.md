---
id: transitions
title: Transições
description: "Uma transição define um caminho que move um documento de uma etapa para outra dentro do mesmo workflow."
sidebar_label: Transições
sidebar_position: 4
---

## O que é uma transição? {#what-is-a-transition}

Uma **transição** (transition) define um caminho que move um documento de uma [etapa](/docs/administration/workflows/stages) para outra dentro do mesmo workflow. Por exemplo, "Submit for Review" pode mover um documento de *Draft* para *In Review*.

As transições são o mecanismo central para controlar **como** e **quando** os documentos avançam no seu ciclo de vida.

---

## Propriedades {#properties}

| Propriedade | Descrição |
|----------|-------------|
| **Name** | O nome de apresentação mostrado aos utilizadores (por exemplo, "Approve", "Reject"). |
| **From Stage** | A etapa em que o documento tem de estar para executar esta transição. |
| **To Stage** | A etapa para onde o documento passa depois da execução. |
| **Order** | Ordem de apresentação na interface quando há várias transições disponíveis. |
| **Icon** | Um ícone opcional apresentado junto ao botão da transição. |
| **Is Default** | Indica se esta é a transição por omissão (pré-selecionada na interface). |
| **Request Confirmation** | Se estiver ativo, mostra uma caixa de diálogo de confirmação antes de executar. |
| **Message Text** | Mensagem personalizada mostrada na caixa de diálogo de confirmação. |
| **Comment Required** | O utilizador tem de introduzir um comentário para executar a transição. |
| **Hours Required** | O utilizador tem de registar horas antes de executar a transição. |
| **File Upload Required** | O utilizador tem de carregar um ficheiro antes de executar a transição. |
| **File Upload Folder** | A pasta de destino dos carregamentos de ficheiros obrigatórios. |
| **User Must Be In Team** | Só os utilizadores que estão na equipa do documento podem executar a transição. |
| **Must Send Notification** | É enviada uma notificação quando a transição é executada. |

<figure>

![img-box-shadow-sm](/img/workflow-management/transition-settings.png)
<figcaption>Propriedades da transição no Workflow Management. Message Text aparece como Confirmation text e as opções obrigatórias em Requirements.</figcaption>
</figure>

---

## Roles da transição {#transition-roles}

As transições podem ser **restringidas por role de segurança**. Só os utilizadores que têm uma das roles permitidas podem executar a transição.

| Propriedade | Descrição |
|----------|-------------|
| **Role** | A role de segurança autorizada a executar a transição. |
| **Check Limits** | Se estiver ativo, a role só é válida dentro de um intervalo de valores. |
| **Start Value / End Value** | O intervalo de valores para restrições baseadas em limites (por exemplo, limites de montante de aprovação). |

<figure>

![img-box-shadow-sm](/img/workflow-management/transition-roles.png)
<figcaption>Roles da transição no Workflow Management. Check value limits mostra os valores From e To.</figcaption>
</figure>

:::tip Exemplo
Pode configurar uma transição "Approve" disponível apenas para utilizadores com a role "Manager", e uma transição separada "Approve (Senior)" para montantes acima de €50,000 que exige a role "Director" com os valores de limite adequados.
:::

---

## Motivos da transição {#transition-motives}

Um **motivo** (motive) é uma razão que o utilizador tem de selecionar ao executar uma transição. Os motivos são normalmente usados em rejeições ou cancelamentos para recolher feedback estruturado.

| Propriedade | Descrição |
|----------|-------------|
| **Description** | O texto do motivo mostrado ao utilizador (por exemplo, "Budget exceeded", "Client request"). |
| **Active** | Indica se este motivo está atualmente disponível para seleção. |

<figure>

![img-box-shadow-sm](/img/workflow-management/transition-motives.png)
<figcaption>Motivos da transição no Workflow Management.</figcaption>
</figure>

---

## Ações personalizadas da transição {#transition-custom-actions}

As **ações personalizadas** (custom actions) são scripts ou plugins que são executados quando uma transição é disparada. Estendem o workflow com lógica de negócio personalizada, para além dos tipos de ação incorporados.

---

## Query de validação {#validation-query}

Uma transição pode ter uma **query de validação** que verifica se a transição pode prosseguir. A query recebe o ID do documento atual e tem de devolver `1` se a transição puder ser executada.

Isto é útil para impor regras de negócio que vão além das simples verificações de role e de etapa.

| Parâmetro | Tipo | Descrição |
|-----------|------|-------------|
| `CurrentDocumentId` | Uniqueidentifier | O ID do documento que tenta a transição. |

A query deve devolver `1` se for válida. Se for inválida, pode devolver uma mensagem a explicar por que razão a transição foi bloqueada.

:::note
Configure a query de validação no campo **Validate Query Name** da transição.
:::

---

## Ações da transição {#transition-actions}

As **ações** (actions) são operações automáticas disparadas quando uma transição é executada. Cada ação tem um **tipo** que determina o que ela faz. Uma transição pode ter várias ações, que correm em sequência.

### Como usar {#how-to-use}

Ao configurar uma ação de transição:
1. Selecione o **Action Type** na lista abaixo
2. Algumas ações exigem um valor em **Options** (normalmente o nome de uma query)
3. A ação é disparada automaticamente quando a transição é executada

<figure>

![img-box-shadow-sm](/img/workflow-management/transition-actions.png)
<figcaption>Uma ação de transição no Workflow Management, com o campo de valor por baixo do tipo de ação.</figcaption>
</figure>

Para editar transições num diagrama, use o [Workflow Management](/docs/administration/workflows/workflow-management).

### Ações de fonte de dados {#data-source-actions}

Estas ações executam uma query e usam os resultados para realizar operações. Configure-as colocando no campo Options o nome da sua query.

#### Bloquear / desbloquear documentos {#block--unblock-documents}

Bloqueia ou desbloqueia uma lista de documentos devolvida por uma query.

**Tipos de ação:** `BlockDocuments`, `UnblockDocuments`, `Block`, `Unblock`, `BlockChildren`, `UnblockChildren`

| Parâmetro da query | Tipo | Descrição |
|----------------|------|-------------|
| `CurrentDocumentId` | Uniqueidentifier | O ID do documento que executa a transição. |

---

#### Alterar a etapa de documentos {#change-documents-stage}

Altera a etapa dos documentos devolvidos por uma query para uma etapa de destino especificada.

**Tipos de ação:** `ChangeDocumentsStage`, `ChangeChildTaskStage`, `ChangeJobsStage`, `ChangeProjectStage`, `ChangeProjectsStage`, `ChangeEstimatesStage`, `ChangePurchaseOrderStage`, `ChangeBillStage`, `ChangeRelatedEstimateStage`, `SetChildrenStage`, `SetParentStage`, `UpdateParentStage`

A query tem de devolver estas colunas:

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

#### Atribuir equipa {#assign-team}

Atribui utilizadores a equipas no documento atual com base nos resultados de uma query.

**Tipos de ação:** `AssignTeam`, `Assign`, `RequiredAssign`, `AssignDepartmentTeam`, `AssignJobTypeTeam`, `AssignCreatedByTeam`, `AssignCommercialClientProjectManagerTeam`, `AssignTeamFromClientMarkets`, `AssignTeamFromClientBrands`, `AssignAdminResponsible`

| Parâmetro da query | Tipo | Obrigatório | Descrição |
|----------------|------|----------|-------------|
| `CurrentDocumentId` | Uniqueidentifier | Sim | O documento que executa a transição. |
| `CurrentUserId` | Uniqueidentifier | Não | O utilizador que dispara a transição. |

A query tem de devolver:

| Coluna | Tipo | Descrição |
|--------|------|-------------|
| `UserId` | Uniqueidentifier | O utilizador a atribuir. |
| `TeamId` | Uniqueidentifier | O tipo de atribuição (equipa) onde colocar o utilizador. |

---

### Referência de todos os tipos de ação {#all-action-types-reference}

Abaixo está a lista completa dos tipos de ação disponíveis para as transições, organizada por categoria.

:::info Convenções de Options
- Vários valores são separados por **ponto e vírgula** (`;`)
- Os nomes de etapas, de equipas e de queries **distinguem maiúsculas de minúsculas**
- Um travessão (—) na coluna Options significa que não é necessária nenhuma configuração
:::

#### Alterações de etapa e de estado {#stage--status-changes}

| Tipo de ação | Descrição | Options |
|-------------|-------------|---------|
| `CompleteState` | Marca o estado atual como concluído. | — |
| `ChangeDependentTaskStatusTo` | Altera o estado das tarefas dependentes. | `StageName`: nome da etapa de destino. Por omissão é `Ready` se estiver vazio. |
| `ChangeChildTaskStage` | Altera a etapa das tarefas filhas. | — (usa a etapa de destino da transição) |
| `ChangeJobsStage` | Altera a etapa dos jobs relacionados. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: o primeiro valor é a etapa de destino; os restantes valores são etapas a ignorar. **Obrigatório.** |
| `ChangeProjectStage` | Altera a etapa do projeto pai. | `StageName`: etapa de destino do projeto. |
| `ChangeProjectsStage` | Altera a etapa de vários projetos. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: o mesmo padrão de ChangeJobsStage. |
| `ChangeEstimatesStage` | Altera a etapa dos orçamentos relacionados. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: o mesmo padrão de ChangeJobsStage. |
| `ChangePurchaseOrderStage` | Altera a etapa das ordens de compra relacionadas. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: o mesmo padrão de ChangeJobsStage. |
| `ChangeBillStage` | Altera a etapa das faturas relacionadas. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: o mesmo padrão de ChangeJobsStage. **Obrigatório.** |
| `UpdateParentStage` | Atualiza a etapa do documento pai. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: o mesmo padrão de ChangeJobsStage. **Obrigatório.** |
| `ChildrenStageIn` | **Apenas validação**: bloqueia a transição se algum filho NÃO estiver numa das etapas indicadas. | `StageName1;StageName2;...`: nomes das etapas permitidas. **Obrigatório.** |
| `SetChildrenStage` | Coloca todos os filhos numa etapa específica. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: o mesmo padrão de ChangeJobsStage. **Obrigatório.** |
| `SetParentStage` | Coloca o documento pai numa etapa específica. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: o mesmo padrão de ChangeJobsStage. |
| `ChangeDocumentsStage` | Altera a etapa dos documentos devolvidos por uma query. | `QueryName1;QueryName2;...`: nomes de queries separados por ponto e vírgula. Cada query tem de devolver `DocumentTypeName`, `DocumentId`, `ToWorkflowStageName`. |
| `ChangeRelatedEstimateStage` | Altera a etapa do orçamento relacionado. | `ExternalId`: o ExternalId da transição de etapa a fazer corresponder. |
| `ChangeRelatedQuoteStatus` | Altera o estado das cotações relacionadas. | `true` ou `false`: `true` aprova, `false` desaprova os itens da cotação. |
| `ChangeEstimateExternalStatusTo` | Atualiza o estado externo de um orçamento. | `StatusValue`: o valor de estado externo a definir. |
| `ChangeDeliverableExternalStatusTo` | Atualiza o estado externo de um deliverable. | `StatusValue`: o valor de estado externo a definir. |
| `ChangeDeliverableOrEstimateExternalStatusTo` | Atualiza o estado externo de um deliverable ou de um orçamento. | `StatusValue`: o valor de estado externo a definir. |

#### Equipa e atribuição {#team--assignment}

| Tipo de ação | Descrição | Options |
|-------------|-------------|---------|
| `Assign` | Atribui utilizadores a equipas (tratado na interface). | — |
| `RequiredAssign` | Valida que existem atribuições de equipa; se não existirem, bloqueia a transição. | — |
| `AssignAdminResponsible` | Atribui o utilizador responsável administrativo. | `TeamName1;TeamName2;...`: equipas onde atribuir os responsáveis administrativos. |
| `UpdateProjectAssignments` | Sincroniza as atribuições de equipa do projeto. | — |
| `CopyTeamFromRequest` | Copia a equipa do pedido ligado. | `TeamName1;TeamName2;...`: nomes das equipas a copiar. **Obrigatório.** |
| `CopyTeamFromParent` | Copia a equipa do documento pai. | `TeamName1;TeamName2;...`: nomes das equipas a copiar. **Obrigatório.** |
| `AssignTeamFromClientMarkets` | Atribui equipas com base na configuração de mercados do cliente. | `ColumnName;TeamName1;TeamName2;...`: o primeiro valor é o nome da coluna na tabela de mercados do cliente; os restantes são nomes de equipas. **Obrigatório.** |
| `CopyFromTeamToTeam` | Copia membros de uma equipa para outra. | `FromTeam;ToTeam;RemoveFrom;RemoveTo`: os dois primeiros são **obrigatórios**; `RemoveFrom` / `RemoveTo` são booleanos opcionais (`true`/`false`). |
| `MoveFromTeamToTeam` | Move membros de uma equipa para outra. | `FromTeam;ToTeam`: ambos **obrigatórios**. |
| `RemoveTeam` | Remove todos os membros de uma equipa. | `TeamName`: a equipa a limpar. **Obrigatório.** |
| `CopyTeamToFinancialCreatedDocuments` | Copia a equipa para os documentos financeiros acabados de criar. | `FromTeam;ToTeam`: usado como complemento de Invoice/InvoiceJob. |
| `CopyTeamToCreatedPurchaseOrders` | Copia a equipa para as ordens de compra acabadas de criar. | `FromTeam;ToTeam`: usado como complemento de Buy. |
| `AssignTeamFromClientBrands` | Atribui equipas com base na configuração de marcas do cliente. | `ColumnName;TeamName1;TeamName2;...`: o mesmo padrão de AssignTeamFromClientMarkets. **Obrigatório.** |
| `AssignTeam` | Atribui utilizadores a equipas através de uma query (ação de fonte de dados). | `QueryName1;QueryName2;...`: as queries têm de devolver `UserId`, `TeamId`. |
| `CopyFromTeamToTeamByQuery` | Copia membros de equipa usando uma query para determinar a origem e o destino. | `QueryName;FromTeam;ToTeam;RemoveFrom;RemoveTo`: QueryName e FromTeam **obrigatórios**; ToTeam, RemoveFrom (bool), RemoveTo (bool) opcionais. |
| `AssignDepartmentTeam` | Atribui automaticamente a equipa por omissão do departamento. | `QueryName;TeamName1;TeamName2;...`: query que devolve `UserId`, `TeamId`, mais nomes de equipas opcionais. |
| `AssignJobTypeTeam` | Atribui automaticamente a equipa por omissão do tipo de job. | `QueryName;TeamName1;TeamName2;...`: igual a AssignDepartmentTeam. |
| `AssignCreatedByTeam` | Atribui o criador do documento a uma equipa. | `QueryName;TeamName1;TeamName2;...`: igual a AssignDepartmentTeam. |
| `AssignCommercialClientProjectManagerTeam` | Atribui o gestor de projeto do cliente comercial. | `QueryName;TeamName1;TeamName2;...`: igual a AssignDepartmentTeam. |

#### Bloquear e desbloquear {#block--unblock}

| Tipo de ação | Descrição | Options |
|-------------|-------------|---------|
| `Block` | Bloqueia o documento atual. | `type1;type2;...`: tipos de bloqueio: `document`, `team`, `workflow`, `comment`. Por omissão é `document` se estiver vazio. |
| `Unblock` | Desbloqueia o documento atual. | `type1;type2;...`: igual a Block. |
| `BlockChildren` | Bloqueia todos os documentos filhos. | `type1;type2;...`: igual a Block. |
| `UnblockChildren` | Desbloqueia todos os documentos filhos. | `type1;type2;...`: igual a Block. |
| `BlockDocuments` | Bloqueia os documentos devolvidos por uma query. | `QueryName;type1;type2;...`: o primeiro valor é o nome da query; os restantes são tipos de bloqueio. Por omissão é `document` se não forem indicados tipos. |
| `UnblockDocuments` | Desbloqueia os documentos devolvidos por uma query. | `QueryName;type1;type2;...`: igual a BlockDocuments. |

#### Orçamentos e área financeira {#estimates--financial}

| Tipo de ação | Descrição | Options |
|-------------|-------------|---------|
| `CreateEstimate` | Cria um orçamento a partir do documento atual. | — |
| `Buy` | Dispara uma operação de compra. | `CancelWorkflowStageName`: nome da etapa para cancelar as ordens de compra existentes antes de voltar a comprar. Opcional. |
| `Invoice` | Dispara a geração de uma fatura. | — |
| `InvoiceJob` | Gera uma fatura para um job específico. | `CanInvoiceQueryName;InvoiceSeveral`: nome de query opcional para validar; `InvoiceSeveral` é um booleano que permite várias faturas. |
| `Credit` | Cria uma nota de crédito. | — |
| `ApproveItems` | Aprova as linhas do orçamento. | — |
| `DisapproveItems` | Rejeita (desaprova) as linhas do orçamento. | — |
| `SynchronizeEstimateStageAndHistory` | Sincroniza a etapa do orçamento com o seu histórico. | — |
| `CreateEstimateVersion` | Cria uma nova versão do orçamento. | — |
| `CloseProjectEstimates` | Fecha todos os orçamentos do projeto. | — |
| `EstimateMerge` | Junta vários orçamentos. | `DeleteOnCancel;IgnoreStage1;...`: o primeiro elemento pode ser `DeleteOnCancel` (sem distinção de maiúsculas e minúsculas) ou um nome de etapa; os restantes são etapas a ignorar. Opcional. |
| `EstimateUnmerge` | Reverte uma junção de orçamentos. | — |
| `CreateEstimatesFromRequest` | Cria orçamentos a partir de um documento de pedido. | `QueryName;UpdateValuesQueryName`: primeiro = nome da query (por omissão `CreateEstimatesFromRequest`); segundo = query opcional para atualizar valores de campos. |
| `ExceedsBudget` | Verifica se o documento excede o orçamento. | `QueryName;RoleName`: query que devolve um booleano + mensagem de erro; nome de role opcional para contornar a permissão. |
| `UpdateRealPlannedCost` | Recalcula os custos reais face aos planeados. | — |

#### Tempo planeado e cargas de trabalho {#planned-time--workloads}

| Tipo de ação | Descrição | Options |
|-------------|-------------|---------|
| `CreatePlannedHoursFromEstimateItemDetails` | Cria horas planeadas a partir dos itens do orçamento. | — |
| `DeletePlannedHoursFromEstimateItemDetails` | Remove horas planeadas dos itens do orçamento. | — |
| `CreatePlannedCostsFromEstimateItemDetails` | Cria custos planeados a partir dos itens do orçamento. | — |
| `DeletePlannedCostsFromEstimateItemDetails` | Remove custos planeados dos itens do orçamento. | — |
| `CreatePlannedDeliverables` | Cria deliverables planeados a partir do orçamento. | `JobSubjectAs`: controla o formato do assunto do job. Por omissão é `EstimateItemDescription` se estiver vazio. |
| `AddHoursToTimesheet` | Adiciona horas à timesheet do utilizador. | `FromWorkflowStateName`: o nome da etapa do workflow a partir da qual calcular as horas. **Obrigatório.** |
| `CreatePlannedHoursDeliverableFromEstimateItemDetails` | Cria horas planeadas ao nível do deliverable. | — |
| `DeletePlannedHoursDeliverableFromEstimateItemDetails` | Remove horas planeadas ao nível do deliverable. | — |
| `DeleteDailyWorkloads` | Elimina os registos de carga de trabalho diária. | — |
| `CreateJobPlannedHoursFromEstimateItemDetails` | Cria horas planeadas ao nível do job a partir dos itens do orçamento. | — |
| `DeleteJobPlannedHoursFromEstimateItemDetails` | Remove horas planeadas ao nível do job dos itens do orçamento. | — |

#### Interação com o utilizador e popups {#user-interaction--popups}

| Tipo de ação | Descrição | Options |
|-------------|-------------|---------|
| `RequestMotive` | Mostra um popup de seleção de motivo. | `MotiveId1;MotiveId2;...`: (opcional) restringe os motivos selecionáveis aos IDs indicados. Se estiver vazio, todos os motivos ficam disponíveis. |
| `RequestReference` | Pede ao utilizador que introduza uma referência. | — |
| `RequestMotiveWithRequestedDate` | Mostra um popup de motivo que também pede uma data pretendida. | — |
| `RequestComment` | Pede ao utilizador que introduza um comentário. | — |
| `RequestFlaggedAssignment` | Pede a seleção de uma atribuição sinalizada. | `AssignmentType1;AssignmentType2;...`: (opcional) restringe os tipos de atribuição selecionáveis. |
| `RemoveFlaggedAssignments` | Remove as atribuições sinalizadas existentes. | — |
| `RequestClientUserFields` | Mostra um popup com os campos de utilizador do documento, com os obrigatórios definidos pelo cliente do documento. | `ColumnName1;ColumnName2;...`: (opcional) limita o popup aos campos indicados. Se estiver vazio, são mostrados todos os campos. Este valor não torna um campo obrigatório: um campo é obrigatório quando o cliente tem um campo adicional sim/não com o mesmo nome de coluna definido como sim. Consulte [Campos adicionais numa transição](/docs/administration/workflows/workflow-management#additional-fields-on-a-transition). |
| `RequestUserFields` | Mostra um popup com os campos de utilizador do documento. O movimento só é marcado como **Required** quando um campo do popup é obrigatório; caso contrário é **Suggested**. | `ColumnName1;ColumnName2;...`: (opcional) limita o popup aos campos indicados. Se estiver vazio, são mostrados todos os campos. Este valor não torna um campo obrigatório: isso é a opção **Required** do próprio campo em Maintenance > Additional Information. Consulte [Campos adicionais numa transição](/docs/administration/workflows/workflow-management#additional-fields-on-a-transition). |

#### Gestão de documentos e de campos {#document--field-management}

| Tipo de ação | Descrição | Options |
|-------------|-------------|---------|
| `CreateVersion` | Cria uma nova versão do documento. | `IncrementParent`: se estiver definido como `IncrementParent` em orçamentos, cria a versão do orçamento pai. Opcional. |
| `FileUpload` | Abre uma caixa de diálogo de carregamento de ficheiro. | — |
| `Returned` | Marca o documento como devolvido. | — |
| `Request` | Cria um pedido a partir do documento atual. | — |
| `ActivateDocument` | Ativa um documento desativado. | — |
| `Canceled` | Marca o documento como cancelado. | — |
| `ResetUserFields` | Repõe todos os campos definidos pelo utilizador nos seus valores por omissão. | — |
| `ChangeClassification` | Altera a classificação do documento. | `ClassificationName`: o nome da classificação de destino. **Obrigatório.** |
| `SyncApprovalStatus` | Sincroniza o estado de aprovação. | — |
| `ChangeEndDateToCurrentDay` | Define a data de fim do documento como hoje. | — |
| `IncreaseVersionDigit` | Incrementa o número de versão. | `Digit;UserFieldColumnName`: `Digit` é a posição a partir de 1; `UserFieldColumnName` é o campo de utilizador a atualizar (por exemplo, `uf_version`). **Obrigatório.** |
| `DecreaseVersionDigit` | Decrementa o número de versão. | `Digit;UserFieldColumnName`: igual a IncreaseVersionDigit. **Obrigatório.** |
| `UnlinkRequest` | Remove a ligação ao pedido de origem. | — |
| `CustomTableWrite` | Escreve dados numa tabela personalizada. | `CustomTableName;QueryName`: ambos **obrigatórios**. Primeiro = nome da tabela personalizada; segundo = query que devolve as linhas a escrever. |
| `UpdateUserFields` | Atualiza campos definidos pelo utilizador através de uma query. | `QueryName1;QueryName2;...`: as queries têm de devolver `ColumnName`, `Value`, `DataTypeId` e, opcionalmente, `DocumentId` + `DocumentTypeName`. |
| `UpdateFields` | Atualiza campos do documento através de uma query. | `QueryName`: a query tem de devolver `DocumentId`, `DocumentTypeName`, `FieldName`, `FieldValue`. |
| `UpdateFieldsValues` | Atualiza valores de campos específicos. | `QueryName1;QueryName2;...`: as queries têm de devolver nomes de colunas, valores, `ActionType` e `DocumentTypeName`. |

#### Criação de documentos e automação {#document-creation--automation}

| Tipo de ação | Descrição | Options |
|-------------|-------------|---------|
| `CreateJobsFromEstimateDeliverableQuantity` | Cria jobs com base nas quantidades de deliverables do orçamento. | `FromTeam;ToTeam;UpdateValuesQueryName`: opcional. FromTeam/ToTeam para copiar atribuições; nome de query para atualizar valores de campos nos jobs criados. |
| `CreateTasksFromJobType` | Cria tarefas com base no modelo do tipo de job. | `TemplateName;FromTeam;ToTeam;CheckQuery;CreateQuery`: o primeiro valor é o nome do modelo (**obrigatório**); os restantes são opcionais. |
| `CreateDeliverablesFromRequest` | Cria deliverables a partir de um pedido. | `QueryName`: por omissão é `CreateDeliverablesFromRequest` se estiver vazio. |
| `CreateProjectFrom` | Cria um projeto a partir do documento atual. | `QueryName`: por omissão é `CreateProjectFromRequestWorkflowAction` se estiver vazio. |
| `CopyDescriptionFrom` | Copia a descrição de um documento relacionado. | `QueryName`: a query tem de devolver `DocumentId`, `DocumentTypeName`. **Obrigatório.** |
| `Automation` | Executa uma regra de automação. | `AutomationId;QueryName`: primeiro = GUID da automação (**obrigatório**); segundo = nome de query opcional que fornece o JSON do payload. |
| `SetCompanies` | Define as empresas no documento. | `QueryName`: query que devolve linhas com `CompanyId`. |

#### Integração externa {#external-integration}

| Tipo de ação | Descrição | Options |
|-------------|-------------|---------|
| `SendToExternal` | Envia dados para uma integração externa. | — |
| `ToIntegrate` | Marca o documento para processamento de integração. | — |
| `SendToExternalKeepOnError` | Envia para o sistema externo mas mantém o documento em caso de erro (não reverte). | — |

#### Integração com SAP {#sap-integration}

| Tipo de ação | Descrição | Options |
|-------------|-------------|---------|
| `SendToSap` | Envia o documento para o SAP. | — |
| `ApproveOnSap` | Aprova o documento no SAP. | — |
| `RejectOnSap` | Rejeita o documento no SAP. | — |
| `SendApproveOnSap` | Envia e aprova no SAP num só passo. | — |
| `ApproveProductionOnSap` | Aprova a produção no SAP. | — |
| `CancelOnSap` | Cancela o documento no SAP. | — |
| `ActivateOnSap` | Ativa o documento no SAP. | — |
