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

**Tipos de ação:** `BlockDocuments`, `UnblockDocuments`

| Parâmetro da query | Tipo | Descrição |
|----------------|------|-------------|
| `CurrentDocumentId` | Uniqueidentifier | O ID do documento que executa a transição. |

---

#### Alterar a etapa de documentos {#change-documents-stage}

Altera a etapa dos documentos devolvidos por uma query para uma etapa de destino especificada.

**Tipos de ação:** `ChangeDocumentsStage`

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

**Tipos de ação:** `AssignTeam`, `AssignDepartmentTeam`, `AssignJobTypeTeam`, `AssignCreatedByTeam`, `AssignCommercialClientProjectManagerTeam`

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
| `ChangeDependentTaskStatusTo` | Num job, move os jobs que dependem dele para a etapa indicada no valor (`Ready` se o valor estiver vazio), quando o workflow deles tem uma transição para essa etapa. | `StageName`: nome da etapa de destino. Por omissão é `Ready` se estiver vazio. |
| `ChangeChildTaskStage` | Num job, move os jobs filhos que não estão cancelados para a etapa em que o job entra, quando o workflow deles tem uma transição para essa etapa. | — (usa a etapa de destino da transição) |
| `ChangeJobsStage` | Num projeto, coloca os jobs que não estão cancelados na primeira etapa indicada no valor. Num orçamento, faz o mesmo aos jobs ligados às suas linhas. | `ToStageName;StopStage1;StopStage2;...`: o primeiro valor é a etapa de destino. A ação para no primeiro job que encontra numa das restantes etapas, e os jobs seguintes não são alterados. **Obrigatório.** |
| `ChangeProjectStage` | Num job ou num orçamento, move o projeto para a etapa indicada no valor. Não corre quando a mesma transição tem ChangeJobsStage. | `StageName`: etapa de destino do projeto. |
| `ChangeProjectsStage` | Num contrato, move os projetos que não estão cancelados para a etapa indicada no valor. | `StageName`: a etapa de destino dos projetos. |
| `ChangeEstimatesStage` | Num projeto ou num job, move os orçamentos que não estão cancelados para a primeira etapa indicada no valor. | `ToStageName;StopStage1;StopStage2;...`: o mesmo padrão de ChangeJobsStage. |
| `ChangePurchaseOrderStage` | Num orçamento, ou num job ligado a uma linha de orçamento, move as ordens de compra relacionadas para a primeira etapa indicada no valor. | `ToStageName;StopStage1;StopStage2;...`: o mesmo padrão de ChangeJobsStage. O valor tem de conter um ponto e vírgula, mesmo quando só tem a etapa de destino (`ToStageName;`). |
| `ChangeBillStage` | Num orçamento, ou num job ligado a uma linha de orçamento, move as faturas relacionadas para a primeira etapa indicada no valor. | `ToStageName;StopStage1;StopStage2;...`: o mesmo padrão de ChangeJobsStage. O valor tem de conter um ponto e vírgula, mesmo quando só tem a etapa de destino (`ToStageName;`). **Obrigatório.** |
| `UpdateParentStage` | Num job, move o job pai para a primeira etapa indicada no valor. Um job sem job pai move o projeto, e um job sem projeto move o orçamento ligado. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: o primeiro valor é a etapa de destino. O pai não é alterado quando está numa das restantes etapas. **Obrigatório.** |
| `ChildrenStageIn` | Num job, bloqueia a transição quando um dos jobs filhos diretos está numa etapa que não consta do valor. Não altera nada. | `StageName1;StageName2;...`: nomes das etapas permitidas. **Obrigatório.** |
| `SetChildrenStage` | Num job ou num orçamento, coloca os jobs filhos ou os orçamentos filhos na primeira etapa indicada no valor, exceto os cancelados e os que estão numa das outras etapas indicadas. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: o primeiro valor é a etapa de destino. Os filhos que estão numa das restantes etapas não são alterados. **Obrigatório.** |
| `SetParentStage` | Num job ou num orçamento, coloca o job pai ou o orçamento pai na primeira etapa indicada no valor, exceto se o pai estiver cancelado ou numa das outras etapas indicadas. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: o primeiro valor é a etapa de destino. O pai não é alterado quando está numa das restantes etapas. |
| `ChangeDocumentsStage` | Corre as queries indicadas no valor e move cada documento devolvido para a etapa que a query indica para ele. | `QueryName1;QueryName2;...`: nomes de queries separados por ponto e vírgula. Cada query tem de devolver `DocumentTypeName`, `DocumentId`, `WorkflowStageId`. |
| `ChangeRelatedEstimateStage` | Num orçamento ou numa ordem de compra, corre nos orçamentos relacionados a transição cujo **Id no outro sistema** é igual ao valor. | `ExternalId`: o ExternalId da transição de etapa a fazer corresponder. |
| `ChangeRelatedQuoteStatus` | Numa ordem de compra, marca as linhas correspondentes do orçamento relacionado como aprovadas quando o valor é `true`, e como não aprovadas caso contrário. | `true` ou `false`: `true` aprova, `false` desaprova os itens da cotação. |
| `ChangeEstimateExternalStatusTo` | Num orçamento, ou num job com orçamento ligado, coloca na fila um pedido para alterar o estado do orçamento no sistema integrado para o estado indicado no valor. O orçamento precisa de um Id no outro sistema. | `StatusValue`: o valor de estado externo a definir. |
| `ChangeDeliverableExternalStatusTo` | Num job que tem um Id no outro sistema, coloca na fila um pedido para alterar o estado do job no sistema integrado para o estado indicado no valor. | `StatusValue`: o valor de estado externo a definir. |
| `ChangeDeliverableOrEstimateExternalStatusTo` | Coloca na fila um pedido para alterar o estado no sistema integrado para o estado indicado no valor: para o orçamento quando o documento é um orçamento ou um job com orçamento ligado, e para o job caso contrário. | `StatusValue`: o valor de estado externo a definir. |

#### Equipa e atribuição {#team--assignment}

| Tipo de ação | Descrição | Options |
|-------------|-------------|---------|
| `Assign` | Sugere atribuir pessoas na publicação que move o documento. | — |
| `RequiredAssign` | Bloqueia a transição exceto se a publicação que move o documento também atribuir pelo menos uma pessoa. | — |
| `AssignAdminResponsible` | Numa despesa, atribui os responsáveis administrativos ativos de quem a criou, em cada equipa indicada no valor. | `TeamName1;TeamName2;...`: equipas onde atribuir os responsáveis administrativos. |
| `UpdateProjectAssignments` | Alinha a equipa do projeto com os seus documentos: adiciona as pessoas atribuídas nos jobs, orçamentos, ordens de compra, faturas e notas de crédito, e remove as atribuições não protegidas do projeto que não estão em nenhum deles. | — |
| `CopyTeamFromRequest` | Num projeto criado a partir de um pedido, copia para o projeto as pessoas atribuídas no pedido, para cada equipa indicada no valor. | `TeamName1;TeamName2;...`: nomes das equipas a copiar. **Obrigatório.** |
| `CopyTeamFromParent` | Num job ou num orçamento, copia as pessoas atribuídas no job pai ou no orçamento pai, para cada equipa indicada no valor. | `TeamName1;TeamName2;...`: nomes das equipas a copiar. **Obrigatório.** |
| `AssignTeamFromClientMarkets` | Num pedido, atribui nas equipas indicadas no valor os utilizadores ativos do cliente cujo campo de utilizador contém um dos mercados do pedido. O valor começa pelo nome da coluna desse campo. | `ColumnName;TeamName1;TeamName2;...`: o primeiro valor é o nome da coluna na tabela de mercados do cliente; os restantes são nomes de equipas. **Obrigatório.** |
| `CopyFromTeamToTeam` | Copia as pessoas do documento da primeira equipa indicada no valor para a segunda. | `FromTeam;ToTeam;RemoveFrom;RemoveTo`: os dois primeiros são **obrigatórios**; `RemoveFrom` / `RemoveTo` são booleanos opcionais (`true`/`false`). |
| `MoveFromTeamToTeam` | Move as pessoas do documento da primeira equipa indicada no valor para a segunda: são adicionadas à segunda equipa e removidas da primeira. | `FromTeam;ToTeam`: ambos **obrigatórios**. |
| `RemoveTeam` | Remove do documento todas as pessoas atribuídas na equipa indicada no valor. | `TeamName`: a equipa a limpar. **Obrigatório.** |
| `CopyTeamToFinancialCreatedDocuments` | Só funciona com Invoice ou InvoiceJob na mesma transição: copia as pessoas do orçamento da primeira equipa indicada no valor para a segunda equipa nas faturas e notas de crédito de cliente que essas ações criam. | `FromTeam;ToTeam`: usado como complemento de Invoice/InvoiceJob. |
| `CopyTeamToCreatedPurchaseOrders` | Só funciona com Buy na mesma transição: copia as pessoas do orçamento da primeira equipa indicada no valor para a segunda equipa nas ordens de compra que o Buy cria. | `FromTeam;ToTeam`: usado como complemento de Buy. |
| `AssignTeamFromClientBrands` | Num pedido, atribui nas equipas indicadas no valor os utilizadores ativos do cliente cujo campo de utilizador contém a marca do pedido. O valor começa pelo nome da coluna desse campo. | `ColumnName;TeamName1;TeamName2;...`: o mesmo padrão de AssignTeamFromClientMarkets. **Obrigatório.** |
| `AssignTeam` | Atribui ao documento as pessoas devolvidas pelas queries indicadas no valor. Cada linha indica um utilizador e a equipa em que fica. | `QueryName1;QueryName2;...`: as queries têm de devolver `UserId`, `TeamId`. |
| `CopyFromTeamToTeamByQuery` | Atribui à equipa de destino os utilizadores devolvidos por uma query. O valor é o nome da query, a equipa de origem e a equipa de destino. | `QueryName;FromTeam;ToTeam;RemoveFrom;RemoveTo`: QueryName e FromTeam **obrigatórios**; ToTeam, RemoveFrom (bool), RemoveTo (bool) opcionais. |
| `AssignDepartmentTeam` | Atribui ao documento os utilizadores e as equipas devolvidos por uma query. O valor é o nome da query seguido dos nomes das equipas passados à query. | `QueryName;TeamName1;TeamName2;...`: query que devolve `UserId`, `TeamId`, mais nomes de equipas opcionais. |
| `AssignJobTypeTeam` | Funciona como AssignDepartmentTeam. A query indicada no valor decide quem é atribuído. | `QueryName;TeamName1;TeamName2;...`: igual a AssignDepartmentTeam. |
| `AssignCreatedByTeam` | Funciona como AssignDepartmentTeam. A query indicada no valor decide quem é atribuído. | `QueryName;TeamName1;TeamName2;...`: igual a AssignDepartmentTeam. |
| `AssignCommercialClientProjectManagerTeam` | Funciona como AssignDepartmentTeam. A query indicada no valor decide quem é atribuído. | `QueryName;TeamName1;TeamName2;...`: igual a AssignDepartmentTeam. |

#### Bloquear e desbloquear {#block--unblock}

| Tipo de ação | Descrição | Options |
|-------------|-------------|---------|
| `Block` | Bloqueia o documento atual. O valor indica o que bloquear: `document`, `team`, `workflow`, `comment`, `description`. Um valor vazio bloqueia `document`. | `type1;type2;...`: o que bloquear: `document`, `team`, `workflow`, `comment`, `description`. Por omissão é `document` se estiver vazio. |
| `Unblock` | Remove bloqueios do documento atual. O valor indica o que desbloquear, com as mesmas palavras de Block. Um valor vazio desbloqueia `document`. | `type1;type2;...`: igual a Block. |
| `BlockChildren` | Bloqueia os filhos do documento atual: os jobs e orçamentos de um projeto, os jobs filhos diretos de um job, ou os jobs e orçamentos filhos de um orçamento. O valor indica o que bloquear: `document`, `team`, `workflow`, `description`. | `type1;type2;...`: o que bloquear: `document`, `team`, `workflow`, `description`. Por omissão é `document` se estiver vazio. |
| `UnblockChildren` | Remove bloqueios dos mesmos filhos de BlockChildren. O valor indica o que desbloquear: `document`, `team`, `workflow`, `comment`, `description`. | `type1;type2;...`: igual a Block. |
| `BlockDocuments` | Bloqueia os documentos devolvidos por uma query. O valor é o nome da query seguido do que bloquear. | `QueryName;type1;type2;...`: o nome da query e depois o que bloquear, com as mesmas palavras de Block. É necessária pelo menos uma: o nome da query sozinho não bloqueia nada. A query tem de devolver `DocumentId` e `DocumentTypeName`. |
| `UnblockDocuments` | Remove bloqueios dos documentos devolvidos por uma query. O valor é o nome da query seguido do que desbloquear. | `QueryName;type1;type2;...`: igual a BlockDocuments. |

#### Orçamentos e área financeira {#estimates--financial}

| Tipo de ação | Descrição | Options |
|-------------|-------------|---------|
| `Buy` | Num orçamento, cria ordens de compra a partir das linhas de custo de fornecedor que ainda estão por comprar. O valor opcional indica a etapa de ordem de compra para onde as ordens existentes dessas linhas são movidas primeiro. | `CancelWorkflowStageName`: nome da etapa para cancelar as ordens de compra existentes antes de voltar a comprar. Opcional. |
| `Invoice` | Num orçamento, cria faturas de cliente a partir das linhas aprovadas e das condições de faturação, e notas de crédito de cliente para os valores faturados a mais. Numa ordem de compra, cria faturas de fornecedor e notas de fornecedor. | `FieldName`: opcional. Um campo adicional das linhas do orçamento. As faturas são separadas pelo seu valor. |
| `InvoiceJob` | Num job ligado a uma linha de orçamento, ou num orçamento, cria faturas de cliente a partir das condições de faturação do orçamento quando o tipo dessas condições o permite. | `CanInvoiceQueryName;InvoiceSeveral`: nome de query opcional para validar; `InvoiceSeveral` é um booleano que permite várias faturas. |
| `Credit` | Numa fatura de cliente, cria uma nota de crédito de cliente a partir dessa fatura. A transição falha quando o utilizador não pode criar notas de crédito de cliente ou a fatura está cancelada. | — |
| `ApproveItems` | Num orçamento, marca todas as linhas como aprovadas. Numa despesa, coloca todos os itens de despesa como aprovados e move cada um para a sua etapa aprovada quando existe uma transição. | — |
| `DisapproveItems` | Numa despesa, coloca todos os itens de despesa como não aprovados e move cada um para a sua etapa não aprovada quando existe uma transição. | — |
| `SynchronizeEstimateStageAndHistory` | Num job, move o orçamento mais recente do job que não está cancelado para a etapa de orçamento com o mesmo nome da nova etapa do job. | — |
| `CreateEstimateVersion` | Num job, cria uma nova versão do orçamento ligado ao job, quando o job tem exatamente um orçamento não cancelado e a empresa tem uma integração configurada. | — |
| `CloseProjectEstimates` | Num projeto, move para a etapa cancelada os orçamentos do projeto que ainda estão numa etapa do tipo New. | — |
| `EstimateMerge` | Num orçamento com orçamento pai, copia as linhas para o orçamento pai, atualiza as linhas copiadas antes e recalcula o pai. | `DeleteOnCancel;IgnoreStage1;...`: o primeiro elemento pode ser `DeleteOnCancel` (sem distinção de maiúsculas e minúsculas) ou um nome de etapa; os restantes são etapas a ignorar. Opcional. |
| `EstimateUnmerge` | Num orçamento com orçamento pai, marca como não aprovadas as linhas do pai que foram copiadas dele e recalcula os totais do pai. As linhas mantêm-se. | — |
| `CreateEstimatesFromRequest` | Num orçamento, cria um orçamento filho em rascunho por cada tipo de job devolvido por uma query, com uma linha por cada detalhe do pedido. O valor é o nome da query (`CreateEstimatesFromRequest` se estiver vazio) e, opcionalmente, uma segunda query que define campos nos novos orçamentos. | `QueryName;UpdateValuesQueryName`: primeiro = nome da query (por omissão `CreateEstimatesFromRequest`); segundo = query opcional para atualizar valores de campos. |
| `ExceedsBudget` | Num orçamento, bloqueia a transição quando o custo total do orçamento é superior ao budget do projeto, ou quando a query indicada no valor assim o indica. Os utilizadores com o papel indicado em segundo lugar no valor não são bloqueados. | `QueryName;RoleName`: query que devolve um booleano + mensagem de erro; nome de role opcional para contornar a permissão. |
| `UpdateRealPlannedCost` | Numa ordem de compra com projeto, cria ou atualiza os registos de custos planeados do projeto com o custo real das linhas de custo de fornecedor e de despesa do orçamento ligado. | — |

#### Tempo planeado e cargas de trabalho {#planned-time--workloads}

| Tipo de ação | Descrição | Options |
|-------------|-------------|---------|
| `CreatePlannedHoursFromEstimateItemDetails` | Num orçamento com projeto, adiciona as horas das linhas do orçamento às horas contratadas e planeadas do projeto, e ao job do orçamento quando existe. | — |
| `DeletePlannedHoursFromEstimateItemDetails` | Num orçamento, subtrai as horas das linhas às horas contratadas do projeto e do job, e elimina as linhas de horas que ficam sem horas planeadas. | — |
| `CreatePlannedCostsFromEstimateItemDetails` | Num orçamento com projeto, cria ou atualiza uma linha de custo planeado no projeto por cada linha de custo de fornecedor e cada linha de despesa do orçamento. | — |
| `DeletePlannedCostsFromEstimateItemDetails` | Num orçamento com projeto, coloca a zero o custo planeado das linhas criadas a partir do orçamento. As linhas mantêm-se. | — |
| `CreatePlannedDeliverables` | Num orçamento com projeto, cria um job em rascunho por cada linha aprovada cujo serviço corresponde a um tipo de job, e atualiza as horas contratadas do projeto. O valor define o assunto do job: `EstimateItemDescription` (por omissão) ou `EstimateItemName`. | `JobSubjectAs`: controla o formato do assunto do job. Por omissão é `EstimateItemDescription` se estiver vazio. |
| `AddHoursToTimesheet` | Num orçamento, job, projeto ou cliente comercial, regista horas na timesheet do utilizador atual pelo tempo de trabalho decorrido desde que o documento entrou pela última vez na etapa indicada no valor. O valor é obrigatório. | `FromWorkflowStateName`: o nome da etapa do workflow a partir da qual calcular as horas. **Obrigatório.** |
| `CreatePlannedHoursDeliverableFromEstimateItemDetails` | Num orçamento com projeto, cria ou atualiza uma linha por cada linha do orçamento nas horas planeadas por entregável do projeto, com as horas da linha repartidas por mês. | — |
| `DeletePlannedHoursDeliverableFromEstimateItemDetails` | Num orçamento, coloca a zero as horas contratadas das suas linhas nas horas planeadas por entregável do projeto, e elimina as linhas sem horas planeadas. | — |
| `DeleteDailyWorkloads` | Elimina todos os registos de workload diário do documento. | — |
| `CreateJobPlannedHoursFromEstimateItemDetails` | Num orçamento, adiciona as horas de cada linha às horas contratadas e planeadas dos jobs criados a partir dessa linha. | — |
| `DeleteJobPlannedHoursFromEstimateItemDetails` | Num orçamento, subtrai as horas de cada linha às horas contratadas dos jobs criados a partir dessa linha, e elimina as linhas de horas que ficam sem horas planeadas. | — |

#### Interação com o utilizador e popups {#user-interaction--popups}

| Tipo de ação | Descrição | Options |
|-------------|-------------|---------|
| `RequestMotive` | Pede ao utilizador que escolha um motivo na publicação que move o documento. Numa despesa, o motivo escolhido fica também guardado como motivo de não aprovação da despesa. | — |
| `RequestReference` | Num orçamento, ou num job com orçamento, escreve a referência enviada com a mudança de etapa nas condições de faturação do orçamento. A transição falha quando não é enviada nenhuma referência. | — |
| `RequestMotiveWithRequestedDate` | Pede ao utilizador um motivo e uma data na publicação que move o documento. Num job, essa data passa a ser a data pedida e a data acordada do job. | — |
| `RequestComment` | Sugere adicionar um comentário na publicação que move o documento. | — |
| `RequestFlaggedAssignment` | Envia um e-mail com os ficheiros do documento às pessoas com uma atribuição sinalizada na equipa com o nome Responsible. | — |
| `RemoveFlaggedAssignments` | Remove do documento as atribuições sinalizadas da equipa com o nome Responsible. A atribuição do criador mantém-se quando é a única que ele tem nessa equipa. | — |
| `RequestClientUserFields` | Mostra um popup com os campos de utilizador do documento, com os obrigatórios definidos pelo cliente do documento. | `ColumnName1;ColumnName2;...`: (opcional) limita o popup aos campos indicados. Se estiver vazio, são mostrados todos os campos. Este valor não torna um campo obrigatório: um campo é obrigatório quando o cliente tem um campo adicional sim/não com o mesmo nome de coluna definido como sim. Consulte [Campos adicionais numa transição](/docs/administration/workflows/workflow-management#additional-fields-on-a-transition). |
| `RequestUserFields` | Mostra um popup com os campos de utilizador do documento. O movimento só é marcado como **Required** quando um campo do popup é obrigatório; caso contrário é **Suggested**. | `ColumnName1;ColumnName2;...`: (opcional) limita o popup aos campos indicados. Se estiver vazio, são mostrados todos os campos. Este valor não torna um campo obrigatório: isso é a opção **Required** do próprio campo em Maintenance > Additional Information. Consulte [Campos adicionais numa transição](/docs/administration/workflows/workflow-management#additional-fields-on-a-transition). |

#### Gestão de documentos e de campos {#document--field-management}

| Tipo de ação | Descrição | Options |
|-------------|-------------|---------|
| `CreateVersion` | Num job, orçamento ou pedido, guarda o documento como uma versão e aumenta o número de versão. Num orçamento, o valor `IncrementParent` cria a versão no orçamento pai. | `IncrementParent`: se estiver definido como `IncrementParent` em orçamentos, cria a versão do orçamento pai. Opcional. |
| `FileUpload` | Sugere anexar ficheiros na publicação que move o documento. | — |
| `Request` | Num orçamento com linhas de custo fornecidas por outra empresa do grupo, cria ou atualiza um orçamento relacionado em rascunho nessa empresa e bloqueia essas linhas. No orçamento relacionado, escreve os preços no orçamento original como custos. | — |
| `ActivateDocument` | Transforma um documento em rascunho num documento ativo: valida-o e atribui-lhe o número de documento quando o tipo de documento é numerado. A transição falha quando a validação falha. | — |
| `ResetUserFields` | Preenche os campos adicionais de lookup do documento que estão vazios e têm uma regra de valor por omissão com o valor dado por essa regra. | — |
| `ChangeClassification` | Num projeto ou num job, define a classificação com a indicada no valor. | `ClassificationName`: o nome da classificação de destino. **Obrigatório.** |
| `SyncApprovalStatus` | Num item de despesa, define o estado de aprovação a partir do tipo da etapa em que entra, e move a despesa a que pertence para a etapa correspondente quando existe uma transição. | — |
| `ChangeEndDateToCurrentDay` | Num job, define a data acordada com a data e hora atuais. | — |
| `IncreaseVersionDigit` | Soma 1 a uma parte de um número de versão como 1.0.0 guardado num campo adicional do documento. O valor é a posição da parte e o nome da coluna do campo. | `Digit;UserFieldColumnName`: `Digit` é a posição a partir de 1; `UserFieldColumnName` é o campo de utilizador a atualizar (por exemplo, `uf_version`). **Obrigatório.** |
| `DecreaseVersionDigit` | Subtrai 1 a uma parte de um número de versão guardado num campo adicional do documento. O valor é a posição da parte e o nome da coluna do campo. | `Digit;UserFieldColumnName`: igual a IncreaseVersionDigit. **Obrigatório.** |
| `UnlinkRequest` | Num orçamento com um orçamento relacionado, remove a ligação entre os dois. | — |
| `CustomTableWrite` | Insere ou atualiza linhas numa tabela personalizada a partir das linhas de uma query. O valor é o nome da tabela personalizada e o nome da query. | `CustomTableName;QueryName`: ambos **obrigatórios**. Primeiro = nome da tabela personalizada; segundo = query que devolve as linhas a escrever. |
| `UpdateUserFields` | Atualiza valores de campos adicionais nos documentos devolvidos pelas queries indicadas no valor. Cada linha indica o documento, o campo e o valor. | `QueryName1;QueryName2;...`: as queries têm de devolver `ColumnName`, `Value`, `DataTypeId` e, opcionalmente, `DocumentId` + `DocumentTypeName`. |
| `UpdateFields` | Atualiza campos standard nos documentos devolvidos pela query indicada no valor. Cada linha indica o documento, o campo e o valor. | `QueryName`: a query tem de devolver `DocumentId`, `DocumentTypeName`, `FieldName`, `FieldValue`. |
| `UpdateFieldsValues` | Insere, atualiza ou elimina registos conforme indicado pelas linhas das queries indicadas no valor. A transição falha quando uma das alterações falha. | `QueryName1;QueryName2;...`: as queries têm de devolver nomes de colunas, valores, `ActionType` e `DocumentTypeName`. |

#### Criação de documentos e automação {#document-creation--automation}

| Tipo de ação | Descrição | Options |
|-------------|-------------|---------|
| `CreateJobsFromEstimateDeliverableQuantity` | Num orçamento, cria um job por cada unidade da quantidade de cada linha, com o tipo de job da linha. As unidades que já têm um job ativo são ignoradas. | `FromTeam;ToTeam;UpdateValuesQueryName`: opcional. FromTeam/ToTeam para copiar atribuições; nome de query para atualizar valores de campos nos jobs criados. |
| `CreateTasksFromJobType` | Num job, cria jobs filhos a partir do template de tarefas indicado em primeiro lugar no valor para o tipo de job do job. | `TemplateName;FromTeam;ToTeam;CheckQuery;CreateQuery`: o primeiro valor é o nome do modelo (**obrigatório**); os restantes são opcionais. |
| `CreateDeliverablesFromRequest` | Num orçamento, adiciona uma linha por cada detalhe do pedido e serviço devolvidos por uma query, e elimina as linhas sem detalhe de pedido, cancelando os respetivos jobs. O valor é o nome da query (`CreateDeliverablesFromRequest` se estiver vazio). | `QueryName`: por omissão é `CreateDeliverablesFromRequest` se estiver vazio. |
| `CreateProjectFrom` | Num pedido, cria um projeto a partir do pedido, copia a descrição e move o projeto pela sua primeira transição. O valor é o nome de uma query (`CreateProjectFromRequestWorkflowAction` se estiver vazio). | `QueryName`: por omissão é `CreateProjectFromRequestWorkflowAction` se estiver vazio. |
| `CopyDescriptionFrom` | Copia a descrição mais recente do documento devolvido pela query indicada no valor para o documento atual, como uma nova versão da descrição. | `QueryName`: a query tem de devolver `DocumentId`, `DocumentTypeName`. **Obrigatório.** |
| `Automation` | Corre a automação cujo ID é a primeira parte do valor. A segunda parte, opcional, indica uma query cujo resultado é enviado à automação. A transição falha quando a automação devolve um erro. | `AutomationId;QueryName`: primeiro = GUID da automação (**obrigatório**); segundo = nome de query opcional que fornece o JSON do payload. |
| `SetCompanies` | Num projeto, faz com que as empresas do projeto coincidam com as empresas devolvidas pela query indicada no valor. A transição falha quando a query não devolve nenhuma. | `QueryName`: query que devolve linhas com `CompanyId`. |

#### Integração externa {#external-integration}

| Tipo de ação | Descrição | Options |
|-------------|-------------|---------|
| `SendToExternal` | Coloca o documento na fila para ser enviado ao sistema integrado. Nada é adicionado quando o documento já está na fila. | — |
| `ToIntegrate` | Num job, marca o job como por integrar. As integrações usam esta marca para selecionar os jobs a enviar. | — |
| `SendToExternalKeepOnError` | Funciona como SendToExternal, e marca o documento na fila para ficar na nova etapa quando a integração falha. | — |

#### Integração com SAP {#sap-integration}

| Tipo de ação | Descrição | Options |
|-------------|-------------|---------|
| `SendToSap` | Funciona como SendToExternal. | — |
| `ApproveOnSap` | Num orçamento, ou num job com orçamento ligado, coloca na fila um pedido para aprovar o orçamento no sistema integrado. | — |
| `RejectOnSap` | Num orçamento, ou num job com orçamento ligado, coloca na fila um pedido para rejeitar o orçamento no sistema integrado. | — |
| `SendApproveOnSap` | Num orçamento, ou num job com orçamento ligado, coloca na fila o pedido `EstimateSendApprove` do orçamento para o sistema integrado. | — |
| `ApproveProductionOnSap` | Num orçamento, ou num job com orçamento ligado, coloca na fila um pedido para aprovar o orçamento para produção no sistema integrado. | — |
| `CancelOnSap` | Coloca na fila um pedido para cancelar o orçamento, ou o orçamento ligado ao job, no sistema integrado. Num job sem orçamento, o pedido é para o próprio job, quando este já tem um Id no outro sistema. | — |
| `ActivateOnSap` | Coloca na fila um pedido para ativar o orçamento, ou o orçamento ligado ao job, no sistema integrado. Num job sem orçamento, o pedido é para o próprio job, quando este já tem um Id no outro sistema. | — |
