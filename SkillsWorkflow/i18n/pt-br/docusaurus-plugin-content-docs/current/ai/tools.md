---
id: ai-tools
title: Ferramentas
description: "O catálogo de ferramentas que um agente pode receber: o que cada uma permite ler ou alterar, quais gravam na sua conta e como são concedidas por agente."
sidebar_label: Ferramentas
sidebar_position: 5
---

Um agente sozinho só consegue conversar. O que permite a ele consultar algo, criar um job ou mover um documento é uma **ferramenta**. As ferramentas de um agente são tudo o que ele pode fazer: um agente sem `create_job` não consegue criar um job, não importa como você peça.

Esta página é o catálogo. Leia-a para saber do que um agente existente é capaz e para decidir o que conceder a um agente que você está criando em [Adicionar suas próprias skills, agentes e ferramentas](/docs/ai/ai-extend).

## Como as ferramentas são concedidas {#how-tools-are-granted}

Toda definição de agente traz uma allow-list `tools`. Listar nomes de ferramentas restringe o agente a elas; deixar a lista vazia dá a ele todo o catálogo da plataforma abaixo.

`get_current_time` é adicionada a todos os agentes e não precisa de entrada.

Dois outros conjuntos são opt-in e não fazem parte de `tools`:

- **Suas queries de extração de dados**: defina `useAnalyticsTools` e restrinja com `analyticsTools`.
- **Seus próprios servidores MCP**: liste-os em `mcpServers`.

Ambos são abordados em [Adicionar suas próprias skills, agentes e ferramentas](/docs/ai/ai-extend).

## Ferramentas que gravam {#tools-that-write}

Estas alteram dados. Coloque cada uma delas na lista `toolsRequiringApproval` do agente, para que o usuário veja um cartão de aprovação antes de a ferramenta ser executada. Veja [Assistente de IA](/docs/ai/ai-assistant#approve-what-it-does).

`create_job` · `update_job` · `duplicate_document` · `update_document_brief` · `update_document_custom_fields` · `update_team_members` · `execute_workflow_transition` · `create_timesheet_entry`

Todo o resto desta página lê, com exceção das três ferramentas de memória, que gravam apenas no repositório de memória do próprio usuário que faz o pedido.

## Ferramentas da plataforma {#platform-tools}

Estas são executadas no servidor, contra a API do Skills Workflow, como o usuário conectado.

### Encontrar um registro {#finding-a-record}

| Ferramenta | O que o agente pode fazer |
|---|---|
| `resolve_client` | Encontrar um cliente a partir de um nome que o usuário digitou, ordenado por relevância |
| `resolve_project` | Encontrar um projeto a partir de um nome |
| `resolve_department` | Encontrar um departamento, delimitado por projeto, cliente e business object type |
| `resolve_job_type` | Encontrar um job type dentro de um departamento |
| `list_clients` | Listar clientes, opcionalmente filtrados por nome |
| `list_projects` | Listar projetos, filtrados por nome, cliente, produto, contrato ou request |
| `list_departments` | Listar os departamentos que o usuário pode ver, opcionalmente restritos por projeto |
| `list_job_types` | Listar job types, filtrados por departamento, cliente, projeto ou tipo de documento |
| `list_document_types` | Listar tipos de documento |
| `list_assignment_types` | Listar os papéis de equipe que um tipo de documento aceita |
| `get_project_by_id` | Ler os detalhes completos de um projeto |
| `search_users` | Encontrar usuários por nome, e-mail ou nome de usuário |
| `get_current_user` | Ler quem está perguntando |
| `get_current_time` | Ler a data e a hora atuais |

As ferramentas `resolve_*` são o que transforma *"o retainer da Northwind"* em um registro. Quando mais de um candidato corresponde, o assistente pede que você escolha.

### Documentos e jobs {#documents-and-jobs}

| Ferramenta | O que o agente pode fazer |
|---|---|
| `get_job_by_number` | Abrir um job pelo seu número |
| `search_documents` | Pesquisar qualquer tipo de documento: projects, jobs, estimates, contracts, expenses, bills, purchase orders, requests, credit notes, supplier invoices |
| `create_job` | Criar um job ou deliverable a partir de projeto, business object type, departamento, job type, datas e título |
| `update_job` | Editar, em um job existente, o título, a prioridade, o esforço, o valor de negócio, as datas, o job type e os indicadores de planejável, bloqueado e timesheet |
| `duplicate_document` | Copiar um Job, Deliverable, Project, Estimate ou Request, opcionalmente levando sua descrição, equipe e valores de campos personalizados |

`update_job` altera apenas os campos informados. Ela não pode mudar o escopo de um documento: cliente, projeto, departamento e business object type ficam fixos depois que um documento existe.

### Briefs {#briefs}

| Ferramenta | O que o agente pode fazer |
|---|---|
| `get_document_brief` | Ler o brief de um documento |
| `update_document_brief` | Gravar o brief de um documento |
| `get_job_type_brief_template` | Ler o template de briefing configurado em um job type, para que um brief siga a sua estrutura |
| `get_client_brief_instructions` | Ler as instruções de redação de brief do próprio cliente |

Juntas, são elas que produzem um brief estruturado em vez de um parágrafo. O agente lê primeiro o template do job type e as instruções do cliente e depois escreve dentro dessa estrutura.

#### Instruções de brief do cliente {#client-brief-instructions}

`get_client_brief_instructions` é somente leitura. Ela recebe o ID do cliente comercial selecionado, abre a área de arquivos do próprio cliente e segue este caminho:

```text
Client root folder → ai-instructions folder → brief-instructions.md
```

Ela devolve ao agente o conteúdo em Markdown desse arquivo. A ferramenta não pesquisa o restante dos arquivos do cliente, os anexos do chat nem a pasta `$ai-agents/skills` do tenant.

A pasta e o arquivo precisam existir na área de arquivos do cliente, e o arquivo precisa conter texto. Se um deles estiver ausente, vazio ou não puder ser lido, a ferramenta não tem instruções do cliente para devolver. O agente pode então usar sua orientação geral de briefing, mas não consegue validar segundo regras específicas do cliente.

Veja [Validador de Briefs](/docs/ai/agents/brief-validator) para a configuração, um exemplo de arquivo de instruções e o resultado de validação esperado.

### Campos personalizados {#custom-fields}

| Ferramenta | O que o agente pode fazer |
|---|---|
| `get_document_custom_fields` | Listar os campos personalizados de um documento com seus rótulos e valores atuais |
| `update_document_custom_fields` | Definir um ou mais valores de campos personalizados |

### Equipes {#teams}

| Ferramenta | O que o agente pode fazer |
|---|---|
| `get_document_team` | Ler quem está na equipe de um documento |
| `update_team_members` | Adicionar e remover membros da equipe |

Uma única chamada de `update_team_members` leva todas as alterações que o usuário pediu, em quantos papéis ele tiver indicado, e chega ao feed do documento como uma única entrada.

### Workflow {#workflow}

| Ferramenta | O que o agente pode fazer |
|---|---|
| `list_workflow_transitions` | Listar as transições disponíveis em um documento neste momento |
| `execute_workflow_transition` | Mover um documento para outra etapa |

Não há transição padrão. O agente lista o que está disponível, você escolhe e então ele pede aprovação.

### Tempo {#time}

| Ferramenta | O que o agente pode fazer |
|---|---|
| `create_timesheet_entry` | Registrar tempo. Sem um usuário, registra para a pessoa que está pedindo |

### Seus dados {#your-data}

| Ferramenta | O que o agente pode fazer |
|---|---|
| `execute_named_query` | Executar uma das suas named queries de extração de dados e devolver linhas |
| `analytics_{query}` | Uma ferramenta para cada named query que o seu tenant publica, concedida por meio de `useAnalyticsTools` |

São elas que respondem a *"como este cliente está indo neste mês"* sem um dashboard. Toda query é filtrada, ordenada e paginada em SQL antes de uma linha ser devolvida, é somente leitura e fica limitada às permissões do usuário que pergunta: um usuário a quem um relatório é recusado na plataforma também o tem recusado aqui.

As duas ferramentas recebem os parâmetros próprios da query mais um `queryBuilder`, e é nele que acontecem a filtragem, a ordenação, a paginação e a seleção de colunas: `filters`, `orderBy`, `fields`, `skip` e `take`. Não há agregação. Um total ou uma distribuição vem de uma query escrita dessa forma, não de um pedido do agente.

Toda chamada é limitada. Um agente que não informa uma contagem de linhas recebe 50 linhas, e 500 é o teto de qualquer contagem que ele pedir. O limite de linhas do próprio autor da query reduz os dois. O painel renderiza o que volta como uma lista, um gráfico ou ambos. Veja [Assistente de IA](/docs/ai/ai-assistant#read-an-answer-from-your-data).

O catálogo de queries é por tenant. Veja [Data Extraction API](/docs/build-and-extend/api/data-extraction-api) para saber quais queries existem e o que cada uma traz.

### Memória {#memory}

| Ferramenta | O que o agente pode fazer |
|---|---|
| `save_memory` | Lembrar uma preferência, um fato ou um registro que o usuário indicou |
| `update_memory` | Corrigir algo lembrado anteriormente |
| `delete_memory` | Esquecer algo |

Estas gravam no repositório do próprio usuário que pede e em nenhum outro lugar. Se elas gravam ou não é decisão do usuário: com **Memory on** desligado, um salvamento é recusado e o agente é informado disso. Com **Ask before saving**, o agente precisa primeiro obter a concordância do usuário na conversa. Esquecer sempre funciona.

Todo agente respeita as memórias de um usuário, tenha ou não recebido essas ferramentas, porque lê-las não é uma ferramenta. Os usuários gerenciam o repositório em **Manage Memories**; veja [Memórias de IA](/docs/ai/ai-memories).

### Interface de chat {#chat-interface}

| Ferramenta | O que o agente pode fazer |
|---|---|
| `gen-ui.emit_custom_event` | Enviar um cartão ou um payload personalizado para o chat |
| `gen-ui.emit_custom_prompt` | Oferecer um prompt de continuação que o usuário pode tocar |

Nenhuma delas altera dados.

## Ferramentas do navegador {#browser-tools}

Estas são executadas no navegador do usuário, e não no servidor, porque precisam da tela que o usuário está vendo. São concedidas por agente e não podem ser listadas em `tools`.

| Ferramenta | O que o agente pode fazer |
|---|---|
| `OpenDocument` | Abrir um documento em um popup de pré-visualização ou navegar até ele |
| `AttachFileToDocument` | Anexar ao brief de um documento um arquivo que o usuário soltou no chat |
| `PostFileToFeed` | Publicar no feed de um documento, com um arquivo |
| `SDK_List` | Listar os métodos do SDK disponíveis para ele |
| `SDK_Invoke` | Chamar um deles |
| `Workspace_Get`, `Workspace_List` | Ler uma definição de workspace |
| `Workspace_Validate`, `Workspace_Apply` | Verificar uma alteração de workspace e depois aplicá-la |
| `CustomTable_List`, `CustomTable_Get`, `CustomTable_Validate` | Ler e verificar definições de custom tables |
| `Integration_Get`, `Integration_List`, `Integration_Validate` | Ler e verificar integration workflows |
| `GetBriefingTemplates`, `GetBriefingTemplateContent`, `ResolveJobTypeBriefingTemplate` | Ler templates de briefing a partir do editor |
| `GetTransitionRequirements` | Ler o que uma transição exige antes de executá-la: um comentário, um motivo, horas, um arquivo, campos de usuário |
| `GetJobByNumber`, `SearchDocuments` | Consultar um job ou pesquisar documentos a partir da tela em que o usuário está |
| `SearchWorkflowStageTransitions` | Listar as transições disponíveis em um documento neste momento |
| `ExecuteWorkflowTransition` | Mover um documento para outra etapa. Grava |
| `GetDocumentBrief`, `UpdateDocumentBrief` | Ler e gravar um brief de dentro do editor. `UpdateDocumentBrief` grava |

## O que as ferramentas não podem fazer {#what-tools-cannot-do}

- **Elas nunca excedem as suas permissões.** Toda chamada leva a identidade do usuário conectado. Um agente ao qual se pede um relatório que o usuário não tem permissão para ver é recusado, exatamente como o usuário seria.
- **Elas nunca agem como outra pessoa.** O usuário em nome de quem uma ferramenta age vem da sessão, nunca de algo que o agente decide.
- **A extração de dados é somente leitura.** Nenhuma named query grava.

## Artigos relacionados {#related-articles}

- [Agentes](/docs/ai/agents)
- [Assistente de IA](/docs/ai/ai-assistant)
- [Memórias de IA](/docs/ai/ai-memories)
- [Adicionar suas próprias skills, agentes e ferramentas](/docs/ai/ai-extend)
- [Data Extraction API](/docs/build-and-extend/api/data-extraction-api)
