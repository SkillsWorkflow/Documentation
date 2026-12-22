---
id: active-collab
title: 'Active Collab'
description: "O ActiveCollab é o gestor de tarefas do dia a dia em que algumas equipas vivem: um quadro de tarefas, listas, comentários e anexos."
sidebar_label: Active Collab
---

### Descrição {#description}

O ActiveCollab é o gestor de tarefas do dia a dia em que algumas equipas vivem: um quadro de tarefas, listas, comentários e anexos. O Skills Workflow é onde essas tarefas têm de existir como jobs, para poderem ser custeadas, alocadas, reportadas e faturadas. Esta integração espelha continuamente um no outro.

O valor está em nenhuma das equipas ter de mudar a forma como trabalha. Quem executa mantém o seu quadro no ActiveCollab; a agência mantém no Skills Workflow uma imagem completa e atual do trabalho, incluindo a conversa à volta dele e não apenas o título da tarefa. Cada comentário e cada anexo adicionados no quadro chegam ao job, pelo que o registo do job conta realmente a história toda, em vez de ser uma casca vazia que obriga a ir a outro lado para a perceber.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita através da API web do ActiveCollab, usando um endereço e um token configurados pela agência. Não são necessários ficheiros nem nenhuma aplicação instalada localmente.

A integração é **orientada a eventos**. O ActiveCollab chama o Skills Workflow sempre que acontece algo numa tarefa, e o Skills Workflow reage de imediato: não há execução agendada nem espera. Como volta a ler a tarefa completa no ActiveCollab em vez de confiar na notificação, um evento que chegue atrasado ou fora de ordem deixa na mesma o job correto.

As tarefas existentes de um projeto inteiro também podem ser **importadas em bloco** a pedido, em vez de se esperar que cada uma mude individualmente. É assim que um projeto já em curso no ActiveCollab é trazido para o Skills Workflow.

A troca é **unidirecional**: o ActiveCollab é a fonte de verdade da tarefa, e o Skills Workflow segue-o.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

**Tarefas → Jobs**

| O que acontece no ActiveCollab | Resultado no Skills Workflow |
| --- | --- |
| É criada uma tarefa | É criado um job, com o seu briefing, a sua etapa inicial, as suas tags e a pessoa que o pediu |
| Uma tarefa muda de nome, de tags ou de pessoa atribuída | O job correspondente é atualizado, e as tags que já não estão na tarefa são removidas do job |
| Uma tarefa passa para outra lista de tarefas | O job passa para a etapa de workflow correspondente |
| É adicionado um comentário a uma tarefa | O comentário aparece no job |
| É anexado um ficheiro a uma tarefa | O anexo fica registado no job |

Quando um job é criado, a integração também traz os comentários que a tarefa já tinha, para que o job não comece sem o seu histórico.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **Uma conta ActiveCollab com acesso à API**, mais o endereço e o token com que o Skills Workflow se autentica.
- **Webhooks configurados no ActiveCollab** a apontar para o Skills Workflow, para eventos de tarefas, comentários e anexos.
- **Um projeto no Skills Workflow** correspondente a cada projeto do ActiveCollab que deva ser espelhado, com o respetivo identificador do ActiveCollab.
- **Acordo sobre que lista de tarefas corresponde a que etapa de workflow**, e sobre o departamento e o tipo de atribuição com que os novos jobs devem ser criados.

---

### Bom Saber {#good-to-know}

- **Os jobs e as tarefas são associados pelo identificador da tarefa do ActiveCollab**, guardado no job. Não deve ser editado manualmente.
- **Uma atualização só é aplicada se o job já existir.** Se uma tarefa nunca chegou a ser importada, as alterações posteriores não têm nada para atualizar. Este é o motivo habitual para uma alteração não aparecer, e resolve-se executando a importação em bloco desse projeto.
- **As listas de tarefas têm de corresponder a etapas reais.** Uma tarefa movida para uma lista sem etapa correspondente no Skills Workflow deixa o job onde está.
- A integração é unidirecional: mover um job ou editar o seu briefing no Skills Workflow não altera a tarefa no ActiveCollab.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| ActiveCollab-ProcessWebHook | Automação | 2 | Ativa | Endpoint de entrada único: encaminha cada evento de webhook do ActiveCollab para a automação correspondente abaixo |
| ActiveCollab-CreateTask | Automação | 3 | Ativa | Cria um job a partir de uma nova tarefa do ActiveCollab |
| ActiveCollab-UpdateTask | Automação | 2 | Ativa | Atualiza os campos/tags de um job a partir de uma tarefa atualizada do ActiveCollab |
| ActiveCollab-TaskListChanged | Automação | 2 | Ativa | Move a etapa de um job quando a sua tarefa muda de lista de tarefas |
| ActiveCollab-CommentCreated | Automação | 2 | Ativa | Adiciona um comentário a um job a partir de um comentário de tarefa do ActiveCollab |
| ActiveCollab-AttachmentCreated | Automação | 2 | Ativa | Regista um comentário no job quando é anexado um ficheiro no ActiveCollab |
| ActiveCollab-ImportProjectTasks | Automação | 3 | Ativa | Importação em bloco, a pedido, das tarefas de um projeto inteiro do ActiveCollab |
| ActiveCollab-GetJobByExternalId | Query | 2 | Ativa | Procura o job correspondente a um id de tarefa do ActiveCollab |
| ActiveCollab-GetProjectByExternalId | Query | 1 | Ativa | Procura o projeto do Skills Workflow correspondente a um id de projeto do ActiveCollab |
| ActiveCollab-GetStageByName | Query | 2 | Ativa | Resolve uma etapa de workflow pelo nome, para mudanças de lista de tarefas |
| ActiveCollab-GetTransitionByName | Query | 2 | Ativa | Resolve uma transição de workflow pelo nome, para a criação de jobs |
| ActiveCollab-GetUserByEmail | Query | 2 | Ativa | Procura um utilizador do Skills Workflow por e-mail; não é chamada por nenhuma automação nesta exportação |

Origem: `[Active Collab] [Integrations] Process WebHook v2 (Automation) {Active}.json`, `[Active Collab] [Integrations] Create Task v3 (Automation) {Active}.json`, `[Active Collab] [Integrations] Update Task v2 (Automation) {Active}.json`, `[Active Collab] [Integrations] Task List Changed v2 (Automation) {Active}.json`, `[Active Collab] [Integrations] Comment Created v2 (Automation) {Active}.json`, `[Active Collab] [Integrations] Attachment Created v2 (Automation) {Active}.json`, `[Active Collab] [Integrations] Import Project Tasks v3 (Automation) {Active}.json`, e as queries nomeadas acima.

#### Como Funciona {#how-it-works}

1. O ActiveCollab chama um único endpoint de webhook do Skills Workflow para todos os eventos; a `ActiveCollab-ProcessWebHook` lê `Body.type` e coloca em fila a automação correspondente como trabalho em segundo plano (confirmado pela correspondência dos ids das automações): `TaskCreated` → `ActiveCollab-CreateTask` (`5ce6bf8d-...`), `TaskUpdated` → `ActiveCollab-UpdateTask` (`0e7691b1-...`), `TaskListChanged`/`TaskListChangedFromReorder` → `ActiveCollab-TaskListChanged` (`ddd8e1a9-...`), `CommentCreated` → `ActiveCollab-CommentCreated` (`e344d852-...`), `AttachmentCreated` → `ActiveCollab-AttachmentCreated` (`109f79d5-...`). Qualquer outro tipo termina sem nenhuma ação.
2. **Criação**: a `ActiveCollab-CreateTask` obtém a tarefa completa do ActiveCollab (`GET {host}/api/v1/projects/{id}/tasks/{id}`), resolve o projeto do Skills Workflow (`ActiveCollab-GetProjectByExternalId`), o utilizador criador por e-mail, o departamento e o tipo de atribuição, e depois cria o job (`POST /api/jobs`), define os campos personalizados, publica o briefing (`POST /api/documentBriefs`), aplica a transição inicial (`ActiveCollab-GetTransitionByName`, `POST /api/posts`), traz os comentários existentes do ActiveCollab e coloca as tags no job.
3. **Atualização**: a `ActiveCollab-UpdateTask` volta a obter a tarefa, encontra o job pelo id externo, atualiza o briefing, altera o job (`PATCH /api/jobs/{id}`) e reconcilia as tags (adicionando as novas, eliminando as que já não existem).
4. **Mudança de etapa**: a `ActiveCollab-TaskListChanged` obtém do ActiveCollab o nome da nova lista de tarefas, resolve-o para uma etapa do Skills Workflow (`ActiveCollab-GetStageByName`), encontra o job (`ActiveCollab-GetJobByExternalId`) e define diretamente o seu estado de workflow (`PUT /api/jobs/{id}/workflowstate`).
5. **Comentários/anexos**: a `ActiveCollab-CommentCreated` e a `ActiveCollab-AttachmentCreated` publicam o comentário/anexo no job correspondente (`POST /api/v3/posts`).
6. **Importação em bloco**: a `ActiveCollab-ImportProjectTasks`, executada a pedido para um projeto, obtém todas as tarefas desse projeto do ActiveCollab e compara cada uma com os valores do campo personalizado `ActiveCollabId` já existentes no Skills Workflow, para importar apenas o que ainda lá não está.

#### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- API do ActiveCollab (`{host}` de uma chave de configuração `Config`): `GET /api/v1/projects/{id}/tasks/{id}`, `GET /api/v1/projects/{id}/tasks`, `GET /api/v1/projects/{id}/task-lists/{id}`, `GET /api/v1/users/{id}`, `GET /api/v1/comments/task/{id}`, `POST /api/v1/projects/{id}/tasks/{id}/subtasks`.
- Entrada: o ActiveCollab chama o endpoint da `ActiveCollab-ProcessWebHook` para todos os eventos de tarefa/comentário/anexo.
- API/analytics do próprio Skills Workflow: as queries nomeadas acima; `POST /api/jobs`, `PATCH /api/jobs/{id}`, `PUT /api/jobs/{id}/workflowstate`, `POST /api/documentBriefs`, `POST /api/posts`, `POST /api/v3/document/{id}/tags`, `PUT /api/v3/documentUserFieldValues`.

#### Configuração {#configuration}

- Uma chave de configuração `Config`: guarda o host/token do ActiveCollab. Os valores não fazem parte da exportação.
- Campo personalizado **`ActiveCollabId`** em Deliverable: liga um job ao id da sua tarefa do ActiveCollab, usado nas pesquisas e para detetar tarefas já importadas.
- `Parameters.departmentName` e `Parameters.assignmentType`: usados para resolver que departamento/tipo de atribuição recebem os novos jobs; os seus valores não fazem parte da exportação.

#### Questões em Aberto {#open-questions}

- A `ActiveCollab-GetUserByEmail` não é chamada por nenhuma automação exportada. Os outros fluxos chamam diretamente `GET /api/users/email?email=`, pelo que não é possível determinar se esta query é usada noutro local.
- A forma como o ActiveCollab está configurado para enviar os seus webhooks para a `ActiveCollab-ProcessWebHook` (que eventos, que projetos) não faz parte desta exportação.
