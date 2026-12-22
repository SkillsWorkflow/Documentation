---
id: timely
title: 'Timely'
description: "O Timely é onde as pessoas de fato registram as suas horas: um controle de tempo leve e agradável, que as equipes realmente usam."
sidebar_label: Timely
---

### Descrição {#description}

O Timely é onde as pessoas de fato registram as suas horas: um controle de tempo leve e agradável, que as equipes realmente usam. O Skills Workflow é onde essas horas precisam chegar, porque é ali que custo, capacidade, utilização e faturamento são calculados.

Esta integração permite que a agência tenha os dois: as pessoas registram o tempo na ferramenta de que gostam, e a plataforma recebe os dados de tempo de que precisa, sem que ninguém digite as mesmas horas duas vezes nem exporte planilhas no fim do mês.

Ela funciona nas duas direções, porque cada lado é dono de uma parte do quadro:

- **Para o Timely**: os clientes e projetos nos quais as pessoas precisam registrar tempo, e quem está atribuído a eles, são enviados automaticamente. Ninguém precisa manter uma lista de projetos em dois lugares, e o tempo nunca pode ser registrado em um projeto que não existe.
- **Do Timely**: as horas em si se tornam timesheets no Skills Workflow, e os rótulos do Timely se tornam tipos de trabalho, de modo que o tempo chega já categorizado.

O objetivo é que o registro de tempo deixe de ser uma tarefa administrativa. O controle de tempo se mantém preenchido sozinho, e as horas voltam sem uma reconciliação mensal.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita pela API web do Timely, autenticada com a aplicação Timely da própria agência usando OAuth. Não são necessários arquivos nem nenhum aplicativo instalado localmente.

Ela é **orientada a eventos nas duas direções**:

- Criar ou ativar um cliente ou projeto no Skills Workflow o envia imediatamente ao Timely.
- Registrar, editar ou excluir horas no Timely notifica o Skills Workflow, que atualiza o timesheet correspondente.

Uma carga em massa está disponível para a população inicial de clientes no Timely.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

| Enviado ao Timely | Quando |
| --- | --- |
| **Clientes** | Um cliente é criado |
| **Projetos** | Um projeto se torna Active (a partir de Draft ou In Progress) |
| **Atribuições da equipe do projeto** | Alguém é atribuído a um projeto ou removido dele |

Os projetos só são enviados quando estão de fato ativos, de modo que os rascunhos não poluem o controle de tempo.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

| Recebido do Timely | Torna-se no Skills Workflow |
| --- | --- |
| **Horas registradas** | Timesheets, no usuário e no projeto correspondentes |
| **Rótulos** | Tipos de trabalho |

Editar ou excluir um lançamento no Timely atualiza ou remove o timesheet correspondente, de modo que os dois permanecem alinhados, em vez de concordarem apenas no momento da criação.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Uma conta Timely**, com uma aplicação registrada para o Skills Workflow se autenticar, e o identificador da conta.
- **Webhooks configurados no Timely** para que as horas registradas, editadas e excluídas notifiquem o Skills Workflow.
- **Acordo sobre como os rótulos do Timely são mapeados** para os tipos de trabalho do Skills Workflow.

---

### Bom Saber {#good-to-know}

- **Os projetos só chegam ao Timely quando estão Active.** Se um projeto estiver faltando no controle de tempo, a sua etapa é a primeira coisa a verificar.
- **Os usuários são associados entre os dois sistemas pelo seu identificador do Timely**, armazenado no usuário do Skills Workflow. Uma pessoa que não foi associada não pode ter as suas horas importadas.
- **O tempo entra, a estrutura sai.** O Timely é o dono das horas; o Skills Workflow é o dono dos clientes, dos projetos e de quem está neles.
- Excluir um lançamento no Timely exclui o timesheet no Skills Workflow: a sincronização não é apenas de acréscimo.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| Timely - Oauth | Automação | 2 | Ativa | Trata a troca de tokens OAuth com o Timely |
| Timely-CreateClient | Automação | 2 | Ativa | Envia um novo cliente ao Timely |
| Timely-OnClientCreated | Webhook | 1 | Ativo | Dispara `Timely-CreateClient` na criação de um CommercialClient |
| Timely-ClientsFirstLoad | Automação | 2 | Ativa | Envio em massa, sob demanda, dos clientes existentes ao Timely |
| Timely-CreateProject | Automação | 3 | Ativa | Envia um projeto ao Timely quando ele se torna Active |
| Timely-OnProjectCreated | Webhook | 4 | Ativo | Dispara `Timely-CreateProject` quando um Project passa de Draft/InProgress para Active |
| Timely-ProjectAssignments | Automação | 1 | Ativa | Envia as atribuições da equipe do projeto ao Timely |
| Timely-OnAssignmentCreated / (Deleted) | Webhook | 1 | Ativo | Disparam quando uma Assignment é criada/excluída em um Project |
| Timely-SyncWorktypes | Automação | 3 | Ativa | Traz os rótulos do Timely para o Skills Workflow como Worktypes |
| **Sincronização de timesheets legada, por evento** | | | | |
| Timely-WebhookReceived | Automação | 4 | Ativa | Encaminha imediatamente os eventos `hours:created/updated/deleted` |
| Timely-CreateTimesheet | Automação | 10 (a mais alta de 2 versões, ambas exportadas) | Ativa | Cria um timesheet por evento do Timely, imediatamente |
| Timely-UpdateTimesheet | Automação | 5 | Ativa | Atualiza o timesheet correspondente |
| Timely-DeleteTimesheet | Automação | 2 | Ativa | Exclui o timesheet correspondente |
| Timely-CreateCustomTable | Automação | 1 | Ativa | Cria a tabela personalizada `TimelyTimesheets` da qual esta geração depende |
| **Sincronização de timesheets em lote "2026"** | | | | |
| Timely-2026-WebHookReceived | Automação | 2 | Ativa | Registra todo evento recebido do Timely na tabela personalizada `TimelyEvents` |
| Timely-2026-HandleEventsByDate | Automação | 2 | **Sem gatilho ativo** (agendador em `isActive: false`) | Processaria em massa os eventos armazenados de um dia, transformando-os em timesheets |
| Timely-2026-CreateTimesheets | Automação | 2 | Ativa | Cria timesheets a partir dos dados de evento resolvidos, excluindo antes os lançamentos do mesmo dia |
| Timely-2026-DeleteUserTimesheetsByDay | Automação | 2 | Ativa | Exclui os timesheets de um usuário em um dia, sob demanda |
| Timely-2026-HandleFailedEvent | Automação | 1 | Ativa | Registra em `TimelyFailedEvents` um evento cujo processamento falhou |
| Timely-2026-ProcessFailedEventsByDate | Automação | 1 | Ativa | Reprocessa os eventos com falha de uma data |
| Timely-2026-CreateCustomTable | Automação | 1 | Ativa | Cria as tabelas personalizadas `TimelyEvents` / `TimelyFailedEvents` das quais esta geração depende |
| Timely-2026-BulkUpdate | Automação | 1 | Ativa | Atualização em massa sob demanda; corpo não inspecionado em mais detalhe |

Mais 14 queries nomeadas de suporte (`Timely-ProjectDetailsById`, `Timely-ProjectIsValid`, `Timely-NewClients`, `Timely-NewWorkTypesByExternalId`, `Timely-GetTimelyTimesheetById`, `-GroupedById`, `-ByUserProjectDay`, `-GetTimelyTimesheetToUpdate`, `Timely-TimesheetDetailsByProject`, `-UpdateTimesheetDetailsByProject`, `Timely-2026-AllEvents-Get`, `-EventsByDate-Get`, `-FailedEvents-Get`, `-FailedEventsByUserAndDate`, `-UserByTimelyId-Get`).

Origem: arquivos em `[Timely] [Integrations] ...` na exportação do Marketplace (39 arquivos, 38 componentes distintos depois de eliminar um par de anexos duplicado).

:::caution Existem dois mecanismos de sincronização de timesheets; o mais novo está sem agendamento no momento
Esta exportação contém um pipeline **legado** (`Timely-WebhookReceived` → `Timely-CreateTimesheet`/`UpdateTimesheet`/`DeleteTimesheet`, um timesheet criado por evento em tempo real) e uma reescrita **"2026"** (`Timely-2026-WebHookReceived` armazena todo evento em uma tabela personalizada `TimelyEvents`; `Timely-2026-HandleEventsByDate` processaria em massa os eventos de um dia inteiro, transformando-os em timesheets, com as falhas acompanhadas separadamente em `TimelyFailedEvents`). Os dois conjuntos de automações estão individualmente Ativos, mas o agendador da própria `Timely-2026-HandleEventsByDate` está desativado, de modo que, a menos que outra coisa a chame diretamente, os eventos chegam a `TimelyEvents`, mas nunca são transformados em timesheets por este caminho mais novo. Não é possível determinar pela exportação se o pipeline legado ainda é o que está em produção (com o "2026" apenas preparado para uma virada futura) ou se os dois estão ativos e poderiam criar timesheets em duplicidade.
:::

#### Como Funciona {#how-it-works}

- **Clientes**: `Timely-OnClientCreated` dispara `Timely-CreateClient` (confirmado pela correspondência do id de automação `9c9e17ec-...`), que envia o cliente por `POST` para `{api}/{account}/clients` e armazena o id do Timely retornado (`PUT /api/v3/documentUserFieldValues`). `Timely-ClientsFirstLoad` faz o mesmo para todos os clientes existentes encontrados por `Timely-NewClients`, sob demanda.
- **Projetos**: `Timely-OnProjectCreated` dispara `Timely-CreateProject` (confirmado pela correspondência do id de automação `efce2596-...`) quando um projeto chega a Active a partir de Draft ou InProgress; ela monta o payload do projeto (`Timely-ProjectDetailsById`) e o envia para `{api}/{account}/projects`.
- **Atribuições**: `Timely-OnAssignmentCreated`/`Deleted` (limitados às atribuições de Project) acionam `Timely-ProjectAssignments`, que valida o projeto (`Timely-ProjectIsValid`) e o atualiza no Timely.
- **Tipos de trabalho**: `Timely-SyncWorktypes` busca os rótulos do Timely (`GET {api}/{account}/labels`), resolve os novos (`Timely-NewWorkTypesByExternalId`) e os cria como Worktypes do Skills Workflow (`POST /api/Worktypes`); é o único fluxo de dados mestres de entrada (Timely → Skills Workflow) aqui.
- **Timesheets (legado)**: `Timely-WebhookReceived` encaminha em `hours:created/updated/deleted` (ignorando os eventos marcados com `Skills Workflow1`, para não reagir às suas próprias gravações de volta no Timely) para `Timely-CreateTimesheet` / `-UpdateTimesheet` / `-DeleteTimesheet`, cada uma das quais busca o evento no Timely, monta/associa o timesheet (`Timely-TimesheetDetailsByProject`, `Timely-GetTimelyTimesheetById`), cria/atualiza/exclui o timesheet (`POST`/`PUT`/`DELETE /api/timesheets`) e grava a ligação na tabela personalizada `TimelyTimesheets`.
- **Timesheets ("2026")**: `Timely-2026-WebHookReceived` busca o evento e o armazena como uma linha em `TimelyEvents`. `Timely-2026-HandleEventsByDate` (atualmente sem gatilho) buscaria, para um determinado dia, todos os usuários ativos do Timely, obteria os eventos de cada um nesse dia, os resolveria com `TimelyEvents`/`Timely-2026-TimesheetDataByEvents` e passaria para `Timely-2026-CreateTimesheets` (que primeiro exclui qualquer timesheet existente desse usuário/dia e depois recria a partir dos eventos resolvidos). As falhas são registradas via `Timely-2026-HandleFailedEvent` e podem ser tentadas novamente via `Timely-2026-ProcessFailedEventsByDate`.

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- API do Timely (`{api}`/`{account}` de uma chave de configuração `Config`): `GET/POST {account}/clients`, `{account}/projects`, `{account}/labels`, `{account}/users`, `{account}/users/{id}/events`, `{account}/events/{id}`.
- Entrada: o Timely chama os endpoints de `Timely-WebhookReceived` e `Timely-2026-WebHookReceived` em eventos `hours:*`.
- API/analytics do próprio Skills Workflow: as queries nomeadas acima; `POST/PUT/DELETE /api/timesheets`, `POST /api/v3/timesheets`, `GET /api/v3/timesheets/lookup`, `POST /api/Worktypes`, `PUT /api/v3/documentUserFieldValues`, `GET/POST /api/v3/custom-tables/...`.

#### Configuração {#configuration}

- Uma chave de configuração `Config`: guarda a URL base `api` e a `account` do Timely. Os valores não fazem parte da exportação.
- As tabelas personalizadas **`TimelyTimesheets`** (legado) e **`TimelyEvents`** / **`TimelyFailedEvents`** ("2026") armazenam o controle interno da própria integração dentro do Skills Workflow.

#### Questões em Aberto {#open-questions}

- Não é possível determinar pela exportação se o pipeline de timesheets que está de fato em produção é o legado ou o "2026"; veja o aviso acima.
- `Timely-2026-BulkUpdate` não tem corpo inspecionado além do seu nome; não é possível determinar, apenas pelo resumo, o que ela atualiza em massa.
- A mecânica exata de renovação de tokens de `Timely - Oauth` não foi inspecionada em profundidade.
