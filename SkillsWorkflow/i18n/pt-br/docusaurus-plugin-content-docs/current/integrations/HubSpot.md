---
id: hubspot
title: 'HubSpot'
description: "O HubSpot é onde vivem os novos negócios da agência: o pipeline de negócios, as empresas por trás deles, o valor e a data prevista de fechamento."
sidebar_label: HubSpot
---

### Descrição {#description}

O HubSpot é onde vivem os novos negócios da agência: o pipeline de negócios, as empresas por trás deles, o valor e a data prevista de fechamento. O Skills Workflow é onde um negócio se torna trabalho de verdade quando passa a ser real.

Esta integração transfere o negócio no momento em que ele muda, de modo que a equipe comercial nunca precise recriar na produção o que já construiu no CRM.

O problema que ela resolve é a própria passagem. Tradicionalmente, um negócio é ganho e alguém encaminha os detalhes para que um projeto possa ser aberto, o que significa um atraso, uma redigitação e um projeto cujo valor, datas e dados do cliente são um retrato do que estava no CRM no momento do e-mail. Aqui o projeto é criado a partir do negócio e continua acompanhando-o: quando o valor, a etapa ou a data de fechamento do negócio muda no HubSpot, o projeto muda também. O cliente é criado automaticamente se a agência nunca trabalhou com essa empresa.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita pela API do HubSpot, autenticada com um token de private app do HubSpot. Não são necessários arquivos nem nenhum aplicativo instalado localmente.

Ela é **orientada a eventos**: o HubSpot notifica o Skills Workflow quando um negócio muda, e o Skills Workflow lê o negócio de volta no HubSpot para obter o seu estado atual antes de agir.

A integração está limitada a **um pipeline específico do HubSpot**. Os negócios de qualquer outro pipeline são ignorados, de modo que o restante da atividade do CRM não cria projetos.

A troca é **unidirecional**: o HubSpot é a fonte da verdade do negócio, e o Skills Workflow o acompanha.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

**Empresas → Clientes**

Na primeira vez em que um negócio é visto para uma empresa com a qual a agência não trabalhou, essa empresa é criada como cliente, associada pelo seu site, de modo que um cliente existente seja reutilizado em vez de duplicado.

**Negócios → Projetos**

| Recebido do HubSpot | Torna-se no Skills Workflow |
| --- | --- |
| Nome do negócio | Nome do projeto |
| Empresa associada | O cliente ao qual o projeto pertence |
| Data de criação | Início do projeto |
| Etapa do negócio | A etapa do projeto |
| Valor | O valor do projeto |
| Data prevista de fechamento | A data acordada |
| Tipo de negócio e os campos personalizados do próprio pipeline | Registrados no projeto |

Na primeira vez em que um negócio é visto, o projeto é criado e movido para a sua etapa de abertura; a cada alteração posterior, o mesmo projeto é atualizado, em vez de ser criado um segundo.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Um token de private app do HubSpot** com acesso a negócios, empresas e pipelines.
- **O pipeline** cujos negócios devem se tornar projetos; a integração é intencionalmente limitada a um.
- **Webhooks configurados no HubSpot** para notificar o Skills Workflow quando um negócio muda.
- **Acordo sobre como as etapas do negócio são mapeadas** para as etapas do projeto.

---

### Monitoramento e Tratamento de Erros {#monitoring-and-error-handling}

Um negócio **sem nenhuma empresa associada** não pode ser transformado em projeto, porque não há cliente ao qual vinculá-lo. Quando isso acontece, a integração para e envia um alerta por e-mail em vez de criar um projeto órfão; a correção é associar a empresa no HubSpot.

---

### Bom Saber {#good-to-know}

- **Apenas um pipeline é integrado.** Os negócios em outros lugares do HubSpot são ignorados por design.
- **Os projetos são associados aos negócios pelo identificador do negócio no HubSpot**, de modo que um negócio produz apenas um projeto, não importa quantas vezes mude.
- **Os clientes são associados pelo site da empresa.** Uma empresa cujo site seja diferente do registro de cliente existente criará um segundo cliente.
- A integração é unidirecional: alterar o projeto no Skills Workflow não atualiza o negócio no HubSpot.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| HubSpot-WebhookReceived | Automação | 10 | Ativa | Ponto de entrada: lê o negócio alterado do HubSpot, decide entre criar cliente / criar projeto / atualizar projeto |
| HubSpot-CreateClient | Automação | 3 | Ativa | Cria o cliente comercial a partir da empresa do HubSpot associada ao negócio |
| HubSpot-CreateProject | Automação | 10 | Ativa | Cria o projeto do Skills Workflow a partir do negócio e o move para a transição "Novo Projecto" (novo projeto) |
| HubSpot-UpdateProject | Automação | 9 | Ativa | Atualiza os campos e a etapa de um projeto existente a partir do negócio |
| HubSpot-ClientExists | Query | 6 | Ativa | Verifica se existe um cliente pelo site |
| HubSpot-ProjectExists | Query | 6 | Ativa | Verifica se existe um projeto pelo id do negócio do HubSpot (campo personalizado `hubspotId`) |
| HubSpot-GetProjectDetails | Query | 9 | Ativa | Resolve os ids de empresa/cliente etc. necessários para criar um projeto |
| HubSpot-GetProjectUpdateDetails | Query | 6 | Ativa | Resolve o projeto existente e a sua etapa atual para uma atualização |
| HubSpot-GetNovoProjectoTransition | Query | 9 | Ativa | Procura a transição de workflow "novo projeto" a aplicar na criação |
| HubSpot-GetTransitionDetails | Query | 10 | Ativa | Procura uma transição de workflow, usada durante a criação do projeto |

Origem: `[HubSpot] [Integrations] Webhook Received v10 (Automation) {Active}.json`, `[HubSpot] [Integrations] Create Client v3 (Automation) {Active}.json`, `[HubSpot] [Integrations] Create Project v10 (Automation) {Active}.json`, `[HubSpot] [Integrations] Update Project v9 (Automation) {Active}.json`, `[HubSpot] [Integrations] Client Exists v6 (Query) {Active}.json`, `[HubSpot] [Integrations] Project Exists v6 (Query) {Active}.json`, `[HubSpot] [Integrations] Get Project Details v9 (Query) {Active}.json`, `[HubSpot] [Integrations] Get Project Update Details v6 (Query) {Active}.json`, `[HubSpot] [Integrations] Get Novo Projecto Transition v9 (Query) {Active}.json`, `[HubSpot] [Integrations] Get Transition Details v10 (Query) {Active}.json`.

#### Como Funciona {#how-it-works}

1. `HubSpot-WebhookReceived` recebe um payload de webhook do HubSpot (um evento de alteração de propriedade) e, para o negócio alterado, chama a API do HubSpot para buscá-lo (`GET /deals/v1/deal/{objectId}`).
2. Ela só continua se o `pipeline` do negócio for `{pipelineId}`: esta integração está limitada a um pipeline específico do HubSpot.
3. Se o negócio não tiver nenhuma empresa do HubSpot associada, um e-mail é enviado ("... - Deal has no associated Companies") para a equipe de integrações do Skills Workflow e o processamento para. Caso contrário, ela busca a lista de etapas do pipeline e a empresa associada (`GET /crm/v3/pipelines/deals/{pipelineId}`, `GET /companies/v2/companies/{id}`).
4. `HubSpot-ClientExists` verifica se existe um cliente pelo site da empresa; se não existir, `HubSpot-CreateClient` é enfileirada como trabalho em segundo plano com os dados da empresa (codificados em Base64).
5. O negócio é mapeado para um objeto normalizado (id, nome, empresa, datas, pipeline/etapa, valor, tipo de negócio, campos personalizados como `temperatura`, `tipoDeCampanha`, `tipoDeProposta`, `produtos`), depois `HubSpot-ProjectExists` verifica se existe um projeto pelo id do negócio. Dependendo do resultado, `HubSpot-CreateProject` ou `HubSpot-UpdateProject` é enfileirada como trabalho em segundo plano com o negócio mapeado (codificado em Base64).
6. `HubSpot-CreateProject` monta o projeto (usando `HubSpot-GetProjectDetails`), cria-o (`POST /api/Projects`), procura e aplica a transição "novo projeto" (`HubSpot-GetTransitionDetails`, `POST /api/posts`) e define os campos personalizados (`PUT /api/v3/documentUserFieldValues`). `HubSpot-UpdateProject` segue o mesmo padrão sobre o projeto existente (`HubSpot-GetProjectUpdateDetails`, equivalente a `PATCH /api/projects/{id}`, `HubSpot-GetNovoProjectoTransition`).

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- API do HubSpot (`api.hubapi.com`): `GET /deals/v1/deal/{id}`, `GET /crm/v3/pipelines/deals/{pipelineId}`, `GET /companies/v2/companies/{id}`. Autenticada com um token bearer de Private App embutido diretamente na automação (veja Configuração).
- API/analytics do próprio Skills Workflow: queries nomeadas `HubSpot-ClientExists`, `HubSpot-ProjectExists`, `HubSpot-GetProjectDetails`, `HubSpot-GetProjectUpdateDetails`, `HubSpot-GetNovoProjectoTransition`, `HubSpot-GetTransitionDetails`; `POST /api/v3/commercial-clients`, `POST /api/Projects`, `POST /api/posts`, `PUT /api/v3/documentUserFieldValues`.

#### Configuração {#configuration}

:::danger Credencial encontrada na exportação
`HubSpot-WebhookReceived` chama a API do HubSpot com um Private App Access Token `Bearer` fixo no código, nos cabeçalhos da requisição, em vez de uma chave de configuração. O valor não é reproduzido aqui. Se esta exportação for genuína, trate este token do HubSpot como comprometido e faça a sua rotação.
:::

- O id de pipeline `{pipelineId}` e campos personalizados específicos do cliente estão fixos na automação em vez de configurados: esta integração foi construída para um pipeline/cliente específico do HubSpot, e não para uso geral.

#### Questões em Aberto {#open-questions}

- O que no HubSpot assina/envia este webhook (um workflow do HubSpot, uma assinatura nativa de webhook) não faz parte desta exportação; apenas a automação de recebimento faz.
