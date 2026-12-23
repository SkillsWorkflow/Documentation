---
id:  powerbi
title: Integração do PowerBI com Arquivos Csv
description: "Produz um Workspace do Power BI usando dados obtidos do SkillsWorkflow."
sidebar_label: PowerBI
---

### Descrição {#description}
Produz um Workspace do Power BI usando dados obtidos do SkillsWorkflow.<br />
Os dados são extraídos de uma Query instalada no Tenant. O serviço Analytics executa a Query e a envia para um arquivo CSV. O Arquivo CSV é então adicionado como Data Source no Workspace do Power BI.

---

### Configuração {#configuration}

#### Skills Workflow {#skills-workflow}
 - Entre no tenant em Maintenance e crie a Query.
   - Dê à Query um nome com o prefixo "Power BI - " (por exemplo, Power BI - Active Jobs)
   - Defina a Categoty como "Power BI"
 - Crie um novo Schedule para executar a Query usando a Configuration.
   - Defina os horários de execução da geração do Arquivo com base na Query que é executada
   - Defina o nome do Arquivo a gerar. Não são permitidos espaços (por exemplo, PowerBI-ActiveJobs)
 - O Schedule gerará uma URL para o Arquivo que é gerado.
 - Execução
   - A execução da Query pode ser forçada manualmente.
   - Entre na Configuration e execute o Schedule especificado.
   - Isso executará a Query e gerará o Arquivo.


#### Workspaces {#workspaces}
Os Workspaces no Power BI terão Data Sources apontando para a URL dos Arquivos. <br/>A URL dos Arquivos é mostrada nos Schedules criados na Configuration.<br/>A atualização dos dados (ou seja, quando o Power BI lê os dados dos Arquivos) pode ser definida para um mínimo de 30 em 30 minutos.
##### Configuração Inicial {#setup}
  - No Power BI, crie um Workspace.
  - Entre na seção Data Source e adicione uma nova fonte de dados Web.
  - Obtenha a URL do arquivo gerado na geração do Schedule e cole-a aqui.
  - Os dados ficarão disponíveis nas páginas de Report para uso.

#### Agendar as atualizações no Power BI {#schedule-updates-on-power-bi}
Depois de publicar o seu dashboard do Power BI, você precisa agendar as atualizações no ambiente Office365.
Você precisa pedir à equipe do Skills Workflow que envie as credenciais de cada datasource.
Depois de recebê-las, no portal do Power BI, vá até o Dataset desejado e clique em dataset credentials.

<figure>

![img-box-shadow](/img/integrations/powerbi-0.png)
<figcaption>Atualizar Cada Data Source</figcaption>
</figure>
<figure>

![img-box-shadow](/img/integrations/powerbi-1.jpg)
<figcaption>Altere a configuração de Privacy para Private, o modo de Authentication para SAS e adicione o token fornecido.</figcaption>
</figure>

Depois de alterar a configuração de todos os datasets, vá até Scheduled Update:
- Escolha Activate e defina o horário em que você quer executar a atualização
- Clique em Apply

<figure>

![img-box-shadow](/img/integrations/powerbi-update3.png)
<figcaption>Definindo o agendamento.</figcaption>
</figure>

---
### Integração do Power Bi com a API {#power-bi-integration-with-api}

#### Visão Geral {#overview}
Havia a necessidade de exportar dados de jobs do sistema para o Power Bi
#### Troca de Dados {#data-exchange}
O escopo deste artigo inclui uma explicação de como obter dados do sistema.<br/>
O Skills Workflow tem APIs específicas disponíveis para extrair informações preparadas para uso em dashboards do Power BI, então você pode usá-las para tirar os dados do sistema. Você pode obter os dados usando chamadas REST.<br/>
Quanto ao Power BI, você deve solicitar à equipe a URL correspondente para exportar os dados, por exemplo:
- [https://apiv2-demo.skillsworkflow.com/api/integration-workflows/0bdc05b7-3b3d-41f3-9e84-b6f75d3a6307/execute](https://apiv2-demo.skillsworkflow.com/api/integration-workflows/0bdc05b7-3b3d-41f3-9e84-b6f75d3a6307/execute)

#### Configuração {#configuration-1}
Há 2 formas de usar as APIs do Skills no PowerBI; em ambas, você precisa pedir à equipe do Skills as credenciais para acessar os dados.<br/>
A Equipe do Skills enviará a você as informações abaixo:
- Partes da URL
- Parâmetros dos cabeçalhos da requisição HTTP
- X-AppTenant
- X-AppId
- X-AppSecret

Se você estiver usando o Endpoint da REST API (GET):
<figure>

![img-box-shadow](/img/integrations/powerbi-3.png)
<figcaption>Obter a partir do Endpoint web</figcaption>
</figure>
<figure>

![img-box-shadow](/img/integrations/powerbi-2.png)
<figcaption>Formulário Avançado</figcaption>
</figure>

As Apis da APIv2 são normalmente criadas com um POST.
Neste cenário, abra uma query em branco e adicione os comandos abaixo para obter os dados:
``` javascript
let
body = "{}",
Data= Web.Contents("URL Provided", [Content=Text.ToBinary(body)
in
#"Data"
```
Depois de extrair os dados, você precisa transformá-los para criar o seu dashboard. 

#### Transforme os Seus Dados {#transform-your-data}
Para conseguir gerenciar os seus dados no Power Bi, você precisará seguir alguns passos:
- Transformar a coluna em json:

<figure>

![img-box-shadow](/img/integrations/powerbi3.png)
<figcaption>Transformar a coluna em json</figcaption>
</figure>

- Transformar a lista em json

<figure>

![img-box-shadow](/img/integrations/powerbi4.png)
<figcaption>Transformar a lista em json</figcaption>
</figure>

- Converter os dados em tabela

<figure>

![img-box-shadow](/img/integrations/powerbi-8.png)
<figcaption>Converter os dados em tabela</figcaption>
</figure>

- Definir a configuração para abrir como Json
- Dividir os dados em colunas

<figure>

![img-box-shadow](/img/integrations/powerbi-5.png)
<figcaption>Dividir os dados em colunas</figcaption>
</figure>

- Os dados ficarão em colunas

<figure>

![img-box-shadow](/img/integrations/powerbi-9.png)
<figcaption>Os dados ficarão em colunas</figcaption>
</figure>
