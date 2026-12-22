---
id: adsolutions
title: 'AdSolutions'
description: "Integração com o AdIntegra, a plataforma da AdSolutions: os dados mestre entram no Skills Workflow, e os projetos e jobs saem como campanhas e peças."
sidebar_label: AdSolutions
---

:::info Não é o mesmo que "AdnNet"
Apesar do nome parecido, esta integração não tem relação com a integração [AdnNet](adnet) já documentada neste site: as duas ligam-se a sistemas externos diferentes (esta ao "AdIntegra", um serviço web SOAP/ASMX, conforme o prefixo `AdIntegraSkillsWS-` e o endpoint `AdIntegraSkills.asmx` de todos os componentes exportados).
:::

### Descrição {#description}

O AdIntegra (a plataforma da AdSolutions) é o back office de gestão de publicidade e meios da agência, onde as campanhas e as peças individuais que as compõem são registadas para planeamento de meios e faturação. O Skills Workflow é onde esse trabalho é briefado, produzido e acompanhado.

A integração trata de duas tarefas:

- **Trazer os dados mestre**: os clientes, produtos de faturação, fornecedores e serviços que já existem no AdIntegra são criados e mantidos atualizados no Skills Workflow, para que os briefings sejam abertos sobre os mesmos registos que os meios e o financeiro utilizam.
- **Enviar a operação**: assim que um projeto ou job é real (saiu de rascunho), é registado no AdIntegra como campanha ou como peça, e a referência atribuída pelo AdIntegra é escrita de volta no registo do Skills Workflow.

O objetivo é que um job só tenha de ser descrito uma vez. O produtor faz o briefing no Skills Workflow; os meios e o financeiro encontram-no já à espera no AdIntegra, no cliente e na campanha certos, com uma referência partilhada que ambos os lados podem citar.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita através do serviço web do AdIntegra, usando um login e uma password configurados pela agência. O Skills Workflow autentica-se para obter um token e depois chama o AdIntegra diretamente. Não são necessários ficheiros nem nenhuma aplicação instalada localmente.

Funciona em dois modos:

- **A passagem de saída é orientada a eventos**: dispara no momento em que um projeto ou job sai da etapa de rascunho.
- **A atualização de entrada dos dados mestre é uma recolha em lote**, executada por empresa e por intervalo de datas.

:::caution A atualização dos dados mestre não tem atualmente nenhum agendamento ativo
Tal como exportada, a automação que conduz a atualização periódica de clientes/fornecedores/serviços tem o agendamento desligado, pelo que essa metade não corre sozinha. A passagem de saída de jobs e projetos não é afetada e continua ativa. Consulte a Referência Técnica para mais detalhes.
:::

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

Recolhidos do AdIntegra, por empresa:

- **Clientes**: criados como clientes de faturação e clientes comerciais, com a ligação à empresa a que pertencem.
- **Produtos de faturação**: criados como produtos de faturação e produtos comerciais.
- **Fornecedores**.
- **Serviços**.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

| Enviado para o AdIntegra | Quando |
| --- | --- |
| **Projetos → Campanhas** | O projeto sai da etapa *Rascunho* |
| **Jobs → Peças** | O job sai da etapa *Rascunho* |

Em ambos os casos, a referência devolvida pelo AdIntegra é guardada no registo do Skills Workflow, pelo que os dois sistemas partilham o mesmo identificador a partir desse momento.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **Um endereço do serviço web do AdIntegra**, mais um login e uma password dedicados para o Skills Workflow.
- **Os departamentos abrangidos** pela integração e o nome da etapa que significa que um cliente está confirmado, ambos guardados nos parâmetros de sistema da integração.
- **Uma etapa *Rascunho*** nos tipos de documento Project e Job, uma vez que é a saída dessa etapa que dispara a passagem.

---

### Bom Saber {#good-to-know}

- **Nada é enviado enquanto um projeto ou job ainda está em rascunho.** É intencional: mantém os briefings por terminar fora do sistema de meios.
- **Os registos são associados pela sua referência do AdIntegra**, guardada no registo do Skills Workflow.
- Os dados mestre entram, os documentos operacionais saem: as duas direções são independentes, e uma pode estar a funcionar enquanto a outra não.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| AdIntegraSkillsWS-ScheduleTask | Automação | 2 (a mais alta de 2 versões, ambas exportadas) | **Sem trigger ativo** | Colocaria em fila a atualização de Clientes/Fornecedores/Serviços; ambas as versões exportadas têm o agendador desativado |
| AdIntegraSkillsWS-Authenticate | Automação | 1 | Ativa | Auxiliar partilhado: obtém um token da API do AdIntegra |
| AdIntegraSkillsWS-BillingClients | Automação | 2 (a mais alta de 2 versões, ambas exportadas) | Ativa | Recolhe clientes do AdIntegra para um intervalo de datas |
| AdIntegraSkillsWS-BillingProducts | Automação | 1 | Ativa | Recolhe produtos de faturação do AdIntegra |
| AdIntegraSkillsWS-Services | Automação | 1 | Ativa | Recolhe serviços do AdIntegra |
| AdIntegraSkillsWS-Suppliers | Automação | 2 | Ativa | Recolhe fornecedores do AdIntegra |
| AdIntegraSkillsWS-Job-CreatePeca | Automação | 5 (a mais alta de 2 versões, ambas exportadas) | Ativa | Envia um job para o AdIntegra como "Peça" |
| AdIntegraSkillsWS-Job-Created | Webhook | 1 | Ativo | Dispara a `Job-CreatePeca` quando um Deliverable sai da etapa "Rascunho" |
| AdIntegraSkillsWS-Project-CreateCampanha | Automação | 4 | Ativa | Envia um projeto para o AdIntegra como "Campanha" |
| AdIntegraSkillsWS-Project-Created | Webhook | 1 | Ativo | Dispara a `Project-CreateCampanha` quando um Project sai da etapa "Rascunho" |
| AdIntegraSkillsWS-Parameters | Parâmetro de Sistema | 2 | Ativo | Guarda o login do AdIntegra (`usuario`, `senha`), os departamentos abrangidos e o nome da etapa "cliente confirmado" |
| AdIntegraSkillsWS-BillingClient-Get, -BillingProduct-Get, -Client-Get, -ClientesCompany-Filter, -CompaniesAndDates-Get, -Product-Get, -Service-Get, -Supplier-Get, -Job-Get, -Project-Get | Query | várias | Ativa | Resolvem/constroem os payloads das automações acima |

Origem: ficheiros em `[AdSolutions] [Integrations] AdIntegraSkillsWS-...` na exportação do Marketplace (26 ficheiros, 22 componentes distintos depois de eliminados os duplicados de anexos e do histórico de versões).

:::caution A sincronização periódica dos dados mestre não tem nenhum trigger ativo
A `AdIntegraSkillsWS-ScheduleTask` é exportada em duas versões (v1 e v2) e **ambas têm o agendador com `isActive: false`**. A sua função é colocar em fila a `AdIntegraSkillsWS-BillingClients`, a `-Suppliers` e a `-Services` (confirmado pela correspondência dos ids das automações de destino). Sem nenhum agendador ativo a chamá-la, nenhuma dessas três recolhas de dados mestre corre atualmente sozinha. Só o envio de jobs/projetos para o AdIntegra, disparado por webhook, continua ativo.
:::

#### Como Funciona {#how-it-works}

**Dados mestre periódicos** (atualmente sem trigger; ver acima): a `AdIntegraSkillsWS-ScheduleTask` autenticar-se-ia (`AdIntegraSkillsWS-Authenticate`, `POST {host}/AdIntegraSkills.asmx/TOKEN`) e depois, para cada empresa/intervalo de datas da `AdIntegraSkillsWS-CompaniesAndDates-Get`, colocaria em fila a `AdIntegraSkillsWS-BillingClients`, a `-Suppliers` e a `-Services` como trabalho em segundo plano. Cada uma delas chama o endpoint relevante do AdIntegra (`POST {host}/AdIntegraSkills.asmx/CLIENTES` / `FORNECEDORES` / `PRODUTOS`), interpreta a resposta XML, resolve cada registo face ao Skills Workflow (`AdIntegraSkillsWS-BillingClient-Get`, etc.) e cria-o/atualiza-o. A `AdIntegraSkillsWS-BillingProducts` segue o mesmo padrão, mas nesta exportação não está ligada ao agendador de forma nenhuma.

**Passagem de Jobs/Projetos** (ativa, disparada por webhook): quando um Deliverable ou um Project transita para fora de "Rascunho", o webhook correspondente dispara a `Job-CreatePeca` ou a `Project-CreateCampanha` (confirmado pela correspondência dos ids das automações). Cada uma autentica-se, executa a sua própria query `-Get` (`AdIntegraSkillsWS-Job-Get` / `-Project-Get`) para construir o payload do AdIntegra, envia-o (`POST {host}/AdIntegraSkills.asmx/PECAS` / `CAMPANHAS`) e escreve de volta a referência externa devolvida (`PUT /api/v3/documentUserFieldValues` para jobs, `PATCH /api/v3/project-companies/{id}` para projetos).

#### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- Serviço SOAP/ASMX do AdIntegra (`{host}/AdIntegraSkills.asmx`, host passado em cada pedido e não fixo): `/TOKEN`, `/CLIENTES`, `/PRODUTOS`, `/FORNECEDORES`, `/PECAS`, `/CAMPANHAS`.
- API/analytics do próprio Skills Workflow: as queries nomeadas acima; `POST /api/v3/billing-clients`, `POST /api/v3/commercial-clients`, `POST /api/v3/commercial-client-companies`, `POST /api/v3/billing-products`, `POST /api/v3/commercial-products`, `POST /api/v3/commercial-product-companies`, `POST /api/v3/services`, `POST /api/v3/suppliers`, `PUT /api/v3/documentUserFieldValues`, `PATCH /api/v3/project-companies/{id}`.

#### Configuração {#configuration}

- Parâmetro de Sistema **`AdIntegraSkillsWS-Parameters`**: `usuario`, `senha` (login do AdIntegra), `departamentos` (departamentos abrangidos), `etapaClienteClaro` (o nome da etapa que significa "cliente confirmado"). Os valores estão ocultados na exportação.

#### Questões em Aberto {#open-questions}

- Não é possível determinar a partir da exportação se a sincronização dos dados mestre estar sem trigger é intencional (por exemplo, executada manualmente ou substituída por outra coisa).
- A `AdIntegraSkillsWS-BillingProducts` não é colocada em fila pela `AdIntegraSkillsWS-ScheduleTask`, mesmo que esse agendador fosse reativado. Não é possível determinar o que a deveria disparar.
