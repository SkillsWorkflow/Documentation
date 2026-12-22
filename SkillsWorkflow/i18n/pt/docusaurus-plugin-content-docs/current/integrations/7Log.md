---
id: 7log
title: '7Log'
description: "O 7Log é onde os pedidos dos clientes da agência são registados e acompanhados comercialmente."
sidebar_label: 7Log
---

### Descrição {#description}

O 7Log é onde os pedidos dos clientes da agência são registados e acompanhados comercialmente. O Skills Workflow é onde o trabalho em que esses pedidos se transformam é planeado, alocado e entregue. Esta integração liga os dois, para que um pedido aceite no 7Log se torne, por si só, um projeto ativo no Skills Workflow e se mantenha alinhado à medida que avança.

Sem ela, alguém lê os pedidos do dia no 7Log e recria cada um à mão, voltando a escrever o cliente, a descrição, as datas, o centro de custo e o responsável, e tendo depois de se lembrar de mover o projeto sempre que o pedido muda de fase. É lento e vai-se desalinhando sem ninguém dar por isso: os dois sistemas acabam por discordar sobre que trabalhos existem e em que estado estão.

Com ela, a equipa comercial continua a trabalhar no 7Log, a equipa de produção continua a trabalhar no Skills Workflow, e nenhuma tem de manter a lista da outra.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita através da API web do 7Log. O Skills Workflow autentica-se com um utilizador de API dedicado e depois chama o 7Log diretamente. Não são necessários ficheiros, servidores FTP nem nenhuma aplicação instalada localmente.

A integração é **agendada, não orientada a eventos**. De 15 em 15 minutos pergunta ao 7Log que pedidos foram alterados na hora anterior e processa cada um. A sobreposição das janelas significa que um pedido continua a ser apanhado se uma execução se atrasar ou se uma chamada falhar.

A troca é **unidirecional**: o 7Log é a fonte de verdade do pedido, e o Skills Workflow segue-o. Alterar um projeto no Skills Workflow não escreve nada de volta no 7Log.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

**Pedidos → Projetos**

Cada pedido no 7Log corresponde a um projeto no Skills Workflow, associado pelo número do pedido. É transportada a seguinte informação:

| Recebido do 7Log | Passa a ser no Skills Workflow |
| --- | --- |
| Número do pedido | Número do projeto, a chave que liga os dois registos |
| Código do cliente | O cliente a que o projeto pertence |
| Descrição | Nome do projeto |
| Data de criação | Data de início do projeto (a data de fim é, por defeito, 30 dias depois) |
| Marca | O produto do cliente |
| Tipo de intervenção | Natureza do projeto |
| Fase | Etapa do projeto |
| Centro de custo | O campo **Centro_Custo** do projeto |
| Criado por | Responsável do projeto, que também é atribuído ao projeto |

**O que faz cada fase**

A fase registada no 7Log decide o que acontece, para que só os pedidos que representam trabalho real cheguem ao Skills Workflow:

| Fase no 7Log | Resultado |
| --- | --- |
| Registo, Faturação, Orçamentação | O projeto é criado, se ainda não existir |
| Concluído | Ignorado: um pedido que já está terminado não abre um projeto |
| Qualquer outra fase | Ignorado |

Depois de um projeto existir, uma mudança de fase posterior no 7Log move o projeto para a etapa correspondente no Skills Workflow. Se o projeto já estiver nessa etapa, nada acontece, pelo que um pedido que gera várias atualizações não produz uma série de transições duplicadas.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **Um endereço da API do 7Log e um utilizador de API dedicado** com que o Skills Workflow se autentica.
- **Clientes registados no Skills Workflow, com o respetivo código de cliente do 7Log.** É esta a ligação entre os dois sistemas; consulte *Bom Saber* abaixo.
- **Naturezas de projeto** no Skills Workflow que correspondam aos tipos de intervenção usados no 7Log.
- **Etapas de workflow** no tipo de documento Project que correspondam às fases do 7Log, com transições válidas entre elas.
- **Um endereço de e-mail de notificação** para receber os alertas da integração.

---

### Monitorização e Tratamento de Erros {#monitoring-and-error-handling}

A integração não adivinha quando algo não bate certo. Ignora o pedido e reporta-o, para que a falha fique visível e possa ser corrigida, em vez de ficar errada sem ninguém saber. É enviado um e-mail quando:

- o tipo de intervenção do pedido não corresponde a nenhuma natureza de projeto no Skills Workflow;
- não foi possível criar o projeto;
- o pedido passou para uma fase para a qual o Skills Workflow não tem nenhuma transição disponível.

Um problema com um pedido não interrompe a execução: os restantes pedidos continuam a ser processados, e o que foi ignorado é apanhado numa execução posterior, assim que o mapeamento em falta estiver feito.

---

### Bom Saber {#good-to-know}

- **O cliente tem de existir primeiro no Skills Workflow.** Um pedido de um cliente que não está registado, ou que está registado sem o seu código de cliente do 7Log, é ignorado. Este é o motivo mais comum para um pedido não aparecer, e vale a pena verificá-lo antes da entrada em produção.
- **Só é consultada a última hora, de 15 em 15 minutos.** Um pedido registado no 7Log aparece no Skills Workflow em poucos minutos, não de imediato.
- **Os pedidos terminados nunca são importados.** Se um pedido for registado e concluído no 7Log sem nunca ter sido consultado entretanto, não é criado nenhum projeto para ele.
- **Os projetos são associados pelo número do pedido**, que não deve ser editado à mão.
- A integração é unidirecional: mover um projeto no Skills Workflow não altera o pedido no 7Log.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| 7Logs-Scheduler | Automação | 2 | Ativa | Corre de 15 em 15 minutos; coloca em fila a `7Logs-GetJobsByPeriod` para a última hora |
| 7Logs-GetJobsByPeriod | Automação | 2 | Ativa | Autentica-se no 7Log, obtém os trabalhos de um período, cria/atualiza o projeto correspondente no Skills Workflow |
| 7Logs-ProjectByNumber-Get | Query | 3 | Ativa | Decide, por trabalho, se deve Criar/Atualizar/Ignorar ou assinalar um mapeamento de cliente em falta |
| 7Logs-TransitionByProjectAndName-Get | Query | 1 | Ativa | Procura a transição de workflow necessária para mover um projeto para uma determinada etapa |

Origem: `[7Log] [Integrations] 7Logs-Scheduler v2 (Automation) {Active}.json`, `[7Log] [Integrations] 7Logs-GetJobsByPeriod v2 (Automation) {Active}.json`, `[7Log] [Integrations] 7Logs-ProjectByNumber-Get v3 (Query) {Active}.json`, `[7Log] [Integrations] 7Logs-TransitionByProjectAndName-Get v1 (Query) {Active}.json`.

#### Como Funciona {#how-it-works}

1. A **`7Logs-Scheduler`** corre de 15 em 15 minutos. Calcula uma janela `Start`/`End` (de agora menos uma hora até agora) e coloca em fila a `7Logs-GetJobsByPeriod` (o seu próprio id de automação) como trabalho em segundo plano com essa janela.
2. A **`7Logs-GetJobsByPeriod`** autentica-se na API do 7Log (`POST {host}/Token`, password grant, host lido da chave de configuração `7log-api`) e obtém os trabalhos alterados na janela (`POST {host}/API/Pedidos/GetJobs`, `tipoData: 1`).
3. Para cada trabalho devolvido, chama a **`7Logs-ProjectByNumber-Get`** (`POST /api/v3/analytics/named-query/7Logs-ProjectByNumber-Get/execute`), que devolve uma `action`:
   - `Client`: o cliente do 7Log (`codEntidade`) não está mapeado para um cliente do Skills Workflow (associado por `commercialClient.externalId`) → o trabalho é ignorado.
   - `Exists`: o projeto já corresponde à etapa recebida → ignorado.
   - `Ignore`: a etapa recebida não é uma das que o Skills Workflow acompanha (incluindo `Concluído`) → ignorado.
   - `Create`: ainda não existe nenhum projeto:
     - Se a query não conseguiu resolver um `projectNatureId`, é enviado um e-mail ("Project Nature '...' Not Found") e o trabalho é ignorado.
     - Caso contrário, `POST /api/v3/projects` cria-o, `PUT /api/v3/documentUserFieldValues` define o campo personalizado `Centro_Custo`, e `POST /api/v3/posts` atribui o responsável do projeto (id do tipo de atribuição `f00eff4d-a086-4d9c-bd9a-ee4df79fd401`). Um `400/401/403/404` na chamada de criação envia um e-mail ("Create Project '...' Error").
   - `Update`: existe um projeto, mas a sua etapa é diferente:
     - A **`7Logs-TransitionByProjectAndName-Get`** procura a transição para a etapa de destino. Se não houver nenhuma disponível, é enviado um e-mail ("Transition Not Available For Stage '...'"); caso contrário, `POST /api/posts` aplica a transição.
4. Todos os e-mails de erro/ignorado vão para a equipa de integrações do Skills Workflow, enviados como "7Jobs | Skills Workflow". O agendador notifica apenas em caso de erro, não em caso de sucesso.

Mapeamento de campos feito dentro da `7Logs-ProjectByNumber-Get`: `numeroPedido` → número do projeto, `codEntidade` → cliente (via `externalId`), `descricao` → nome (sem aspas nem espaços não separáveis), `dataCriacao` → data de início (a data de fim é, por defeito, +30 dias), `marca` → `commercialClientProduct`, `tipoIntervencao` → `projectNature` (com `Faturação` mapeada para a natureza chamada `Projeto`), `fase` → estado de workflow, `centroCustos` → `Centro_Custo`, `criadoPor`/`atualizadoPor` (e-mails) → utilizadores, recorrendo ao utilizador `internal process` quando não há correspondência.

#### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- API do 7Log (host lido da chave de configuração `7log-api`):
  - `POST {host}/Token`: OAuth2 password grant.
  - `POST {host}/API/Pedidos/GetJobs`: `{Start, End, tipoData: 1}`, autenticado com bearer.
- API/analytics do próprio Skills Workflow: `POST /api/v3/projects`, `PUT /api/v3/documentUserFieldValues`, `POST /api/v3/posts`, `POST /api/posts`, queries nomeadas `7Logs-ProjectByNumber-Get` e `7Logs-TransitionByProjectAndName-Get`.

#### Configuração {#configuration}

- Chave de configuração **`7log-api`**: guarda o host da API do 7Log. Nesta exportação, as credenciais estão no corpo da automação e não na chave de configuração; consulte Questões em Aberto.
- Campo personalizado **`Centro_Custo`** em Project.
- Id do tipo de atribuição `f00eff4d-a086-4d9c-bd9a-ee4df79fd401`: usado para atribuir o responsável do projeto.

#### Questões em Aberto {#open-questions}

- A password da API do 7Log aparece em texto simples no corpo da automação exportada e não numa chave de configuração. Não é possível determinar a partir da exportação se isto reflete o sistema em produção ou se é um artefacto da exportação.
- O conjunto completo de regras de natureza de projeto e de mapeamento de clientes está dentro do SQL da `7Logs-ProjectByNumber-Get` e depende de dados das tabelas do próprio Skills Workflow. Não é possível enumerar, só a partir da exportação, que valores específicos do 7Log correspondem a que registos.
