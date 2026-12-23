---
id:  system-roles-profiles
title: Roles e Perfis do Sistema
description: "Como o acesso é controlado no Skills Workflow: o que um Role concede e como os Perfis agrupam roles para um utilizador."
sidebar_label: Roles e Perfis
sidebar_position: 1
---

## Os acessos dos utilizadores são definidos por Roles {#user-accesses-are-defined-by-roles}

- Praticamente tudo no Skills Workflow pode ser controlado por roles específicos.
- Isto significa que pode ir ao ponto de especificar, para cada utilizador, o que ele pode ou não pode ver ou alterar.
- Só precisa de lhe conceder ou negar um role

## Categorias de roles {#categories-of-roles}
Existem 7 categorias de roles, que definem o que pode ou não pode fazer com um determinado módulo ou documento.

| Categoria de Role |      Ação     |
| ------------- |   -----------   |
| `Read`    | Dá-lhe direitos apenas de leitura, ou seja, pode ver mas não pode alterar |
| `Write` | Permite-lhe editar ou modificar
| `Create` | Permite-lhe criar
| `Save` | Inclui o Read, o Write e o Create
| `Navigate` | Permite-lhe navegar para um determinado módulo
| `All` | Concede-lhe acesso a todos os documentos/dados de um determinado módulo
| `Approve` | Dá-lhe acesso para fazer aprovações num módulo especificado

:::info
Estes sufixos, juntamente com o nome do documento ou do módulo, constituem o próprio role.
Por exemplo, o role TimesheetNavigate permite-lhe navegar para o módulo Timesheet.
:::
## Documentos do Sistema {#system-documents}

- Client - Acesso ao cliente
- Chat - Acesso ao chat
- Crm - Acesso à Lista de Clientes
- Contracts - Acesso aos Fees
- Deliverable - Acesso aos Jobs
- Estimate - Acesso aos Orçamentos
- Expense - Acesso às Despesas
- Project - Acesso aos Projetos
- Ratecard - Acesso aos Ratecards
- Report - Acesso aos Relatórios
- Files - Acesso aos ficheiros carregados nos documentos
- Gantt - Acesso ao gráfico de Gantt
- Assignment - Acesso às Atribuições de Equipa
- Timesheet - Acesso às Timesheets
- Vacation - Acesso às Ausências

## Documentos da Manutenção {#maintenance-documents}

- AccountGroup
- Account Management
- Costs
- Billing Product
- Billing Client
- Custom Views

## Criar Perfis {#creating-profiles}

:::info 
Pode agrupar um conjunto de roles naquilo a que chamamos um Perfil.
:::

- Em vez de conceder roles avulsos aos utilizadores, atribui-lhes Perfis predefinidos.
- Os Perfis tornam os acessos dos utilizadores muito mais fáceis de manter e controlar.
- Os Perfis são também totalmente personalizáveis, tanto nos roles que contêm como no nome.

Um exemplo típico é o Perfil Account, que é composto pelos roles: DeliverableSave, ChatSave, EstimateRead, ProjectSave, VacationSave, TimesheetSave, TimesheetApprove, GanttSave.
## Perfis Standard {#standard-profiles}

Temos uma lista standard de Perfis que vêm por omissão no Skills Workflow.

| Perfil       |      Direitos Standard     |
| ------------- |   -----------            |
| `Requester Profile` | Atribuído a quem vai criar Jobs e Projetos. Tipicamente todos os Accounts. |
| `Responsible Profile` | Atribuído a supervisores que não vão criar Projetos nem Jobs, mas vão acrescentar os seus contributos. Por exemplo, Diretores de Departamento. |
| `Executor Profile` | Atribuído aos executores propriamente ditos, como criativos, copywriters, produtores, etc. |
| `Finance Profile` | Atribuído aos utilizadores da área financeira, que normalmente têm visibilidade total sobre tudo. |
| `HR Profile` | Atribuído a qualquer pessoa dos Recursos Humanos que vá fazer a manutenção das ausências dos utilizadores. |
| `MaintenanceAccessProfile` | Atribuído aos elementos de IT que vão ser os administradores do sistema. |
| `MaintenanceReadProfile` | Atribuído aos elementos de IT que vão ser os administradores do sistema. |


## Controlo de Acesso a Documentos - Considerações Gerais {#document-access-control---general-considerations}
Os roles específicos do documento são sempre validados antes das regras de controlo de acesso. Por exemplo, numa operação de leitura de um Projeto, se o Utilizador não tiver o role ProjectRead (nome do documento ou do módulo com o sufixo da operação a verificar), não tem acesso de leitura a nenhum Projeto e as regras não se aplicam. Cada operação sobre um documento é validada por um tipo específico de role:

| Operação sobre o Documento | Tipo de Role |
| ------------- |   -----------         |
| Operações de Leitura | Roles Read |
| Operações de Criação | Roles Create  |
| Operações de Escrita | Roles Write |
| Operações de Eliminação | Roles Write |
| Operações de Listagem | Roles Navigate |

:::info
O Acesso a Documentos pode ter dois conjuntos de regras. As regras por omissão definem o conjunto inicial sobre o qual se aplicam as regras de Acesso por Equipa
:::
## Regras dos Roles All Access {#all-access-roles-rules}

Um Documento só é acessível se o Utilizador tiver acesso, pelo menos, à Empresa do Documento. Um Documento em Rascunho é acessível apenas ao Utilizador que o criou.

Se o utilizador não tiver o Role All Access, terá acesso apenas aos documentos em que o Utilizador está atualmente atribuído e em que o tipo de atribuição permite acesso de leitura ou de escrita no Estado do documento;
Se o utilizador tiver o Role All Access: terá acesso a todos os documentos, respeitando a hierarquia do documento. 

### Exemplos de Hierarquia dos Roles AllAccess de Documentos {#allaccess-document-roles-hierarchy-examples}

| Cenário      | Resultado |
| ------------- |   -----------         |
| 1 - Se o Utilizador não tiver o Role `AllProjectsAccess` | Tem acesso apenas aos Projetos em que o Utilizador está atualmente atribuído e em que o tipo de atribuição permite acesso de leitura ou de escrita no Estado do Projeto |
| 2 - Se o Utilizador tiver o Role `AllProjectsAccess` mas não o Role AllClientsAccess | Tem acesso a todos os Projetos dos Clientes Comerciais a que o Utilizador tem acesso, mais todos os Projetos da regra 1 |
| 3 - Se o Utilizador tiver o Role `AllProjectsAccess` e o Role AllClientsAccess | Tem acesso a todos os Projetos |
| 4 - Se o Utilizador não tiver o Role `AllJobsAccess` | Tem acesso apenas aos Jobs em que o Utilizador está atualmente atribuído e em que o tipo de atribuição permite acesso de leitura ou de escrita no Estado do Job;
| 5 - Se o Utilizador tiver o Role `AllJobsAccess` mas não o Role AllProjectsAccess | Tem acesso a todos os Jobs dos Projetos em que o Utilizador está atualmente atribuído e em que o tipo de atribuição permite acesso de leitura ou de escrita no Estado do Projeto, mais todos os Jobs da regra 1 |
| 6 - Se o Utilizador tiver o Role `AllJobsAccess` e o Role AllProjectsAccess mas não o Role AllClientsAccess | Tem acesso a todos os Jobs de todos os Projetos dos Clientes Comerciais a que o Utilizador tem acesso, mais todos os Jobs da regra 2, mais todos os Jobs da regra 1 |
| 7 – Se o Utilizador tiver o Role `AllJobsAccess`, o Role AllProjectsAccess e o Role AllClientsAccess |  Tem acesso a todos os Jobs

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
| 8 - Se o Utilizador não tiver o Role `AllSupplierNotesAccess` | Tem acesso apenas às Supplier Notes em que o Utilizador está atualmente atribuído e em que o tipo de atribuição permite acesso de leitura ou de escrita no Estado da Supplier Note |
| 9 – Se o Utilizador tiver o Role `AllSupplierNotesAccess` | Tem acesso a todas as Supplier Notes dentro da Empresa do Utilizador, uma vez que este documento não tem hierarquia |
