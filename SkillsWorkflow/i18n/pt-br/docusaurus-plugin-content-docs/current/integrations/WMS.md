---
id: wms
title: 'WMS'
description: "O WMS é um Work Management System separado que funciona ao lado do Skills Workflow, cada um guardando o mesmo trabalho para um público diferente."
sidebar_label: WMS
---

:::info Integração em duas partes
O "WMS" é entregue como dois pacotes do Marketplace, `WMS (Server)` e `WMS (Client)`, que compartilham o mesmo segredo de autenticação e o mesmo padrão de chamada `/api/integration-workflows/{id}/execute` usado pela ponte entre tenants [Client and Agencies](./client-and-agencies) em outro ponto desta exportação. Isso sugere fortemente que **o WMS é outro tenant do Skills Workflow** atuando como o Work Management System da agência, e não um produto de terceiros, embora nenhum arquivo afirme isso explicitamente. As duas metades são documentadas juntas nesta página: o **Server** recebe eventos do WMS e cria/atualiza registros aqui; o **Client** envia os eventos do próprio tenant ao WMS.
:::

### Descrição {#description}

O WMS é um Work Management System separado que funciona ao lado do Skills Workflow, cada um guardando o mesmo trabalho para um público diferente. Esta integração mantém os dois continuamente espelhados, nas duas direções, de modo que um job existe uma única vez do ponto de vista de quem o usa, independentemente do sistema em que a pessoa esteja.

Esta é a sincronização bidirecional mais completa desta seção. Em vez de trocar um tipo de documento na aprovação, ela espelha o próprio registro de trabalho e tudo o que está ligado a ele: o projeto, o job, o brief, os comentários, quem está atribuído e os produtos do cliente. Quando qualquer um deles muda de um lado, o outro acompanha.

O valor está em nenhum dos dois grupos precisar se mudar. As equipes que trabalham no WMS continuam trabalhando lá; as equipes que trabalham no Skills Workflow continuam trabalhando aqui; e ninguém olha para uma cópia desatualizada nem espera que alguém repasse um status. Os dois sistemas se comportam como um único registro compartilhado com duas portas de entrada.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

Os dois sistemas se chamam diretamente pela web. Toda requisição, em qualquer direção, leva um segredo compartilhado que o lado que a recebe verifica antes de aceitar qualquer coisa, e uma requisição que não passa nessa verificação é rejeitada de imediato.

A troca é **orientada a eventos nas duas direções**: ela é executada quando algo muda, não de forma agendada, de modo que os dois lados permanecem em sintonia continuamente, em vez de convergirem no fim de uma execução.

As alterações recebidas são **enfileiradas e processadas em segundo plano**, e não aplicadas na hora, de modo que um pico de atividade de um lado não deixa o outro lento, e cada alteração leva uma contagem de tentativas para que possa ser tentada novamente em vez de se perder.

---

### O Que É Trocado {#what-is-exchanged}

As duas direções cobrem o mesmo terreno:

| Registro | Criado | Atualizado | Mudança de etapa | Excluído |
| --- | --- | --- | --- | --- |
| **Projeto** | ✓ | ✓ | ✓ | |
| **Job** | ✓ | ✓ | ✓ | |
| **Brief** | ✓ | | | |
| **Comentário** | ✓ | ✓ | | |
| **Atribuição** (quem está no job) | ✓ | | | ✓ |
| **Produto do cliente** | | ✓ | | |

Quando chega um job que pertence a um projeto que o lado receptor ainda não tem, o **projeto é criado primeiro**, depois o job dentro dele, depois a equipe é atribuída, de modo que o trabalho nunca chega órfão.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Os endereços dos dois sistemas** e um segredo compartilhado combinado entre eles.
- **Etapas de workflow correspondentes** dos dois lados, para que uma mudança de etapa em um possa ser aplicada no outro.
- **Acordo sobre o escopo**: quais departamentos e tipos de registro devem atravessar. Alguns eventos são filtrados intencionalmente; veja *Bom Saber*.

---

### Bom Saber {#good-to-know}

- **Nem tudo atravessa.** As atualizações de job, por exemplo, podem ser limitadas a um departamento específico, de modo que apenas o trabalho que importa para o outro sistema é espelhado.
- **As mudanças de etapa de projeto são condicionais**: um projeto só reporta a sua mudança de etapa se de fato tiver jobs dentro dele, o que evita que projetos vazios gerem ruído.
- **Uma requisição rejeitada é silenciosa por design.** Uma requisição cujo segredo compartilhado não corresponde é recusada sem efeitos colaterais, de modo que uma conexão mal configurada falha de forma fechada, em vez de gravar dados errados.
- Como a sincronização é bidirecional e orientada a eventos, espera-se que uma alteração feita em qualquer lado apareça no outro em instantes; uma lacuna persistente em uma só direção aponta para a conexão, e não para o tempo.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

**Lado Server** (recebe do WMS: `[WMS (Server)] [Integrations] Wms-...`):

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| Wms-ProcessWebhookTask | Automação | 17 | Ativa | Endpoint de entrada único: valida o segredo compartilhado e enfileira `Wms-ExecuteWebhookTask` |
| Wms-ExecuteWebhookTask | Automação | 18 | Ativa | Encaminha, por tipo de evento + tipo de documento, para a automação abaixo que o trata |
| Wms-CreateJobAndProject | Automação | 18 | Ativa | Cria um job (e o seu projeto, se for novo) a partir de um evento recebido de Deliverable criado |
| Wms-UpdateJob | Automação | 19 | Ativa | Atualiza um job (e aplica um patch no seu projeto) a partir de um evento recebido de Deliverable atualizado |
| Wms-MoveStage | Automação | 17 | Ativa | Move a etapa de um job a partir de um evento recebido de etapa de Deliverable atualizada |
| Wms-MoveProjectStage | Automação | 1 | Ativa | Move a etapa de um projeto a partir de um evento recebido de etapa de Project atualizada |
| Wms-CreateDocumentBrief | Automação | 17 | Ativa | Cria um brief a partir de um evento recebido de DocumentBrief criado |
| Wms-CreateOrUpdatePost | Automação | 17 | Ativa | Cria ou atualiza um comentário a partir de um evento recebido de Post |
| Wms-CreateOrDeleteAssignment | Automação | 17 | Ativa | Cria ou remove uma atribuição de equipe a partir de um evento recebido de Assignment |
| Wms-UpdateProject | Automação | 17 | Ativa | Atualiza um projeto a partir de um evento recebido de Project atualizado |
| Wms-UpdateProduct | Automação | 17 | Ativa | Atualiza um produto comercial a partir de um evento recebido de CommercialClientProduct atualizado |
| Wms-TestQuery | Automação | 17 | Ativa | Diagnóstico: executa `wms-automation_ProjectLookup`; não faz parte do fluxo de produção |
| 12 queries nomeadas de suporte `wms-automation_*` | Query | várias | Ativa | Procuram / validam os registros sobre os quais cada automação acima atua |

**Lado Client** (envia ao WMS: `[WMS (Client)] [Integrations] Wms...`):

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| Wms - On Job Created | Automação | 18 | Ativa | Envia um novo job (com os seus briefs e atribuições) ao WMS |
| Wms - On Job Updated | Automação | 17 | Ativa | Envia uma atualização de job ao WMS |
| Wms - On Stage Changed | Automação | 18 | Ativa | Envia uma mudança de etapa de job ao WMS |
| Wms - On Project Updated | Automação | 17 | Ativa | Envia uma atualização de projeto ao WMS |
| Wms - On Project Stage Changed | Automação | 2 | Ativa | Envia uma mudança de etapa de projeto ao WMS, se o projeto tiver jobs válidos |
| Wms - On DocumentBrief Created | Automação | 17 | Ativa | Envia um novo brief ao WMS |
| Wms - On Post Created | Automação | 17 | Ativa | Envia um novo comentário ao WMS |
| Wms - On Assignment Created Or Deleted | Automação | 17 | Ativa | Envia uma atribuição/remoção de atribuição de equipe ao WMS |
| Wms - On Product Updated | Automação | 17 | Ativa | Envia uma atualização de produto comercial ao WMS |
| Wms-CreateDocumentBriefEvent | Webhook | 17 | Ativo | Dispara na criação de um DocumentBrief |
| Wms-CreatePostEvent | Webhook | 17 | Ativo | Dispara na criação de um Post |
| Wms-CreatedAssignmentEvent / Wms-DeleteAssignmentEvent | Webhook | 17 | Ativo | Disparam na criação / exclusão de uma Assignment |
| Wms-OnJobStageChange | Webhook | 17 | Ativo | Dispara em `StageUpdated` de um Deliverable |
| Wms-OnProjectStageChange | Webhook | 1 | Ativo | Dispara em `StageUpdated` de um Project |
| Wms-UpdateJobEvent | Webhook | 17 | Ativo | Dispara em `Updated` de um Deliverable, filtrado para um departamento específico |
| Wms-UpdateProjectEvent | Webhook | 17 | Ativo | Dispara em `Updated` de um Project |
| Wms-UpdatedCommercialClientProduct | Webhook | 17 | Ativo | Dispara em `Updated` de um CommercialClientProduct |
| 12 queries nomeadas de suporte `wms-automation*` | Query | várias | Ativa | Montam o payload que cada automação envia ao WMS |

Origem: arquivos em `[WMS (Server)] [Integrations] Wms-...` / `wms-automation_...` (27 arquivos, 26 componentes distintos) e `[WMS (Client)] [Integrations] Wms...` / `wms-automation...` (30 arquivos, 30 componentes distintos) na exportação do Marketplace.

#### Como Funciona {#how-it-works}

**Recebimento do WMS (lado Server):**
1. O WMS chama o endpoint de `Wms-ProcessWebhookTask`. Ela compara o cabeçalho `x-shared-secret` da requisição com um valor fixo no código; se não corresponder ou se o corpo estiver vazio, sai sem processar. Depois ela adiciona um `retryCount` de `0`, se estiver ausente, e enfileira `Wms-ExecuteWebhookTask` (confirmado pela correspondência do id de automação `1ab7d093-249b-41bf-a099-443c98b5663c`) como trabalho em segundo plano com o payload codificado em Base64.
2. `Wms-ExecuteWebhookTask` decodifica o payload e encaminha de acordo com `Payload.type` (`Created` / `Updated` / `StageUpdated` / `Deleted`) cruzado com `Payload.documentType`:
   - `Created` + `Deliverable` → `Wms-CreateJobAndProject`; `+ DocumentBrief` → `Wms-CreateDocumentBrief`; `+ Post` → `Wms-CreateOrUpdatePost`; `+ Assignment` → `Wms-CreateOrDeleteAssignment`.
   - `Updated` + `Deliverable` → `Wms-UpdateJob`; `+ Project` → `Wms-UpdateProject`; `+ Post` → `Wms-CreateOrUpdatePost`; `+ CommercialClientProduct` → `Wms-UpdateProduct`.
   - `StageUpdated` + `Deliverable` → `Wms-MoveStage`; `+ Project` → `Wms-MoveProjectStage`.
   - `Deleted` + `Assignment` → `Wms-CreateOrDeleteAssignment`.
3. Cada automação de destino executa a sua própria query de busca (por exemplo, `wms-automation_jobDataLookup`, `wms-automation_ProjectDataLookup`, `wms-automation_AssignmentDataLookup`) e aplica a alteração pela API do próprio Skills Workflow (`POST /api/jobs`, `POST /api/v3/projects`, `POST /api/documentBriefs`, `POST /api/posts`, `PATCH /api/jobs/{id}`, `PATCH /api/projects/{id}`, `PATCH /api/commercialproducts/{id}`).
4. `Wms-CreateJobAndProject` adicionalmente cria o projeto primeiro, se `wms-automation_ProjectLookup` não encontrar nenhum, e depois faz a transição do novo projeto e do novo job para a primeira etapa disponível de cada um.

**Envio ao WMS (lado Client):**
1. Cada uma das 9 automações "Wms - On ..." é disparada pelo seu webhook correspondente, executa uma query de busca para validar e montar o payload (por exemplo, `wms-automation_jobLookupById`, `wms-automation_ProjectLookupById`, `wms-automation_AssignmentById`) e envia o resultado por `POST` para `{host}/api/integration-workflows/{automationId}/execute`, chegando a `Wms-ProcessWebhookTask` no lado Server. O host de destino e o id da automação de destino são lidos de uma chave de configuração `Parameters` (ou, no caso de Project Stage Changed, `Config`), e não fixos no código, de modo que o ambiente/tenant do WMS que recebe cada tipo de evento é configurável por automação.
2. Algumas enviam contexto extra além do registro em si: `Wms - On Job Created` também busca os briefs do job e do projeto (`GET /api/documentBriefs?...`) e as atribuições da equipe do projeto (`wms-automation_ProjectAssignmentsById`); `Wms - On Assignment Created Or Deleted` verifica primeiro se o job e o projeto ainda são válidos (`wms-automation_jobIsValidById`, `wms-automation_ProjectIsValidById`); `Wms - On Project Stage Changed` só envia se o projeto tiver jobs válidos dentro dele (`wms-automation-ProjectHasValidJobs`).
3. `Wms-UpdateJobEvent` é filtrado no nível do webhook para um único departamento (id `284db428-3d20-4a2b-81d6-35033e0caaa2`); as atualizações de job fora desse departamento não chegam ao WMS.

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- Client → WMS: `POST {host}/api/integration-workflows/{automationId}/execute`, cabeçalho `x-shared-secret`. O host e o id da automação são valores de configuração por automação, não fixos.
- WMS → Server: chamadas de entrada ao endpoint HTTP da própria `Wms-ProcessWebhookTask` (URL não incluída), autenticadas com o mesmo cabeçalho.
- API/analytics do próprio Skills Workflow em cada lado: as queries nomeadas `wms-automation*`; `POST /api/jobs`, `POST /api/v3/projects`, `POST /api/documentBriefs`, `POST /api/posts`, `PATCH /api/jobs/{id}`, `PATCH /api/projects/{id}`, `PATCH /api/commercialproducts/{id}`, `PUT /api/v3/documentUserFieldValues`, `PUT /api/v3/post-comments/{id}`, `GET /api/documentBriefs`.

#### Configuração {#configuration}

- Lado Server: o segredo compartilhado validado por `Wms-ProcessWebhookTask` está fixo na automação, e não em uma chave de configuração.
- Lado Client: chave de configuração **`Parameters`** (e, de forma inconsistente, `Config` em `Wms - On Project Stage Changed`): guarda `host` e `automationId` por automação.
- Os valores não fazem parte da exportação.

:::danger Credencial encontrada na exportação
Todos os 9 webhooks do lado Client trazem o mesmo valor de `secret` compartilhado fixo no seu próprio JSON, correspondente ao valor que `Wms-ProcessWebhookTask` verifica no lado Server. O valor não é reproduzido aqui. Se esta exportação for genuína, trate-o como comprometido e faça a sua rotação; como os dois lados usam o mesmo segredo, a rotação exige atualizar ambos.
:::

#### Questões em Aberto {#open-questions}

- Não é indicado em nenhum lugar da exportação se o "WMS" é realmente outro tenant do Skills Workflow (como o padrão de URL e o mecanismo de segredo compartilhado sugerem) ou um produto de terceiros construído com o mesmo formato de API.
- `Wms-TestQuery` parece ser uma automação de diagnóstico esquecida, e não parte da tabela de encaminhamento de produção.
- Não é explicado por que `Wms - On Project Stage Changed` lê uma chave de configuração `Config` enquanto todas as outras automações do lado Client leem `Parameters`; possivelmente uma inconsistência de nomenclatura introduzida quando ela foi adicionada mais tarde (a sua versão, v2, é muito mais baixa que as v17/v18 das demais).
- Não é explicado na exportação por que `Wms-UpdateJobEvent` é limitado a um único departamento enquanto os outros eventos de Deliverable não são.
