---
id: google-data-studio
title: Google Data Studio
description: "Copia os dados do Skills Workflow para o Google BigQuery para relatórios no Google Data Studio (Looker Studio)."
sidebar_label: Google Data Studio
---

### Descrição {#description}

Esta integração copia os dados do Skills Workflow para o **Google BigQuery**. Um loader roda no projeto Google Cloud da própria agência, chama as named queries de extração de dados do Skills Workflow e grava cada uma em uma tabela no dataset `skills_workflow`.

O Google Data Studio (Looker Studio) é então conectado ao BigQuery usando o conector BigQuery do próprio Google. A agência constrói os seus próprios relatórios e gráficos. A integração entrega os dados; não entrega relatórios.

O Skills Workflow é a fonte de verdade. Nada do que é gravado no BigQuery ou em um relatório retorna ao Skills Workflow.

---

### Requisitos {#requirements}

- **Acesso à API do Skills Workflow.** O slug `tenant`, o `tenant_id`, o `app_id` e o `app_secret` da agência. Solicite-os à equipe do Skills Workflow. Quando for necessário um contexto de usuário, use um usuário de integração dedicado e somente leitura em vez da conta de uma pessoa.
- **Um projeto Google Cloud com faturamento ativado.** Use um projeto separado por agência sempre que possível.
- **A Google Cloud CLI**, instalada e inicializada na máquina que executa a instalação.
- **Permissões do Google.** A conta que executa a instalação precisa conseguir ativar APIs, criar contas de serviço, alterar o IAM, construir contêineres, implantar jobs do Cloud Run, criar segredos e criar jobs do Cloud Scheduler. Os autores de relatórios precisam de BigQuery Data Viewer e BigQuery Job User nesse projeto.

---

### Configuração {#configuration}

#### 1. Obtenha o pacote do loader {#1-get-the-loader-package}

Baixe a versão mais recente do loader, [skills-workflow-bigquery-1.0.1.zip](https://github.com/SkillsWorkflow/GoogleBigQuery/releases/latest). Descompacte-a e trabalhe a partir do diretório do pacote:

```bash
curl -LO https://github.com/SkillsWorkflow/GoogleBigQuery/releases/download/v1.0.1/skills-workflow-bigquery-1.0.1.zip
unzip skills-workflow-bigquery-1.0.1.zip
cd skills-workflow-bigquery-1.0.1
chmod +x scripts/deploy.sh scripts/grant_report_access.sh
```

#### 2. Prepare as credenciais do tenant {#2-prepare-the-tenant-credentials}

Copie `credentials.example.json` para um arquivo mantido fora do controle de versão e substitua os marcadores pelos valores da agência:

```json
{
  "tenant": "agency-slug",
  "tenant_id": "tenant-application-id",
  "app_id": "application-id",
  "app_secret": "application-secret",
  "user_id": "optional-operational-user-id"
}
```

Se o ID do usuário não for conhecido, omita `user_id` e forneça `username` e `password` no lugar. O loader se autentica no início de cada execução e usa o ID de usuário que recebe.

A instalação envia este arquivo para o Google Secret Manager. Os valores nunca são colocados no BigQuery, na imagem do contêiner ou em uma configuração do Google Data Studio. Não envie o arquivo por e-mail nem faça commit dele.

#### 3. Instale o loader {#3-install-the-loader}

Execute a instalação a partir do diretório do pacote. Use `skills_workflow` como nome do dataset:

```bash
PROJECT_ID="your-google-cloud-project" \
CREDENTIALS_FILE="/absolute/path/to/credentials.json" \
BQ_DATASET="skills_workflow" \
REGION="europe-west1" \
BQ_LOCATION="EU" \
./scripts/deploy.sh
```

A instalação ativa as APIs necessárias, cria as contas de serviço, envia o segredo, constrói a imagem, implanta o job do Cloud Run e cria o job do Cloud Scheduler. Ela pode ser executada novamente para aplicar uma nova imagem, uma nova versão do segredo ou um agendamento alterado.

Estas configurações são opcionais e assumem os valores padrão abaixo:

| Configuração | Padrão | Finalidade |
| --- | --- | --- |
| `REGION` | `europe-west1` | Região do Cloud Run e do Scheduler |
| `BQ_LOCATION` | `EU` | Localização do dataset do BigQuery |
| `BQ_DATASET` | `skills_workflow` | Dataset em que as tabelas são gravadas |
| `SCHEDULE` | `0 * * * *` | Expressão cron que inicia o loader |
| `TIME_ZONE` | `UTC` | Fuso horário do agendamento |
| `JOB_NAME` | `skills-workflow-loader` | Nome do job do Cloud Run |
| `SECRET_NAME` | `skills-workflow-credentials` | Segredo do Secret Manager |
| `REPOSITORY` | `skills-workflow` | Repositório do Artifact Registry |

Mantenha o Cloud Run e o BigQuery em regiões compatíveis.

#### 4. Execute e verifique a primeira sincronização {#4-run-and-verify-the-first-synchronization}

```bash
gcloud run jobs execute skills-workflow-loader \
  --region europe-west1 \
  --project your-google-cloud-project \
  --wait
```

Abra o BigQuery no Google Cloud Console e verifique o status e a contagem de linhas de cada query:

```sql
select query_name, status, row_count, finished_at, error_message
from `your-google-cloud-project.skills_workflow._sw_sync_runs`
order by finished_at desc
```

Se uma named query não estiver ativada para o tenant, as demais queries são carregadas mesmo assim e a falha é registrada para essa query.

#### 5. Dê acesso aos autores de relatórios {#5-give-report-authors-access}

Conceda o acesso a um grupo do Google em vez de contas individuais sempre que possível:

```bash
PROJECT_ID="your-google-cloud-project" \
MEMBER="group:report-authors@example.com" \
./scripts/grant_report_access.sh
```

Isso concede BigQuery Data Viewer e BigQuery Job User. Os autores de relatórios podem consultar o dataset; não podem alterar o segredo do loader nem a sua configuração do Cloud Run.

#### 6. Conecte o Google Data Studio {#6-connect-google-data-studio}

1. No Google Data Studio, selecione **Create → Data source**.
2. Escolha o conector **BigQuery** do Google.
3. Selecione o projeto Google Cloud, o dataset `skills_workflow` e a tabela ou view de que você precisa. Os nomes das tabelas seguem a named query, então `DE-Projects` se torna `de_projects`.
4. Selecione **Connect**, revise os tipos dos campos e as agregações padrão, depois selecione **Create report** e adicione os seus gráficos.
5. Repita para cada fonte adicional. Use a combinação de dados (data blending) para combinações simples, e uma view do BigQuery para lógica de negócio reutilizada em vários relatórios.

Nenhuma credencial do Skills Workflow é inserida no Google Data Studio. O Google IAM controla quem acessa os dados.

---

### Atualizações de dados {#data-updates}

O Cloud Scheduler inicia o loader de hora em hora, no agendamento padrão `0 * * * *`. Cada query tem então o seu próprio intervalo de atualização: queries operacionais de hora em hora, outras queries transacionais a cada quatro horas, dados de referência diariamente. Para alterar um intervalo de um tenant, defina `SW_QUERY_OVERRIDES_JSON` no job do Cloud Run desse tenant:

```json
{
  "DE-History": {"enabled": false},
  "DE-TimeSheets": {"refresh_minutes": 30, "order_by_field": "TimeSheetId"}
}
```

Uma atualização bem-sucedida substitui a tabela dessa query por um snapshot atual completo. Se uma carga falhar, a tabela anterior permanece no lugar. `_sw_query_catalog` lista as tabelas disponíveis e os seus intervalos de atualização.

Quando o Skills Workflow adiciona ou altera um campo retornado, a próxima carga bem-sucedida atualiza o schema da tabela do BigQuery. Selecione **Refresh fields** na fonte de dados do Google Data Studio para que o novo campo apareça em um relatório.

O Google Data Studio armazena em cache os resultados das queries. Um relatório pode mostrar números mais antigos do que os que o BigQuery contém até que o relatório seja atualizado.

Os dados nos relatórios, portanto, não são em tempo real. O armazenamento e as queries do BigQuery são cobrados pelo Google no projeto Cloud da agência. Defina um orçamento de faturamento e uma cota de queries do BigQuery antes de compartilhar amplamente o acesso aos relatórios.

---

### Documentação relacionada {#related-documentation}

- [Data Extraction API](/docs/build-and-extend/api/data-extraction-api): as named queries que o loader lê.
