---
id: gsp-dynamic-timesheet-importer
title: 'GSP Dynamics Timesheet Importer'
description: "O GSP Dynamics Timesheet Importer carrega o relatório de timesheets do Dynamics numa Custom Table do Skills Workflow, para vistas, relatórios e dashboards."
sidebar_label: GSP Timesheet Importer
---

### Descrição {#description}

Quando os timesheets são registados no Dynamics e não no Skills Workflow, a agência continua a precisar de ter esse tempo visível dentro da plataforma, ao lado dos projetos, dos clientes e dos dados financeiros, para reportar a utilização, a faturabilidade e as horas entregues.

Este importador trata disso. Recolhe o relatório de timesheets do Dynamics e carrega-o numa [Custom Table](../administration/custom-tables) do Skills Workflow, onde pode ser utilizado por vistas, relatórios e dashboards como quaisquer outros dados da plataforma.

É um feed de reporting. Não cria timesheets no Skills Workflow e não afeta aprovações nem faturação.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

O importador corre automaticamente, **uma vez por dia**.

Em cada execução:

1. Liga-se ao servidor SFTP onde o relatório do Dynamics é publicado e procura o ficheiro do relatório de timesheets.
2. Lê o ano a partir do nome do ficheiro.
3. Esvazia a custom table correspondente e carrega o ficheiro para ela.
4. Move o ficheiro processado para uma pasta **Success** ou **Failure**.
5. Envia um resumo da execução por e-mail.

As linhas são carregadas em lotes, pelo que um ano inteiro de dados de timesheets é carregado sem exceder o tempo limite.

---

### Como os Dados Chegam ao Skills Workflow {#how-the-data-lands-in-skills-workflow}

**Uma tabela por ano.** O ano é retirado do nome do ficheiro e acrescentado ao nome da tabela, pelo que cada ano de dados de timesheets vive na sua própria custom table. Isto mantém as tabelas com um tamanho gerível e permite recarregar um único ano sem tocar nos outros.

**Cada carregamento substitui o ano.** A tabela desse ano é esvaziada antes de o ficheiro ser carregado, pelo que reflete sempre o relatório mais recente, em vez de acumular duplicados. O relatório tem, por isso, de estar completo para o ano que abrange.

**O que cada linha contém:**

| Grupo | Campos |
| --- | --- |
| Colaborador | Employee Name, Employee ID, Reach ID, Title, Employee Division, Department, Division Code |
| Cliente e trabalho | Client, Company, Product, Project Code, Project Name, Project Group Name |
| Período | Transaction Month/Year, Week Number, Period Type, Time Sheet Date, Posting Date, Timesheet Status |
| Categoria | Category Code, Category Name, Line Property, Transaction Text |
| Horas e valor | Hours, Client Hours, Non Client Hours, Billing Rate, Billable Amount, Actuals |
| Totais | Total Hours, Total Hours Client, Total Hours Non Client, Total Billable Amount, Total Billing Value |

---

### Definições Controladas pela Agência {#settings-the-agency-controls}

| Definição | O que faz |
| --- | --- |
| Host / Port | Endereço do servidor SFTP onde o relatório é publicado |
| Username / Password | Credenciais com que o importador se liga |
| Path | Pasta que contém o relatório |
| Filename Contains | Identifica o relatório de timesheets entre os ficheiros dessa pasta |
| File Extension | Que ficheiros são recolhidos |
| Custom Table Name | Nome base da custom table; o ano é-lhe acrescentado |
| Administrator Mail | Endereço que recebe o resumo da execução |

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- O servidor SFTP, a pasta e as credenciais onde o relatório do Dynamics é publicado.
- Uma exportação diária do relatório entregue nessa pasta, com o ano no nome do ficheiro.
- Um endereço de e-mail para receber os resumos das execuções.

---

### Monitorização e Tratamento de Erros {#monitoring-and-error-handling}

Cada execução envia um e-mail de resumo com o número de linhas removidas, o número de linhas carregadas, os avisos ou erros e o tempo total de execução.

Um ficheiro que não pôde ser totalmente importado é movido para a pasta **Failure** e pode ser corrigido e entregue de novo. Um ficheiro importado com sucesso é movido para **Success**, o que mantém a pasta de trabalho limpa e dá à agência um registo do que foi processado.

---

### Bom Saber {#good-to-know}

- Este é um feed de reporting só de leitura. Nada no Skills Workflow é criado, aprovado ou faturado a partir dele.
- O ano no nome do ficheiro determina que tabela é substituída. Um ficheiro com o ano errado no nome substituirá os dados do ano errado.
- O relatório tem de estar completo para o seu ano, porque a tabela é esvaziada antes de cada carregamento.
- O importador corre uma vez por dia, pelo que os dados no Skills Workflow são tão recentes quanto o último relatório entregue.
