---
id: timely
title: 'Timely'
description: "O Timely é onde as pessoas registam realmente as suas horas: um registo de tempos leve e agradável que as equipas usam de facto."
sidebar_label: Timely
---

### Descrição {#description}

O Timely é onde as pessoas registam realmente as suas horas: um registo de tempos leve e agradável que as equipas usam de facto. O Skills Workflow é onde essas horas têm de ir parar, porque é aí que são calculados o custo, a capacidade, a utilização e a faturação.

Esta integração permite que a agência tenha as duas coisas: as pessoas registam o tempo na ferramenta de que gostam, e a plataforma recebe os dados de tempo de que precisa, sem ninguém introduzir as mesmas horas duas vezes nem exportar folhas de cálculo no fim do mês.

Funciona nas duas direções, porque cada lado é dono de parte do quadro:

- **Para o Timely**: os clientes e os projetos em que as pessoas precisam de registar tempo, e quem lhes está atribuído, são enviados automaticamente. Ninguém tem de manter uma lista de projetos em dois sítios, e nunca é possível registar tempo num projeto que não existe.
- **A partir do Timely**: as próprias horas tornam-se timesheets no Skills Workflow, e as labels do Timely tornam-se tipos de trabalho, pelo que o tempo chega já categorizado.

O objetivo é que o registo de tempos deixe de ser uma tarefa administrativa. O registo mantém-se preenchido sozinho, e as horas regressam sem uma reconciliação mensal.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita através da API web do Timely, autenticada com a aplicação Timely da própria agência, usando OAuth. Não são necessários ficheiros nem nenhuma aplicação instalada localmente.

É **orientada a eventos nas duas direções**:

- Criar ou ativar um cliente ou um projeto no Skills Workflow envia-o de imediato para o Timely.
- Registar, editar ou eliminar horas no Timely notifica o Skills Workflow, que atualiza o timesheet correspondente.

Está disponível um carregamento em bloco para o preenchimento inicial dos clientes no Timely.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

| Enviado para o Timely | Quando |
| --- | --- |
| **Clientes** | É criado um cliente |
| **Projetos** | Um projeto passa a Active (a partir de Draft ou In Progress) |
| **Atribuições da equipa do projeto** | Alguém é atribuído a um projeto ou removido dele |

Os projetos só são enviados quando estão realmente ativos, pelo que os rascunhos não enchem o registo.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

| Recebido do Timely | Passa a ser no Skills Workflow |
| --- | --- |
| **Horas registadas** | Timesheets, no utilizador e no projeto correspondentes |
| **Labels** | Tipos de trabalho |

Editar ou eliminar uma entrada no Timely atualiza ou remove o timesheet correspondente, pelo que os dois se mantêm alinhados em vez de coincidirem apenas no momento da criação.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **Uma conta Timely**, com uma aplicação registada para o Skills Workflow se autenticar, e o identificador da conta.
- **Webhooks configurados no Timely** para que as horas registadas, editadas e eliminadas notifiquem o Skills Workflow.
- **Acordo sobre a correspondência entre as labels do Timely** e os tipos de trabalho do Skills Workflow.

---

### Bom Saber {#good-to-know}

- **Os projetos só chegam ao Timely quando estão Active.** Se um projeto faltar no registo, a sua etapa é a primeira coisa a verificar.
- **Os utilizadores são associados entre os dois sistemas pelo seu identificador do Timely**, guardado no utilizador do Skills Workflow. As horas de uma pessoa que não foi associada não podem ser importadas.
- **O tempo entra, a estrutura sai.** O Timely é dono das horas; o Skills Workflow é dono dos clientes, dos projetos e de quem está neles.
- Eliminar uma entrada no Timely elimina o timesheet no Skills Workflow: a sincronização não se limita a acrescentar.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| Timely - Oauth | Automação | 2 | Ativa | Trata da troca de tokens OAuth com o Timely |
| Timely-CreateClient | Automação | 2 | Ativa | Envia um novo cliente para o Timely |
| Timely-OnClientCreated | Webhook | 1 | Ativo | Dispara a `Timely-CreateClient` na criação de um CommercialClient |
| Timely-ClientsFirstLoad | Automação | 2 | Ativa | Envio em bloco, a pedido, dos clientes existentes para o Timely |
| Timely-CreateProject | Automação | 3 | Ativa | Envia um projeto para o Timely quando passa a Active |
| Timely-OnProjectCreated | Webhook | 4 | Ativo | Dispara a `Timely-CreateProject` quando um Project passa de Draft/InProgress para Active |
| Timely-ProjectAssignments | Automação | 1 | Ativa | Envia as atribuições da equipa do projeto para o Timely |
| Timely-OnAssignmentCreated / (Deleted) | Webhook | 1 | Ativo | Disparam na criação/eliminação de um Assignment de um Project |
| Timely-SyncWorktypes | Automação | 3 | Ativa | Recolhe as labels do Timely para o Skills Workflow como Worktypes |
| **Sincronização de timesheets legada, por evento** | | | | |
| Timely-WebhookReceived | Automação | 4 | Ativa | Encaminha de imediato os eventos `hours:created/updated/deleted` |
| Timely-CreateTimesheet | Automação | 10 (a mais alta de 2 versões, ambas exportadas) | Ativa | Cria um timesheet por cada evento do Timely, de imediato |
| Timely-UpdateTimesheet | Automação | 5 | Ativa | Atualiza o timesheet correspondente |
| Timely-DeleteTimesheet | Automação | 2 | Ativa | Elimina o timesheet correspondente |
| Timely-CreateCustomTable | Automação | 1 | Ativa | Cria a tabela personalizada `TimelyTimesheets` de que esta geração depende |
| **Sincronização de timesheets "2026", em lote** | | | | |
| Timely-2026-WebHookReceived | Automação | 2 | Ativa | Regista cada evento recebido do Timely na tabela personalizada `TimelyEvents` |
| Timely-2026-HandleEventsByDate | Automação | 2 | **Sem trigger ativo** (agendador com `isActive: false`) | Processaria em bloco os eventos guardados de um dia, transformando-os em timesheets |
| Timely-2026-CreateTimesheets | Automação | 2 | Ativa | Cria timesheets a partir dos dados de eventos resolvidos, eliminando primeiro as entradas do mesmo dia |
| Timely-2026-DeleteUserTimesheetsByDay | Automação | 2 | Ativa | Elimina os timesheets de um utilizador num dia, a pedido |
| Timely-2026-HandleFailedEvent | Automação | 1 | Ativa | Regista em `TimelyFailedEvents` um evento cujo processamento falhou |
| Timely-2026-ProcessFailedEventsByDate | Automação | 1 | Ativa | Reprocessa os eventos falhados de uma data |
| Timely-2026-CreateCustomTable | Automação | 1 | Ativa | Cria as tabelas personalizadas `TimelyEvents` / `TimelyFailedEvents` de que esta geração depende |
| Timely-2026-BulkUpdate | Automação | 1 | Ativa | Atualização em bloco a pedido; o corpo não foi analisado em mais detalhe |

E ainda 14 queries nomeadas de suporte (`Timely-ProjectDetailsById`, `Timely-ProjectIsValid`, `Timely-NewClients`, `Timely-NewWorkTypesByExternalId`, `Timely-GetTimelyTimesheetById`, `-GroupedById`, `-ByUserProjectDay`, `-GetTimelyTimesheetToUpdate`, `Timely-TimesheetDetailsByProject`, `-UpdateTimesheetDetailsByProject`, `Timely-2026-AllEvents-Get`, `-EventsByDate-Get`, `-FailedEvents-Get`, `-FailedEventsByUserAndDate`, `-UserByTimelyId-Get`).

Origem: ficheiros em `[Timely] [Integrations] ...` na exportação do Marketplace (39 ficheiros, 38 componentes distintos depois de eliminado o duplicado de um par de anexos).

:::caution Existem dois mecanismos de sincronização de timesheets; o mais recente está atualmente sem agendamento
Esta exportação contém um pipeline **legado** (`Timely-WebhookReceived` → `Timely-CreateTimesheet`/`UpdateTimesheet`/`DeleteTimesheet`, um timesheet criado por evento em tempo real) e uma reescrita **"2026"** (a `Timely-2026-WebHookReceived` guarda cada evento numa tabela personalizada `TimelyEvents`; a `Timely-2026-HandleEventsByDate` processaria em bloco os eventos de um dia inteiro, transformando-os em timesheets, com as falhas acompanhadas em separado em `TimelyFailedEvents`). Os dois conjuntos de automações estão individualmente Ativos, mas o agendador da própria `Timely-2026-HandleEventsByDate` está desativado, pelo que, a menos que outra coisa a chame diretamente, os eventos chegam a `TimelyEvents` mas nunca são transformados em timesheets por este caminho mais recente. Não é possível determinar a partir da exportação se o pipeline legado continua a ser o que está em produção (com o "2026" apenas preparado para uma transição futura) ou se ambos estão ativos e podem criar timesheets em duplicado.
:::

#### Como Funciona {#how-it-works}

- **Clientes**: o `Timely-OnClientCreated` dispara a `Timely-CreateClient` (confirmado pela correspondência do id da automação `9c9e17ec-...`), que faz `POST` do cliente para `{api}/{account}/clients` e guarda o id do Timely devolvido (`PUT /api/v3/documentUserFieldValues`). A `Timely-ClientsFirstLoad` faz o mesmo, a pedido, para todos os clientes existentes encontrados pela `Timely-NewClients`.
- **Projetos**: o `Timely-OnProjectCreated` dispara a `Timely-CreateProject` (confirmado pela correspondência do id da automação `efce2596-...`) quando um projeto chega a Active a partir de Draft ou InProgress; esta constrói o payload do projeto (`Timely-ProjectDetailsById`) e envia-o para `{api}/{account}/projects`.
- **Atribuições**: o `Timely-OnAssignmentCreated`/`Deleted` (limitado às atribuições de Project) conduz a `Timely-ProjectAssignments`, que valida o projeto (`Timely-ProjectIsValid`) e o atualiza no Timely.
- **Tipos de trabalho**: a `Timely-SyncWorktypes` recolhe as labels do Timely (`GET {api}/{account}/labels`), resolve as novas (`Timely-NewWorkTypesByExternalId`) e cria-as como Worktypes do Skills Workflow (`POST /api/Worktypes`); é o único fluxo de dados mestre de entrada (Timely → Skills Workflow) aqui.
- **Timesheets (legado)**: a `Timely-WebhookReceived` encaminha os eventos `hours:created/updated/deleted` (ignorando os eventos com a tag `Skills Workflow1`, para não reagir às suas próprias escritas de volta no Timely) para a `Timely-CreateTimesheet` / `-UpdateTimesheet` / `-DeleteTimesheet`, cada uma das quais obtém o evento do Timely, constrói/encontra o timesheet (`Timely-TimesheetDetailsByProject`, `Timely-GetTimelyTimesheetById`), cria-o/atualiza-o/elimina-o (`POST`/`PUT`/`DELETE /api/timesheets`) e escreve a ligação na tabela personalizada `TimelyTimesheets`.
- **Timesheets ("2026")**: a `Timely-2026-WebHookReceived` obtém o evento e guarda-o como uma linha em `TimelyEvents`. A `Timely-2026-HandleEventsByDate` (atualmente sem trigger) obteria, para um determinado dia, todos os utilizadores ativos do Timely, os eventos de cada um nesse dia, resolvê-los-ia face a `TimelyEvents`/`Timely-2026-TimesheetDataByEvents` e passaria o resultado à `Timely-2026-CreateTimesheets` (que elimina primeiro qualquer timesheet existente desse utilizador/dia e depois o recria a partir dos eventos resolvidos). As falhas são registadas através da `Timely-2026-HandleFailedEvent` e podem ser repetidas através da `Timely-2026-ProcessFailedEventsByDate`.

#### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- API do Timely (`{api}`/`{account}` de uma chave de configuração `Config`): `GET/POST {account}/clients`, `{account}/projects`, `{account}/labels`, `{account}/users`, `{account}/users/{id}/events`, `{account}/events/{id}`.
- Entrada: o Timely chama os endpoints da `Timely-WebhookReceived` e da `Timely-2026-WebHookReceived` nos eventos `hours:*`.
- API/analytics do próprio Skills Workflow: as queries nomeadas acima; `POST/PUT/DELETE /api/timesheets`, `POST /api/v3/timesheets`, `GET /api/v3/timesheets/lookup`, `POST /api/Worktypes`, `PUT /api/v3/documentUserFieldValues`, `GET/POST /api/v3/custom-tables/...`.

#### Configuração {#configuration}

- Uma chave de configuração `Config`: guarda o URL base `api` e a `account` do Timely. Os valores não fazem parte da exportação.
- As tabelas personalizadas **`TimelyTimesheets`** (legado) e **`TimelyEvents`** / **`TimelyFailedEvents`** ("2026") guardam os registos de controlo da própria integração dentro do Skills Workflow.

#### Questões em Aberto {#open-questions}

- Não é possível determinar a partir da exportação se o pipeline de timesheets que está realmente em produção é o legado ou o "2026"; veja o aviso acima.
- A `Timely-2026-BulkUpdate` não tem corpo analisado para além do nome; não é possível determinar, só pelo resumo, o que atualiza em bloco.
- A mecânica exata de renovação de tokens da `Timely - Oauth` não foi analisada em profundidade.
