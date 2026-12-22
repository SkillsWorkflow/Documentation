---
id:  system-roles-profiles
title: Roles e Perfis do Sistema
description: "Como o acesso é controlado no Skills Workflow: o que uma Role concede e como os Perfis agrupam roles para um usuário."
sidebar_label: Roles e Perfis
sidebar_position: 1
---

## Os acessos dos usuários são definidos por Roles {#user-accesses-are-defined-by-roles}

- Praticamente tudo no Skills Workflow pode ser controlado por roles específicas.
- Isso significa que você pode chegar ao ponto de especificar, para cada usuário, o que ele pode ou não pode ver ou alterar.
- Tudo o que você precisa fazer é conceder ou negar uma role a ele

## Categorias de roles {#categories-of-roles}
Existem 7 categorias de roles, que definem o que você pode ou não pode fazer com um determinado módulo ou documento.

| Categoria de Role |      Ação     |
| ------------- |   -----------   |
| `Read`    | Concede direitos somente de leitura, ou seja, você pode ver, mas não pode alterar |
| `Write` | Permite editar ou modificar
| `Create` | Permite criar
| `Save` | Inclui Read, Write e Create
| `Navigate` | Permite navegar para um determinado módulo
| `All` | Concede acesso a todos os documentos/dados de um determinado módulo
| `Approve` | Concede acesso para fazer aprovações em um módulo especificado

:::info
Esses sufixos, junto com o nome do documento ou do módulo, constituem a própria role.
Ex.: a role TimesheetNavigate permite navegar para o módulo Timesheet.
:::
## Documentos do Sistema {#system-documents}

- Client - Acesso ao cliente
- Chat - Acesso ao chat
- Crm - Acesso à Lista de Clientes
- Contracts - Acesso a Fees
- Deliverable - Acesso a Jobs
- Estimate - Acesso a Orçamentos
- Expense - Acesso a Despesas
- Project - Acesso a Projetos
- Ratecard - Acesso a Ratecards
- Report - Acesso a Relatórios
- Files - Acesso aos arquivos enviados nos documentos
- Gantt - Acesso ao gráfico de Gantt
- Assignment - Acesso às Atribuições de Equipe
- Timesheet - Acesso a Timesheets
- Vacation - Acesso a Ausências

## Documentos de Manutenção {#maintenance-documents}

- AccountGroup
- Account Management
- Costs
- Billing Product
- Billing Client
- Custom Views

## Criando Perfis {#creating-profiles}

:::info 
Você pode agrupar um conjunto de roles no que chamamos de Perfil.
:::

- Em vez de conceder roles avulsas aos usuários, você atribui a eles Perfis predefinidos.
- Os Perfis tornam os acessos dos usuários muito mais fáceis de manter e controlar.
- Os Perfis também são totalmente personalizáveis quanto às roles que contêm e também quanto ao nome.

Um exemplo típico é o Perfil Account, composto pelas roles: DeliverableSave, ChatSave, EstimateRead, ProjectSave, VacationSave, TimesheetSave, TimesheetApprove, GanttSave.
## Perfis Padrão {#standard-profiles}

Temos uma lista padrão de Perfis que vêm por padrão no Skills Workflow.

| Perfil       |      Direitos Padrão     |
| ------------- |   -----------            |
| `Requester Profile` | Atribuído a quem vai criar Jobs e Projetos. Normalmente todos os Accounts. |
| `Responsible Profile` | Atribuído a supervisores que não vão criar Projetos nem Jobs, mas vão adicionar suas contribuições. Ex.: Chefes de Departamento. |
| `Executor Profile` | Atribuído a quem de fato executa, como criativos, redatores, produtores, etc. |
| `Finance Profile` | Atribuído a usuários do financeiro, que normalmente têm visibilidade total sobre tudo. |
| `HR Profile` | Atribuído a qualquer pessoa de Recursos Humanos que fará a manutenção das ausências dos usuários. |
| `MaintenanceAccessProfile` | Atribuído ao pessoal de TI que será administrador do sistema. |
| `MaintenanceReadProfile` | Atribuído ao pessoal de TI que será administrador do sistema. |


## Controle de Acesso a Documentos - Considerações Gerais {#document-access-control---general-considerations}
As roles específicas de documento são sempre validadas antes das regras de controle de acesso. Por exemplo, em uma operação de leitura de Projeto, se o Usuário não tiver a role ProjectRead (nome do documento ou do módulo com o sufixo da operação a verificar), ele não tem acesso de leitura a nenhum Projeto e as regras não se aplicam. Cada operação de documento é validada por um tipo específico de role:

| Operação de Documento | Tipo de Role |
| ------------- |   -----------         |
| Operações de Leitura | Roles Read |
| Operações de Criação | Roles Create  |
| Operações de Escrita | Roles Write |
| Operações de Exclusão | Roles Write |
| Operações de Listagem | Roles Navigate |

:::info
O Acesso a Documentos pode ter dois conjuntos de regras. As regras padrão definem o conjunto inicial sobre o qual as regras de Acesso da Equipe serão aplicadas
:::
## Regras das Roles All Access {#all-access-roles-rules}

Um Documento só é acessível se o Usuário tiver acesso, pelo menos, à Empresa do Documento. Um Documento em Rascunho é acessível apenas ao Usuário que o criou.

Se o usuário não tiver a Role All Access, terá acesso apenas aos documentos aos quais o Usuário está atribuído no momento e em que o tipo de atribuição permite acesso de leitura ou escrita na Etapa do documento;
Se o usuário tiver a Role All Access: terá acesso a todos os documentos, respeitando a hierarquia do documento. 

### Exemplos de Hierarquia das Roles AllAccess de Documentos {#allaccess-document-roles-hierarchy-examples}

| Cenário      | Resultado |
| ------------- |   -----------         |
| 1 - Se o Usuário não tiver a Role `AllProjectsAccess` | Tem acesso apenas aos Projetos aos quais o Usuário está atribuído no momento e em que o tipo de atribuição permite acesso de leitura ou escrita na Etapa do Projeto |
| 2 - Se o Usuário tiver a Role `AllProjectsAccess`, mas não a Role AllClientsAccess | Tem acesso a todos os Projetos dos Clientes Comerciais aos quais o Usuário tem acesso, mais todos os Projetos da regra 1 |
| 3 - Se o Usuário tiver a Role `AllProjectsAccess` e a Role AllClientsAccess | Tem acesso a todos os Projetos |
| 4 - Se o Usuário não tiver a Role `AllJobsAccess` | Tem acesso apenas aos Jobs aos quais o Usuário está atribuído no momento e em que o tipo de atribuição permite acesso de leitura ou escrita na Etapa do Job;
| 5 - Se o Usuário tiver a Role `AllJobsAccess`, mas não a Role AllProjectsAccess | Tem acesso a todos os Jobs dos Projetos aos quais o Usuário está atribuído no momento e em que o tipo de atribuição permite acesso de leitura ou escrita na Etapa do Projeto, mais todos os Jobs da regra 1 |
| 6 - Se o Usuário tiver a Role `AllJobsAccess` e a Role AllProjectsAccess, mas não a Role AllClientsAccess | Tem acesso a todos os Jobs de todos os Projetos dos Clientes Comerciais aos quais o Usuário tem acesso, mais todos os Jobs da regra 2, mais todos os Jobs da regra 1 |
| 7 – Se o Usuário tiver a Role `AllJobsAccess`, a Role AllProjectsAccess e a Role AllClientsAccess |  Tem acesso a todos os Jobs

### Exemplos de All Access sem hierarquia {#no-hierarchy-all-access-examples}

- Price Tables
- Supplier Notes
- Client Credit Notes
- Supplier Invoices
- Rate Cards
- Purchase Orders
- Bills

| Cenário       |          Resultado |
| ----------------    |       -----------         |
| 8 - Se o Usuário não tiver a Role `AllSupplierNotesAccess` | Tem acesso apenas às Supplier Notes às quais o Usuário está atribuído no momento e em que o tipo de atribuição permite acesso de leitura ou escrita na Etapa da Supplier Note |
| 9 – Se o Usuário tiver a Role `AllSupplierNotesAccess` | Tem acesso a todas as Supplier Notes dentro da Empresa do Usuário, pois este documento não tem hierarquia |
