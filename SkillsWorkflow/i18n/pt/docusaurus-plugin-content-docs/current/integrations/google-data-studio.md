---
id: google-data-studio
title: Google Data Studio
description: "Copia os dados do Skills Workflow para o Google BigQuery, para relatórios no Google Data Studio (Looker Studio)."
sidebar_label: Google Data Studio
---

### Descrição {#description}

Esta integração copia os dados do Skills Workflow para o **Google BigQuery**. Um carregador corre no projeto Google Cloud da própria agência, chama as queries nomeadas de extração de dados do Skills Workflow e escreve cada uma numa tabela do dataset `skills_workflow`.

O Google Data Studio (Looker Studio) é depois ligado ao BigQuery através do conector BigQuery da própria Google. A agência constrói os seus próprios relatórios e gráficos. A integração entrega os dados; não entrega relatórios.

O Skills Workflow é a fonte de verdade. Nada do que é escrito no BigQuery ou num relatório regressa ao Skills Workflow.

---

### Requisitos {#requirements}

- **Acesso à API do Skills Workflow.** O slug `tenant`, o `tenant_id`, o `app_id` e o `app_secret` da agência. Peça-os à equipa do Skills Workflow. Quando for necessário um contexto de utilizador, utilize um utilizador de integração dedicado e só de leitura, em vez da conta de uma pessoa.
- **Um projeto Google Cloud com faturação ativada.** Sempre que possível, utilize um projeto separado por agência.
- **A Google Cloud CLI**, instalada e inicializada na máquina que executa a instalação.
- **Permissões Google.** A conta que executa a instalação tem de poder ativar APIs, criar contas de serviço, alterar o IAM, construir contentores, implementar jobs do Cloud Run, criar segredos e criar jobs do Cloud Scheduler. Os autores de relatórios precisam de BigQuery Data Viewer e BigQuery Job User nesse projeto.

---

### Configuração {#configuration}

#### 1. Obter o pacote do carregador {#1-get-the-loader-package}

Descarregue a versão mais recente do carregador, [skills-workflow-bigquery-1.0.1.zip](https://github.com/SkillsWorkflow/GoogleBigQuery/releases/latest). Descompacte-a e trabalhe a partir do diretório do pacote:

```bash
curl -LO https://github.com/SkillsWorkflow/GoogleBigQuery/releases/download/v1.0.1/skills-workflow-bigquery-1.0.1.zip
unzip skills-workflow-bigquery-1.0.1.zip
cd skills-workflow-bigquery-1.0.1
chmod +x scripts/deploy.sh scripts/grant_report_access.sh
```

#### 2. Preparar as credenciais do tenant {#2-prepare-the-tenant-credentials}

Copie `credentials.example.json` para um ficheiro mantido fora do controlo de versões e substitua os marcadores pelos valores da agência:

```json
{
  "tenant": "agency-slug",
  "tenant_id": "tenant-application-id",
  "app_id": "application-id",
  "app_secret": "application-secret",
  "user_id": "optional-operational-user-id"
}
```

Se o ID do utilizador não for conhecido, omita `user_id` e forneça `username` e `password` em alternativa. O carregador autentica-se no início de cada execução e utiliza o ID de utilizador que recebe.

A instalação carrega este ficheiro para o Google Secret Manager. Os valores nunca são colocados no BigQuery, na imagem do contentor nem numa configuração do Google Data Studio. Não envie o ficheiro por e-mail nem o adicione ao controlo de versões.

#### 3. Instalar o carregador {#3-install-the-loader}

Execute a instalação a partir do diretório do pacote. Utilize `skills_workflow` como nome do dataset:

```bash
PROJECT_ID="your-google-cloud-project" \
CREDENTIALS_FILE="/absolute/path/to/credentials.json" \
BQ_DATASET="skills_workflow" \
REGION="europe-west1" \
BQ_LOCATION="EU" \
./scripts/deploy.sh
```

A instalação ativa as APIs necessárias, cria as contas de serviço, carrega o segredo, constrói a imagem, implementa o job do Cloud Run e cria o job do Cloud Scheduler. Pode ser executada de novo para aplicar uma nova imagem, uma nova versão do segredo ou um agendamento alterado.

Estas definições são opcionais e assumem os valores por defeito abaixo:

| Definição | Valor por defeito | Finalidade |
| --- | --- | --- |
| `REGION` | `europe-west1` | Região do Cloud Run e do Scheduler |
| `BQ_LOCATION` | `EU` | Localização do dataset do BigQuery |
| `BQ_DATASET` | `skills_workflow` | Dataset onde as tabelas são escritas |
| `SCHEDULE` | `0 * * * *` | Expressão cron que inicia o carregador |
| `TIME_ZONE` | `UTC` | Fuso horário do agendamento |
| `JOB_NAME` | `skills-workflow-loader` | Nome do job do Cloud Run |
| `SECRET_NAME` | `skills-workflow-credentials` | Segredo do Secret Manager |
| `REPOSITORY` | `skills-workflow` | Repositório do Artifact Registry |

Mantenha o Cloud Run e o BigQuery em regiões compatíveis.

#### 4. Executar e verificar a primeira sincronização {#4-run-and-verify-the-first-synchronization}

```bash
gcloud run jobs execute skills-workflow-loader \
  --region europe-west1 \
  --project your-google-cloud-project \
  --wait
```

Abra o BigQuery na Google Cloud Console e verifique o estado e o número de linhas de cada query:

```sql
select query_name, status, row_count, finished_at, error_message
from `your-google-cloud-project.skills_workflow._sw_sync_runs`
order by finished_at desc
```

Se uma query nomeada não estiver ativada para o tenant, as outras queries são carregadas na mesma e a falha fica registada nessa query.

#### 5. Dar acesso aos autores de relatórios {#5-give-report-authors-access}

Sempre que possível, conceda o acesso a um grupo Google e não a contas individuais:

```bash
PROJECT_ID="your-google-cloud-project" \
MEMBER="group:report-authors@example.com" \
./scripts/grant_report_access.sh
```

Isto concede BigQuery Data Viewer e BigQuery Job User. Os autores de relatórios podem consultar o dataset; não podem alterar o segredo do carregador nem a sua configuração do Cloud Run.

#### 6. Ligar o Google Data Studio {#6-connect-google-data-studio}

1. No Google Data Studio, selecione **Create → Data source**.
2. Escolha o conector **BigQuery** da Google.
3. Selecione o projeto Google Cloud, o dataset `skills_workflow` e a tabela ou vista de que precisa. Os nomes das tabelas seguem a query nomeada, pelo que `DE-Projects` passa a `de_projects`.
4. Selecione **Connect**, reveja os tipos dos campos e as agregações por defeito e, de seguida, selecione **Create report** e adicione os seus gráficos.
5. Repita para cada origem adicional. Utilize a combinação de dados (data blending) para combinações simples e uma vista do BigQuery para lógica de negócio reutilizada em vários relatórios.

Não são introduzidas credenciais do Skills Workflow no Google Data Studio. O Google IAM controla quem chega aos dados.

---

### Atualizações de dados {#data-updates}

O Cloud Scheduler inicia o carregador de hora a hora, com o agendamento por defeito `0 * * * *`. Cada query tem depois o seu próprio intervalo de atualização: as queries operacionais de hora a hora, as outras queries transacionais de quatro em quatro horas e os dados de referência diariamente. Para alterar um intervalo para um tenant, defina `SW_QUERY_OVERRIDES_JSON` no job do Cloud Run desse tenant:

```json
{
  "DE-History": {"enabled": false},
  "DE-TimeSheets": {"refresh_minutes": 30, "order_by_field": "TimeSheetId"}
}
```

Uma atualização bem-sucedida substitui a tabela dessa query por um instantâneo atual completo. Se um carregamento falhar, a tabela anterior mantém-se. A `_sw_query_catalog` lista as tabelas disponíveis e os seus intervalos de atualização.

Quando o Skills Workflow adiciona ou altera um campo devolvido, o carregamento bem-sucedido seguinte atualiza o esquema da tabela do BigQuery. Selecione **Refresh fields** na origem de dados do Google Data Studio para que o novo campo apareça num relatório.

O Google Data Studio guarda em cache os resultados das queries. Um relatório pode mostrar valores mais antigos do que os que o BigQuery contém até o relatório ser atualizado.

Os dados dos relatórios não são, por isso, em tempo real. O armazenamento e as queries do BigQuery são faturados pela Google ao projeto Cloud da agência. Defina um orçamento de faturação e uma quota de queries do BigQuery antes de partilhar amplamente o acesso aos relatórios.

---

### Documentação relacionada {#related-documentation}

- [Data Extraction API](/docs/build-and-extend/api/data-extraction-api): as queries nomeadas que o carregador lê.
