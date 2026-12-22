---
id: hubspot
title: 'HubSpot'
description: "O HubSpot é onde vive o new business da agência: o pipeline de negócios, as empresas por trás deles, o valor e a data de fecho prevista."
sidebar_label: HubSpot
---

### Descrição {#description}

O HubSpot é onde vive o new business da agência: o pipeline de negócios, as empresas por trás deles, o valor e a data de fecho prevista. O Skills Workflow é onde um negócio se torna trabalho efetivo quando passa a ser real.

Esta integração transporta o negócio no momento em que este muda, para que a equipa comercial nunca tenha de recriar em produção o que já construiu no CRM.

O problema que resolve é a própria passagem. Tradicionalmente, um negócio é ganho e alguém reencaminha os detalhes para que se abra um projeto, o que significa um atraso, voltar a escrever tudo, e um projeto cujo valor, datas e dados do cliente são uma fotografia do que estava no CRM no momento do e-mail. Aqui, o projeto é criado a partir do negócio e continua a segui-lo: quando o valor, a fase ou a data de fecho do negócio mudam no HubSpot, o projeto também muda. O cliente é criado automaticamente se a agência nunca tiver trabalhado com essa empresa.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita através da API do HubSpot, autenticada com um token de private app do HubSpot. Não são necessários ficheiros nem nenhuma aplicação instalada localmente.

É **orientada a eventos**: o HubSpot notifica o Skills Workflow quando um negócio muda, e o Skills Workflow volta a ler o negócio no HubSpot para obter o seu estado atual antes de agir.

A integração está limitada a **um pipeline específico do HubSpot**. Os negócios de qualquer outro pipeline são ignorados, pelo que a restante atividade do CRM não cria projetos.

A troca é **unidirecional**: o HubSpot é a fonte de verdade do negócio, e o Skills Workflow segue-o.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

**Empresas → Clientes**

Da primeira vez que é visto um negócio de uma empresa com que a agência nunca trabalhou, essa empresa é criada como cliente, associada pelo seu website, para que um cliente existente seja reutilizado em vez de duplicado.

**Negócios → Projetos**

| Recebido do HubSpot | Passa a ser no Skills Workflow |
| --- | --- |
| Nome do negócio | Nome do projeto |
| Empresa associada | O cliente a que o projeto pertence |
| Data de criação | Início do projeto |
| Fase do negócio | A etapa do projeto |
| Montante | O valor do projeto |
| Data de fecho prevista | A data acordada |
| Tipo de negócio e os campos personalizados do próprio pipeline | Registados no projeto |

Da primeira vez que um negócio é visto, o projeto é criado e movido para a sua etapa de abertura; em cada alteração posterior é atualizado o mesmo projeto, em vez de ser criado um segundo.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **Um token de private app do HubSpot** com acesso a negócios, empresas e pipelines.
- **O pipeline** cujos negócios devem tornar-se projetos; a integração está intencionalmente limitada a um.
- **Webhooks configurados no HubSpot** para notificar o Skills Workflow quando um negócio muda.
- **Acordo sobre a correspondência entre as fases do negócio** e as etapas do projeto.

---

### Monitorização e Tratamento de Erros {#monitoring-and-error-handling}

Um negócio **sem nenhuma empresa associada** não pode ser transformado em projeto, porque não há cliente a que o ligar. Quando isto acontece, a integração para e envia um alerta por e-mail em vez de criar um projeto órfão; a correção é associar a empresa no HubSpot.

---

### Bom Saber {#good-to-know}

- **Só um pipeline está integrado.** Os negócios noutros pontos do HubSpot são ignorados por conceção.
- **Os projetos são associados aos negócios pelo identificador do negócio do HubSpot**, pelo que um negócio produz sempre um único projeto, independentemente de quantas vezes mude.
- **Os clientes são associados pelo website da empresa.** Uma empresa cujo website seja diferente do do registo de cliente existente cria um segundo cliente.
- A integração é unidirecional: alterar o projeto no Skills Workflow não atualiza o negócio no HubSpot.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| HubSpot-WebhookReceived | Automação | 10 | Ativa | Ponto de entrada: lê o negócio alterado no HubSpot, decide criar cliente / criar projeto / atualizar projeto |
| HubSpot-CreateClient | Automação | 3 | Ativa | Cria o cliente comercial a partir da empresa do HubSpot associada ao negócio |
| HubSpot-CreateProject | Automação | 10 | Ativa | Cria o projeto do Skills Workflow a partir do negócio e move-o com a transição "Novo Projecto" (novo projeto) |
| HubSpot-UpdateProject | Automação | 9 | Ativa | Atualiza os campos e a etapa de um projeto existente a partir do negócio |
| HubSpot-ClientExists | Query | 6 | Ativa | Verifica se existe um cliente pelo website |
| HubSpot-ProjectExists | Query | 6 | Ativa | Verifica se existe um projeto pelo id do negócio do HubSpot (campo personalizado `hubspotId`) |
| HubSpot-GetProjectDetails | Query | 9 | Ativa | Resolve os ids de empresa/cliente, etc., necessários para criar um projeto |
| HubSpot-GetProjectUpdateDetails | Query | 6 | Ativa | Resolve o projeto existente e a sua etapa atual para uma atualização |
| HubSpot-GetNovoProjectoTransition | Query | 9 | Ativa | Procura a transição de workflow "novo projeto" a aplicar na criação |
| HubSpot-GetTransitionDetails | Query | 10 | Ativa | Procura uma transição de workflow, usada durante a criação do projeto |

Origem: `[HubSpot] [Integrations] Webhook Received v10 (Automation) {Active}.json`, `[HubSpot] [Integrations] Create Client v3 (Automation) {Active}.json`, `[HubSpot] [Integrations] Create Project v10 (Automation) {Active}.json`, `[HubSpot] [Integrations] Update Project v9 (Automation) {Active}.json`, `[HubSpot] [Integrations] Client Exists v6 (Query) {Active}.json`, `[HubSpot] [Integrations] Project Exists v6 (Query) {Active}.json`, `[HubSpot] [Integrations] Get Project Details v9 (Query) {Active}.json`, `[HubSpot] [Integrations] Get Project Update Details v6 (Query) {Active}.json`, `[HubSpot] [Integrations] Get Novo Projecto Transition v9 (Query) {Active}.json`, `[HubSpot] [Integrations] Get Transition Details v10 (Query) {Active}.json`.

#### Como Funciona {#how-it-works}

1. A `HubSpot-WebhookReceived` recebe um payload de webhook do HubSpot (um evento de alteração de propriedade) e, para o negócio alterado, chama a API do HubSpot para obter o negócio (`GET /deals/v1/deal/{objectId}`).
2. Só continua se o `pipeline` do negócio for `{pipelineId}`: esta integração está limitada a um pipeline específico do HubSpot.
3. Se o negócio não tiver nenhuma empresa do HubSpot associada, é enviado um e-mail ("... - Deal has no associated Companies") para a equipa de integrações do Skills Workflow e o processamento para. Caso contrário, obtém a lista de fases do pipeline e a empresa associada (`GET /crm/v3/pipelines/deals/{pipelineId}`, `GET /companies/v2/companies/{id}`).
4. A `HubSpot-ClientExists` verifica se existe um cliente pelo website da empresa; se não existir, a `HubSpot-CreateClient` é colocada em fila como trabalho em segundo plano com os dados da empresa (codificados em Base64).
5. O negócio é mapeado para um objeto normalizado (id, nome, empresa, datas, pipeline/fase, montante, tipo de negócio, campos personalizados como `temperatura`, `tipoDeCampanha`, `tipoDeProposta`, `produtos`), e depois a `HubSpot-ProjectExists` verifica se existe um projeto pelo id do negócio. Consoante o resultado, é colocada em fila como trabalho em segundo plano a `HubSpot-CreateProject` ou a `HubSpot-UpdateProject`, com o negócio mapeado (codificado em Base64).
6. A `HubSpot-CreateProject` constrói o projeto (usando a `HubSpot-GetProjectDetails`), cria-o (`POST /api/Projects`), procura e aplica a transição "novo projeto" (`HubSpot-GetTransitionDetails`, `POST /api/posts`) e define os campos personalizados (`PUT /api/v3/documentUserFieldValues`). A `HubSpot-UpdateProject` segue o mesmo padrão sobre o projeto existente (`HubSpot-GetProjectUpdateDetails`, equivalente a `PATCH /api/projects/{id}`, `HubSpot-GetNovoProjectoTransition`).

#### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- API do HubSpot (`api.hubapi.com`): `GET /deals/v1/deal/{id}`, `GET /crm/v3/pipelines/deals/{pipelineId}`, `GET /companies/v2/companies/{id}`. Autenticada com um token bearer de Private App incorporado diretamente na automação (ver Configuração).
- API/analytics do próprio Skills Workflow: queries nomeadas `HubSpot-ClientExists`, `HubSpot-ProjectExists`, `HubSpot-GetProjectDetails`, `HubSpot-GetProjectUpdateDetails`, `HubSpot-GetNovoProjectoTransition`, `HubSpot-GetTransitionDetails`; `POST /api/v3/commercial-clients`, `POST /api/Projects`, `POST /api/posts`, `PUT /api/v3/documentUserFieldValues`.

#### Configuração {#configuration}

:::danger Credencial encontrada na exportação
A `HubSpot-WebhookReceived` chama a API do HubSpot com um Private App Access Token `Bearer` fixo nos cabeçalhos do pedido, em vez de uma chave de configuração. O valor não é reproduzido aqui. Se esta exportação for genuína, trate este token do HubSpot como comprometido e substitua-o.
:::

- O id do pipeline `{pipelineId}` e campos personalizados específicos do cliente estão fixos na automação em vez de configurados: esta integração foi construída para um pipeline/cliente específico do HubSpot, não para uso geral.

#### Questões em Aberto {#open-questions}

- O que subscreve/envia este webhook no HubSpot (um workflow do HubSpot, uma subscrição nativa de webhooks) não faz parte desta exportação; só a automação que o recebe faz.
