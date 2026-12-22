---
id: 7log
title: '7Log'
description: "O 7Log é onde as solicitações dos clientes da agência são registradas e acompanhadas comercialmente."
sidebar_label: 7Log
---

### Descrição {#description}

O 7Log é onde as solicitações dos clientes da agência são registradas e acompanhadas comercialmente. O Skills Workflow é onde o trabalho em que essas solicitações se transformam é planejado, alocado e entregue. Esta integração conecta os dois, de modo que uma solicitação aceita no 7Log se torna, sozinha, um projeto ativo no Skills Workflow e permanece alinhada à medida que avança.

Sem ela, alguém lê as solicitações do dia no 7Log e recria cada uma manualmente: digita de novo o cliente, a descrição, as datas, o centro de custo e o responsável, e depois precisa lembrar de mover o projeto toda vez que a solicitação muda de fase. Isso é lento e vai se desalinhando sem ninguém perceber: os dois sistemas acabam discordando sobre quais jobs existem e em que estado estão.

Com ela, a equipe comercial continua trabalhando no 7Log, a equipe de entrega continua trabalhando no Skills Workflow, e nenhuma das duas precisa manter a lista da outra.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita pela API web do 7Log. O Skills Workflow se autentica com um usuário de API dedicado e depois chama o 7Log diretamente. Não são necessários arquivos, servidores FTP nem nenhum aplicativo instalado localmente.

A integração é **agendada, não orientada a eventos**. A cada 15 minutos ela pergunta ao 7Log quais solicitações mudaram na hora anterior e processa cada uma. A janela sobreposta garante que uma solicitação ainda seja capturada se uma execução atrasar ou se uma única chamada falhar.

A troca é **unidirecional**: o 7Log é a fonte da verdade da solicitação, e o Skills Workflow a acompanha. Alterar um projeto no Skills Workflow não grava nada de volta no 7Log.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

**Solicitações → Projetos**

Cada solicitação no 7Log corresponde a um projeto no Skills Workflow, associado pelo número da solicitação. As seguintes informações são transferidas:

| Recebido do 7Log | Torna-se no Skills Workflow |
| --- | --- |
| Número da solicitação | Número do projeto: a chave que liga os dois registros |
| Código do cliente | O cliente ao qual o projeto pertence |
| Descrição | Nome do projeto |
| Data de criação | Data de início do projeto (a data de término assume, por padrão, 30 dias depois) |
| Marca | O produto do cliente |
| Tipo de intervenção | Natureza do projeto |
| Fase | Etapa do projeto |
| Centro de custo | O campo **Centro_Custo** do projeto |
| Criado por | Responsável pelo projeto, que também é atribuído ao projeto |

**O que cada fase faz**

A fase registrada no 7Log decide o que acontece, de modo que apenas as solicitações que representam trabalho real chegam ao Skills Workflow:

| Fase no 7Log | Resultado |
| --- | --- |
| Registo, Faturação, Orçamentação | O projeto é criado, se ainda não existir |
| Concluído | Ignorada: uma solicitação que já está concluída não abre um projeto |
| Qualquer outra fase | Ignorada |

Depois que um projeto existe, uma mudança de fase posterior no 7Log move o projeto para a etapa correspondente no Skills Workflow. Se o projeto já estiver nessa etapa, nada acontece, de modo que uma solicitação que gera várias atualizações não produz uma sequência de transições duplicadas.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Um endereço da API do 7Log e um usuário de API dedicado** para o Skills Workflow se autenticar.
- **Clientes cadastrados no Skills Workflow, com o seu código de cliente do 7Log.** Esta é a ligação entre os dois sistemas; veja *Bom Saber* abaixo.
- **Naturezas de projeto** no Skills Workflow correspondentes aos tipos de intervenção usados no 7Log.
- **Etapas de workflow** no tipo de documento Project correspondentes às fases do 7Log, com transições válidas entre elas.
- **Um endereço de e-mail de notificação** para receber os alertas da integração.

---

### Monitoramento e Tratamento de Erros {#monitoring-and-error-handling}

A integração não adivinha quando algo não bate. Ela ignora a solicitação e a reporta, de modo que a lacuna fique visível e possa ser corrigida, em vez de ficar silenciosamente errada. Um e-mail é enviado quando:

- o tipo de intervenção da solicitação não corresponde a nenhuma natureza de projeto no Skills Workflow;
- o projeto não pôde ser criado;
- a solicitação passou para uma fase para a qual o Skills Workflow não tem transição disponível.

Um problema com uma solicitação não interrompe a execução: as demais solicitações continuam sendo processadas, e a que foi ignorada é capturada em uma execução posterior, assim que o mapeamento que faltava estiver configurado.

---

### Bom Saber {#good-to-know}

- **O cliente precisa existir primeiro no Skills Workflow.** Uma solicitação de um cliente que não está cadastrado, ou que está cadastrado sem o seu código de cliente do 7Log, é ignorada. Este é o motivo mais comum para uma solicitação não aparecer, e vale a pena verificá-lo antes de entrar em produção.
- **Apenas a última hora é consultada, a cada 15 minutos.** Uma solicitação registrada no 7Log aparece no Skills Workflow em poucos minutos, não instantaneamente.
- **Solicitações concluídas nunca são importadas.** Se uma solicitação for registrada e concluída no 7Log sem nunca ter sido consultada nesse intervalo, nenhum projeto é criado para ela.
- **Os projetos são associados pelo número da solicitação**, que não deve ser editado manualmente.
- A integração é unidirecional: mover um projeto no Skills Workflow não altera a solicitação no 7Log.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| 7Logs-Scheduler | Automação | 2 | Ativa | Executa a cada 15 minutos; enfileira `7Logs-GetJobsByPeriod` para a última hora |
| 7Logs-GetJobsByPeriod | Automação | 2 | Ativa | Autentica-se no 7Log, busca os jobs de um período, cria/atualiza o projeto correspondente no Skills Workflow |
| 7Logs-ProjectByNumber-Get | Query | 3 | Ativa | Decide, por job, se deve Criar/Atualizar/Ignorar ou sinalizar um mapeamento de cliente ausente |
| 7Logs-TransitionByProjectAndName-Get | Query | 1 | Ativa | Procura a transição de workflow necessária para mover um projeto para uma determinada etapa |

Origem: `[7Log] [Integrations] 7Logs-Scheduler v2 (Automation) {Active}.json`, `[7Log] [Integrations] 7Logs-GetJobsByPeriod v2 (Automation) {Active}.json`, `[7Log] [Integrations] 7Logs-ProjectByNumber-Get v3 (Query) {Active}.json`, `[7Log] [Integrations] 7Logs-TransitionByProjectAndName-Get v1 (Query) {Active}.json`.

#### Como Funciona {#how-it-works}

1. **`7Logs-Scheduler`** é executada a cada 15 minutos. Ela calcula uma janela `Start`/`End` (de agora menos uma hora até agora) e enfileira `7Logs-GetJobsByPeriod` (o seu próprio id de automação) como trabalho em segundo plano com essa janela.
2. **`7Logs-GetJobsByPeriod`** se autentica na API do 7Log (`POST {host}/Token`, password grant, host lido da chave de configuração `7log-api`) e busca os jobs alterados na janela (`POST {host}/API/Pedidos/GetJobs`, `tipoData: 1`).
3. Para cada job retornado, ela chama **`7Logs-ProjectByNumber-Get`** (`POST /api/v3/analytics/named-query/7Logs-ProjectByNumber-Get/execute`), que retorna uma `action`:
   - `Client`: o cliente do 7Log (`codEntidade`) não está mapeado para um cliente do Skills Workflow (associado por `commercialClient.externalId`) → o job é ignorado.
   - `Exists`: o projeto já corresponde à etapa recebida → ignorado.
   - `Ignore`: a etapa recebida não é uma que o Skills Workflow acompanha (incluindo `Concluído`) → ignorado.
   - `Create`: ainda não existe nenhum projeto:
     - Se a query não conseguiu resolver um `projectNatureId`, um e-mail é enviado ("Project Nature '...' Not Found") e o job é ignorado.
     - Caso contrário, `POST /api/v3/projects` o cria, `PUT /api/v3/documentUserFieldValues` define o campo personalizado `Centro_Custo`, e `POST /api/v3/posts` atribui o responsável pelo projeto (id do tipo de atribuição `f00eff4d-a086-4d9c-bd9a-ee4df79fd401`). Um `400/401/403/404` na chamada de criação envia um e-mail ("Create Project '...' Error").
   - `Update`: existe um projeto, mas a sua etapa é diferente:
     - **`7Logs-TransitionByProjectAndName-Get`** procura a transição para a etapa de destino. Se não houver nenhuma disponível, um e-mail é enviado ("Transition Not Available For Stage '...'"); caso contrário, `POST /api/posts` aplica a transição.
4. Todos os e-mails de erro/ignorado vão para a equipe de integrações do Skills Workflow, enviados como "7Jobs | Skills Workflow". O agendador notifica apenas em caso de erro, não em caso de sucesso.

Mapeamento de campos realizado dentro de `7Logs-ProjectByNumber-Get`: `numeroPedido` → número do projeto, `codEntidade` → cliente (via `externalId`), `descricao` → nome (sem aspas e sem espaços não separáveis), `dataCriacao` → data de início (a data de término assume, por padrão, +30 dias), `marca` → `commercialClientProduct`, `tipoIntervencao` → `projectNature` (com `Faturação` mapeado para a natureza chamada `Projeto`), `fase` → estado de workflow, `centroCustos` → `Centro_Custo`, `criadoPor`/`atualizadoPor` (e-mails) → usuários, recorrendo ao usuário `internal process` como alternativa.

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- API do 7Log (host lido da chave de configuração `7log-api`):
  - `POST {host}/Token`: OAuth2 password grant.
  - `POST {host}/API/Pedidos/GetJobs`: `{Start, End, tipoData: 1}`, autenticado com bearer.
- API/analytics do próprio Skills Workflow: `POST /api/v3/projects`, `PUT /api/v3/documentUserFieldValues`, `POST /api/v3/posts`, `POST /api/posts`, queries nomeadas `7Logs-ProjectByNumber-Get` e `7Logs-TransitionByProjectAndName-Get`.

#### Configuração {#configuration}

- Chave de configuração **`7log-api`**: guarda o host da API do 7Log. As credenciais nesta exportação estão embutidas no corpo da automação, e não na chave de configuração; veja Questões em Aberto.
- Campo personalizado **`Centro_Custo`** em Project.
- Id do tipo de atribuição `f00eff4d-a086-4d9c-bd9a-ee4df79fd401`: usado para atribuir o responsável pelo projeto.

#### Questões em Aberto {#open-questions}

- A senha da API do 7Log aparece em texto simples no corpo da automação exportada, e não em uma chave de configuração; não é possível determinar pela exportação se isso reflete o sistema em produção ou se é um artefato da exportação.
- O conjunto completo de regras de natureza de projeto e de mapeamento de clientes fica dentro do SQL de `7Logs-ProjectByNumber-Get` e depende de dados nas tabelas do próprio Skills Workflow; não é possível enumerar, apenas pela exportação, quais valores específicos do 7Log são mapeados para quais registros.
