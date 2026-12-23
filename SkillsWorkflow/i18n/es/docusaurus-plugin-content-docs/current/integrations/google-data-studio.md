---
id: google-data-studio
title: Google Data Studio
description: "Copia los datos de Skills Workflow a Google BigQuery para crear informes en Google Data Studio (Looker Studio)."
sidebar_label: Google Data Studio
---

### Descripción {#description}

Esta integración copia los datos de Skills Workflow a **Google BigQuery**. Un cargador se ejecuta en el proyecto de Google Cloud de la propia agencia, llama a las named queries de extracción de datos de Skills Workflow y escribe cada una en una tabla del dataset `skills_workflow`.

Después, Google Data Studio (Looker Studio) se conecta a BigQuery con el conector de BigQuery del propio Google. La agencia crea sus propios informes y gráficos. La integración entrega los datos; no entrega informes.

Skills Workflow es la fuente de verdad. Nada de lo que se escribe en BigQuery o en un informe vuelve a Skills Workflow.

---

### Requisitos {#requirements}

- **Acceso a la API de Skills Workflow.** El slug `tenant`, el `tenant_id`, el `app_id` y el `app_secret` de la agencia. Solicítelos al equipo de Skills Workflow. Cuando se requiera un contexto de usuario, utilice un usuario de integración dedicado y de solo lectura, y no la cuenta de una persona.
- **Un proyecto de Google Cloud con la facturación habilitada.** Utilice un proyecto distinto por agencia siempre que sea posible.
- **La CLI de Google Cloud**, instalada e inicializada en la máquina que ejecuta la instalación.
- **Permisos de Google.** La cuenta que ejecuta la instalación debe poder habilitar APIs, crear cuentas de servicio, cambiar IAM, compilar contenedores, desplegar jobs de Cloud Run, crear secretos y crear jobs de Cloud Scheduler. Los autores de informes necesitan BigQuery Data Viewer y BigQuery Job User en ese proyecto.

---

### Configuración {#configuration}

#### 1. Obtener el paquete del cargador {#1-get-the-loader-package}

Descargue la última versión del cargador, [skills-workflow-bigquery-1.0.1.zip](https://github.com/SkillsWorkflow/GoogleBigQuery/releases/latest). Descomprímala y trabaje desde el directorio del paquete:

```bash
curl -LO https://github.com/SkillsWorkflow/GoogleBigQuery/releases/download/v1.0.1/skills-workflow-bigquery-1.0.1.zip
unzip skills-workflow-bigquery-1.0.1.zip
cd skills-workflow-bigquery-1.0.1
chmod +x scripts/deploy.sh scripts/grant_report_access.sh
```

#### 2. Preparar las credenciales del tenant {#2-prepare-the-tenant-credentials}

Copie `credentials.example.json` a un archivo guardado fuera del control de código fuente y sustituya los marcadores por los valores de la agencia:

```json
{
  "tenant": "agency-slug",
  "tenant_id": "tenant-application-id",
  "app_id": "application-id",
  "app_secret": "application-secret",
  "user_id": "optional-operational-user-id"
}
```

Si no se conoce el ID de usuario, omita `user_id` e indique `username` y `password` en su lugar. El cargador se autentica al inicio de cada ejecución y usa el ID de usuario que recibe.

La instalación sube este archivo a Google Secret Manager. Los valores nunca se colocan en BigQuery, en la imagen del contenedor ni en una configuración de Google Data Studio. No envíe el archivo por correo electrónico ni lo incluya en un commit.

#### 3. Instalar el cargador {#3-install-the-loader}

Ejecute la instalación desde el directorio del paquete. Use `skills_workflow` como nombre del dataset:

```bash
PROJECT_ID="your-google-cloud-project" \
CREDENTIALS_FILE="/absolute/path/to/credentials.json" \
BQ_DATASET="skills_workflow" \
REGION="europe-west1" \
BQ_LOCATION="EU" \
./scripts/deploy.sh
```

La instalación habilita las APIs necesarias, crea las cuentas de servicio, sube el secreto, compila la imagen, despliega el job de Cloud Run y crea el job de Cloud Scheduler. Se puede volver a ejecutar para aplicar una imagen nueva, una nueva versión del secreto o una programación modificada.

Estos ajustes son opcionales y toman los valores por defecto siguientes:

| Ajuste | Valor por defecto | Finalidad |
| --- | --- | --- |
| `REGION` | `europe-west1` | Región de Cloud Run y de Scheduler |
| `BQ_LOCATION` | `EU` | Ubicación del dataset de BigQuery |
| `BQ_DATASET` | `skills_workflow` | Dataset en el que se escriben las tablas |
| `SCHEDULE` | `0 * * * *` | Expresión cron que inicia el cargador |
| `TIME_ZONE` | `UTC` | Zona horaria de la programación |
| `JOB_NAME` | `skills-workflow-loader` | Nombre del job de Cloud Run |
| `SECRET_NAME` | `skills-workflow-credentials` | Secreto de Secret Manager |
| `REPOSITORY` | `skills-workflow` | Repositorio de Artifact Registry |

Mantenga Cloud Run y BigQuery en regiones compatibles.

#### 4. Ejecutar y verificar la primera sincronización {#4-run-and-verify-the-first-synchronization}

```bash
gcloud run jobs execute skills-workflow-loader \
  --region europe-west1 \
  --project your-google-cloud-project \
  --wait
```

Abra BigQuery en la Google Cloud Console y compruebe el estado y el número de filas de cada consulta:

```sql
select query_name, status, row_count, finished_at, error_message
from `your-google-cloud-project.skills_workflow._sw_sync_runs`
order by finished_at desc
```

Si una named query no está habilitada para el tenant, las demás consultas se cargan igualmente y el fallo queda registrado para esa consulta.

#### 5. Dar acceso a los autores de informes {#5-give-report-authors-access}

Conceda el acceso a un grupo de Google, y no a cuentas individuales, siempre que sea posible:

```bash
PROJECT_ID="your-google-cloud-project" \
MEMBER="group:report-authors@example.com" \
./scripts/grant_report_access.sh
```

Esto concede BigQuery Data Viewer y BigQuery Job User. Los autores de informes pueden consultar el dataset; no pueden cambiar el secreto del cargador ni su configuración de Cloud Run.

#### 6. Conectar Google Data Studio {#6-connect-google-data-studio}

1. En Google Data Studio, seleccione **Create → Data source**.
2. Elija el conector **BigQuery** de Google.
3. Seleccione el proyecto de Google Cloud, el dataset `skills_workflow` y la tabla o vista que necesite. Los nombres de las tablas siguen a la named query, de modo que `DE-Projects` pasa a ser `de_projects`.
4. Seleccione **Connect**, revise los tipos de campo y las agregaciones por defecto, después seleccione **Create report** y añada sus gráficos.
5. Repita el proceso para cada origen adicional. Use la combinación de datos para combinaciones sencillas, y una vista de BigQuery para la lógica de negocio que se reutiliza en varios informes.

En Google Data Studio no se introduce ninguna credencial de Skills Workflow. Google IAM controla quién accede a los datos.

---

### Actualizaciones de los datos {#data-updates}

Cloud Scheduler inicia el cargador cada hora, con la programación por defecto `0 * * * *`. Después, cada consulta tiene su propio intervalo de actualización: las consultas operativas cada hora, las demás consultas transaccionales cada cuatro horas y los datos de referencia a diario. Para cambiar un intervalo en un tenant, defina `SW_QUERY_OVERRIDES_JSON` en el job de Cloud Run de ese tenant:

```json
{
  "DE-History": {"enabled": false},
  "DE-TimeSheets": {"refresh_minutes": 30, "order_by_field": "TimeSheetId"}
}
```

Una actualización correcta sustituye la tabla de esa consulta por una instantánea actual completa. Si una carga falla, la tabla anterior se mantiene. `_sw_query_catalog` lista las tablas disponibles y sus intervalos de actualización.

Cuando Skills Workflow añade o cambia un campo devuelto, la siguiente carga correcta actualiza el esquema de la tabla de BigQuery. Seleccione **Refresh fields** en el origen de datos de Google Data Studio para que el nuevo campo aparezca en un informe.

Google Data Studio almacena en caché los resultados de las consultas. Un informe puede mostrar cifras más antiguas que las que contiene BigQuery hasta que se actualiza el informe.

Por tanto, los datos de los informes no son en tiempo real. Google factura el almacenamiento y las consultas de BigQuery al proyecto de Cloud de la agencia. Defina un presupuesto de facturación y una cuota de consultas de BigQuery antes de compartir ampliamente el acceso a los informes.

---

### Documentación relacionada {#related-documentation}

- [Data Extraction API](/docs/build-and-extend/api/data-extraction-api): las named queries que lee el cargador.
