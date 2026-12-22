---
id: wms
title: 'WMS'
description: "O WMS é um Work Management System separado que funciona a par do Skills Workflow, cada um com o mesmo trabalho para um público diferente."
sidebar_label: WMS
---

:::info Integração em duas partes
O "WMS" é entregue como dois pacotes do Marketplace, `WMS (Server)` e `WMS (Client)`, que partilham o mesmo segredo de autenticação e o mesmo padrão de chamada `/api/integration-workflows/{id}/execute` usado pela ponte entre tenants [Client and Agencies](./client-and-agencies) noutro ponto desta exportação. Isto sugere fortemente que **o WMS é outro tenant do Skills Workflow** a funcionar como Work Management System da agência, e não um produto de terceiros, embora nenhum ficheiro o diga explicitamente. As duas metades são documentadas em conjunto nesta página: o **Server** recebe eventos do WMS e cria/atualiza registos aqui; o **Client** envia os eventos deste tenant para o WMS.
:::

### Descrição {#description}

O WMS é um Work Management System separado que funciona a par do Skills Workflow, cada um com o mesmo trabalho para um público diferente. Esta integração mantém os dois continuamente espelhados, nas duas direções, pelo que, para quem o usa, um job existe uma única vez, independentemente do sistema em que a pessoa esteja.

Esta é a sincronização bidirecional mais completa desta secção. Em vez de trocar um tipo de documento na aprovação, espelha o próprio registo de trabalho e tudo o que lhe está associado: o projeto, o job, o briefing, os comentários, quem está atribuído e os produtos do cliente. Quando algum deles muda de um lado, o outro acompanha.

O valor está em nenhuma das populações ter de mudar. As equipas que trabalham no WMS continuam a trabalhar lá; as equipas que trabalham no Skills Workflow continuam a trabalhar aqui; e nenhuma está a olhar para uma cópia desatualizada nem à espera de que alguém transmita um estado. Os dois sistemas comportam-se como um único registo partilhado com duas portas de entrada.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

Os dois sistemas chamam-se diretamente através da web. Cada pedido, em qualquer das direções, transporta um segredo partilhado que o lado que o recebe verifica antes de aceitar o que quer que seja, e um pedido que falhe essa verificação é rejeitado de imediato.

A troca é **orientada a eventos nas duas direções**: corre quando algo muda, não de forma agendada, pelo que os dois lados se mantêm a par continuamente, em vez de convergirem no fim de uma execução.

As alterações recebidas são **colocadas em fila e processadas em segundo plano**, em vez de aplicadas de imediato, pelo que um pico de atividade de um lado não abranda o outro, e cada alteração transporta um contador de tentativas para poder ser repetida em vez de se perder.

---

### O Que É Trocado {#what-is-exchanged}

As duas direções cobrem o mesmo:

| Registo | Criado | Atualizado | Mudança de etapa | Eliminado |
| --- | --- | --- | --- | --- |
| **Projeto** | ✓ | ✓ | ✓ | |
| **Job** | ✓ | ✓ | ✓ | |
| **Briefing** | ✓ | | | |
| **Comentário** | ✓ | ✓ | | |
| **Atribuição** (quem está no job) | ✓ | | | ✓ |
| **Produto do cliente** | | ✓ | | |

Quando chega um job que pertence a um projeto que o lado recetor ainda não tem, o **projeto é criado primeiro**, depois o job dentro dele, e depois a equipa é atribuída, pelo que o trabalho nunca chega órfão.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **Os endereços dos dois sistemas** e um segredo partilhado acordado entre eles.
- **Etapas de workflow correspondentes** nos dois lados, para que uma mudança de etapa num possa ser aplicada no outro.
- **Acordo sobre o âmbito**: que departamentos e tipos de registo devem passar. Alguns eventos são filtrados intencionalmente; consulte *Bom Saber*.

---

### Bom Saber {#good-to-know}

- **Nem tudo passa.** As atualizações de jobs, por exemplo, podem ser limitadas a um departamento específico, pelo que só é espelhado o trabalho que interessa ao outro sistema.
- **As mudanças de etapa de projeto são condicionais**: um projeto só reporta a sua mudança de etapa se tiver realmente jobs dentro dele, o que impede que projetos vazios gerem ruído.
- **Um pedido rejeitado é silencioso por conceção.** Um pedido cujo segredo partilhado não corresponde é recusado sem efeitos secundários, pelo que uma ligação mal configurada falha fechada em vez de escrever dados errados.
- Como a sincronização é bidirecional e orientada a eventos, espera-se que uma alteração feita em qualquer dos lados apareça no outro em poucos momentos; uma falha persistente numa só direção aponta para a ligação e não para o tempo de espera.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

**Lado Server** (recebe do WMS: `[WMS (Server)] [Integrations] Wms-...`):

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| Wms-ProcessWebhookTask | Automação | 17 | Ativa | Endpoint de entrada único: valida o segredo partilhado e coloca em fila a `Wms-ExecuteWebhookTask` |
| Wms-ExecuteWebhookTask | Automação | 18 | Ativa | Encaminha por tipo de evento + tipo de documento para a automação abaixo que o trata |
| Wms-CreateJobAndProject | Automação | 18 | Ativa | Cria um job (e o seu projeto, se for novo) a partir de um evento recebido de Deliverable criado |
| Wms-UpdateJob | Automação | 19 | Ativa | Atualiza um job (e altera o seu projeto) a partir de um evento recebido de Deliverable atualizado |
| Wms-MoveStage | Automação | 17 | Ativa | Move a etapa de um job a partir de um evento recebido de etapa de Deliverable atualizada |
| Wms-MoveProjectStage | Automação | 1 | Ativa | Move a etapa de um projeto a partir de um evento recebido de etapa de Project atualizada |
| Wms-CreateDocumentBrief | Automação | 17 | Ativa | Cria um briefing a partir de um evento recebido de DocumentBrief criado |
| Wms-CreateOrUpdatePost | Automação | 17 | Ativa | Cria ou atualiza um comentário a partir de um evento recebido de Post |
| Wms-CreateOrDeleteAssignment | Automação | 17 | Ativa | Cria ou remove uma atribuição de equipa a partir de um evento recebido de Assignment |
| Wms-UpdateProject | Automação | 17 | Ativa | Atualiza um projeto a partir de um evento recebido de Project atualizado |
| Wms-UpdateProduct | Automação | 17 | Ativa | Atualiza um produto comercial a partir de um evento recebido de CommercialClientProduct atualizado |
| Wms-TestQuery | Automação | 17 | Ativa | Diagnóstico: executa a `wms-automation_ProjectLookup`; não faz parte do fluxo de produção |
| 12 queries nomeadas de suporte `wms-automation_*` | Query | várias | Ativa | Procuram / validam os registos sobre os quais atua cada automação acima |

**Lado Client** (envia para o WMS: `[WMS (Client)] [Integrations] Wms...`):

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| Wms - On Job Created | Automação | 18 | Ativa | Envia um novo job (com os seus briefings e atribuições) para o WMS |
| Wms - On Job Updated | Automação | 17 | Ativa | Envia uma atualização de job para o WMS |
| Wms - On Stage Changed | Automação | 18 | Ativa | Envia uma mudança de etapa de job para o WMS |
| Wms - On Project Updated | Automação | 17 | Ativa | Envia uma atualização de projeto para o WMS |
| Wms - On Project Stage Changed | Automação | 2 | Ativa | Envia uma mudança de etapa de projeto para o WMS, se o projeto tiver jobs válidos |
| Wms - On DocumentBrief Created | Automação | 17 | Ativa | Envia um novo briefing para o WMS |
| Wms - On Post Created | Automação | 17 | Ativa | Envia um novo comentário para o WMS |
| Wms - On Assignment Created Or Deleted | Automação | 17 | Ativa | Envia uma atribuição/remoção de atribuição de equipa para o WMS |
| Wms - On Product Updated | Automação | 17 | Ativa | Envia uma atualização de produto comercial para o WMS |
| Wms-CreateDocumentBriefEvent | Webhook | 17 | Ativo | Dispara na criação de um DocumentBrief |
| Wms-CreatePostEvent | Webhook | 17 | Ativo | Dispara na criação de um Post |
| Wms-CreatedAssignmentEvent / Wms-DeleteAssignmentEvent | Webhook | 17 | Ativo | Disparam na criação / eliminação de um Assignment |
| Wms-OnJobStageChange | Webhook | 17 | Ativo | Dispara em `StageUpdated` de Deliverable |
| Wms-OnProjectStageChange | Webhook | 1 | Ativo | Dispara em `StageUpdated` de Project |
| Wms-UpdateJobEvent | Webhook | 17 | Ativo | Dispara em `Updated` de Deliverable, filtrado para um departamento específico |
| Wms-UpdateProjectEvent | Webhook | 17 | Ativo | Dispara em `Updated` de Project |
| Wms-UpdatedCommercialClientProduct | Webhook | 17 | Ativo | Dispara em `Updated` de CommercialClientProduct |
| 12 queries nomeadas de suporte `wms-automation*` | Query | várias | Ativa | Constroem o payload que cada automação envia para o WMS |

Origem: ficheiros em `[WMS (Server)] [Integrations] Wms-...` / `wms-automation_...` (27 ficheiros, 26 componentes distintos) e `[WMS (Client)] [Integrations] Wms...` / `wms-automation...` (30 ficheiros, 30 componentes distintos) na exportação do Marketplace.

#### Como Funciona {#how-it-works}

**Receber do WMS (lado Server):**
1. O WMS chama o endpoint da `Wms-ProcessWebhookTask`. Esta compara o cabeçalho do pedido `x-shared-secret` com um valor fixo no código; se não coincidir ou se o corpo estiver vazio, termina sem processar. Depois adiciona um `retryCount` de `0`, se faltar, e coloca em fila a `Wms-ExecuteWebhookTask` (confirmado pela correspondência do id da automação `1ab7d093-249b-41bf-a099-443c98b5663c`) como trabalho em segundo plano, com o payload codificado em Base64.
2. A `Wms-ExecuteWebhookTask` descodifica o payload e encaminha por `Payload.type` (`Created` / `Updated` / `StageUpdated` / `Deleted`) cruzado com `Payload.documentType`:
   - `Created` + `Deliverable` → `Wms-CreateJobAndProject`; `+ DocumentBrief` → `Wms-CreateDocumentBrief`; `+ Post` → `Wms-CreateOrUpdatePost`; `+ Assignment` → `Wms-CreateOrDeleteAssignment`.
   - `Updated` + `Deliverable` → `Wms-UpdateJob`; `+ Project` → `Wms-UpdateProject`; `+ Post` → `Wms-CreateOrUpdatePost`; `+ CommercialClientProduct` → `Wms-UpdateProduct`.
   - `StageUpdated` + `Deliverable` → `Wms-MoveStage`; `+ Project` → `Wms-MoveProjectStage`.
   - `Deleted` + `Assignment` → `Wms-CreateOrDeleteAssignment`.
3. Cada automação de destino executa a sua própria query de pesquisa (por exemplo, `wms-automation_jobDataLookup`, `wms-automation_ProjectDataLookup`, `wms-automation_AssignmentDataLookup`) e aplica a alteração através da API do próprio Skills Workflow (`POST /api/jobs`, `POST /api/v3/projects`, `POST /api/documentBriefs`, `POST /api/posts`, `PATCH /api/jobs/{id}`, `PATCH /api/projects/{id}`, `PATCH /api/commercialproducts/{id}`).
4. A `Wms-CreateJobAndProject` cria adicionalmente o projeto primeiro, se a `wms-automation_ProjectLookup` não encontrar nenhum, e depois transita tanto o novo projeto como o job para a sua primeira etapa disponível.

**Enviar para o WMS (lado Client):**
1. Cada uma das 9 automações "Wms - On ..." é disparada pelo webhook correspondente, executa uma query de pesquisa para validar e construir o payload (por exemplo, `wms-automation_jobLookupById`, `wms-automation_ProjectLookupById`, `wms-automation_AssignmentById`) e faz `POST` do resultado para `{host}/api/integration-workflows/{automationId}/execute`, chegando à `Wms-ProcessWebhookTask` do lado Server. O host de destino e o id da automação de destino são lidos de uma chave de configuração `Parameters` (ou, no caso de Project Stage Changed, `Config`), não estão fixos no código, pelo que o ambiente/tenant do WMS que recebe cada tipo de evento é configurável por automação.
2. Algumas enviam contexto adicional para além do registo simples: a `Wms - On Job Created` obtém também os briefings do job e do projeto (`GET /api/documentBriefs?...`) e as atribuições da equipa do projeto (`wms-automation_ProjectAssignmentsById`); a `Wms - On Assignment Created Or Deleted` verifica primeiro se o job e o projeto continuam válidos (`wms-automation_jobIsValidById`, `wms-automation_ProjectIsValidById`); a `Wms - On Project Stage Changed` só envia se o projeto tiver jobs válidos dentro dele (`wms-automation-ProjectHasValidJobs`).
3. O `Wms-UpdateJobEvent` é filtrado ao nível do webhook para um único departamento (id `284db428-3d20-4a2b-81d6-35033e0caaa2`); as atualizações de jobs fora desse departamento não chegam ao WMS.

#### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- Client → WMS: `POST {host}/api/integration-workflows/{automationId}/execute`, cabeçalho `x-shared-secret`. O host e o id da automação são valores de configuração por automação, não fixos.
- WMS → Server: chamadas de entrada para o endpoint HTTP da própria `Wms-ProcessWebhookTask` (URL não incluído), autenticadas com o mesmo cabeçalho.
- API/analytics do próprio Skills Workflow em cada lado: as queries nomeadas `wms-automation*`; `POST /api/jobs`, `POST /api/v3/projects`, `POST /api/documentBriefs`, `POST /api/posts`, `PATCH /api/jobs/{id}`, `PATCH /api/projects/{id}`, `PATCH /api/commercialproducts/{id}`, `PUT /api/v3/documentUserFieldValues`, `PUT /api/v3/post-comments/{id}`, `GET /api/documentBriefs`.

#### Configuração {#configuration}

- Lado Server: o segredo partilhado validado pela `Wms-ProcessWebhookTask` está fixo na automação em vez de estar numa chave de configuração.
- Lado Client: chave de configuração **`Parameters`** (e, de forma inconsistente, `Config` na `Wms - On Project Stage Changed`), que guarda `host` e `automationId` por automação.
- Os valores não fazem parte da exportação.

:::danger Credencial encontrada na exportação
Os 9 webhooks do lado Client transportam todos o mesmo valor de `secret` partilhado, fixo no seu próprio JSON, que corresponde ao valor que a `Wms-ProcessWebhookTask` verifica do lado Server. O valor não é reproduzido aqui. Se esta exportação for genuína, trate-o como comprometido e substitua-o; como os dois lados usam o mesmo segredo, substituí-lo obriga a atualizar ambos.
:::

#### Questões em Aberto {#open-questions}

- Não é indicado em nenhum ponto da exportação se o "WMS" é realmente outro tenant do Skills Workflow (como sugerem o padrão do URL e o mecanismo de segredo partilhado) ou um produto de terceiros construído com a mesma forma de API.
- A `Wms-TestQuery` parece ser uma automação de diagnóstico que ficou esquecida e não parte da tabela de encaminhamento de produção.
- Não é explicado porque é que a `Wms - On Project Stage Changed` lê uma chave de configuração `Config` enquanto todas as outras automações do lado Client leem `Parameters`; possivelmente uma inconsistência de nomes introduzida quando foi adicionada mais tarde (a sua versão, v2, é muito inferior às v17/v18 das restantes).
- Não é explicado na exportação porque é que o `Wms-UpdateJobEvent` está limitado a um único departamento enquanto os outros eventos de Deliverable não estão.
