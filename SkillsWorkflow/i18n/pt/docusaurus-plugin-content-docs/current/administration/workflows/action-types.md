---
id: workflow-actions
title: Ações de workflow
description: "Referência dos tipos de ação que uma transição de workflow pode executar, agrupados pelo que fazem, com uma descrição de uma linha para cada um."
sidebar_label: Ações de workflow
sidebar_position: 8
---

Uma ação de workflow é algo que a plataforma faz quando um documento passa por uma [transição](/docs/administration/workflows/transitions): alterar a etapa de documentos relacionados, atribuir pessoas, criar documentos, pedir informação ao utilizador ou enviar o documento para outro sistema. Uma transição pode ter várias ações.

As ações são adicionadas no [Workflow Management](/docs/administration/workflows/workflow-management), no **Maintenance**: selecione a transição no diagrama, abra o separador **Ações** e escolha a ação em **Adicionar ação…**. As ações que precisam de configuração mostram um campo **Valor** por baixo do nome. Quando um valor tem várias partes, as partes são separadas por ponto e vírgula (`;`).

Esta página diz o que cada ação faz. Para o formato de cada valor e as colunas que uma query tem de devolver, ver [Referência de todos os tipos de ação](/docs/administration/workflows/transitions#all-action-types-reference).

A maioria das ações só atua em alguns tipos de documento. Em qualquer outro tipo de documento não fazem nada e a transição continua.

## Alterações de etapa

| Ação | O que faz |
|---|---|
| `ChangeChildTaskStage` | Num job, move os jobs filhos que não estão cancelados para a etapa em que o job entra, quando o workflow deles tem uma transição para essa etapa. |
| `ChangeDependentTaskStatusTo` | Num job, move os jobs que dependem dele para a etapa indicada no valor (`Ready` se o valor estiver vazio), quando o workflow deles tem uma transição para essa etapa. |
| `ChangeJobsStage` | Num projeto, coloca os jobs que não estão cancelados na primeira etapa indicada no valor. Num orçamento, faz o mesmo aos jobs ligados às suas linhas. |
| `ChangeProjectStage` | Num job ou num orçamento, move o projeto para a etapa indicada no valor. Não corre quando a mesma transição tem ChangeJobsStage. |
| `ChangeProjectsStage` | Num contrato, move os projetos que não estão cancelados para a etapa indicada no valor. |
| `ChangeEstimatesStage` | Num projeto ou num job, move os orçamentos que não estão cancelados para a primeira etapa indicada no valor. |
| `ChangePurchaseOrderStage` | Num orçamento, ou num job ligado a uma linha de orçamento, move as ordens de compra relacionadas para a primeira etapa indicada no valor. |
| `ChangeBillStage` | Num orçamento, ou num job ligado a uma linha de orçamento, move as faturas relacionadas para a primeira etapa indicada no valor. |
| `ChangeDocumentsStage` | Corre as queries indicadas no valor e move cada documento devolvido para a etapa que a query indica para ele. |
| `ChangeRelatedEstimateStage` | Num orçamento ou numa ordem de compra, corre nos orçamentos relacionados a transição cujo **Id no outro sistema** é igual ao valor. |
| `ChangeRelatedQuoteStatus` | Numa ordem de compra, marca as linhas correspondentes do orçamento relacionado como aprovadas quando o valor é `true`, e como não aprovadas caso contrário. |
| `ChildrenStageIn` | Num job, bloqueia a transição quando um dos jobs filhos diretos está numa etapa que não consta do valor. Não altera nada. |
| `SetChildrenStage` | Num job ou num orçamento, coloca os jobs filhos ou os orçamentos filhos na primeira etapa indicada no valor, exceto os cancelados e os que estão numa das outras etapas indicadas. |
| `SetParentStage` | Num job ou num orçamento, coloca o job pai ou o orçamento pai na primeira etapa indicada no valor, exceto se o pai estiver cancelado ou numa das outras etapas indicadas. |
| `UpdateParentStage` | Num job, move o job pai para a primeira etapa indicada no valor. Um job sem job pai move o projeto, e um job sem projeto move o orçamento ligado. |
| `SyncApprovalStatus` | Num item de despesa, define o estado de aprovação a partir do tipo da etapa em que entra, e move a despesa a que pertence para a etapa correspondente quando existe uma transição. |
| `SynchronizeEstimateStageAndHistory` | Num job, move o orçamento mais recente do job que não está cancelado para a etapa de orçamento com o mesmo nome da nova etapa do job. |
| `CloseProjectEstimates` | Num projeto, move para a etapa cancelada os orçamentos do projeto que ainda estão numa etapa do tipo New. |

## Equipa e atribuições

| Ação | O que faz |
|---|---|
| `Assign` | Sugere atribuir pessoas na publicação que move o documento. |
| `RequiredAssign` | Bloqueia a transição exceto se a publicação que move o documento também atribuir pelo menos uma pessoa. |
| `AssignTeam` | Atribui ao documento as pessoas devolvidas pelas queries indicadas no valor. Cada linha indica um utilizador e a equipa em que fica. |
| `AssignDepartmentTeam` | Atribui ao documento os utilizadores e as equipas devolvidos por uma query. O valor é o nome da query seguido dos nomes das equipas passados à query. |
| `AssignJobTypeTeam` | Funciona como AssignDepartmentTeam. A query indicada no valor decide quem é atribuído. |
| `AssignCreatedByTeam` | Funciona como AssignDepartmentTeam. A query indicada no valor decide quem é atribuído. |
| `AssignCommercialClientProjectManagerTeam` | Funciona como AssignDepartmentTeam. A query indicada no valor decide quem é atribuído. |
| `AssignAdminResponsible` | Numa despesa, atribui os responsáveis administrativos ativos de quem a criou, em cada equipa indicada no valor. |
| `AssignTeamFromClientMarkets` | Num pedido, atribui nas equipas indicadas no valor os utilizadores ativos do cliente cujo campo de utilizador contém um dos mercados do pedido. O valor começa pelo nome da coluna desse campo. |
| `AssignTeamFromClientBrands` | Num pedido, atribui nas equipas indicadas no valor os utilizadores ativos do cliente cujo campo de utilizador contém a marca do pedido. O valor começa pelo nome da coluna desse campo. |
| `CopyTeamFromRequest` | Num projeto criado a partir de um pedido, copia para o projeto as pessoas atribuídas no pedido, para cada equipa indicada no valor. |
| `CopyTeamFromParent` | Num job ou num orçamento, copia as pessoas atribuídas no job pai ou no orçamento pai, para cada equipa indicada no valor. |
| `CopyFromTeamToTeam` | Copia as pessoas do documento da primeira equipa indicada no valor para a segunda. |
| `CopyFromTeamToTeamByQuery` | Atribui à equipa de destino os utilizadores devolvidos por uma query. O valor é o nome da query, a equipa de origem e a equipa de destino. |
| `MoveFromTeamToTeam` | Move as pessoas do documento da primeira equipa indicada no valor para a segunda: são adicionadas à segunda equipa e removidas da primeira. |
| `RemoveTeam` | Remove do documento todas as pessoas atribuídas na equipa indicada no valor. |
| `RemoveFlaggedAssignments` | Remove do documento as atribuições sinalizadas da equipa com o nome Responsible. A atribuição do criador mantém-se quando é a única que ele tem nessa equipa. |
| `RequestFlaggedAssignment` | Envia um e-mail com os ficheiros do documento às pessoas com uma atribuição sinalizada na equipa com o nome Responsible. |
| `UpdateProjectAssignments` | Alinha a equipa do projeto com os seus documentos: adiciona as pessoas atribuídas nos jobs, orçamentos, ordens de compra, faturas e notas de crédito, e remove as atribuições não protegidas do projeto que não estão em nenhum deles. |
| `CopyTeamToCreatedPurchaseOrders` | Só funciona com Buy na mesma transição: copia as pessoas do orçamento da primeira equipa indicada no valor para a segunda equipa nas ordens de compra que o Buy cria. |
| `CopyTeamToFinancialCreatedDocuments` | Só funciona com Invoice ou InvoiceJob na mesma transição: copia as pessoas do orçamento da primeira equipa indicada no valor para a segunda equipa nas faturas e notas de crédito de cliente que essas ações criam. |

## Bloquear e desbloquear

| Ação | O que faz |
|---|---|
| `Block` | Bloqueia o documento atual. O valor indica o que bloquear: `document`, `team`, `workflow`, `comment`, `description`. Um valor vazio bloqueia `document`. |
| `Unblock` | Remove bloqueios do documento atual. O valor indica o que desbloquear, com as mesmas palavras de Block. Um valor vazio desbloqueia `document`. |
| `BlockChildren` | Bloqueia os filhos do documento atual: os jobs e orçamentos de um projeto, os jobs filhos diretos de um job, ou os jobs e orçamentos filhos de um orçamento. O valor indica o que bloquear: `document`, `team`, `workflow`, `description`. |
| `UnblockChildren` | Remove bloqueios dos mesmos filhos de BlockChildren. O valor indica o que desbloquear: `document`, `team`, `workflow`, `comment`, `description`. |
| `BlockDocuments` | Bloqueia os documentos devolvidos por uma query. O valor é o nome da query seguido do que bloquear. |
| `UnblockDocuments` | Remove bloqueios dos documentos devolvidos por uma query. O valor é o nome da query seguido do que desbloquear. |

## Orçamentos, compras e faturação

| Ação | O que faz |
|---|---|
| `ApproveItems` | Num orçamento, marca todas as linhas como aprovadas. Numa despesa, coloca todos os itens de despesa como aprovados e move cada um para a sua etapa aprovada quando existe uma transição. |
| `DisapproveItems` | Numa despesa, coloca todos os itens de despesa como não aprovados e move cada um para a sua etapa não aprovada quando existe uma transição. |
| `Buy` | Num orçamento, cria ordens de compra a partir das linhas de custo de fornecedor que ainda estão por comprar. O valor opcional indica a etapa de ordem de compra para onde as ordens existentes dessas linhas são movidas primeiro. |
| `Invoice` | Num orçamento, cria faturas de cliente a partir das linhas aprovadas e das condições de faturação, e notas de crédito de cliente para os valores faturados a mais. Numa ordem de compra, cria faturas de fornecedor e notas de fornecedor. |
| `InvoiceJob` | Num job ligado a uma linha de orçamento, ou num orçamento, cria faturas de cliente a partir das condições de faturação do orçamento quando o tipo dessas condições o permite. |
| `Credit` | Numa fatura de cliente, cria uma nota de crédito de cliente a partir dessa fatura. A transição falha quando o utilizador não pode criar notas de crédito de cliente ou a fatura está cancelada. |
| `Request` | Num orçamento com linhas de custo fornecidas por outra empresa do grupo, cria ou atualiza um orçamento relacionado em rascunho nessa empresa e bloqueia essas linhas. No orçamento relacionado, escreve os preços no orçamento original como custos. |
| `UnlinkRequest` | Num orçamento com um orçamento relacionado, remove a ligação entre os dois. |
| `EstimateMerge` | Num orçamento com orçamento pai, copia as linhas para o orçamento pai, atualiza as linhas copiadas antes e recalcula o pai. |
| `EstimateUnmerge` | Num orçamento com orçamento pai, marca como não aprovadas as linhas do pai que foram copiadas dele e recalcula os totais do pai. As linhas mantêm-se. |
| `CreateEstimateVersion` | Num job, cria uma nova versão do orçamento ligado ao job, quando o job tem exatamente um orçamento não cancelado e a empresa tem uma integração configurada. |
| `CreateEstimatesFromRequest` | Num orçamento, cria um orçamento filho em rascunho por cada tipo de job devolvido por uma query, com uma linha por cada detalhe do pedido. O valor é o nome da query (`CreateEstimatesFromRequest` se estiver vazio) e, opcionalmente, uma segunda query que define campos nos novos orçamentos. |
| `CreateDeliverablesFromRequest` | Num orçamento, adiciona uma linha por cada detalhe do pedido e serviço devolvidos por uma query, e elimina as linhas sem detalhe de pedido, cancelando os respetivos jobs. O valor é o nome da query (`CreateDeliverablesFromRequest` se estiver vazio). |
| `ExceedsBudget` | Num orçamento, bloqueia a transição quando o custo total do orçamento é superior ao budget do projeto, ou quando a query indicada no valor assim o indica. Os utilizadores com o papel indicado em segundo lugar no valor não são bloqueados. |
| `RequestReference` | Num orçamento, ou num job com orçamento, escreve a referência enviada com a mudança de etapa nas condições de faturação do orçamento. A transição falha quando não é enviada nenhuma referência. |
| `UpdateRealPlannedCost` | Numa ordem de compra com projeto, cria ou atualiza os registos de custos planeados do projeto com o custo real das linhas de custo de fornecedor e de despesa do orçamento ligado. |

## Horas planeadas, custos e timesheets

| Ação | O que faz |
|---|---|
| `CreatePlannedHoursFromEstimateItemDetails` | Num orçamento com projeto, adiciona as horas das linhas do orçamento às horas contratadas e planeadas do projeto, e ao job do orçamento quando existe. |
| `DeletePlannedHoursFromEstimateItemDetails` | Num orçamento, subtrai as horas das linhas às horas contratadas do projeto e do job, e elimina as linhas de horas que ficam sem horas planeadas. |
| `CreateJobPlannedHoursFromEstimateItemDetails` | Num orçamento, adiciona as horas de cada linha às horas contratadas e planeadas dos jobs criados a partir dessa linha. |
| `DeleteJobPlannedHoursFromEstimateItemDetails` | Num orçamento, subtrai as horas de cada linha às horas contratadas dos jobs criados a partir dessa linha, e elimina as linhas de horas que ficam sem horas planeadas. |
| `CreatePlannedHoursDeliverableFromEstimateItemDetails` | Num orçamento com projeto, cria ou atualiza uma linha por cada linha do orçamento nas horas planeadas por entregável do projeto, com as horas da linha repartidas por mês. |
| `DeletePlannedHoursDeliverableFromEstimateItemDetails` | Num orçamento, coloca a zero as horas contratadas das suas linhas nas horas planeadas por entregável do projeto, e elimina as linhas sem horas planeadas. |
| `CreatePlannedCostsFromEstimateItemDetails` | Num orçamento com projeto, cria ou atualiza uma linha de custo planeado no projeto por cada linha de custo de fornecedor e cada linha de despesa do orçamento. |
| `DeletePlannedCostsFromEstimateItemDetails` | Num orçamento com projeto, coloca a zero o custo planeado das linhas criadas a partir do orçamento. As linhas mantêm-se. |
| `DeleteDailyWorkloads` | Elimina todos os registos de workload diário do documento. |
| `AddHoursToTimesheet` | Num orçamento, job, projeto ou cliente comercial, regista horas na timesheet do utilizador atual pelo tempo de trabalho decorrido desde que o documento entrou pela última vez na etapa indicada no valor. O valor é obrigatório. |

## Pedidos ao utilizador ao mover o documento

| Ação | O que faz |
|---|---|
| `RequestMotive` | Pede ao utilizador que escolha um motivo na publicação que move o documento. Numa despesa, o motivo escolhido fica também guardado como motivo de não aprovação da despesa. |
| `RequestMotiveWithRequestedDate` | Pede ao utilizador um motivo e uma data na publicação que move o documento. Num job, essa data passa a ser a data pedida e a data acordada do job. |
| `RequestComment` | Sugere adicionar um comentário na publicação que move o documento. |
| `FileUpload` | Sugere anexar ficheiros na publicação que move o documento. |
| `RequestUserFields` | Mostra um popup com os campos adicionais do documento quando o utilizador move o documento. Ver [Campos adicionais numa transição](/docs/administration/workflows/workflow-management#additional-fields-on-a-transition). |
| `RequestClientUserFields` | Mostra o mesmo popup de RequestUserFields, com os campos obrigatórios definidos pelo cliente do documento. |

## Documento e campos

| Ação | O que faz |
|---|---|
| `ActivateDocument` | Transforma um documento em rascunho num documento ativo: valida-o e atribui-lhe o número de documento quando o tipo de documento é numerado. A transição falha quando a validação falha. |
| `CreateVersion` | Num job, orçamento ou pedido, guarda o documento como uma versão e aumenta o número de versão. Num orçamento, o valor `IncrementParent` cria a versão no orçamento pai. |
| `IncreaseVersionDigit` | Soma 1 a uma parte de um número de versão como 1.0.0 guardado num campo adicional do documento. O valor é a posição da parte e o nome da coluna do campo. |
| `DecreaseVersionDigit` | Subtrai 1 a uma parte de um número de versão guardado num campo adicional do documento. O valor é a posição da parte e o nome da coluna do campo. |
| `ChangeClassification` | Num projeto ou num job, define a classificação com a indicada no valor. |
| `ChangeEndDateToCurrentDay` | Num job, define a data acordada com a data e hora atuais. |
| `ResetUserFields` | Preenche os campos adicionais de lookup do documento que estão vazios e têm uma regra de valor por omissão com o valor dado por essa regra. |
| `UpdateUserFields` | Atualiza valores de campos adicionais nos documentos devolvidos pelas queries indicadas no valor. Cada linha indica o documento, o campo e o valor. |
| `UpdateFields` | Atualiza campos standard nos documentos devolvidos pela query indicada no valor. Cada linha indica o documento, o campo e o valor. |
| `UpdateFieldsValues` | Insere, atualiza ou elimina registos conforme indicado pelas linhas das queries indicadas no valor. A transição falha quando uma das alterações falha. |
| `CustomTableWrite` | Insere ou atualiza linhas numa tabela personalizada a partir das linhas de uma query. O valor é o nome da tabela personalizada e o nome da query. |
| `CopyDescriptionFrom` | Copia a descrição mais recente do documento devolvido pela query indicada no valor para o documento atual, como uma nova versão da descrição. |
| `SetCompanies` | Num projeto, faz com que as empresas do projeto coincidam com as empresas devolvidas pela query indicada no valor. A transição falha quando a query não devolve nenhuma. |

## Criação de documentos e automação

| Ação | O que faz |
|---|---|
| `CreateProjectFrom` | Num pedido, cria um projeto a partir do pedido, copia a descrição e move o projeto pela sua primeira transição. O valor é o nome de uma query (`CreateProjectFromRequestWorkflowAction` se estiver vazio). |
| `CreatePlannedDeliverables` | Num orçamento com projeto, cria um job em rascunho por cada linha aprovada cujo serviço corresponde a um tipo de job, e atualiza as horas contratadas do projeto. O valor define o assunto do job: `EstimateItemDescription` (por omissão) ou `EstimateItemName`. |
| `CreateJobsFromEstimateDeliverableQuantity` | Num orçamento, cria um job por cada unidade da quantidade de cada linha, com o tipo de job da linha. As unidades que já têm um job ativo são ignoradas. |
| `CreateTasksFromJobType` | Num job, cria jobs filhos a partir do template de tarefas indicado em primeiro lugar no valor para o tipo de job do job. |
| `Automation` | Corre a automação cujo ID é a primeira parte do valor. A segunda parte, opcional, indica uma query cujo resultado é enviado à automação. A transição falha quando a automação devolve um erro. |

## Integração com outro sistema

| Ação | O que faz |
|---|---|
| `SendToExternal` | Coloca o documento na fila para ser enviado ao sistema integrado. Nada é adicionado quando o documento já está na fila. |
| `SendToExternalKeepOnError` | Funciona como SendToExternal, e marca o documento na fila para ficar na nova etapa quando a integração falha. |
| `SendToSap` | Funciona como SendToExternal. |
| `ToIntegrate` | Num job, marca o job como por integrar. As integrações usam esta marca para selecionar os jobs a enviar. |
| `ApproveOnSap` | Num orçamento, ou num job com orçamento ligado, coloca na fila um pedido para aprovar o orçamento no sistema integrado. |
| `SendApproveOnSap` | Num orçamento, ou num job com orçamento ligado, coloca na fila o pedido `EstimateSendApprove` do orçamento para o sistema integrado. |
| `ApproveProductionOnSap` | Num orçamento, ou num job com orçamento ligado, coloca na fila um pedido para aprovar o orçamento para produção no sistema integrado. |
| `RejectOnSap` | Num orçamento, ou num job com orçamento ligado, coloca na fila um pedido para rejeitar o orçamento no sistema integrado. |
| `CancelOnSap` | Coloca na fila um pedido para cancelar o orçamento, ou o orçamento ligado ao job, no sistema integrado. Num job sem orçamento, o pedido é para o próprio job, quando este já tem um Id no outro sistema. |
| `ActivateOnSap` | Coloca na fila um pedido para ativar o orçamento, ou o orçamento ligado ao job, no sistema integrado. Num job sem orçamento, o pedido é para o próprio job, quando este já tem um Id no outro sistema. |
| `ChangeEstimateExternalStatusTo` | Num orçamento, ou num job com orçamento ligado, coloca na fila um pedido para alterar o estado do orçamento no sistema integrado para o estado indicado no valor. O orçamento precisa de um Id no outro sistema. |
| `ChangeDeliverableExternalStatusTo` | Num job que tem um Id no outro sistema, coloca na fila um pedido para alterar o estado do job no sistema integrado para o estado indicado no valor. |
| `ChangeDeliverableOrEstimateExternalStatusTo` | Coloca na fila um pedido para alterar o estado no sistema integrado para o estado indicado no valor: para o orçamento quando o documento é um orçamento ou um job com orçamento ligado, e para o job caso contrário. |

## Ações sem descrição

Ainda não está disponível uma descrição para estas ações:

- `Canceled`
- `CompleteState`
- `CreateEstimate`
- `RequestConfirmation`
- `Returned`
- `SendEmail`

## Artigos relacionados

- [Transições](/docs/administration/workflows/transitions)
- [Workflow Management](/docs/administration/workflows/workflow-management)
- [Etapas](/docs/administration/workflows/stages)
