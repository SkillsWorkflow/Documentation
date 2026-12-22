---
id: client-and-agencies
title: 'Cliente e Agências'
description: "Alguns clientes usam eles mesmos o Skills Workflow."
sidebar_label: Cliente e Agências
---

:::info Integração entre dois tenants
Esta não é uma conexão com um produto externo: é uma ponte entre **dois tenants separados do Skills Workflow**, o tenant da própria agência e o tenant do próprio cliente. A exportação do Marketplace a entrega como dois pacotes, `Client and Agencies (Agency)` e `Client and Agencies (Client)`, um instalado em cada lado. As duas metades são documentadas juntas nesta página.
:::

### Descrição {#description}

Alguns clientes usam eles mesmos o Skills Workflow. Quando isso acontece, a equipe de marketing do cliente e a agência que entrega o trabalho estão no mesmo produto, mas em ambientes separados, cada um com os seus próprios usuários, dados e segurança. Essa separação é o objetivo: nenhum dos lados quer o outro dentro do seu tenant.

Esta integração faz a ponte entre os dois sem fundi-los. O cliente abre e acompanha o trabalho no seu próprio ambiente; a agência o planeja e entrega no dela; e o job, a sua etapa e a conversa em torno dele permanecem em sintonia dos dois lados da fronteira.

O que ela substitui é o e-mail de status. Sem ela, o cliente pergunta em que pé algo está, alguém na agência verifica e responde, e o sistema do próprio cliente guarda uma cópia desatualizada da verdade. Com ela, o cliente vê a etapa mudar e o comentário aparecer no seu próprio ambiente, no momento em que acontece, sem que a agência precise avisar.

A ponte é intencionalmente seletiva: só atravessa o que a agência marca como visível para o cliente, e apenas nas etapas que a agência escolheu compartilhar.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

Cada lado instala o seu próprio pacote: um no ambiente da agência, outro no do cliente. Os dois se chamam diretamente pela web, cada um se autenticando com um segredo compartilhado que o outro verifica antes de aceitar qualquer coisa.

A troca é **orientada a eventos nas duas direções**: ela é executada quando a etapa de um job muda ou quando um comentário é publicado, não de forma agendada.

---

### Troca de Dados (Cliente → Agência) {#data-exchange-client--agency}

Quando a etapa de um job muda no ambiente do cliente, ele é enviado à agência, onde:

- o **projeto é criado**, se a agência ainda não tiver um para ele;
- o **job é criado ou atualizado** dentro dele;
- o **membro da equipe** certo é atribuído a ele.

É assim que o trabalho aberto pelo cliente chega ao ambiente da agência pronto para ser assumido.

---

### Troca de Dados (Agência → Cliente) {#data-exchange-agency--client}

Quando alguém na agência publica um comentário em um job, ele é enviado ao ambiente do cliente, onde aparece como um comentário na cópia do job do cliente; e, se o job também tiver passado para uma etapa que a agência escolheu compartilhar, o job do cliente passa para essa etapa também.

Só atravessam os comentários marcados como visíveis para o cliente, e apenas as etapas listadas na configuração da agência. A discussão interna e as etapas internas continuam internas.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Os endereços dos dois ambientes** e um segredo compartilhado combinado entre eles.
- **A lista de etapas** do lado da agência que podem ser compartilhadas com o cliente.
- **Registros correspondentes de cliente, empresa e produto** do lado da agência para o trabalho que o cliente envia; veja *Bom Saber*.

---

### Monitoramento e Tratamento de Erros {#monitoring-and-error-handling}

Se chegar trabalho do cliente para uma empresa ou um registro de cliente que o ambiente da agência não reconhece, a integração não adivinha. Ela para e envia um alerta por e-mail, de modo que o mapeamento que falta possa ser adicionado e o trabalho reenviado, em vez de um projeto ser criado no cliente errado.

---

### Bom Saber {#good-to-know}

- **O cliente e a empresa precisam ser mapeados primeiro do lado da agência.** Este é o motivo mais comum para o trabalho não chegar.
- **Nada atravessa por padrão.** Um comentário só é compartilhado se estiver marcado como visível para o cliente, e uma mudança de etapa só é compartilhada se essa etapa estiver na lista combinada.
- **Os dois lados mantêm a sua própria segurança.** Os usuários de um ambiente nunca ganham acesso ao outro; apenas os registros específicos acima são trocados.
- Cada ambiente pode ser atualizado, configurado e administrado de forma independente: a ponte depende apenas de os dois concordarem sobre o segredo compartilhado e a lista de etapas.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

**Lado da agência** (`[Client and Agencies (Agency)] [Integrations] ...`):

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| CA-Agency-HandleActivity | Automação | 2 | Ativa | Endpoint de recebimento: aceita uma atualização de job/projeto enviada pelo tenant do cliente e a aplica |
| CA-Agency-JobUpdated | Automação | 1 | Ativa | Lado de envio: envia ao tenant do cliente um comentário/atualização de etapa visível para o cliente quando um Post é criado |
| CA-Agency-Post-Created | Webhook | 1 | Ativo | Dispara `CA-Agency-JobUpdated` sempre que um Post é criado |
| CA-Agency-Integration | Parâmetro de Sistema | 1 | Ativo | Guarda o segredo compartilhado da integração, os dados de conexão do tenant do cliente e quais etapas são enviadas ao cliente |
| CA-Agency-Project-Get | Query | 2 | Ativa | Resolve o que fazer com uma atualização de projeto recebida: existe / criar / empresa ou cliente não encontrado |
| CA-Agency-Job-Get | Query | 2 | Ativa | Resolve o que fazer com uma atualização de job recebida |
| CA-Agency-JobDetails-Get | Query | 1 | Ativa | Monta o payload de saída que descreve um job/post para o tenant do cliente |
| CA-Agency-ProjectAssignment-Get | Query | 2 | Ativa | Procura o usuário/equipe a atribuir em um job recém-criado |

**Lado do cliente** (`[Client and Agencies (Client)] [Integrations] ...`):

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| CA-Client-Job-StageUpdated | Automação | 3 | Ativa | Lado de envio: envia os dados de um job ao tenant da agência quando a sua etapa muda |
| CA-Client-Job-StageUpdated | Webhook | 2 | Ativo | Dispara a automação acima em `StageUpdated` para um Deliverable |
| CA-Client-ReceivedActivity | Automação | 1 | Ativa | Endpoint de recebimento: aceita uma atividade/atualização de etapa enviada pelo tenant da agência e a aplica |
| CA-Client-Integration | Parâmetro de Sistema | 1 | Ativo | Guarda os dados de conexão do tenant da agência, o id do webhook de recebimento e o segredo compartilhado da integração |
| CA-Client-Job-Get | Query | 2 | Ativa | Monta o payload de saída que descreve um job para o tenant da agência |
| CA-Client-JobUpdateFromRequest-Get | Query | 2 | Ativa | Resolve uma atualização recebida da agência em relação ao job/workflow do próprio cliente |

Origem: `[Client and Agencies (Agency)] [Integrations] CA-Agency-HandleActivity v2 (Automation) {Active}.json`, `[Client and Agencies (Agency)] [Integrations] CA-Agency-JobUpdated v1 (Automation) {Active}.json`, `[Client and Agencies (Agency)] [Integrations] CA-Agency-Post-Created v1 (Webhook) {Active}.json`, `[Client and Agencies (Agency)] [Integrations] CA-Agency-Integration v1 (System Parameter) {Active}.json`, `[Client and Agencies (Agency)] [Integrations] CA-Agency-Project-Get v2 (Query) {Active}.json`, `[Client and Agencies (Agency)] [Integrations] CA-Agency-Job-Get v2 (Query) {Active}.json`, `[Client and Agencies (Agency)] [Integrations] CA-Agency-JobDetails-Get v1 (Query) {Active}.json`, `[Client and Agencies (Agency)] [Integrations] CA-Agency-ProjectAssignment-Get v2 (Query) {Active}.json`, `[Client and Agencies (Client)] [Integrations] CA-Client-Job-StageUpdated v3 (Automation) {Active}.json`, `[Client and Agencies (Client)] [Integrations] CA-Client-Job-StageUpdated v2 (Webhook) {Active}.json`, `[Client and Agencies (Client)] [Integrations] CA-Client-ReceivedActivity v1 (Automation) {Active}.json`, `[Client and Agencies (Client)] [Integrations] CA-Client-Integration v1 (System Parameter) {Active}.json`, `[Client and Agencies (Client)] [Integrations] CA-Client-Job-Get v2 (Query) {Active}.json`, `[Client and Agencies (Client)] [Integrations] CA-Client-JobUpdateFromRequest-Get v1 (Query) {Active} - Query.json`.

#### Como Funciona {#how-it-works}

**Cliente → Agência:**
1. No tenant do cliente, o webhook de `CA-Client-Job-StageUpdated` dispara em `StageUpdated` para um `Deliverable`.
2. A automação lê a chave de configuração `ca-client-integration`, procura o job via `CA-Client-Job-Get` e, se o encontrar, monta a URL de destino a partir do campo de tenant do próprio job: `https://apiv2-{job.tenant}.skillsworkflow.com/api/integration-workflows/{Config.webhook}/execute`.
3. Ela envia por `POST` os dados do job, codificados em Base64, para essa URL com o cabeçalho `x-integrationsecret: {Config.integrationSecret}`, chegando a `CA-Agency-HandleActivity` no tenant da agência.
4. `CA-Agency-HandleActivity` valida o cabeçalho `x-integrationsecret` com a sua própria chave de configuração `ca-agency-integration`; se não corresponder, sai sem processar.
5. Ela decodifica o corpo da requisição de Base64 e executa `CA-Agency-Project-Get`, que retorna uma `action`: `EXISTS` (o job já tem o seu projeto; segue direto para a criação/atualização do job), `CREATE` (o projeto precisa ser criado primeiro), ou `COMPANYNOTFOUND` / `CLIENTNOTFOUND` (a empresa ou o cliente recebido não é reconhecido no tenant da agência).
6. Em `COMPANYNOTFOUND` / `CLIENTNOTFOUND`, um alerta por e-mail ("BB Error - ...") é enviado para a equipe de integrações do Skills Workflow e o processamento para.
7. Caso contrário, o projeto é criado, se necessário, depois o job é criado/atualizado (subfluxo `CreateJob`, usando `CA-Agency-Job-Get`), e `AddJobAssignment` atribui o usuário/equipe certo via `CA-Agency-ProjectAssignment-Get` e `POST /api/posts`.

**Agência → Cliente:**
1. No tenant da agência, `CA-Agency-Post-Created` dispara a cada `Post` criado.
2. `CA-Agency-JobUpdated` só prossegue para posts no tipo de documento certo, depois chama `CA-Agency-JobDetails-Get` com o id do post/evento e a lista de "etapas válidas" da chave de configuração `ca-agency-integration`.
3. Se a query reportar o job/post subjacente como `found`, os dados resultantes são enviados por `POST` ao endpoint de webhook do próprio tenant do cliente (`https://apiv2-{Config.client.tenant}.skillsworkflow.com/api/integration-workflows/{Config.client.automationId}/execute`), autenticados com um cabeçalho `x-api-auth`, chegando a `CA-Client-ReceivedActivity` no tenant do cliente.
4. `CA-Client-ReceivedActivity` executa `CA-Client-JobUpdateFromRequest-Get` sobre o payload recebido. Se o status for `found` (uma transição de etapa se aplica), ela cria um comentário visível para o cliente **e** faz a transição da etapa do Deliverable em uma única chamada (`POST /api/v3/posts`, `isVisibleToClient: true`, com uma ação `transition`). Se o status for `found Job` (o job foi encontrado, mas nenhuma transição válida se aplica), ela publica apenas o comentário, sem alterar a etapa. Caso contrário, sai sem criar nada.

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- Agência → tenant do cliente: `POST https://apiv2-{client.tenant}.skillsworkflow.com/api/integration-workflows/{client.automationId}/execute`, cabeçalho `x-api-auth`, chegando a `CA-Client-ReceivedActivity`.
- Cliente → tenant da agência: `POST https://apiv2-{job.tenant}.skillsworkflow.com/api/integration-workflows/{webhook}/execute`, cabeçalho `x-integrationsecret`, chegando a `CA-Agency-HandleActivity`.
- API/analytics do próprio Skills Workflow em cada lado: queries nomeadas `CA-Agency-Project-Get`, `CA-Agency-Job-Get`, `CA-Agency-JobDetails-Get`, `CA-Agency-ProjectAssignment-Get`, `CA-Client-Job-Get`, `CA-Client-JobUpdateFromRequest-Get`; `POST /api/v3/posts`, `POST /api/posts`.

#### Configuração {#configuration}

- Lado da agência, chave de configuração **`ca-agency-integration`**: `integrationSecret` (valida as chamadas de entrada do cliente), `client` (o nome/id de automação do tenant do cliente, usado nas chamadas de saída, `x-api-auth`) e `stages` (quais etapas de workflow do lado da agência podem ser enviadas ao cliente).
- Lado do cliente, chave de configuração **`ca-client-integration`**: `agency` (contexto do lado da agência), `webhook` (o id da automação da agência a chamar) e `integrationSecret`.
- Os valores de ambas não fazem parte da exportação.

#### Questões em Aberto {#open-questions}

- O significado de "BB" no assunto do e-mail de erro do lado da agência não é indicado em nenhum lugar da exportação.
- O conjunto exato de campos do payload de job/projeto trocado entre os tenants depende do SQL completo de `CA-Agency-JobDetails-Get`, `CA-Agency-Project-Get`, `CA-Agency-Job-Get` e `CA-Client-Job-Get`, não totalmente explorado aqui.
