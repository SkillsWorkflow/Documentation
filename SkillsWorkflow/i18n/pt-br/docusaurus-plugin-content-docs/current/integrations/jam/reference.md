---
title: "JAM: Referência Técnica"
description: "Especificação de interface da integração JAM: a troca REST de clientes, produtos, projetos, jobs e arquivos, com mapeamentos de campos."
sidebar_label: Referência Técnica
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::info Referência técnica
Esta página é a especificação de interface da integração JAM: formatos de arquivo, convenções de nomenclatura e mapeamentos campo a campo. Destina-se à equipe que implementa a troca de dados.

Para saber o que esta integração faz e como ela é configurada, consulte **[JAM](./)**.
:::

### Descrição {#description}

Havia a necessidade de trocar dados entre o JAM e o Skills Workflow

---
### Tecnologia de Troca de Dados {#data-exchange-technology}

Serviço REST.

O escopo dos dados trocados nesta integração inclui:

- OAuth
- Dados mestres
- Clientes e Produtos
- Do Skills Workflow para o JAM
- Projetos e Jobs
- Do Skills Workflow para o JAM
- Do JAM para o Skills Workflow
- Arquivos
- Do Skills Workflow para o JAM
- Do JAM para o Skills Workflow
- Enviados para o feed do job no Skills Workflow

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
    {label: 'Arquivos', value: 'files'},
  ]
}>

<TabItem value="oauth">

#### Skills Workflow Integration API {#skills-workflow-integration-api}

Para usar qualquer endpoint da Skills Workflow Integration API, é necessário passar os seguintes Headers:

- X-AppSecret -Fornecido pela equipe do Skills Workflow
- X-AppId -Fornecido pela equipe do Skills Workflow
- X-AppUser 
- Não obrigatório
- Use este parâmetro para personificar um usuário, passando o UserId do Skills Workflow
- Veja como obter o UserId a partir do ExternalId do usuário na aba Jobs, passo 1.
- As permissões do usuário serão levadas em conta e a publicação será feita como sendo do usuário

</TabItem>

<TabItem value="clients">

Os clientes são gerenciados no Skills Workflow. 

- Os novos clientes criados no Skills Workflow são criados automaticamente no JAM.
- Qualquer alteração nos dados do cliente também é sincronizada com o JAM.
- O cliente é conhecido como "Anunciante"
- No JAM, apenas o nome do cliente é obrigatório

:::note 
Não é possível editar os dados de Cliente no JAM, pois isso deve ser feito no Skills Workflow. Este módulo no JAM é desativado quando a integração com o Skills Workflow está ativada.
:::

#### Dados de Cliente Trocados {#client-data-exchanged}

Em Andamento

Mapeamentos

```
Work in Progress
```

</TabItem>

<TabItem value="products">

Os produtos são gerenciados no Skills Workflow. 

- Os novos produtos criados no Skills Workflow são criados automaticamente no JAM.
- Qualquer alteração nos dados do produto também é sincronizada com o JAM.
O- produto é conhecido como "Produto"
- Para criar um novo produto, é obrigatório enviar o código do cliente, o nome do produto e o código do produto

:::note
Não é possível editar os dados de Produto no JAM, pois isso deve ser feito no Skills Workflow. Este módulo no JAM é desativado quando a integração com o Skills Workflow está ativada.
:::

#### Dados de Produto Trocados {#product-data-exchanged}

Em Andamento

Modelo

```
Work in Progress
```

</TabItem>

<TabItem value="projects">

Os projetos são gerenciados no Skills Workflow. 

- Os novos projetos criados no Skills Workflow são enviados automaticamente ao JAM.
- O projeto é conhecido como "Campanha"
- Para criar um novo job, é obrigatório enviar o Projeto

#### Dados de Projeto Trocados {#project-data-exchanged}

Em Andamento

Modelo

```
Work in Progress
```
</TabItem>

<TabItem value="jobs">

Os jobs são criados no Skills Workflow e enviados ao JAM.

- Os jobs serão enviados ao JAM quando uma transição de status for feita no Skills Workflow.
- No Skills Workflow, é possível configurar determinadas ações quando os jobs passam de um status a outro.
- Se a ação "SendToExternal" estiver configurada nessa transição, os jobs serão exportados para o JAM.

#### Alterar o Status do Job no Skills Workflow {#change-job-status-in-skills-workflow}

Para alterar o status do job, é necessário passar:

- UserEmail- O e-mail do usuário que alterou o status no JAM
- DocumentTypeName - O tipo de documento - "Skill.Module.BusinessObjects.Deliverable"
- JobNumber- O número do job
- IsVisibleToClient - Enviar como "True"
- Text - A descrição da publicação

- Action - Lista de ações; neste caso, a ação a ser usada é Transition
- Transition - Obrigatório passar o
- ExternalId - O código externo do status para o qual o job deve ir 
- Assignments 
- userEmail - E-mail do usuário a adicionar à equipe ou remover da equipe
- assign - Para adicionar o usuário à equipe, envie "true"; para remover o usuário da equipe, envie "false"
- Files
- fileLink- O link para abrir o arquivo. 
- fileName - O nome do arquivo a ser exibido 
-  Dates
- requestedDate - A data deve estar no formato 2020-03-23T12:03:21

Veja abaixo como obter cada campo.

#### Passos para alterar o status do job {#steps-to-change-the-jobs-status}

1. Alterar o Status do Job, Atribuir usuários, Adicionar Links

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

#### Arquivos {#files}

Em Andamento

#### Troca de Dados de Arquivos {#files-data-exchange}

Em Andamento

#### Modelo {#template}

```
Work in Progress
```
</TabItem>

</Tabs>

#### Conclusão {#conclusion}

O conteúdo deste documento cria a base da metodologia de comunicação de dados e processos entre o Skills Workflow e as Agências. As transferências de dados e de processos conhecidas atualmente estão contidas neste documento, mas outras poderão ser criadas à medida que novas necessidades de dados e processos forem descobertas.
