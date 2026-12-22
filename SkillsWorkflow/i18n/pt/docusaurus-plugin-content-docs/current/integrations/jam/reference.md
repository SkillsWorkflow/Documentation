---
title: "JAM: Referência Técnica"
description: "Especificação de interface da integração JAM: a troca REST de clientes, produtos, projetos, jobs e ficheiros, com mapeamentos de campos."
sidebar_label: Referência Técnica
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::info Referência técnica
Esta página é a especificação de interface da integração JAM: formatos de ficheiro, convenções de nomenclatura e mapeamentos campo a campo. Destina-se à equipa que implementa a troca de dados.

Para saber o que esta integração faz e como é configurada, consulte **[JAM](./)**.
:::

### Descrição {#description}

Houve a necessidade de trocar dados entre o JAM e o Skills Workflow

---
### Tecnologia de Troca de Dados {#data-exchange-technology}

Serviço REST.

O âmbito dos dados trocados nesta integração inclui:

- OAuth
- Dados mestre
- Clientes e Produtos
- Do Skills Workflow para o JAM
- Projetos e Jobs
- Do Skills Workflow para o JAM
- Do JAM para o Skills Workflow
- Ficheiros
- Do Skills Workflow para o JAM
- Do JAM para o Skills Workflow
- Carregados para o feed do job no Skills Workflow

---
### Troca de Dados {#data-exchange}

<Tabs
  groupId="actions"
  defaultValue="oauth"
  values={[
    {label: 'OAuth', value: 'oauth'},
    {label: 'Clientes', value: 'clients'},
    {label: 'Produtos', value: 'products'},
    {label: 'Projetos', value: 'projects'},
    {label: 'Jobs', value: 'jobs'},
    {label: 'Ficheiros', value: 'files'},
  ]
}>

<TabItem value="oauth">

#### Skills Workflow Integration API {#skills-workflow-integration-api}

Para utilizar qualquer endpoint da Skills Workflow Integration API, é necessário passar os seguintes Headers:

- X-AppSecret -Fornecido pela equipa do Skills Workflow
- X-AppId -Fornecido pela equipa do Skills Workflow
- X-AppUser 
- Não obrigatório
- Utilize este parâmetro para personificar um utilizador, passando o UserId do Skills Workflow
- Veja como obter o UserId a partir do ExternalId do User no separador Jobs, passo 1.
- Terá em consideração as permissões do utilizador e publicará como sendo o utilizador

</TabItem>

<TabItem value="clients">

Os clientes são geridos no Skills Workflow. 

- Os novos clientes criados no Skills Workflow são criados automaticamente no JAM.
- Qualquer alteração nos dados do cliente é também sincronizada com o JAM.
- O cliente é conhecido como "Anunciante"
- No JAM só é obrigatório o nome do cliente

:::note 
Não é possível editar os dados de Client no JAM, uma vez que isso tem de ser feito no Skills Workflow. Este módulo do JAM é desativado quando a integração com o Skills Workflow está ativada.
:::

#### Dados de Cliente Trocados {#client-data-exchanged}

Trabalho em curso

Mapeamentos

```
Work in Progress
```

</TabItem>

<TabItem value="products">

Os produtos são geridos no Skills Workflow. 

- Os novos produtos criados no Skills Workflow são criados automaticamente no JAM.
- Qualquer alteração nos dados do produto é também sincronizada com o JAM.
- O produto é conhecido como "Produto"
- Para criar um novo produto, é obrigatório enviar o código do cliente, o nome do produto e o código do produto

:::note
Não é possível editar os dados de Product no JAM, uma vez que isso tem de ser feito no Skills Workflow. Este módulo do JAM é desativado quando a integração com o Skills Workflow está ativada.
:::

#### Dados de Produto Trocados {#product-data-exchanged}

Trabalho em curso

Modelo

```
Work in Progress
```

</TabItem>

<TabItem value="projects">

Os projetos são geridos no Skills Workflow. 

- Os novos projetos criados no Skills Workflow são enviados automaticamente para o JAM.
- O projeto é conhecido como "Campanha"
- Para criar um novo job, é obrigatório enviar o Project

#### Dados de Projeto Trocados {#project-data-exchanged}

Trabalho em curso

Modelo

```
Work in Progress
```
</TabItem>

<TabItem value="jobs">

Os jobs são criados no Skills Workflow e enviados para o JAM.

- Os jobs são enviados para o JAM quando é feita uma transição de estado no Skills Workflow.
- No Skills Workflow é possível configurar determinadas ações quando os jobs são movidos entre estados.
- Se a ação "SendToExternal" estiver configurada nessa transição, os jobs são exportados para o JAM.

#### Alterar o Estado do Job no Skills Workflow {#change-job-status-in-skills-workflow}

Para alterar o estado do job, é necessário passar:

- UserEmail- O e-mail do utilizador que alterou o estado no JAM
- DocumentTypeName - O tipo de documento - "Skill.Module.BusinessObjects.Deliverable"
- JobNumber- O número do job
- IsVisibleToClient - Enviar como "True"
- Text - A descrição da publicação

- Action - Lista de ações; neste caso, a ação a utilizar é Transition
- Transition - Obrigatório passar o
- ExternalId - O código externo do estado para o qual o job deve passar 
- Assignments 
- userEmail - E-mail do utilizador a adicionar à equipa ou a remover da equipa
- assign - Para adicionar o utilizador à equipa, enviar "true"; para remover o utilizador da equipa, enviar "false"
- Files
- fileLink- A ligação para abrir o ficheiro. 
- fileName - O nome do ficheiro a mostrar 
-  Dates
- requestedDate - A data tem de estar no formato 2020-03-23T12:03:21

Veja abaixo como obter cada campo.

#### Passos para alterar o estado do job {#steps-to-change-the-jobs-status}

1. Alterar o Estado do Job, Atribuir utilizadores, Adicionar Ligações

```
POST /api/posts 
Host: integration-api.example.com
Content-Type: application/json
X-AppId: {{X-AppId}}
X-AppSecret: {{X-AppSecret}}

{
 "companyCode": "{companyCode}",
 "userEmail": "{userEmail}",
 "documentTypeName": "Deliverable",
 "documentNumber": "{jobNumber}",
 "isVisibleToClient": true,
 "Text": "{text}"
 "actions": {
   "transition": {
     "externalId": "{externalId}"
     }
   },
   "assignments": [
     {
       "userEmail": "{userEmail}",
       "assignmentTypeName": "Executor",
       "assign": true
     },
     {
       "userEmail": "{userEmail}",
       "assignmentTypeName": "Executor",
       "assign": false
     }
   ],
   "files": [
     {
       "name": "{fileName}",
       "link": "{fileLink}",
       "isTemp": true,
       "isFlagged": false
     },
     {
       "name": "{fileName}",
       "link": "{fileLink}",
       "isTemp": true,
       "isFlagged": false
     }
  ],
  "Dates":
    {
      "RequestedDateUtc": "{requestedDate}"
    }
 }
}
```

2. Atualizar o JobStatusCode

```
PUT /api/documentUserFieldValues 
Host: integration-api.example.com
Content-Type: application/json
X-AppId: {{X-AppId}}
X-AppSecret: {{X-AppSecret}}

{
   "documentTypeName": "Deliverable",
   "documentId": "{jobId}",
   "documentUserFieldValues": [
     {
       "columnName": "JamStatusCode",
       "value": "{JamStatusCode}"
     }
    ]
}
```

</TabItem>

<TabItem value="files">

#### Ficheiros {#files}

Trabalho em curso

#### Troca de Dados de Ficheiros {#files-data-exchange}

Trabalho em curso

#### Modelo {#template}

```
Work in Progress
```
</TabItem>

</Tabs>

#### Conclusão {#conclusion}

O conteúdo deste documento estabelece a base da metodologia de comunicação de dados e de processos entre o Skills Workflow e as Agências. As transferências de dados e de processos atualmente conhecidas estão contidas neste documento, mas poderão ser criadas outras à medida que forem identificadas necessidades adicionais de dados e de processos.
