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

**Action Types:** `BlockDocuments`, `UnblockDocuments`

| Parâmetro da query | Tipo | Descrição |
|----------------|------|-------------|
| `CurrentDocumentId` | Uniqueidentifier | O ID do documento que executa a transição. |

---

#### Alterar a etapa de documentos {#change-documents-stage}

Altera a etapa dos documentos retornados por uma query para uma etapa de destino especificada.

**Action Types:** `ChangeDocumentsStage`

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

**Action Types:** `AssignTeam`, `AssignDepartmentTeam`, `AssignJobTypeTeam`, `AssignCreatedByTeam`, `AssignCommercialClientProjectManagerTeam`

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
| `ChangeDependentTaskStatusTo` | Em um job, move os jobs que dependem dele para a etapa indicada no valor (`Ready` se o valor estiver vazio), quando o workflow deles tem uma transição para essa etapa. | `StageName`: nome da etapa de destino. Usa `Ready` por padrão se estiver vazio. |
| `ChangeChildTaskStage` | Em um job, move os jobs filhos que não estão cancelados para a etapa em que o job entra, quando o workflow deles tem uma transição para essa etapa. | — (usa a etapa de destino da transição) |
| `ChangeJobsStage` | Em um projeto, coloca os jobs que não estão cancelados na primeira etapa indicada no valor. Em um orçamento, faz o mesmo com os jobs ligados às suas linhas. | `ToStageName;StopStage1;StopStage2;...`: o primeiro valor é a etapa de destino. A ação para no primeiro job que encontra em uma das demais etapas, e os jobs seguintes não são alterados. **Obrigatório.** |
| `ChangeProjectStage` | Em um job ou orçamento, move o projeto para a etapa indicada no valor. Não é executada quando a mesma transição tem ChangeJobsStage. | `StageName`: etapa de destino do projeto. |
| `ChangeProjectsStage` | Em um contrato, move os projetos que não estão cancelados para a etapa indicada no valor. | `StageName`: a etapa de destino dos projetos. |
| `ChangeEstimatesStage` | Em um projeto ou job, move os orçamentos que não estão cancelados para a primeira etapa indicada no valor. | `ToStageName;StopStage1;StopStage2;...`: mesmo padrão de ChangeJobsStage. |
| `ChangePurchaseOrderStage` | Em um orçamento, ou em um job ligado a uma linha de orçamento, move os pedidos de compra relacionados para a primeira etapa indicada no valor. | `ToStageName;StopStage1;StopStage2;...`: mesmo padrão de ChangeJobsStage. O valor precisa conter um ponto e vírgula, mesmo quando só tem a etapa de destino (`ToStageName;`). |
| `ChangeBillStage` | Em um orçamento, ou em um job ligado a uma linha de orçamento, move as faturas (bills) relacionadas para a primeira etapa indicada no valor. | `ToStageName;StopStage1;StopStage2;...`: mesmo padrão de ChangeJobsStage. O valor precisa conter um ponto e vírgula, mesmo quando só tem a etapa de destino (`ToStageName;`). **Obrigatório.** |
| `UpdateParentStage` | Em um job, move o job pai para a primeira etapa indicada no valor. Um job sem job pai move o projeto, e um job sem projeto move o orçamento ligado. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: o primeiro valor é a etapa de destino. O pai não é alterado quando está em uma das demais etapas. **Obrigatório.** |
| `ChildrenStageIn` | Em um job, bloqueia a transição quando um dos jobs filhos diretos está em uma etapa que não consta do valor. Não altera nada. | `StageName1;StageName2;...`: nomes das etapas permitidas. **Obrigatório.** |
| `SetChildrenStage` | Em um job ou orçamento, coloca os jobs filhos ou os orçamentos filhos na primeira etapa indicada no valor, exceto os cancelados e os que estão em uma das outras etapas indicadas. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: o primeiro valor é a etapa de destino. Os filhos que estão em uma das demais etapas não são alterados. **Obrigatório.** |
| `SetParentStage` | Em um job ou orçamento, coloca o job pai ou o orçamento pai na primeira etapa indicada no valor, exceto se o pai estiver cancelado ou em uma das outras etapas indicadas. | `ToStageName;IgnoreStage1;IgnoreStage2;...`: o primeiro valor é a etapa de destino. O pai não é alterado quando está em uma das demais etapas. |
| `ChangeDocumentsStage` | Executa as queries indicadas no valor e move cada documento retornado para a etapa que a query indica para ele. | `QueryName1;QueryName2;...`: nomes de queries separados por ponto e vírgula. Cada query precisa retornar `DocumentTypeName`, `DocumentId`, `WorkflowStageId`. |
| `ChangeRelatedEstimateStage` | Em um orçamento ou pedido de compra, executa nos orçamentos relacionados a transição cujo **Id no outro sistema** é igual ao valor. | `ExternalId`: o ExternalId da transição de etapa a corresponder. |
| `ChangeRelatedQuoteStatus` | Em um pedido de compra, marca as linhas correspondentes do orçamento relacionado como aprovadas quando o valor é `true`, e como não aprovadas caso contrário. | `true` ou `false`: `true` aprova e `false` desaprova os itens da cotação. |
| `ChangeEstimateExternalStatusTo` | Em um orçamento, ou em um job com orçamento ligado, coloca na fila um pedido para alterar o estado do orçamento no sistema integrado para o estado indicado no valor. O orçamento precisa de um Id no outro sistema. | `StatusValue`: o valor de status externo a definir. |
| `ChangeDeliverableExternalStatusTo` | Em um job que tem um Id no outro sistema, coloca na fila um pedido para alterar o estado do job no sistema integrado para o estado indicado no valor. | `StatusValue`: o valor de status externo a definir. |
| `ChangeDeliverableOrEstimateExternalStatusTo` | Coloca na fila um pedido para alterar o estado no sistema integrado para o estado indicado no valor: para o orçamento quando o documento é um orçamento ou um job com orçamento ligado, e para o job caso contrário. | `StatusValue`: o valor de status externo a definir. |

#### Equipe e atribuição {#team--assignment}

| Action Type | Descrição | Options |
|-------------|-------------|---------|
| `Assign` | Sugere atribuir pessoas na postagem que move o documento. | — |
| `RequiredAssign` | Bloqueia a transição, exceto se a postagem que move o documento também atribuir pelo menos uma pessoa. | — |
| `AssignAdminResponsible` | Em uma despesa, atribui os responsáveis administrativos ativos de quem a criou, em cada equipe indicada no valor. | `TeamName1;TeamName2;...`: equipes às quais atribuir os responsáveis administrativos. |
| `UpdateProjectAssignments` | Alinha a equipe do projeto com os seus documentos: adiciona as pessoas atribuídas nos jobs, orçamentos, pedidos de compra, faturas e notas de crédito, e remove as atribuições não protegidas do projeto que não estão em nenhum deles. | — |
| `CopyTeamFromRequest` | Em um projeto criado a partir de uma solicitação, copia para o projeto as pessoas atribuídas na solicitação, para cada equipe indicada no valor. | `TeamName1;TeamName2;...`: nomes das equipes a copiar. **Obrigatório.** |
| `CopyTeamFromParent` | Em um job ou orçamento, copia as pessoas atribuídas no job pai ou no orçamento pai, para cada equipe indicada no valor. | `TeamName1;TeamName2;...`: nomes das equipes a copiar. **Obrigatório.** |
| `AssignTeamFromClientMarkets` | Em uma solicitação, atribui nas equipes indicadas no valor os usuários ativos do cliente cujo campo de usuário contém um dos mercados da solicitação. O valor começa pelo nome da coluna desse campo. | `ColumnName;TeamName1;TeamName2;...`: o primeiro valor é o nome da coluna na tabela de mercados do cliente; os demais são nomes de equipes. **Obrigatório.** |
| `CopyFromTeamToTeam` | Copia as pessoas do documento da primeira equipe indicada no valor para a segunda. | `FromTeam;ToTeam;RemoveFrom;RemoveTo`: os dois primeiros são **obrigatórios**; `RemoveFrom` / `RemoveTo` são booleanos opcionais (`true`/`false`). |
| `MoveFromTeamToTeam` | Move as pessoas do documento da primeira equipe indicada no valor para a segunda: são adicionadas à segunda equipe e removidas da primeira. | `FromTeam;ToTeam`: ambos **obrigatórios**. |
| `RemoveTeam` | Remove do documento todas as pessoas atribuídas na equipe indicada no valor. | `TeamName`: a equipe a esvaziar. **Obrigatório.** |
| `CopyTeamToFinancialCreatedDocuments` | Só funciona com Invoice ou InvoiceJob na mesma transição: copia as pessoas do orçamento da primeira equipe indicada no valor para a segunda equipe nas faturas e notas de crédito de cliente que essas ações criam. | `FromTeam;ToTeam`: usado como complemento de Invoice/InvoiceJob. |
| `CopyTeamToCreatedPurchaseOrders` | Só funciona com Buy na mesma transição: copia as pessoas do orçamento da primeira equipe indicada no valor para a segunda equipe nos pedidos de compra que o Buy cria. | `FromTeam;ToTeam`: usado como complemento de Buy. |
| `AssignTeamFromClientBrands` | Em uma solicitação, atribui nas equipes indicadas no valor os usuários ativos do cliente cujo campo de usuário contém a marca da solicitação. O valor começa pelo nome da coluna desse campo. | `ColumnName;TeamName1;TeamName2;...`: mesmo padrão de AssignTeamFromClientMarkets. **Obrigatório.** |
| `AssignTeam` | Atribui ao documento as pessoas retornadas pelas queries indicadas no valor. Cada linha indica um usuário e a equipe em que ele fica. | `QueryName1;QueryName2;...`: as queries precisam retornar `UserId`, `TeamId`. |
| `CopyFromTeamToTeamByQuery` | Atribui à equipe de destino os usuários retornados por uma query. O valor é o nome da query, a equipe de origem e a equipe de destino. | `QueryName;FromTeam;ToTeam;RemoveFrom;RemoveTo`: QueryName e FromTeam são **obrigatórios**; ToTeam, RemoveFrom (bool) e RemoveTo (bool) são opcionais. |
| `AssignDepartmentTeam` | Atribui ao documento os usuários e as equipes retornados por uma query. O valor é o nome da query seguido dos nomes das equipes passados à query. | `QueryName;TeamName1;TeamName2;...`: query que retorna `UserId`, `TeamId`, mais nomes de equipes opcionais. |
| `AssignJobTypeTeam` | Funciona como AssignDepartmentTeam. A query indicada no valor decide quem é atribuído. | `QueryName;TeamName1;TeamName2;...`: igual a AssignDepartmentTeam. |
| `AssignCreatedByTeam` | Funciona como AssignDepartmentTeam. A query indicada no valor decide quem é atribuído. | `QueryName;TeamName1;TeamName2;...`: igual a AssignDepartmentTeam. |
| `AssignCommercialClientProjectManagerTeam` | Funciona como AssignDepartmentTeam. A query indicada no valor decide quem é atribuído. | `QueryName;TeamName1;TeamName2;...`: igual a AssignDepartmentTeam. |

#### Bloquear e desbloquear {#block--unblock}

| Action Type | Descrição | Options |
|-------------|-------------|---------|
| `Block` | Bloqueia o documento atual. O valor indica o que bloquear: `document`, `team`, `workflow`, `comment`, `description`. Um valor vazio bloqueia `document`. | `type1;type2;...`: o que bloquear: `document`, `team`, `workflow`, `comment`, `description`. Usa `document` por padrão se estiver vazio. |
| `Unblock` | Remove bloqueios do documento atual. O valor indica o que desbloquear, com as mesmas palavras de Block. Um valor vazio desbloqueia `document`. | `type1;type2;...`: igual a Block. |
| `BlockChildren` | Bloqueia os filhos do documento atual: os jobs e orçamentos de um projeto, os jobs filhos diretos de um job, ou os jobs e orçamentos filhos de um orçamento. O valor indica o que bloquear: `document`, `team`, `workflow`, `description`. | `type1;type2;...`: o que bloquear: `document`, `team`, `workflow`, `description`. Usa `document` por padrão se estiver vazio. |
| `UnblockChildren` | Remove bloqueios dos mesmos filhos de BlockChildren. O valor indica o que desbloquear: `document`, `team`, `workflow`, `comment`, `description`. | `type1;type2;...`: igual a Block. |
| `BlockDocuments` | Bloqueia os documentos retornados por uma query. O valor é o nome da query seguido do que bloquear. | `QueryName;type1;type2;...`: o nome da query e depois o que bloquear, com as mesmas palavras de Block. É necessária pelo menos uma: o nome da query sozinho não bloqueia nada. A query precisa retornar `DocumentId` e `DocumentTypeName`. |
| `UnblockDocuments` | Remove bloqueios dos documentos retornados por uma query. O valor é o nome da query seguido do que desbloquear. | `QueryName;type1;type2;...`: igual a BlockDocuments. |

#### Orçamentos e financeiro {#estimates--financial}

| Action Type | Descrição | Options |
|-------------|-------------|---------|
| `Buy` | Em um orçamento, cria pedidos de compra a partir das linhas de custo de fornecedor que ainda estão por comprar. O valor opcional indica a etapa de pedido de compra para onde os pedidos existentes dessas linhas são movidos primeiro. | `CancelWorkflowStageName`: nome da etapa para cancelar os pedidos de compra existentes antes de comprar novamente. Opcional. |
| `Invoice` | Em um orçamento, cria faturas de cliente a partir das linhas aprovadas e das condições de faturamento, e notas de crédito de cliente para os valores faturados a mais. Em um pedido de compra, cria faturas de fornecedor e notas de fornecedor. | `FieldName`: opcional. Um campo adicional das linhas do orçamento. As faturas são separadas pelo seu valor. |
| `InvoiceJob` | Em um job ligado a uma linha de orçamento, ou em um orçamento, cria faturas de cliente a partir das condições de faturamento do orçamento quando o tipo dessas condições permite. | `CanInvoiceQueryName;InvoiceSeveral`: nome de query opcional para validar; `InvoiceSeveral` é um booleano que permite várias faturas. |
| `Credit` | Em uma fatura de cliente, cria uma nota de crédito de cliente a partir dessa fatura. A transição falha quando o usuário não pode criar notas de crédito de cliente ou a fatura está cancelada. | — |
| `ApproveItems` | Em um orçamento, marca todas as linhas como aprovadas. Em uma despesa, coloca todos os itens de despesa como aprovados e move cada um para a sua etapa aprovada quando existe uma transição. | — |
| `DisapproveItems` | Em uma despesa, coloca todos os itens de despesa como não aprovados e move cada um para a sua etapa não aprovada quando existe uma transição. | — |
| `SynchronizeEstimateStageAndHistory` | Em um job, move o orçamento mais recente do job que não está cancelado para a etapa de orçamento com o mesmo nome da nova etapa do job. | — |
| `CreateEstimateVersion` | Em um job, cria uma nova versão do orçamento ligado ao job, quando o job tem exatamente um orçamento não cancelado e a empresa tem uma integração configurada. | — |
| `CloseProjectEstimates` | Em um projeto, move para a etapa cancelada os orçamentos do projeto que ainda estão em uma etapa do tipo New. | — |
| `EstimateMerge` | Em um orçamento com orçamento pai, copia as linhas para o orçamento pai, atualiza as linhas copiadas antes e recalcula o pai. | `DeleteOnCancel;IgnoreStage1;...`: o primeiro elemento pode ser `DeleteOnCancel` (sem diferenciar maiúsculas de minúsculas) ou um nome de etapa; os demais são etapas a ignorar. Opcional. |
| `EstimateUnmerge` | Em um orçamento com orçamento pai, marca como não aprovadas as linhas do pai que foram copiadas dele e recalcula os totais do pai. As linhas são mantidas. | — |
| `CreateEstimatesFromRequest` | Em um orçamento, cria um orçamento filho em rascunho para cada tipo de job retornado por uma query, com uma linha para cada detalhe da solicitação. O valor é o nome da query (`CreateEstimatesFromRequest` se estiver vazio) e, opcionalmente, uma segunda query que define campos nos novos orçamentos. | `QueryName;UpdateValuesQueryName`: primeiro = nome da query (por padrão, `CreateEstimatesFromRequest`); segundo = query opcional para atualizar valores de campos. |
| `ExceedsBudget` | Em um orçamento, bloqueia a transição quando o custo total do orçamento é superior ao budget do projeto, ou quando a query indicada no valor assim indica. Os usuários com o papel indicado em segundo lugar no valor não são bloqueados. | `QueryName;RoleName`: query que retorna um booleano + mensagem de erro; nome de papel opcional para ignorar a permissão. |
| `UpdateRealPlannedCost` | Em um pedido de compra com projeto, cria ou atualiza os registros de custos planejados do projeto com o custo real das linhas de custo de fornecedor e de despesa do orçamento ligado. | — |

#### Tempo planejado e cargas de trabalho {#planned-time--workloads}

| Action Type | Descrição | Options |
|-------------|-------------|---------|
| `CreatePlannedHoursFromEstimateItemDetails` | Em um orçamento com projeto, adiciona as horas das linhas do orçamento às horas contratadas e planejadas do projeto, e ao job do orçamento quando existe. | — |
| `DeletePlannedHoursFromEstimateItemDetails` | Em um orçamento, subtrai as horas das linhas das horas contratadas do projeto e do job, e exclui as linhas de horas que ficam sem horas planejadas. | — |
| `CreatePlannedCostsFromEstimateItemDetails` | Em um orçamento com projeto, cria ou atualiza uma linha de custo planejado no projeto para cada linha de custo de fornecedor e cada linha de despesa do orçamento. | — |
| `DeletePlannedCostsFromEstimateItemDetails` | Em um orçamento com projeto, zera o custo planejado das linhas criadas a partir do orçamento. As linhas são mantidas. | — |
| `CreatePlannedDeliverables` | Em um orçamento com projeto, cria um job em rascunho para cada linha aprovada cujo serviço corresponde a um tipo de job, e atualiza as horas contratadas do projeto. O valor define o assunto do job: `EstimateItemDescription` (padrão) ou `EstimateItemName`. | `JobSubjectAs`: controla o formato do assunto do job. Usa `EstimateItemDescription` por padrão se estiver vazio. |
| `AddHoursToTimesheet` | Em um orçamento, job, projeto ou cliente comercial, registra horas no timesheet do usuário atual pelo tempo de trabalho decorrido desde que o documento entrou pela última vez na etapa indicada no valor. O valor é obrigatório. | `FromWorkflowStateName`: o nome da etapa do workflow a partir da qual calcular as horas. **Obrigatório.** |
| `CreatePlannedHoursDeliverableFromEstimateItemDetails` | Em um orçamento com projeto, cria ou atualiza uma linha para cada linha do orçamento nas horas planejadas por entregável do projeto, com as horas da linha distribuídas por mês. | — |
| `DeletePlannedHoursDeliverableFromEstimateItemDetails` | Em um orçamento, zera as horas contratadas das suas linhas nas horas planejadas por entregável do projeto, e exclui as linhas sem horas planejadas. | — |
| `DeleteDailyWorkloads` | Exclui todos os registros de workload diário do documento. | — |
| `CreateJobPlannedHoursFromEstimateItemDetails` | Em um orçamento, adiciona as horas de cada linha às horas contratadas e planejadas dos jobs criados a partir dessa linha. | — |
| `DeleteJobPlannedHoursFromEstimateItemDetails` | Em um orçamento, subtrai as horas de cada linha das horas contratadas dos jobs criados a partir dessa linha, e exclui as linhas de horas que ficam sem horas planejadas. | — |

#### Interação com o usuário e popups {#user-interaction--popups}

| Action Type | Descrição | Options |
|-------------|-------------|---------|
| `RequestMotive` | Pede ao usuário que escolha um motivo na postagem que move o documento. Em uma despesa, o motivo escolhido também é salvo como motivo de não aprovação da despesa. | — |
| `RequestReference` | Em um orçamento, ou em um job com orçamento, grava a referência enviada com a mudança de etapa nas condições de faturamento do orçamento. A transição falha quando nenhuma referência é enviada. | — |
| `RequestMotiveWithRequestedDate` | Pede ao usuário um motivo e uma data na postagem que move o documento. Em um job, essa data passa a ser a data solicitada e a data acordada do job. | — |
| `RequestComment` | Sugere adicionar um comentário na postagem que move o documento. | — |
| `RequestFlaggedAssignment` | Envia um e-mail com os arquivos do documento às pessoas com uma atribuição sinalizada na equipe com o nome Responsible. | — |
| `RemoveFlaggedAssignments` | Remove do documento as atribuições sinalizadas da equipe com o nome Responsible. A atribuição do criador permanece quando é a única que ele tem nessa equipe. | — |
| `RequestClientUserFields` | Mostra um popup com os campos de usuário do documento, com os obrigatórios definidos pelo cliente do documento. | `ColumnName1;ColumnName2;...`: (opcional) limita o popup aos campos listados. Se estiver vazio, todos os campos são mostrados. Este valor não torna um campo obrigatório: um campo é obrigatório quando o cliente tem um campo adicional sim/não com o mesmo nome de coluna marcado como sim. Veja [Campos adicionais em uma transição](/docs/administration/workflows/workflow-management#additional-fields-on-a-transition). |
| `RequestUserFields` | Mostra um popup com os campos de usuário do documento. A mudança só é marcada como **Required** quando um campo do popup é obrigatório; caso contrário, é **Suggested**. | `ColumnName1;ColumnName2;...`: (opcional) limita o popup aos campos listados. Se estiver vazio, todos os campos são mostrados. Este valor não torna um campo obrigatório: isso é definido pela opção **Required** do próprio campo em Maintenance > Additional Information. Veja [Campos adicionais em uma transição](/docs/administration/workflows/workflow-management#additional-fields-on-a-transition). |

#### Gestão de documentos e campos {#document--field-management}

| Action Type | Descrição | Options |
|-------------|-------------|---------|
| `CreateVersion` | Em um job, orçamento ou solicitação, salva o documento como uma versão e aumenta o número de versão. Em um orçamento, o valor `IncrementParent` cria a versão no orçamento pai. | `IncrementParent`: se definido como `IncrementParent` em orçamentos, versiona o orçamento pai. Opcional. |
| `FileUpload` | Sugere anexar arquivos na postagem que move o documento. | — |
| `Request` | Em um orçamento com linhas de custo fornecidas por outra empresa do grupo, cria ou atualiza um orçamento relacionado em rascunho nessa empresa e bloqueia essas linhas. No orçamento relacionado, grava os preços no orçamento original como custos. | — |
| `ActivateDocument` | Transforma um documento em rascunho em um documento ativo: valida o documento e atribui o número de documento quando o tipo de documento é numerado. A transição falha quando a validação falha. | — |
| `ResetUserFields` | Preenche os campos adicionais de lookup do documento que estão vazios e têm uma regra de valor padrão com o valor dado por essa regra. | — |
| `ChangeClassification` | Em um projeto ou job, define a classificação com a indicada no valor. | `ClassificationName`: o nome da classificação de destino. **Obrigatório.** |
| `SyncApprovalStatus` | Em um item de despesa, define o status de aprovação a partir do tipo da etapa em que entra, e move a despesa à qual pertence para a etapa correspondente quando existe uma transição. | — |
| `ChangeEndDateToCurrentDay` | Em um job, define a data acordada com a data e hora atuais. | — |
| `IncreaseVersionDigit` | Soma 1 a uma parte de um número de versão como 1.0.0 guardado em um campo adicional do documento. O valor é a posição da parte e o nome da coluna do campo. | `Digit;UserFieldColumnName`: `Digit` é a posição, começando em 1; `UserFieldColumnName` é o campo de usuário a atualizar (por exemplo, `uf_version`). **Obrigatório.** |
| `DecreaseVersionDigit` | Subtrai 1 de uma parte de um número de versão guardado em um campo adicional do documento. O valor é a posição da parte e o nome da coluna do campo. | `Digit;UserFieldColumnName`: igual a IncreaseVersionDigit. **Obrigatório.** |
| `UnlinkRequest` | Em um orçamento com um orçamento relacionado, remove a ligação entre os dois. | — |
| `CustomTableWrite` | Insere ou atualiza linhas em uma tabela personalizada a partir das linhas de uma query. O valor é o nome da tabela personalizada e o nome da query. | `CustomTableName;QueryName`: ambos **obrigatórios**. Primeiro = nome da tabela personalizada; segundo = query que retorna as linhas a gravar. |
| `UpdateUserFields` | Atualiza valores de campos adicionais nos documentos retornados pelas queries indicadas no valor. Cada linha indica o documento, o campo e o valor. | `QueryName1;QueryName2;...`: as queries precisam retornar `ColumnName`, `Value`, `DataTypeId` e, opcionalmente, `DocumentId` + `DocumentTypeName`. |
| `UpdateFields` | Atualiza campos padrão nos documentos retornados pela query indicada no valor. Cada linha indica o documento, o campo e o valor. | `QueryName`: a query precisa retornar `DocumentId`, `DocumentTypeName`, `FieldName`, `FieldValue`. |
| `UpdateFieldsValues` | Insere, atualiza ou exclui registros conforme indicado pelas linhas das queries indicadas no valor. A transição falha quando uma das alterações falha. | `QueryName1;QueryName2;...`: as queries precisam retornar nomes de colunas, valores, `ActionType` e `DocumentTypeName`. |

#### Criação de documentos e automação {#document-creation--automation}

| Action Type | Descrição | Options |
|-------------|-------------|---------|
| `CreateJobsFromEstimateDeliverableQuantity` | Em um orçamento, cria um job para cada unidade da quantidade de cada linha, com o tipo de job da linha. As unidades que já têm um job ativo são ignoradas. | `FromTeam;ToTeam;UpdateValuesQueryName`: opcional. FromTeam/ToTeam para copiar atribuições; nome da query para atualizar valores de campos nos jobs criados. |
| `CreateTasksFromJobType` | Em um job, cria jobs filhos a partir do template de tarefas indicado em primeiro lugar no valor para o tipo de job do job. | `TemplateName;FromTeam;ToTeam;CheckQuery;CreateQuery`: o primeiro valor é o nome do modelo (**obrigatório**); os demais são opcionais. |
| `CreateDeliverablesFromRequest` | Em um orçamento, adiciona uma linha para cada detalhe da solicitação e serviço retornados por uma query, e exclui as linhas sem detalhe de solicitação, cancelando os respectivos jobs. O valor é o nome da query (`CreateDeliverablesFromRequest` se estiver vazio). | `QueryName`: usa `CreateDeliverablesFromRequest` por padrão se estiver vazio. |
| `CreateProjectFrom` | Em uma solicitação, cria um projeto a partir da solicitação, copia a descrição e move o projeto pela sua primeira transição. O valor é o nome de uma query (`CreateProjectFromRequestWorkflowAction` se estiver vazio). | `QueryName`: usa `CreateProjectFromRequestWorkflowAction` por padrão se estiver vazio. |
| `CopyDescriptionFrom` | Copia a descrição mais recente do documento retornado pela query indicada no valor para o documento atual, como uma nova versão da descrição. | `QueryName`: a query precisa retornar `DocumentId`, `DocumentTypeName`. **Obrigatório.** |
| `Automation` | Executa a automação cujo ID é a primeira parte do valor. A segunda parte, opcional, indica uma query cujo resultado é enviado à automação. A transição falha quando a automação retorna um erro. | `AutomationId;QueryName`: primeiro = GUID da automação (**obrigatório**); segundo = nome de query opcional que fornece o JSON do payload. |
| `SetCompanies` | Em um projeto, faz com que as empresas do projeto coincidam com as empresas retornadas pela query indicada no valor. A transição falha quando a query não retorna nenhuma. | `QueryName`: query que retorna linhas de `CompanyId`. |

#### Integração externa {#external-integration}

| Action Type | Descrição | Options |
|-------------|-------------|---------|
| `SendToExternal` | Coloca o documento na fila para ser enviado ao sistema integrado. Nada é adicionado quando o documento já está na fila. | — |
| `ToIntegrate` | Em um job, marca o job como a integrar. As integrações usam esta marca para selecionar os jobs a enviar. | — |
| `SendToExternalKeepOnError` | Funciona como SendToExternal, e marca o documento na fila para permanecer na nova etapa quando a integração falha. | — |

#### Integração com SAP {#sap-integration}

| Action Type | Descrição | Options |
|-------------|-------------|---------|
| `SendToSap` | Funciona como SendToExternal. | — |
| `ApproveOnSap` | Em um orçamento, ou em um job com orçamento ligado, coloca na fila um pedido para aprovar o orçamento no sistema integrado. | — |
| `RejectOnSap` | Em um orçamento, ou em um job com orçamento ligado, coloca na fila um pedido para rejeitar o orçamento no sistema integrado. | — |
| `SendApproveOnSap` | Em um orçamento, ou em um job com orçamento ligado, coloca na fila o pedido `EstimateSendApprove` do orçamento para o sistema integrado. | — |
| `ApproveProductionOnSap` | Em um orçamento, ou em um job com orçamento ligado, coloca na fila um pedido para aprovar o orçamento para produção no sistema integrado. | — |
| `CancelOnSap` | Coloca na fila um pedido para cancelar o orçamento, ou o orçamento ligado ao job, no sistema integrado. Em um job sem orçamento, o pedido é para o próprio job, quando ele já tem um Id no outro sistema. | — |
| `ActivateOnSap` | Coloca na fila um pedido para ativar o orçamento, ou o orçamento ligado ao job, no sistema integrado. Em um job sem orçamento, o pedido é para o próprio job, quando ele já tem um Id no outro sistema. | — |
