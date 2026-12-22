---
id: vbd
title: 'VBD'
description: "O VBD é onde os jobs da agência são abertos comercialmente: regista-se um cliente, numera-se um job e associa-se-lhe uma campanha."
sidebar_label: VBD
---

:::caution Direção corrigida face à exportação do Marketplace
Esta página descrevia anteriormente o VBD como um endpoint só de leitura que **o Skills Workflow publica** para um consumidor externo ir buscar ("Out"). Os componentes exportados (Module `SQL Server` na exportação do Marketplace, todos com o nome `VBD - ...`) mostram o contrário: o Skills Workflow **consulta um endpoint VBD externo** de poucos em poucos minutos e cria clientes e projetos a partir do que este devolve ("In"). Todas as automações exportadas leem de `{host}/vbd-skills/client-jobs?since=...&token=...` (uma chave de configuração com o nome `VBD-Integration`) e escrevem no Skills Workflow através de `/api/v3/commercial-clients`, `/api/v3/billing-clients` e `/api/v3/projects`, nunca o inverso. A descrição anterior, "publica um endpoint protegido", não é suportada por nada nesta exportação; foi substituída abaixo. Se existir também um serviço separado de publicação VBD genuinamente de saída, não fazia parte desta exportação.
:::

### Descrição {#description}

O VBD é onde os jobs da agência são abertos comercialmente: regista-se um cliente, numera-se um job e associa-se-lhe uma campanha. O Skills Workflow é onde esse job é depois planeado, dotado de equipa e entregue.

Esta integração elimina o passo de configuração intermédio. Em vez de alguém ler os novos jobs do dia no VBD e criar à mão o cliente e o projeto correspondentes, o cliente e o projeto aparecem por si, com o número do job, a campanha, a categoria, o responsável e o centro de custo que o VBD já tem.

O benefício é rapidez e fidelidade ao mesmo tempo. O trabalho pode começar quase imediatamente depois de ser aberto comercialmente, e o projeto traz os dados de referência do próprio VBD em vez de uma aproximação reescrita, pelo que os dois sistemas estão de acordo, desde o início, sobre que job é qual.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita através do web service do VBD, utilizando um endereço e um token de acesso configurados pela agência. O Skills Workflow consulta o VBD; o VBD não precisa de chamar o Skills Workflow, e não são necessários ficheiros nem nenhuma aplicação instalada localmente.

A integração corre num **ciclo curto** (verifica se há novos jobs de poucos em poucos minutos), pelo que um job aberto no VBD aparece no Skills Workflow em minutos e não de um dia para o outro.

A troca é **unidirecional**: o VBD é a fonte de verdade do cliente e do job, e o Skills Workflow segue-o.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

Cada registo que o VBD devolve traz tanto o cliente como o job, e ambos são criados se ainda não existirem.

**Clientes**

| Recebido do VBD | Passa a ser no Skills Workflow |
| --- | --- |
| Identificação fiscal | O número de contribuinte do cliente |
| Denominação social registada | Billing client |
| Nome comercial | Commercial client |
| Código do cliente | A referência externa do cliente |

O commercial client, o billing client e a ligação entre eles e a empresa são todos criados em conjunto, pelo que o cliente chega pronto a utilizar e não a meio.

**Jobs → Projetos**

| Recebido do VBD | Passa a ser no Skills Workflow |
| --- | --- |
| Número do job | Número do projeto |
| Campanha | Nome do projeto |
| Data e hora de abertura | Início do projeto |
| Categoria do job | A classificação do projeto |
| Responsável do job | O responsável do projeto |
| Indicador de concurso | Registado no projeto |

Depois de criado, o projeto é movido automaticamente para a sua primeira fase disponível, pelo que chega pronto para se trabalhar nele.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **Um endereço do serviço VBD e um token de acesso** com que o Skills Workflow se autentica.
- **Confirmação de que classificação de projeto** corresponde a cada categoria de job do VBD.
- **Um workflow no tipo de documento Project** com uma transição de abertura válida, uma vez que os novos projetos são movidos automaticamente para a sua primeira fase.

---

### Bom Saber {#good-to-know}

- **Os clientes e os projetos existentes são reutilizados, não duplicados.** A integração verifica se cada um já existe antes de criar o que quer que seja, pelo que o mesmo job que apareça em consultas consecutivas não produz um segundo projeto.
- **O cliente é criado a partir do job.** Não existe um feed de clientes separado; um cliente chega na primeira vez que é aberto um job para ele.
- A integração é unidirecional: mudar o nome ou a classificação de um projeto no Skills Workflow não altera o job no VBD.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| VBD - Clients and Projects | Automação | 3 | Ativa | Agendador atual: consulta o VBD de 5 em 5 minutos e delega a criação na `VBD - Create Client` / `VBD - Create Project` |
| VBD - Create Client | Automação | 3 | Ativa | Cria (ou reutiliza) o cliente comercial/de faturação de um registo do VBD |
| VBD - Create Project | Automação | 3 | Ativa | Cria o projeto e move-o para a sua primeira fase disponível |
| VBD - Daily Clients and Project Creation | Automação | 2 | Ativa | Versão mais antiga e autónoma do mesmo fluxo: consulta de 4 em 4 minutos e cria os clientes/projetos diretamente, sem delegar |
| VBD-GetClient | Query | 4 | Ativa | Verifica se já existe um cliente comercial para o registo recebido |
| VBD-GetProject | Query | 4 | Ativa | Verifica se já existe um projeto para o registo recebido |

Origem: `[SQL Server] [Integrations] VBD - Clients and Projects v3 (Automation) {Active}.json`, `[SQL Server] [Integrations] VBD - Create Client v3 (Automation) {Active}.json`, `[SQL Server] [Integrations] VBD - Create Project v3 (Automation) {Active}.json`, `[SQL Server] [Integrations] Daily Job Creation v2 (Automation) {Active}.json` (nome do componente `VBD - Daily Clients and Project Creation`), `[SQL Server] [Integrations] Get Client v4 (Query) {Active}.json`, `[SQL Server] [Integrations] Get Project v4 (Query) {Active}.json`.

**Tanto a automação monolítica v2 como a divisão v3 em agendador + Create Client/Create Project estão Active em simultâneo**, cada uma no seu próprio agendamento de poucos minutos, a ler o mesmo feed. Cada caminho verifica se já existe um cliente/projeto antes de criar um, pelo que parece seguro quanto a duplicados, mas executar dois agendadores sobrepostos contra o mesmo feed externo é redundante; consulte as Questões em Aberto.

#### Como Funciona {#how-it-works}

1. De 4 em 4 ou de 5 em 5 minutos, o agendador (`VBD - Daily Clients and Project Creation` ou `VBD - Clients and Projects`) lê a chave de configuração `VBD-Integration` e chama `GET {host}/vbd-skills/client-jobs?since=<yesterday>&token=<token>` no sistema VBD externo.
2. Para cada registo devolvido (os campos incluem `CNPJ_CLIENTE`, `RAZAO_SOCIAL`, `NM_FANTASIA`, `COD_CLIENTE`, `NR_JOB`, `DT_INCLUSAO`, `HORA_INCLUSAO`, `STATUS_JOB`, `CATEGORIA_JOB`, `CAMPANHA_JOB`, `RESPONSAVEL_JOB`, `CONCORRENCIA`: campos em português do Brasil para a identificação fiscal do cliente, a denominação social, o nome comercial, o código do cliente, o número do job, a data/hora de criação, o estado, a categoria, a campanha, o responsável e um indicador de concurso):
   - A `VBD-GetClient` verifica se o cliente já existe; se não existir, a `VBD - Create Client` cria-o (`POST /api/v3/commercial-clients`, `POST /api/v3/billing-clients`, e depois liga-os através de `POST /api/v3/commercial-clients/{id}/billing-clients`).
   - A `VBD-GetProject` verifica se o projeto já existe; se não existir, a `VBD - Create Project` cria-o (`POST /api/v3/projects`), procura a sua primeira transição de workflow disponível (`GET /api/workflowStateTransitions?...`) e aplica-a (`POST /api/posts`): o mesmo padrão "criar e depois mover para a primeira fase" visto nas integrações [7Log](./7log) e [Automations](./automations).
3. No caminho v3, o agendador coloca em fila a `VBD - Create Client` e a `VBD - Create Project` como trabalho em segundo plano (espera de 30 segundos), em vez de as executar diretamente.

#### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- Endpoint VBD externo: `GET {host}/vbd-skills/client-jobs?since=&token=`, com o host e o token da chave de configuração `VBD-Integration`.
- API do próprio Skills Workflow: `POST /api/v3/commercial-clients`, `POST /api/v3/billing-clients`, `POST /api/v3/commercial-clients/{id}/billing-clients`, `POST /api/v3/projects`, `GET /api/workflowStateTransitions`, `POST /api/posts`; queries nomeadas `VBD-GetClient`, `VBD-GetProject`.

#### Configuração {#configuration}

- Chave de configuração **`VBD-Integration`**: contém `host` (o endpoint VBD externo) e `token`. Os valores não fazem parte da exportação.

#### Questões em Aberto {#open-questions}

- Dois agendadores (`VBD - Daily Clients and Project Creation` v2 e `VBD - Clients and Projects` v3, este último dividido em `Create Client`/`Create Project`) estão ambos Active e a ler o mesmo feed em cadências sobrepostas; não é possível determinar se a v2 devia ter sido retirada e simplesmente não foi desativada, ou se ambas são mantidas em execução intencionalmente.
- Não é possível determinar a partir desta exportação se existe em algum lado um serviço genuinamente de saída em que "o Skills Workflow publica um endpoint VBD" (como esta página descrevia anteriormente); nada nos ficheiros exportados faz isso.
