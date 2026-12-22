---
id: custom-table-importer
title: 'Custom Table Importer'
description: "O Custom Table Importer monitora uma pasta e transforma cada arquivo Excel colocado nela em uma Custom Table no Skills Workflow."
sidebar_label: Custom Table Importer
---

### Descrição {#description}

As agências precisam regularmente de dados dentro do Skills Workflow que não vêm de nenhum sistema conectado: uma tabela de preços, um plano de mídia, um detalhamento de orçamento, uma lista de um cliente, um relatório exportado de outra ferramenta. Construir uma integração dedicada para cada um deles raramente compensa, mas digitá-los de novo é pior.

O Custom Table Importer resolve isso. Ele monitora uma pasta, e cada arquivo Excel colocado nela se torna uma [Custom Table](../administration/custom-tables) dentro do Skills Workflow, disponível para views, relatórios e dashboards como qualquer outro dado da plataforma. Sem projeto de integração, sem desenvolvimento: a agência exporta uma planilha e a coloca em uma pasta.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

O importador roda automaticamente, **uma vez por hora**, em uma pasta combinada com a agência.

Em cada execução, ele:

1. Procura na pasta os arquivos que correspondem à extensão e ao filtro de nome de arquivo configurados.
2. Lê a primeira planilha de cada arquivo, usando a linha de cabeçalho configurada para nomear as colunas.
3. Cria a custom table no Skills Workflow (o nome da tabela vem do nome do arquivo, até o primeiro dígito) e carrega as linhas nela.
4. Move o arquivo processado para uma subpasta **Success** ou **Failure**.
5. Envia um resumo da execução por e-mail.

As linhas são enviadas em lotes, de modo que planilhas grandes são tratadas sem estourar o tempo limite.

---

### Como os Dados Chegam ao Skills Workflow {#how-the-data-lands-in-skills-workflow}

**O nome do arquivo decide o nome da tabela.** Tudo o que vem antes do primeiro dígito no nome do arquivo se torna o nome da custom table. É isso que permite à agência entregar a mesma tabela repetidamente, por exemplo uma exportação datada, e fazê-la chegar sempre ao mesmo lugar.

**A linha de cabeçalho decide as colunas.** A linha configurada como cabeçalho fornece os nomes das colunas; as linhas abaixo dela se tornam as linhas da tabela.

**Cada carga substitui a anterior.** A custom table é recriada a cada importação, de modo que a tabela sempre reflete o arquivo mais recente em vez de acumular versões antigas. Isso também significa que o arquivo precisa estar completo: é uma substituição total, não uma atualização de linhas individuais.

**O texto tem limite.** Valores com mais de 100 caracteres são truncados ao serem armazenados.

---

### Configurações que a Agência Controla {#settings-the-agency-controls}

| Configuração | O que faz |
| --- | --- |
| Directory Path | A pasta que é monitorada |
| File Extension | Quais arquivos são coletados |
| Filename Contains | Filtro opcional, para que apenas os arquivos correspondentes sejam importados |
| File Row Header | Qual linha da planilha contém os nomes das colunas |
| Chunk Size | Quantas linhas são enviadas por lote |
| Administrator Mail | Endereço que recebe o resumo da execução |

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- A pasta onde os arquivos serão colocados, acessível pelo importador.
- Um acordo sobre a nomenclatura dos arquivos, para que cada arquivo chegue à custom table pretendida.
- A linha que contém os cabeçalhos das colunas, se não for a primeira.
- Um endereço de e-mail para receber os resumos das execuções.

---

### Monitoramento e Tratamento de Erros {#monitoring-and-error-handling}

Cada execução envia um e-mail de resumo com o número de linhas carregadas, os avisos, os erros e o tempo total de execução.

Um arquivo que não pôde ser importado por completo é movido para a subpasta **Failure** e pode ser corrigido e colocado novamente. Um arquivo importado com sucesso é movido para **Success**, o que mantém a pasta de trabalho limpa e dá à agência um registro do que foi processado.

---

### Bom Saber {#good-to-know}

- Apenas a **primeira planilha** de cada arquivo é lida. As demais planilhas são ignoradas.
- A importação é uma substituição total da tabela. Tudo o que for removido do arquivo desaparece da custom table na execução seguinte.
- Como a estrutura da tabela é derivada do arquivo, alterar as colunas na planilha altera as colunas no Skills Workflow, o que afetará qualquer view ou relatório construído sobre ela.
- O importador roda de hora em hora, então um arquivo colocado logo após uma execução será coletado na seguinte.
