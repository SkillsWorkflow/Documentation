---
id:  powerbi
title: Integração PowerBI Com Ficheiros Csv
description: "Produz um Workspace do Power BI com dados obtidos do SkillsWorkflow."
sidebar_label: PowerBI
---

### Descrição {#description}
Produz um Workspace do Power BI com dados obtidos do SkillsWorkflow.<br />
Os dados são extraídos de uma Query instalada no Tenant. O serviço Analytics executa a Query e envia o resultado para um ficheiro CSV. O ficheiro CSV é depois adicionado como Data Source no Workspace do Power BI.

---

### Configuração {#configuration}

#### Skills Workflow {#skills-workflow}
 - Entre no tenant em Maintenance e crie uma Query.
   - Dê à Query um nome com o prefixo "Power BI - " (por exemplo, Power BI - Active Jobs)
   - Defina a Category como "Power BI"
 - Crie um novo Schedule para executar a Query, utilizando a Configuration.
   - Defina as horas de geração do ficheiro com base na Query que é executada
   - Defina o nome do ficheiro a gerar. Não são permitidos espaços (por exemplo, PowerBI-ActiveJobs)
 - O Schedule gerará um URL para o ficheiro que é gerado.
 - Execução
   - É possível forçar a execução manual da Query.
   - Entre na Configuration e execute o Schedule especificado.
   - Isto executará a Query e gerará o ficheiro.


#### Workspaces {#workspaces}
Os Workspaces do Power BI terão Data Sources a apontar para o URL dos ficheiros. <br/>O URL dos ficheiros é mostrado nos Schedules criados na Configuration.<br/>A atualização dos dados (ou seja, quando o Power BI lê os dados dos ficheiros) pode ser definida com um mínimo de 30 em 30 minutos.
##### Configuração inicial {#setup}
  - No Power BI, crie um Workspace.
  - Entre na secção Data Source e adicione uma nova origem de dados Web.
  - Obtenha o URL do ficheiro gerado a partir da geração do Schedule e cole-o aqui.
  - Os dados ficarão disponíveis nas páginas de Report para utilização.

#### Agendar atualizações no Power BI {#schedule-updates-on-power-bi}
Depois de publicar o seu dashboard do Power BI, tem de agendar as atualizações no ambiente Office365.
Tem de pedir à equipa do Skills Workflow que envie as credenciais de cada datasource.
Depois de as receber, no portal do Power BI vá ao Dataset pretendido e clique em dataset credentials.

<figure>

![img-box-shadow](/img/integrations/powerbi-0.png)
<figcaption>Atualizar cada Data Source</figcaption>
</figure>
<figure>

![img-box-shadow](/img/integrations/powerbi-1.jpg)
<figcaption>Altere a configuração de Privacy para Private, o Authentication mode para SAS e adicione o token fornecido.</figcaption>
</figure>

Depois de alterar a configuração de todos os datasets, vá a Scheduled Update:
- Escolha Activate e defina a hora a que pretende executar a atualização
- Clique em Apply

<figure>

![img-box-shadow](/img/integrations/powerbi-update3.png)
<figcaption>Definir o agendamento.</figcaption>
</figure>

---
### Integração Power Bi com API {#power-bi-integration-with-api}

#### Visão geral {#overview}
Houve a necessidade de exportar dados de jobs do sistema para o Power Bi
#### Troca de Dados {#data-exchange}
O âmbito deste artigo inclui uma explicação de como obter dados do sistema.<br/>
O Skills Workflow disponibiliza APIs específicas para extrair informação preparada para ser utilizada em dashboards do Power BI, pelo que pode utilizá-las para retirar os dados do sistema. Pode obter os dados através de chamadas REST.<br/>
Quanto ao Power BI, deve pedir à equipa o URL correspondente para exportar dados, ou seja:
- [https://apiv2-demo.skillsworkflow.com/api/integration-workflows/0bdc05b7-3b3d-41f3-9e84-b6f75d3a6307/execute](https://apiv2-demo.skillsworkflow.com/api/integration-workflows/0bdc05b7-3b3d-41f3-9e84-b6f75d3a6307/execute)

#### Configuração {#configuration-1}
Há 2 formas de utilizar as APIs do Skills no PowerBI; em ambas tem de pedir à equipa do Skills as credenciais para aceder aos dados.<br/>
A equipa do Skills enviar-lhe-á a informação abaixo:
- Partes do URL
- Parâmetros dos cabeçalhos do pedido HTTP
- X-AppTenant
- X-AppId
- X-AppSecret

Se estiver a utilizar o Endpoint da REST API (GET):
<figure>

![img-box-shadow](/img/integrations/powerbi-3.png)
<figcaption>Obter a partir de um Endpoint web</figcaption>
</figure>
<figure>

![img-box-shadow](/img/integrations/powerbi-2.png)
<figcaption>Formulário Advanced</figcaption>
</figure>

As APIs da APIv2 são normalmente criadas com um POST.
Neste cenário, abra uma query em branco e adicione os comandos abaixo para obter os dados:
``` javascript
let
body = "{}",
Data= Web.Contents("URL Provided", [Content=Text.ToBinary(body)
in
#"Data"
```
Depois de extrair os dados, tem de os transformar para criar o seu dashboard. 

#### Transformar os Seus Dados {#transform-your-data}
Para conseguir gerir os seus dados no Power Bi, terá de seguir alguns passos:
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
