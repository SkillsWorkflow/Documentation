---
id: workflow-actions
title: Workflow Actions
description: "Referência dos tipos de ação que uma transição de workflow pode executar, agrupados pelo que fazem, com uma descrição de uma linha para cada um."
sidebar_label: Workflow Actions
sidebar_position: 8
---

Uma ação de workflow é algo que a plataforma faz quando um documento passa por uma [transição](/docs/administration/workflows/transitions): alterar a etapa de documentos relacionados, atribuir pessoas, criar documentos, pedir informações ao usuário ou enviar o documento para outro sistema. Uma transição pode ter várias ações.

As ações são adicionadas no [Workflow Management](/docs/administration/workflows/workflow-management), no **Maintenance**: selecione a transição no diagrama, abra a aba **Ações** e escolha a ação em **Adicionar ação…**. As ações que precisam de configuração mostram um campo **Valor** abaixo do nome. Quando um valor tem várias partes, as partes são separadas por ponto e vírgula (`;`).

Esta página diz o que cada ação faz. Para o formato de cada valor e as colunas que uma query precisa retornar, veja [Referência de todos os tipos de ação](/docs/administration/workflows/transitions#all-action-types-reference).

A maioria das ações só atua em alguns tipos de documento. Em qualquer outro tipo de documento elas não fazem nada e a transição continua.

## Mudanças de etapa

| Ação | O que faz |
|---|---|
| `ChangeChildTaskStage` | Em um job, move os jobs filhos que não estão cancelados para a etapa em que o job entra, quando o workflow deles tem uma transição para essa etapa. |
| `ChangeDependentTaskStatusTo` | Em um job, move os jobs que dependem dele para a etapa indicada no valor (`Ready` se o valor estiver vazio), quando o workflow deles tem uma transição para essa etapa. |
| `ChangeJobsStage` | Em um projeto, coloca os jobs que não estão cancelados na primeira etapa indicada no valor. Em um orçamento, faz o mesmo com os jobs ligados às suas linhas. |
| `ChangeProjectStage` | Em um job ou orçamento, move o projeto para a etapa indicada no valor. Não é executada quando a mesma transição tem ChangeJobsStage. |
| `ChangeProjectsStage` | Em um contrato, move os projetos que não estão cancelados para a etapa indicada no valor. |
| `ChangeEstimatesStage` | Em um projeto ou job, move os orçamentos que não estão cancelados para a primeira etapa indicada no valor. |
| `ChangePurchaseOrderStage` | Em um orçamento, ou em um job ligado a uma linha de orçamento, move os pedidos de compra relacionados para a primeira etapa indicada no valor. |
| `ChangeBillStage` | Em um orçamento, ou em um job ligado a uma linha de orçamento, move as faturas (bills) relacionadas para a primeira etapa indicada no valor. |
| `ChangeDocumentsStage` | Executa as queries indicadas no valor e move cada documento retornado para a etapa que a query indica para ele. |
| `ChangeRelatedEstimateStage` | Em um orçamento ou pedido de compra, executa nos orçamentos relacionados a transição cujo **Id no outro sistema** é igual ao valor. |
| `ChangeRelatedQuoteStatus` | Em um pedido de compra, marca as linhas correspondentes do orçamento relacionado como aprovadas quando o valor é `true`, e como não aprovadas caso contrário. |
| `ChildrenStageIn` | Em um job, bloqueia a transição quando um dos jobs filhos diretos está em uma etapa que não consta do valor. Não altera nada. |
| `SetChildrenStage` | Em um job ou orçamento, coloca os jobs filhos ou os orçamentos filhos na primeira etapa indicada no valor, exceto os cancelados e os que estão em uma das outras etapas indicadas. |
| `SetParentStage` | Em um job ou orçamento, coloca o job pai ou o orçamento pai na primeira etapa indicada no valor, exceto se o pai estiver cancelado ou em uma das outras etapas indicadas. |
| `UpdateParentStage` | Em um job, move o job pai para a primeira etapa indicada no valor. Um job sem job pai move o projeto, e um job sem projeto move o orçamento ligado. |
| `SyncApprovalStatus` | Em um item de despesa, define o status de aprovação a partir do tipo da etapa em que entra, e move a despesa à qual pertence para a etapa correspondente quando existe uma transição. |
| `SynchronizeEstimateStageAndHistory` | Em um job, move o orçamento mais recente do job que não está cancelado para a etapa de orçamento com o mesmo nome da nova etapa do job. |
| `CloseProjectEstimates` | Em um projeto, move para a etapa cancelada os orçamentos do projeto que ainda estão em uma etapa do tipo New. |

## Equipe e atribuições

| Ação | O que faz |
|---|---|
| `Assign` | Sugere atribuir pessoas na postagem que move o documento. |
| `RequiredAssign` | Bloqueia a transição, exceto se a postagem que move o documento também atribuir pelo menos uma pessoa. |
| `AssignTeam` | Atribui ao documento as pessoas retornadas pelas queries indicadas no valor. Cada linha indica um usuário e a equipe em que ele fica. |
| `AssignDepartmentTeam` | Atribui ao documento os usuários e as equipes retornados por uma query. O valor é o nome da query seguido dos nomes das equipes passados à query. |
| `AssignJobTypeTeam` | Funciona como AssignDepartmentTeam. A query indicada no valor decide quem é atribuído. |
| `AssignCreatedByTeam` | Funciona como AssignDepartmentTeam. A query indicada no valor decide quem é atribuído. |
| `AssignCommercialClientProjectManagerTeam` | Funciona como AssignDepartmentTeam. A query indicada no valor decide quem é atribuído. |
| `AssignAdminResponsible` | Em uma despesa, atribui os responsáveis administrativos ativos de quem a criou, em cada equipe indicada no valor. |
| `AssignTeamFromClientMarkets` | Em uma solicitação, atribui nas equipes indicadas no valor os usuários ativos do cliente cujo campo de usuário contém um dos mercados da solicitação. O valor começa pelo nome da coluna desse campo. |
| `AssignTeamFromClientBrands` | Em uma solicitação, atribui nas equipes indicadas no valor os usuários ativos do cliente cujo campo de usuário contém a marca da solicitação. O valor começa pelo nome da coluna desse campo. |
| `CopyTeamFromRequest` | Em um projeto criado a partir de uma solicitação, copia para o projeto as pessoas atribuídas na solicitação, para cada equipe indicada no valor. |
| `CopyTeamFromParent` | Em um job ou orçamento, copia as pessoas atribuídas no job pai ou no orçamento pai, para cada equipe indicada no valor. |
| `CopyFromTeamToTeam` | Copia as pessoas do documento da primeira equipe indicada no valor para a segunda. |
| `CopyFromTeamToTeamByQuery` | Atribui à equipe de destino os usuários retornados por uma query. O valor é o nome da query, a equipe de origem e a equipe de destino. |
| `MoveFromTeamToTeam` | Move as pessoas do documento da primeira equipe indicada no valor para a segunda: são adicionadas à segunda equipe e removidas da primeira. |
| `RemoveTeam` | Remove do documento todas as pessoas atribuídas na equipe indicada no valor. |
| `RemoveFlaggedAssignments` | Remove do documento as atribuições sinalizadas da equipe com o nome Responsible. A atribuição do criador permanece quando é a única que ele tem nessa equipe. |
| `RequestFlaggedAssignment` | Envia um e-mail com os arquivos do documento às pessoas com uma atribuição sinalizada na equipe com o nome Responsible. |
| `UpdateProjectAssignments` | Alinha a equipe do projeto com os seus documentos: adiciona as pessoas atribuídas nos jobs, orçamentos, pedidos de compra, faturas e notas de crédito, e remove as atribuições não protegidas do projeto que não estão em nenhum deles. |
| `CopyTeamToCreatedPurchaseOrders` | Só funciona com Buy na mesma transição: copia as pessoas do orçamento da primeira equipe indicada no valor para a segunda equipe nos pedidos de compra que o Buy cria. |
| `CopyTeamToFinancialCreatedDocuments` | Só funciona com Invoice ou InvoiceJob na mesma transição: copia as pessoas do orçamento da primeira equipe indicada no valor para a segunda equipe nas faturas e notas de crédito de cliente que essas ações criam. |

## Bloquear e desbloquear

| Ação | O que faz |
|---|---|
| `Block` | Bloqueia o documento atual. O valor indica o que bloquear: `document`, `team`, `workflow`, `comment`, `description`. Um valor vazio bloqueia `document`. |
| `Unblock` | Remove bloqueios do documento atual. O valor indica o que desbloquear, com as mesmas palavras de Block. Um valor vazio desbloqueia `document`. |
| `BlockChildren` | Bloqueia os filhos do documento atual: os jobs e orçamentos de um projeto, os jobs filhos diretos de um job, ou os jobs e orçamentos filhos de um orçamento. O valor indica o que bloquear: `document`, `team`, `workflow`, `description`. |
| `UnblockChildren` | Remove bloqueios dos mesmos filhos de BlockChildren. O valor indica o que desbloquear: `document`, `team`, `workflow`, `comment`, `description`. |
| `BlockDocuments` | Bloqueia os documentos retornados por uma query. O valor é o nome da query seguido do que bloquear. |
| `UnblockDocuments` | Remove bloqueios dos documentos retornados por uma query. O valor é o nome da query seguido do que desbloquear. |

## Orçamentos, compras e faturamento

| Ação | O que faz |
|---|---|
| `ApproveItems` | Em um orçamento, marca todas as linhas como aprovadas. Em uma despesa, coloca todos os itens de despesa como aprovados e move cada um para a sua etapa aprovada quando existe uma transição. |
| `DisapproveItems` | Em uma despesa, coloca todos os itens de despesa como não aprovados e move cada um para a sua etapa não aprovada quando existe uma transição. |
| `Buy` | Em um orçamento, cria pedidos de compra a partir das linhas de custo de fornecedor que ainda estão por comprar. O valor opcional indica a etapa de pedido de compra para onde os pedidos existentes dessas linhas são movidos primeiro. |
| `Invoice` | Em um orçamento, cria faturas de cliente a partir das linhas aprovadas e das condições de faturamento, e notas de crédito de cliente para os valores faturados a mais. Em um pedido de compra, cria faturas de fornecedor e notas de fornecedor. |
| `InvoiceJob` | Em um job ligado a uma linha de orçamento, ou em um orçamento, cria faturas de cliente a partir das condições de faturamento do orçamento quando o tipo dessas condições permite. |
| `Credit` | Em uma fatura de cliente, cria uma nota de crédito de cliente a partir dessa fatura. A transição falha quando o usuário não pode criar notas de crédito de cliente ou a fatura está cancelada. |
| `Request` | Em um orçamento com linhas de custo fornecidas por outra empresa do grupo, cria ou atualiza um orçamento relacionado em rascunho nessa empresa e bloqueia essas linhas. No orçamento relacionado, grava os preços no orçamento original como custos. |
| `UnlinkRequest` | Em um orçamento com um orçamento relacionado, remove a ligação entre os dois. |
| `EstimateMerge` | Em um orçamento com orçamento pai, copia as linhas para o orçamento pai, atualiza as linhas copiadas antes e recalcula o pai. |
| `EstimateUnmerge` | Em um orçamento com orçamento pai, marca como não aprovadas as linhas do pai que foram copiadas dele e recalcula os totais do pai. As linhas são mantidas. |
| `CreateEstimateVersion` | Em um job, cria uma nova versão do orçamento ligado ao job, quando o job tem exatamente um orçamento não cancelado e a empresa tem uma integração configurada. |
| `CreateEstimatesFromRequest` | Em um orçamento, cria um orçamento filho em rascunho para cada tipo de job retornado por uma query, com uma linha para cada detalhe da solicitação. O valor é o nome da query (`CreateEstimatesFromRequest` se estiver vazio) e, opcionalmente, uma segunda query que define campos nos novos orçamentos. |
| `CreateDeliverablesFromRequest` | Em um orçamento, adiciona uma linha para cada detalhe da solicitação e serviço retornados por uma query, e exclui as linhas sem detalhe de solicitação, cancelando os respectivos jobs. O valor é o nome da query (`CreateDeliverablesFromRequest` se estiver vazio). |
| `ExceedsBudget` | Em um orçamento, bloqueia a transição quando o custo total do orçamento é superior ao budget do projeto, ou quando a query indicada no valor assim indica. Os usuários com o papel indicado em segundo lugar no valor não são bloqueados. |
| `RequestReference` | Em um orçamento, ou em um job com orçamento, grava a referência enviada com a mudança de etapa nas condições de faturamento do orçamento. A transição falha quando nenhuma referência é enviada. |
| `UpdateRealPlannedCost` | Em um pedido de compra com projeto, cria ou atualiza os registros de custos planejados do projeto com o custo real das linhas de custo de fornecedor e de despesa do orçamento ligado. |

## Horas planejadas, custos e timesheets

| Ação | O que faz |
|---|---|
| `CreatePlannedHoursFromEstimateItemDetails` | Em um orçamento com projeto, adiciona as horas das linhas do orçamento às horas contratadas e planejadas do projeto, e ao job do orçamento quando existe. |
| `DeletePlannedHoursFromEstimateItemDetails` | Em um orçamento, subtrai as horas das linhas das horas contratadas do projeto e do job, e exclui as linhas de horas que ficam sem horas planejadas. |
| `CreateJobPlannedHoursFromEstimateItemDetails` | Em um orçamento, adiciona as horas de cada linha às horas contratadas e planejadas dos jobs criados a partir dessa linha. |
| `DeleteJobPlannedHoursFromEstimateItemDetails` | Em um orçamento, subtrai as horas de cada linha das horas contratadas dos jobs criados a partir dessa linha, e exclui as linhas de horas que ficam sem horas planejadas. |
| `CreatePlannedHoursDeliverableFromEstimateItemDetails` | Em um orçamento com projeto, cria ou atualiza uma linha para cada linha do orçamento nas horas planejadas por entregável do projeto, com as horas da linha distribuídas por mês. |
| `DeletePlannedHoursDeliverableFromEstimateItemDetails` | Em um orçamento, zera as horas contratadas das suas linhas nas horas planejadas por entregável do projeto, e exclui as linhas sem horas planejadas. |
| `CreatePlannedCostsFromEstimateItemDetails` | Em um orçamento com projeto, cria ou atualiza uma linha de custo planejado no projeto para cada linha de custo de fornecedor e cada linha de despesa do orçamento. |
| `DeletePlannedCostsFromEstimateItemDetails` | Em um orçamento com projeto, zera o custo planejado das linhas criadas a partir do orçamento. As linhas são mantidas. |
| `DeleteDailyWorkloads` | Exclui todos os registros de workload diário do documento. |
| `AddHoursToTimesheet` | Em um orçamento, job, projeto ou cliente comercial, registra horas no timesheet do usuário atual pelo tempo de trabalho decorrido desde que o documento entrou pela última vez na etapa indicada no valor. O valor é obrigatório. |

## Solicitações ao usuário ao mover o documento

| Ação | O que faz |
|---|---|
| `RequestMotive` | Pede ao usuário que escolha um motivo na postagem que move o documento. Em uma despesa, o motivo escolhido também é salvo como motivo de não aprovação da despesa. |
| `RequestMotiveWithRequestedDate` | Pede ao usuário um motivo e uma data na postagem que move o documento. Em um job, essa data passa a ser a data solicitada e a data acordada do job. |
| `RequestComment` | Sugere adicionar um comentário na postagem que move o documento. |
| `FileUpload` | Sugere anexar arquivos na postagem que move o documento. |
| `RequestUserFields` | Mostra um popup com os campos adicionais do documento quando o usuário move o documento. Veja [Campos adicionais em uma transição](/docs/administration/workflows/workflow-management#additional-fields-on-a-transition). |
| `RequestClientUserFields` | Mostra o mesmo popup de RequestUserFields, com os campos obrigatórios definidos pelo cliente do documento. |

## Documento e campos

| Ação | O que faz |
|---|---|
| `ActivateDocument` | Transforma um documento em rascunho em um documento ativo: valida o documento e atribui o número de documento quando o tipo de documento é numerado. A transição falha quando a validação falha. |
| `CreateVersion` | Em um job, orçamento ou solicitação, salva o documento como uma versão e aumenta o número de versão. Em um orçamento, o valor `IncrementParent` cria a versão no orçamento pai. |
| `IncreaseVersionDigit` | Soma 1 a uma parte de um número de versão como 1.0.0 guardado em um campo adicional do documento. O valor é a posição da parte e o nome da coluna do campo. |
| `DecreaseVersionDigit` | Subtrai 1 de uma parte de um número de versão guardado em um campo adicional do documento. O valor é a posição da parte e o nome da coluna do campo. |
| `ChangeClassification` | Em um projeto ou job, define a classificação com a indicada no valor. |
| `ChangeEndDateToCurrentDay` | Em um job, define a data acordada com a data e hora atuais. |
| `ResetUserFields` | Preenche os campos adicionais de lookup do documento que estão vazios e têm uma regra de valor padrão com o valor dado por essa regra. |
| `UpdateUserFields` | Atualiza valores de campos adicionais nos documentos retornados pelas queries indicadas no valor. Cada linha indica o documento, o campo e o valor. |
| `UpdateFields` | Atualiza campos padrão nos documentos retornados pela query indicada no valor. Cada linha indica o documento, o campo e o valor. |
| `UpdateFieldsValues` | Insere, atualiza ou exclui registros conforme indicado pelas linhas das queries indicadas no valor. A transição falha quando uma das alterações falha. |
| `CustomTableWrite` | Insere ou atualiza linhas em uma tabela personalizada a partir das linhas de uma query. O valor é o nome da tabela personalizada e o nome da query. |
| `CopyDescriptionFrom` | Copia a descrição mais recente do documento retornado pela query indicada no valor para o documento atual, como uma nova versão da descrição. |
| `SetCompanies` | Em um projeto, faz com que as empresas do projeto coincidam com as empresas retornadas pela query indicada no valor. A transição falha quando a query não retorna nenhuma. |

## Criação de documentos e automação

| Ação | O que faz |
|---|---|
| `CreateProjectFrom` | Em uma solicitação, cria um projeto a partir da solicitação, copia a descrição e move o projeto pela sua primeira transição. O valor é o nome de uma query (`CreateProjectFromRequestWorkflowAction` se estiver vazio). |
| `CreatePlannedDeliverables` | Em um orçamento com projeto, cria um job em rascunho para cada linha aprovada cujo serviço corresponde a um tipo de job, e atualiza as horas contratadas do projeto. O valor define o assunto do job: `EstimateItemDescription` (padrão) ou `EstimateItemName`. |
| `CreateJobsFromEstimateDeliverableQuantity` | Em um orçamento, cria um job para cada unidade da quantidade de cada linha, com o tipo de job da linha. As unidades que já têm um job ativo são ignoradas. |
| `CreateTasksFromJobType` | Em um job, cria jobs filhos a partir do template de tarefas indicado em primeiro lugar no valor para o tipo de job do job. |
| `Automation` | Executa a automação cujo ID é a primeira parte do valor. A segunda parte, opcional, indica uma query cujo resultado é enviado à automação. A transição falha quando a automação retorna um erro. |

## Integração com outro sistema

| Ação | O que faz |
|---|---|
| `SendToExternal` | Coloca o documento na fila para ser enviado ao sistema integrado. Nada é adicionado quando o documento já está na fila. |
| `SendToExternalKeepOnError` | Funciona como SendToExternal, e marca o documento na fila para permanecer na nova etapa quando a integração falha. |
| `SendToSap` | Funciona como SendToExternal. |
| `ToIntegrate` | Em um job, marca o job como a integrar. As integrações usam esta marca para selecionar os jobs a enviar. |
| `ApproveOnSap` | Em um orçamento, ou em um job com orçamento ligado, coloca na fila um pedido para aprovar o orçamento no sistema integrado. |
| `SendApproveOnSap` | Em um orçamento, ou em um job com orçamento ligado, coloca na fila o pedido `EstimateSendApprove` do orçamento para o sistema integrado. |
| `ApproveProductionOnSap` | Em um orçamento, ou em um job com orçamento ligado, coloca na fila um pedido para aprovar o orçamento para produção no sistema integrado. |
| `RejectOnSap` | Em um orçamento, ou em um job com orçamento ligado, coloca na fila um pedido para rejeitar o orçamento no sistema integrado. |
| `CancelOnSap` | Coloca na fila um pedido para cancelar o orçamento, ou o orçamento ligado ao job, no sistema integrado. Em um job sem orçamento, o pedido é para o próprio job, quando ele já tem um Id no outro sistema. |
| `ActivateOnSap` | Coloca na fila um pedido para ativar o orçamento, ou o orçamento ligado ao job, no sistema integrado. Em um job sem orçamento, o pedido é para o próprio job, quando ele já tem um Id no outro sistema. |
| `ChangeEstimateExternalStatusTo` | Em um orçamento, ou em um job com orçamento ligado, coloca na fila um pedido para alterar o estado do orçamento no sistema integrado para o estado indicado no valor. O orçamento precisa de um Id no outro sistema. |
| `ChangeDeliverableExternalStatusTo` | Em um job que tem um Id no outro sistema, coloca na fila um pedido para alterar o estado do job no sistema integrado para o estado indicado no valor. |
| `ChangeDeliverableOrEstimateExternalStatusTo` | Coloca na fila um pedido para alterar o estado no sistema integrado para o estado indicado no valor: para o orçamento quando o documento é um orçamento ou um job com orçamento ligado, e para o job caso contrário. |

## Ações sem descrição

Ainda não há uma descrição disponível para estas ações:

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
