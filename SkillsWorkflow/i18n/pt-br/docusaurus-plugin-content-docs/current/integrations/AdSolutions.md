---
id: adsolutions
title: 'AdSolutions'
description: "Integração com o AdIntegra, a plataforma da AdSolutions: os dados mestres entram no Skills Workflow, e projetos e jobs saem como campanhas e peças."
sidebar_label: AdSolutions
---

:::info Não é o mesmo que "AdnNet"
Apesar do nome parecido, esta integração não tem relação com a integração [AdnNet](adnet) já documentada neste site: as duas se conectam a sistemas externos diferentes (esta ao "AdIntegra", um web service SOAP/ASMX, conforme o prefixo `AdIntegraSkillsWS-` e o endpoint `AdIntegraSkills.asmx` de todos os componentes exportados).
:::

### Descrição {#description}

O AdIntegra (a plataforma da AdSolutions) é o back office de gestão de publicidade e mídia da agência: onde as campanhas e as peças individuais que as compõem são registradas para o planejamento de mídia e o faturamento. O Skills Workflow é onde esse trabalho é briefado, produzido e acompanhado.

A integração cuida de duas tarefas:

- **Trazer os dados mestres**: clientes, produtos de faturamento, fornecedores e serviços que já existem no AdIntegra são criados e mantidos atualizados no Skills Workflow, de modo que os briefs sejam abertos sobre os mesmos registros que a mídia e o financeiro usam.
- **Enviar a operação**: assim que um projeto ou job é real (saiu do rascunho), ele é registrado no AdIntegra como campanha ou como peça, e a referência que o AdIntegra atribui é gravada de volta no registro do Skills Workflow.

O objetivo é que um job só precise ser descrito uma vez. O produtor faz o brief no Skills Workflow; a mídia e o financeiro o encontram já esperando no AdIntegra, no cliente e na campanha certos, com uma referência compartilhada que os dois lados podem citar.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita pelo web service do AdIntegra, usando um login e uma senha configurados pela agência. O Skills Workflow se autentica para obter um token e depois chama o AdIntegra diretamente. Não são necessários arquivos nem nenhum aplicativo instalado localmente.

Ela funciona em dois modos:

- **O envio de saída é orientado a eventos**: é disparado no momento em que um projeto ou job sai da etapa de rascunho.
- **A atualização de entrada dos dados mestres é uma busca em lote**, executada por empresa e por intervalo de datas.

:::caution A atualização dos dados mestres não tem agendamento ativo no momento
Conforme exportada, a automação que conduz a atualização periódica de clientes/fornecedores/serviços está com o agendamento desligado, de modo que essa metade não é executada sozinha. O envio de saída de jobs e projetos não é afetado e continua ativo. Veja a Referência Técnica para mais detalhes.
:::

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

Buscados no AdIntegra, por empresa:

- **Clientes**: criados como clientes de faturamento e clientes comerciais, com a ligação à empresa à qual pertencem.
- **Produtos de faturamento**: criados como produtos de faturamento e produtos comerciais.
- **Fornecedores**.
- **Serviços**.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

| Enviado ao AdIntegra | Quando |
| --- | --- |
| **Projetos → Campanhas** (campanhas) | O projeto sai da etapa *Rascunho* (rascunho) |
| **Jobs → Peças** (peças) | O job sai da etapa *Rascunho* (rascunho) |

Nos dois casos, a referência que o AdIntegra retorna é armazenada de volta no registro do Skills Workflow, de modo que os dois sistemas compartilham o mesmo identificador a partir de então.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Um endereço do web service do AdIntegra**, mais um login e uma senha dedicados para o Skills Workflow.
- **Os departamentos no escopo** da integração e o nome da etapa que significa que um cliente está confirmado; ambos ficam nos parâmetros de sistema da integração.
- **Uma etapa *Rascunho* (rascunho)** nos tipos de documento Project e Job, já que sair dela é o que dispara o envio.

---

### Bom Saber {#good-to-know}

- **Nada é enviado enquanto um projeto ou job ainda está em rascunho.** Isso é intencional: mantém os briefs incompletos fora do sistema de mídia.
- **Os registros são associados pela sua referência do AdIntegra**, armazenada no registro do Skills Workflow.
- Os dados mestres entram, os documentos operacionais saem: as duas direções são independentes, e uma pode estar em execução enquanto a outra não está.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| AdIntegraSkillsWS-ScheduleTask | Automação | 2 (a mais alta de 2 versões, ambas exportadas) | **Sem gatilho ativo** | Enfileiraria a atualização de Clients/Suppliers/Services; as duas versões exportadas estão com o agendador desativado |
| AdIntegraSkillsWS-Authenticate | Automação | 1 | Ativa | Auxiliar compartilhada: obtém um token da API do AdIntegra |
| AdIntegraSkillsWS-BillingClients | Automação | 2 (a mais alta de 2 versões, ambas exportadas) | Ativa | Busca os clientes no AdIntegra para um intervalo de datas |
| AdIntegraSkillsWS-BillingProducts | Automação | 1 | Ativa | Busca os produtos de faturamento no AdIntegra |
| AdIntegraSkillsWS-Services | Automação | 1 | Ativa | Busca os serviços no AdIntegra |
| AdIntegraSkillsWS-Suppliers | Automação | 2 | Ativa | Busca os fornecedores no AdIntegra |
| AdIntegraSkillsWS-Job-CreatePeca | Automação | 5 (a mais alta de 2 versões, ambas exportadas) | Ativa | Envia um job ao AdIntegra como uma "Peça" |
| AdIntegraSkillsWS-Job-Created | Webhook | 1 | Ativo | Dispara `Job-CreatePeca` quando um Deliverable sai da etapa "Rascunho" |
| AdIntegraSkillsWS-Project-CreateCampanha | Automação | 4 | Ativa | Envia um projeto ao AdIntegra como uma "Campanha" |
| AdIntegraSkillsWS-Project-Created | Webhook | 1 | Ativo | Dispara `Project-CreateCampanha` quando um Project sai da etapa "Rascunho" |
| AdIntegraSkillsWS-Parameters | Parâmetro de Sistema | 2 | Ativo | Guarda o login do AdIntegra (`usuario`, `senha`), os departamentos no escopo e o nome da etapa "cliente confirmado" |
| AdIntegraSkillsWS-BillingClient-Get, -BillingProduct-Get, -Client-Get, -ClientesCompany-Filter, -CompaniesAndDates-Get, -Product-Get, -Service-Get, -Supplier-Get, -Job-Get, -Project-Get | Query | várias | Ativa | Resolvem/montam os payloads das automações acima |

Origem: arquivos em `[AdSolutions] [Integrations] AdIntegraSkillsWS-...` na exportação do Marketplace (26 arquivos, 22 componentes distintos depois de eliminar duplicados de anexos e de histórico de versões).

:::caution A sincronização periódica dos dados mestres não tem gatilho ativo
`AdIntegraSkillsWS-ScheduleTask` é exportada em duas versões (v1 e v2) e **ambas estão com o agendador em `isActive: false`**. A sua função é enfileirar `AdIntegraSkillsWS-BillingClients`, `-Suppliers` e `-Services` (confirmado pela correspondência dos ids das automações de destino); sem um agendador ativo que a chame, nenhuma dessas três buscas de dados mestres é executada sozinha atualmente. Apenas o envio de jobs/projetos ao AdIntegra, disparado por webhook, continua ativo.
:::

#### Como Funciona {#how-it-works}

**Dados mestres periódicos** (atualmente sem gatilho; veja acima): `AdIntegraSkillsWS-ScheduleTask` se autenticaria (`AdIntegraSkillsWS-Authenticate`, `POST {host}/AdIntegraSkills.asmx/TOKEN`) e depois, para cada empresa/intervalo de datas de `AdIntegraSkillsWS-CompaniesAndDates-Get`, enfileiraria `AdIntegraSkillsWS-BillingClients`, `-Suppliers` e `-Services` como trabalho em segundo plano. Cada uma delas consulta o endpoint correspondente do AdIntegra (`POST {host}/AdIntegraSkills.asmx/CLIENTES` / `FORNECEDORES` / `PRODUTOS`), interpreta a resposta XML, resolve cada registro no Skills Workflow (`AdIntegraSkillsWS-BillingClient-Get` etc.) e o cria/atualiza. `AdIntegraSkillsWS-BillingProducts` segue o mesmo padrão, mas não está ligada ao agendador de forma alguma nesta exportação.

**Envio de Job/Project** (ativo, disparado por webhook): quando um Deliverable ou Project sai de "Rascunho", o webhook correspondente dispara `Job-CreatePeca` ou `Project-CreateCampanha` (confirmado pela correspondência dos ids de automação). Cada uma se autentica, executa a sua própria query `-Get` (`AdIntegraSkillsWS-Job-Get` / `-Project-Get`) para montar o payload do AdIntegra, envia-o (`POST {host}/AdIntegraSkills.asmx/PECAS` / `CAMPANHAS`) e grava de volta a referência externa retornada (`PUT /api/v3/documentUserFieldValues` para jobs, `PATCH /api/v3/project-companies/{id}` para projetos).

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- Serviço SOAP/ASMX do AdIntegra (`{host}/AdIntegraSkills.asmx`, host passado por requisição em vez de fixo): `/TOKEN`, `/CLIENTES`, `/PRODUTOS`, `/FORNECEDORES`, `/PECAS`, `/CAMPANHAS`.
- API/analytics do próprio Skills Workflow: as queries nomeadas acima; `POST /api/v3/billing-clients`, `POST /api/v3/commercial-clients`, `POST /api/v3/commercial-client-companies`, `POST /api/v3/billing-products`, `POST /api/v3/commercial-products`, `POST /api/v3/commercial-product-companies`, `POST /api/v3/services`, `POST /api/v3/suppliers`, `PUT /api/v3/documentUserFieldValues`, `PATCH /api/v3/project-companies/{id}`.

#### Configuração {#configuration}

- Parâmetro de Sistema **`AdIntegraSkillsWS-Parameters`**: `usuario`, `senha` (login do AdIntegra), `departamentos` (departamentos no escopo), `etapaClienteClaro` (o nome da etapa que significa "cliente confirmado"). Os valores estão ocultados na exportação.

#### Questões em Aberto {#open-questions}

- Não é possível determinar pela exportação se o fato de a sincronização dos dados mestres estar sem gatilho é intencional (por exemplo, executada manualmente ou substituída por outra coisa).
- `AdIntegraSkillsWS-BillingProducts` não é enfileirada por `AdIntegraSkillsWS-ScheduleTask`, mesmo que esse agendador fosse reativado; não é possível determinar o que deveria dispará-la.
