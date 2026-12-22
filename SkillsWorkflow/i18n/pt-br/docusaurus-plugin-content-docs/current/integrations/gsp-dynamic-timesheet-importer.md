---
id: gsp-dynamic-timesheet-importer
title: 'GSP Dynamics Timesheet Importer'
description: "O GSP Dynamics Timesheet Importer carrega o relatório de timesheets do Dynamics em uma Custom Table no Skills Workflow para views, relatórios e dashboards."
sidebar_label: GSP Timesheet Importer
---

### Descrição {#description}

Quando os timesheets são registrados no Dynamics e não no Skills Workflow, a agência ainda precisa desse tempo visível dentro da plataforma, ao lado dos projetos, dos clientes e dos dados financeiros, para gerar relatórios de utilização, de faturabilidade e de horas entregues.

Este importador cuida disso. Ele coleta o relatório de timesheets do Dynamics e o carrega em uma [Custom Table](../administration/custom-tables) no Skills Workflow, onde pode ser usado por views, relatórios e dashboards como qualquer outro dado da plataforma.

É um feed de relatórios. Não cria timesheets no Skills Workflow e não afeta aprovações nem faturamento.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

O importador roda automaticamente, **uma vez por dia**.

Em cada execução, ele:

1. Conecta-se ao servidor SFTP onde o relatório do Dynamics é publicado e procura o arquivo do relatório de timesheets.
2. Lê o ano no nome do arquivo.
3. Esvazia a custom table correspondente e carrega o arquivo nela.
4. Move o arquivo processado para uma pasta **Success** ou **Failure**.
5. Envia um resumo da execução por e-mail.

As linhas são enviadas em lotes, de modo que um ano inteiro de dados de timesheet é carregado sem estourar o tempo limite.

---

### Como os Dados Chegam ao Skills Workflow {#how-the-data-lands-in-skills-workflow}

**Uma tabela por ano.** O ano é obtido do nome do arquivo e acrescentado ao nome da tabela, de modo que cada ano de dados de timesheet fica na sua própria custom table. Isso mantém as tabelas em um tamanho gerenciável e permite recarregar um único ano sem tocar nos outros.

**Cada carga substitui o ano.** A tabela desse ano é esvaziada antes de o arquivo ser carregado, de modo que ela sempre reflete o relatório mais recente em vez de acumular duplicados. O relatório, portanto, precisa estar completo para o ano que cobre.

**O que cada linha contém:**

| Grupo | Campos |
| --- | --- |
| Funcionário | Employee Name, Employee ID, Reach ID, Title, Employee Division, Department, Division Code |
| Cliente e trabalho | Client, Company, Product, Project Code, Project Name, Project Group Name |
| Período | Transaction Month/Year, Week Number, Period Type, Time Sheet Date, Posting Date, Timesheet Status |
| Categoria | Category Code, Category Name, Line Property, Transaction Text |
| Horas e valor | Hours, Client Hours, Non Client Hours, Billing Rate, Billable Amount, Actuals |
| Totais | Total Hours, Total Hours Client, Total Hours Non Client, Total Billable Amount, Total Billing Value |

---

### Configurações que a Agência Controla {#settings-the-agency-controls}

| Configuração | O que faz |
| --- | --- |
| Host / Port | Endereço do servidor SFTP onde o relatório é publicado |
| Username / Password | Credenciais com as quais o importador se conecta |
| Path | Pasta que contém o relatório |
| Filename Contains | Identifica o relatório de timesheets entre os arquivos dessa pasta |
| File Extension | Quais arquivos são coletados |
| Custom Table Name | Nome base da custom table; o ano é acrescentado a ele |
| Administrator Mail | Endereço que recebe o resumo da execução |

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- O servidor SFTP, a pasta e as credenciais onde o relatório do Dynamics é publicado.
- Uma exportação diária do relatório entregue nessa pasta, com o ano no nome do arquivo.
- Um endereço de e-mail para receber os resumos das execuções.

---

### Monitoramento e Tratamento de Erros {#monitoring-and-error-handling}

Cada execução envia um e-mail de resumo com quantas linhas foram removidas, quantas foram carregadas, os avisos ou erros e o tempo total de execução.

Um arquivo que não pôde ser importado por completo é movido para a pasta **Failure** e pode ser corrigido e entregue novamente. Um arquivo importado com sucesso é movido para **Success**, o que mantém a pasta de trabalho limpa e dá à agência um registro do que foi processado.

---

### Bom Saber {#good-to-know}

- Este é um feed de relatórios somente leitura. Nada no Skills Workflow é criado, aprovado ou faturado a partir dele.
- O ano no nome do arquivo determina qual tabela é substituída. Um arquivo com o ano errado no nome sobrescreverá o ano errado de dados.
- O relatório deve estar completo para o seu ano, porque a tabela é esvaziada antes de cada carga.
- O importador roda uma vez por dia, então os dados no Skills Workflow são tão recentes quanto o último relatório entregue.
