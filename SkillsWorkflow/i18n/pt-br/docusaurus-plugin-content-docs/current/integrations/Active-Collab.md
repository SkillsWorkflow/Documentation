---
id: active-collab
title: 'Active Collab'
description: "O ActiveCollab é o gerenciador de tarefas do dia a dia de algumas equipes: um quadro de tarefas, listas, comentários e anexos."
sidebar_label: Active Collab
---

### Descrição {#description}

O ActiveCollab é o gerenciador de tarefas do dia a dia em que algumas equipes vivem: um quadro de tarefas, listas, comentários e anexos. O Skills Workflow é onde essas tarefas precisam existir como jobs, para que possam ser custeadas, alocadas, reportadas e faturadas. Esta integração espelha um no outro continuamente.

O valor está em nenhuma das equipes precisar mudar a forma como trabalha. Quem executa mantém o seu quadro no ActiveCollab; a agência mantém uma visão completa e atual do trabalho no Skills Workflow, incluindo a conversa em torno dele, e não apenas o título da tarefa. Todo comentário e todo anexo adicionado no quadro chega ao job, de modo que o registro do job é de fato a história completa, e não uma casca vazia que obriga alguém a ir a outro lugar para entender.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita pela API web do ActiveCollab, usando um endereço e um token configurados pela agência. Não são necessários arquivos nem nenhum aplicativo instalado localmente.

A integração é **orientada a eventos**. O ActiveCollab chama o Skills Workflow sempre que algo acontece em uma tarefa, e o Skills Workflow reage imediatamente: não há execução agendada nem espera. Como ela lê a tarefa completa de volta do ActiveCollab em vez de confiar na notificação, um evento que chegue atrasado ou fora de ordem ainda deixa o job correto.

As tarefas existentes de um projeto inteiro também podem ser **importadas em massa** sob demanda, em vez de esperar que cada uma mude individualmente. É assim que um projeto já em andamento no ActiveCollab é trazido para o Skills Workflow.

A troca é **unidirecional**: o ActiveCollab é a fonte da verdade da tarefa, e o Skills Workflow a acompanha.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

**Tarefas → Jobs**

| O que acontece no ActiveCollab | Resultado no Skills Workflow |
| --- | --- |
| Uma tarefa é criada | Um job é criado, com o seu brief, a sua etapa inicial, as suas tags e a pessoa que a abriu |
| Uma tarefa é renomeada, tem as tags alteradas ou é reatribuída | O job correspondente é atualizado, e as tags que não estão mais na tarefa são removidas do job |
| Uma tarefa passa para outra lista de tarefas | O job passa para a etapa de workflow correspondente |
| Um comentário é adicionado a uma tarefa | O comentário aparece no job |
| Um arquivo é anexado a uma tarefa | O anexo é registrado no job |

Quando um job é criado, a integração também traz os comentários que a tarefa já tinha, de modo que o job não começa sem o seu histórico.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Uma conta ActiveCollab com acesso à API**, mais o endereço e o token para o Skills Workflow se autenticar.
- **Webhooks configurados no ActiveCollab** apontando para o Skills Workflow, para eventos de tarefa, comentário e anexo.
- **Um projeto no Skills Workflow** correspondente a cada projeto do ActiveCollab que deva ser espelhado, com o seu identificador do ActiveCollab.
- **Acordo sobre qual lista de tarefas corresponde a qual etapa de workflow**, e em qual departamento e com qual tipo de atribuição os novos jobs devem ser criados.

---

### Bom Saber {#good-to-know}

- **Os jobs e as tarefas são associados pelo identificador da tarefa do ActiveCollab**, armazenado no job. Ele não deve ser editado manualmente.
- **Uma atualização só é aplicada se o job já existir.** Se uma tarefa nunca foi importada, as alterações posteriores a ela não têm o que atualizar. Este é o motivo habitual para uma alteração não aparecer, e ele é resolvido executando a importação em massa desse projeto.
- **As listas de tarefas precisam corresponder a etapas reais.** Uma tarefa movida para uma lista sem etapa correspondente no Skills Workflow deixa o job onde está.
- A integração é unidirecional: mover um job ou editar o seu brief no Skills Workflow não altera a tarefa no ActiveCollab.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| ActiveCollab-ProcessWebHook | Automação | 2 | Ativa | Endpoint de entrada único: encaminha cada evento de webhook do ActiveCollab para a automação correspondente abaixo |
| ActiveCollab-CreateTask | Automação | 3 | Ativa | Cria um job a partir de uma nova tarefa do ActiveCollab |
| ActiveCollab-UpdateTask | Automação | 2 | Ativa | Atualiza os campos/tags de um job a partir de uma tarefa atualizada do ActiveCollab |
| ActiveCollab-TaskListChanged | Automação | 2 | Ativa | Move a etapa de um job quando a sua tarefa muda de lista de tarefas |
| ActiveCollab-CommentCreated | Automação | 2 | Ativa | Adiciona um comentário a um job a partir de um comentário de tarefa do ActiveCollab |
| ActiveCollab-AttachmentCreated | Automação | 2 | Ativa | Registra um comentário no job quando um arquivo é anexado no ActiveCollab |
| ActiveCollab-ImportProjectTasks | Automação | 3 | Ativa | Importação em massa, sob demanda, das tarefas de um projeto inteiro do ActiveCollab |
| ActiveCollab-GetJobByExternalId | Query | 2 | Ativa | Procura o job correspondente a um id de tarefa do ActiveCollab |
| ActiveCollab-GetProjectByExternalId | Query | 1 | Ativa | Procura o projeto do Skills Workflow correspondente a um id de projeto do ActiveCollab |
| ActiveCollab-GetStageByName | Query | 2 | Ativa | Resolve uma etapa de workflow pelo nome, para mudanças de lista de tarefas |
| ActiveCollab-GetTransitionByName | Query | 2 | Ativa | Resolve uma transição de workflow pelo nome, para a criação de jobs |
| ActiveCollab-GetUserByEmail | Query | 2 | Ativa | Procura um usuário do Skills Workflow pelo e-mail; não é chamada por nenhuma automação desta exportação |

Origem: `[Active Collab] [Integrations] Process WebHook v2 (Automation) {Active}.json`, `[Active Collab] [Integrations] Create Task v3 (Automation) {Active}.json`, `[Active Collab] [Integrations] Update Task v2 (Automation) {Active}.json`, `[Active Collab] [Integrations] Task List Changed v2 (Automation) {Active}.json`, `[Active Collab] [Integrations] Comment Created v2 (Automation) {Active}.json`, `[Active Collab] [Integrations] Attachment Created v2 (Automation) {Active}.json`, `[Active Collab] [Integrations] Import Project Tasks v3 (Automation) {Active}.json`, e as queries nomeadas acima.

#### Como Funciona {#how-it-works}

1. O ActiveCollab chama um único endpoint de webhook do Skills Workflow para cada evento; `ActiveCollab-ProcessWebHook` lê `Body.type` e enfileira a automação correspondente como trabalho em segundo plano (confirmado pela correspondência dos ids de automação): `TaskCreated` → `ActiveCollab-CreateTask` (`5ce6bf8d-...`), `TaskUpdated` → `ActiveCollab-UpdateTask` (`0e7691b1-...`), `TaskListChanged`/`TaskListChangedFromReorder` → `ActiveCollab-TaskListChanged` (`ddd8e1a9-...`), `CommentCreated` → `ActiveCollab-CommentCreated` (`e344d852-...`), `AttachmentCreated` → `ActiveCollab-AttachmentCreated` (`109f79d5-...`). Qualquer outro tipo sai sem nenhuma ação.
2. **Criação**: `ActiveCollab-CreateTask` busca a tarefa completa no ActiveCollab (`GET {host}/api/v1/projects/{id}/tasks/{id}`), resolve o projeto do Skills Workflow (`ActiveCollab-GetProjectByExternalId`), o usuário criador pelo e-mail, o departamento e o tipo de atribuição, depois cria o job (`POST /api/jobs`), define os campos personalizados, publica o brief (`POST /api/documentBriefs`), aplica a transição inicial (`ActiveCollab-GetTransitionByName`, `POST /api/posts`), traz os comentários existentes do ActiveCollab e adiciona as tags ao job.
3. **Atualização**: `ActiveCollab-UpdateTask` busca a tarefa novamente, encontra o job pelo id externo, atualiza o brief, aplica um patch no job (`PATCH /api/jobs/{id}`) e reconcilia as tags (adicionando as novas, excluindo as que não estão mais presentes).
4. **Mudança de etapa**: `ActiveCollab-TaskListChanged` busca no ActiveCollab o nome da nova lista de tarefas, resolve-o para uma etapa do Skills Workflow (`ActiveCollab-GetStageByName`), encontra o job (`ActiveCollab-GetJobByExternalId`) e define o seu estado de workflow diretamente (`PUT /api/jobs/{id}/workflowstate`).
5. **Comentários/anexos**: `ActiveCollab-CommentCreated` e `ActiveCollab-AttachmentCreated` publicam o comentário/anexo no job correspondente (`POST /api/v3/posts`).
6. **Importação em massa**: `ActiveCollab-ImportProjectTasks`, executada sob demanda para um projeto, busca todas as tarefas desse projeto no ActiveCollab e compara cada uma com os valores do campo personalizado `ActiveCollabId` já existentes no Skills Workflow, para importar apenas o que ainda não está lá.

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- API do ActiveCollab (`{host}` de uma chave de configuração `Config`): `GET /api/v1/projects/{id}/tasks/{id}`, `GET /api/v1/projects/{id}/tasks`, `GET /api/v1/projects/{id}/task-lists/{id}`, `GET /api/v1/users/{id}`, `GET /api/v1/comments/task/{id}`, `POST /api/v1/projects/{id}/tasks/{id}/subtasks`.
- Entrada: o ActiveCollab chama o endpoint de `ActiveCollab-ProcessWebHook` para cada evento de tarefa/comentário/anexo.
- API/analytics do próprio Skills Workflow: as queries nomeadas acima; `POST /api/jobs`, `PATCH /api/jobs/{id}`, `PUT /api/jobs/{id}/workflowstate`, `POST /api/documentBriefs`, `POST /api/posts`, `POST /api/v3/document/{id}/tags`, `PUT /api/v3/documentUserFieldValues`.

#### Configuração {#configuration}

- Uma chave de configuração `Config`: guarda o host/token do ActiveCollab. Os valores não fazem parte da exportação.
- Campo personalizado **`ActiveCollabId`** em Deliverable: liga um job ao id da sua tarefa do ActiveCollab, usado nas buscas e para detectar tarefas já importadas.
- `Parameters.departmentName` e `Parameters.assignmentType`: usados para resolver qual departamento/tipo de atribuição os novos jobs recebem; os seus valores não fazem parte da exportação.

#### Questões em Aberto {#open-questions}

- `ActiveCollab-GetUserByEmail` não é chamada por nenhuma automação exportada; os outros fluxos chamam `GET /api/users/email?email=` diretamente, de modo que não é possível determinar se esta query é usada em outro lugar.
- A forma como o ActiveCollab está configurado para enviar os seus webhooks para `ActiveCollab-ProcessWebHook` (quais eventos, quais projetos) não faz parte desta exportação.
