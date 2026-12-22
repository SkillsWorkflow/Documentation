---
id: client-and-agencies
title: 'Cliente e Agências'
description: "Alguns clientes utilizam eles próprios o Skills Workflow."
sidebar_label: Cliente e Agências
---

:::info Integração entre dois tenants
Isto não é uma ligação a um produto externo: é uma ponte entre **dois tenants separados do Skills Workflow**, o tenant da agência e o tenant do seu cliente. A exportação do Marketplace entrega-a como dois pacotes, `Client and Agencies (Agency)` e `Client and Agencies (Client)`, um instalado em cada lado. As duas metades são documentadas em conjunto nesta página.
:::

### Descrição {#description}

Alguns clientes utilizam eles próprios o Skills Workflow. Quando é o caso, a equipa de marketing do cliente e a agência que entrega o trabalho estão ambas no mesmo produto, mas em ambientes separados, cada um com os seus utilizadores, dados e segurança. Essa separação é o objetivo: nenhum dos lados quer o outro dentro do seu tenant.

Esta integração liga os dois sem os fundir. O cliente abre e acompanha o trabalho no seu próprio ambiente; a agência planeia-o e entrega-o no dela; e o job, a sua etapa e a conversa à volta dele mantêm-se a par dos dois lados da fronteira.

O que substitui é o e-mail de ponto de situação. Sem ela, o cliente pergunta em que ponto está alguma coisa, alguém na agência verifica e responde, e o sistema do cliente guarda uma cópia desatualizada da verdade. Com ela, o cliente vê a etapa mudar e o comentário aparecer no seu próprio ambiente, à medida que acontece, sem a agência ter de o avisar.

A ponte é intencionalmente seletiva: só passa o que a agência marca como visível para o cliente, e apenas nas etapas que a agência escolheu partilhar.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

Cada lado instala o seu próprio pacote: um no ambiente da agência, outro no do cliente. Os dois chamam-se diretamente através da web, cada um autenticando-se com um segredo partilhado que o outro verifica antes de aceitar o que quer que seja.

A troca é **orientada a eventos nas duas direções**: corre quando a etapa de um job muda ou quando é publicado um comentário, não de forma agendada.

---

### Troca de Dados (Cliente → Agência) {#data-exchange-client--agency}

Quando a etapa de um job muda no ambiente do cliente, o job é enviado para a agência, onde:

- o **projeto é criado**, se a agência ainda não tiver um para ele;
- o **job é criado ou atualizado** dentro dele;
- o **membro da equipa** certo é atribuído ao job.

É assim que o trabalho aberto pelo cliente chega ao ambiente da agência pronto para ser assumido.

---

### Troca de Dados (Agência → Cliente) {#data-exchange-agency--client}

Quando alguém na agência publica um comentário num job, este é enviado para o ambiente do cliente, onde aparece como comentário na cópia do job do cliente. Se o job também tiver passado para uma etapa que a agência escolheu partilhar, o job do cliente passa igualmente para essa etapa.

Só passam os comentários marcados como visíveis para o cliente, e apenas as etapas listadas na configuração da agência. A discussão interna e as etapas internas ficam internas.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **Os endereços dos dois ambientes** e um segredo partilhado acordado entre eles.
- **A lista de etapas** do lado da agência que podem ser partilhadas com o cliente.
- **Registos de cliente, empresa e produto correspondentes** do lado da agência para o trabalho que o cliente envia; consulte *Bom Saber*.

---

### Monitorização e Tratamento de Erros {#monitoring-and-error-handling}

Se chegar trabalho do cliente para uma empresa ou um registo de cliente que o ambiente da agência não reconhece, a integração não adivinha. Para e envia um alerta por e-mail, para que o mapeamento em falta possa ser adicionado e o trabalho reenviado, em vez de ser criado um projeto no cliente errado.

---

### Bom Saber {#good-to-know}

- **O cliente e a empresa têm de ser mapeados primeiro do lado da agência.** Este é o motivo mais comum para o trabalho não chegar.
- **Nada passa por defeito.** Um comentário só é partilhado se estiver marcado como visível para o cliente, e uma mudança de etapa só é partilhada se essa etapa estiver na lista acordada.
- **Cada lado mantém a sua própria segurança.** Os utilizadores de um ambiente nunca ganham acesso ao outro; só são trocados os registos específicos acima.
- Cada ambiente pode ser atualizado, configurado e administrado de forma independente: a ponte só depende de os dois estarem de acordo quanto ao segredo partilhado e à lista de etapas.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

**Lado da agência** (`[Client and Agencies (Agency)] [Integrations] ...`):

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| CA-Agency-HandleActivity | Automação | 2 | Ativa | Endpoint de receção: aceita uma atualização de job/projeto enviada pelo tenant do cliente e aplica-a |
| CA-Agency-JobUpdated | Automação | 1 | Ativa | Lado de envio: envia para o tenant do cliente um comentário/atualização de etapa visível para o cliente quando é criado um Post |
| CA-Agency-Post-Created | Webhook | 1 | Ativo | Dispara a `CA-Agency-JobUpdated` sempre que é criado um Post |
| CA-Agency-Integration | Parâmetro de Sistema | 1 | Ativo | Guarda o segredo partilhado da integração, os dados de ligação do tenant do cliente e que etapas são enviadas para o cliente |
| CA-Agency-Project-Get | Query | 2 | Ativa | Resolve o que fazer com uma atualização de projeto recebida: existe / criar / empresa ou cliente não encontrado |
| CA-Agency-Job-Get | Query | 2 | Ativa | Resolve o que fazer com uma atualização de job recebida |
| CA-Agency-JobDetails-Get | Query | 1 | Ativa | Constrói o payload de saída que descreve um job/post para o tenant do cliente |
| CA-Agency-ProjectAssignment-Get | Query | 2 | Ativa | Procura o utilizador/equipa a atribuir a um job recém-criado |

**Lado do cliente** (`[Client and Agencies (Client)] [Integrations] ...`):

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| CA-Client-Job-StageUpdated | Automação | 3 | Ativa | Lado de envio: envia os dados de um job para o tenant da agência quando a sua etapa muda |
| CA-Client-Job-StageUpdated | Webhook | 2 | Ativo | Dispara a automação acima em `StageUpdated` para um Deliverable |
| CA-Client-ReceivedActivity | Automação | 1 | Ativa | Endpoint de receção: aceita uma atividade/atualização de etapa enviada pelo tenant da agência e aplica-a |
| CA-Client-Integration | Parâmetro de Sistema | 1 | Ativo | Guarda os dados de ligação do tenant da agência, o id do webhook de receção e o segredo partilhado da integração |
| CA-Client-Job-Get | Query | 2 | Ativa | Constrói o payload de saída que descreve um job para o tenant da agência |
| CA-Client-JobUpdateFromRequest-Get | Query | 2 | Ativa | Resolve uma atualização recebida da agência face ao job/workflow do próprio cliente |

Origem: `[Client and Agencies (Agency)] [Integrations] CA-Agency-HandleActivity v2 (Automation) {Active}.json`, `[Client and Agencies (Agency)] [Integrations] CA-Agency-JobUpdated v1 (Automation) {Active}.json`, `[Client and Agencies (Agency)] [Integrations] CA-Agency-Post-Created v1 (Webhook) {Active}.json`, `[Client and Agencies (Agency)] [Integrations] CA-Agency-Integration v1 (System Parameter) {Active}.json`, `[Client and Agencies (Agency)] [Integrations] CA-Agency-Project-Get v2 (Query) {Active}.json`, `[Client and Agencies (Agency)] [Integrations] CA-Agency-Job-Get v2 (Query) {Active}.json`, `[Client and Agencies (Agency)] [Integrations] CA-Agency-JobDetails-Get v1 (Query) {Active}.json`, `[Client and Agencies (Agency)] [Integrations] CA-Agency-ProjectAssignment-Get v2 (Query) {Active}.json`, `[Client and Agencies (Client)] [Integrations] CA-Client-Job-StageUpdated v3 (Automation) {Active}.json`, `[Client and Agencies (Client)] [Integrations] CA-Client-Job-StageUpdated v2 (Webhook) {Active}.json`, `[Client and Agencies (Client)] [Integrations] CA-Client-ReceivedActivity v1 (Automation) {Active}.json`, `[Client and Agencies (Client)] [Integrations] CA-Client-Integration v1 (System Parameter) {Active}.json`, `[Client and Agencies (Client)] [Integrations] CA-Client-Job-Get v2 (Query) {Active}.json`, `[Client and Agencies (Client)] [Integrations] CA-Client-JobUpdateFromRequest-Get v1 (Query) {Active} - Query.json`.

#### Como Funciona {#how-it-works}

**Cliente → Agência:**
1. No tenant do cliente, o webhook da `CA-Client-Job-StageUpdated` dispara em `StageUpdated` para um `Deliverable`.
2. A automação lê a chave de configuração `ca-client-integration`, procura o job através da `CA-Client-Job-Get` e, se o encontrar, constrói o URL de destino a partir do campo de tenant do próprio job: `https://apiv2-{job.tenant}.skillsworkflow.com/api/integration-workflows/{Config.webhook}/execute`.
3. Faz `POST` dos dados do job, codificados em Base64, para esse URL com o cabeçalho `x-integrationsecret: {Config.integrationSecret}`, chegando à `CA-Agency-HandleActivity` do tenant da agência.
4. A `CA-Agency-HandleActivity` valida o cabeçalho `x-integrationsecret` face à sua própria chave de configuração `ca-agency-integration`; se não coincidir, termina sem processar.
5. Descodifica o corpo do pedido de Base64 e executa a `CA-Agency-Project-Get`, que devolve uma `action`: `EXISTS` (o job já tem o seu projeto; segue diretamente para a criação/atualização do job), `CREATE` (o projeto tem de ser criado primeiro), ou `COMPANYNOTFOUND` / `CLIENTNOTFOUND` (a empresa ou o cliente recebido não é reconhecido no tenant da agência).
6. Em `COMPANYNOTFOUND` / `CLIENTNOTFOUND`, é enviado um alerta por e-mail ("BB Error - ...") para a equipa de integrações do Skills Workflow e o processamento para.
7. Caso contrário, o projeto é criado se necessário, depois o job é criado/atualizado (subfluxo `CreateJob`, usando a `CA-Agency-Job-Get`), e o `AddJobAssignment` atribui o utilizador/equipa certo através da `CA-Agency-ProjectAssignment-Get` e de `POST /api/posts`.

**Agência → Cliente:**
1. No tenant da agência, o `CA-Agency-Post-Created` dispara em cada `Post` criado.
2. A `CA-Agency-JobUpdated` só prossegue para posts no tipo de documento certo, e depois chama a `CA-Agency-JobDetails-Get` com o id do post/evento e a lista de "etapas válidas" da chave de configuração `ca-agency-integration`.
3. Se a query reportar o job/post subjacente como `found`, é feito `POST` dos dados resultantes para o endpoint de webhook do próprio tenant do cliente (`https://apiv2-{Config.client.tenant}.skillsworkflow.com/api/integration-workflows/{Config.client.automationId}/execute`), autenticado com um cabeçalho `x-api-auth`, chegando à `CA-Client-ReceivedActivity` do tenant do cliente.
4. A `CA-Client-ReceivedActivity` executa a `CA-Client-JobUpdateFromRequest-Get` sobre o payload recebido. Se o estado for `found` (aplica-se uma transição de etapa), cria um comentário visível para o cliente **e** transita a etapa do Deliverable numa só chamada (`POST /api/v3/posts`, `isVisibleToClient: true`, com uma ação `transition`). Se o estado for `found Job` (o job foi encontrado, mas não se aplica nenhuma transição válida), publica apenas o comentário, sem alterar a etapa. Caso contrário, termina sem criar nada.

#### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- Agência → tenant do cliente: `POST https://apiv2-{client.tenant}.skillsworkflow.com/api/integration-workflows/{client.automationId}/execute`, cabeçalho `x-api-auth`, chegando à `CA-Client-ReceivedActivity`.
- Cliente → tenant da agência: `POST https://apiv2-{job.tenant}.skillsworkflow.com/api/integration-workflows/{webhook}/execute`, cabeçalho `x-integrationsecret`, chegando à `CA-Agency-HandleActivity`.
- API/analytics do próprio Skills Workflow em cada lado: queries nomeadas `CA-Agency-Project-Get`, `CA-Agency-Job-Get`, `CA-Agency-JobDetails-Get`, `CA-Agency-ProjectAssignment-Get`, `CA-Client-Job-Get`, `CA-Client-JobUpdateFromRequest-Get`; `POST /api/v3/posts`, `POST /api/posts`.

#### Configuração {#configuration}

- Lado da agência, chave de configuração **`ca-agency-integration`**: `integrationSecret` (valida as chamadas de entrada do cliente), `client` (o nome do tenant/id da automação do cliente, usado nas chamadas de saída, `x-api-auth`) e `stages` (que etapas de workflow do lado da agência podem ser enviadas para o cliente).
- Lado do cliente, chave de configuração **`ca-client-integration`**: `agency` (contexto do lado da agência), `webhook` (o id da automação da agência a chamar) e `integrationSecret`.
- Os valores de ambas não fazem parte da exportação.

#### Questões em Aberto {#open-questions}

- O que significa "BB" no assunto do e-mail de erro do lado da agência não é indicado em nenhum ponto da exportação.
- O conjunto exato de campos do payload de job/projeto trocado entre tenants depende do SQL completo da `CA-Agency-JobDetails-Get`, da `CA-Agency-Project-Get`, da `CA-Agency-Job-Get` e da `CA-Client-Job-Get`, que não foi totalmente explorado aqui.
