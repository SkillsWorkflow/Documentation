---
id: custom-table-importer
title: 'Custom Table Importer'
description: "O Custom Table Importer vigia uma pasta e transforma cada ficheiro Excel aí colocado numa Custom Table no Skills Workflow."
sidebar_label: Custom Table Importer
---

### Descrição {#description}

As agências precisam regularmente de ter no Skills Workflow dados que não vêm de nenhum sistema ligado: uma tabela de preços, um plano de meios, um detalhe de orçamento, uma lista de um cliente, um relatório exportado de outra ferramenta. Construir uma integração dedicada para cada um deles raramente compensa, mas voltar a escrevê-los é pior.

O Custom Table Importer resolve isso. Vigia uma pasta, e cada ficheiro Excel aí colocado torna-se uma [Custom Table](../administration/custom-tables) dentro do Skills Workflow, disponível para vistas, relatórios e dashboards como quaisquer outros dados da plataforma. Sem projeto de integração, sem desenvolvimento: a agência exporta uma folha de cálculo e coloca-a numa pasta.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

O importador corre automaticamente, **uma vez por hora**, sobre uma pasta acordada com a agência.

Em cada execução:

1. Procura na pasta os ficheiros que correspondem à extensão e ao filtro de nome de ficheiro configurados.
2. Lê a primeira folha de cada ficheiro, utilizando a linha de cabeçalho configurada para dar nome às colunas.
3. Cria a custom table no Skills Workflow (o nome da tabela vem do nome do ficheiro, até ao primeiro dígito) e carrega as linhas para ela.
4. Move o ficheiro processado para uma subpasta **Success** ou **Failure**.
5. Envia um resumo da execução por e-mail.

As linhas são carregadas em lotes, pelo que as folhas de cálculo grandes são tratadas sem exceder o tempo limite.

---

### Como os Dados Chegam ao Skills Workflow {#how-the-data-lands-in-skills-workflow}

**O nome do ficheiro decide o nome da tabela.** Tudo o que está antes do primeiro dígito no nome do ficheiro torna-se o nome da custom table. É isto que permite à agência entregar a mesma tabela repetidamente, por exemplo uma exportação datada, e fazê-la chegar sempre ao mesmo sítio.

**A linha de cabeçalho decide as colunas.** A linha configurada como cabeçalho fornece os nomes das colunas; as linhas abaixo dela tornam-se as linhas da tabela.

**Cada carregamento substitui o anterior.** A custom table é recriada em cada importação, pelo que a tabela reflete sempre o ficheiro mais recente, em vez de acumular versões antigas. Isto também significa que o ficheiro tem de estar completo: é uma substituição total, não uma atualização de linhas individuais.

**O texto é limitado.** Os valores com mais de 100 caracteres são truncados ao serem guardados.

---

### Definições Controladas pela Agência {#settings-the-agency-controls}

| Definição | O que faz |
| --- | --- |
| Directory Path | A pasta que é vigiada |
| File Extension | Que ficheiros são recolhidos |
| Filename Contains | Filtro opcional, para que só sejam importados os ficheiros correspondentes |
| File Row Header | Que linha da folha contém os nomes das colunas |
| Chunk Size | Quantas linhas são enviadas por lote |
| Administrator Mail | Endereço que recebe o resumo da execução |

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- A pasta onde os ficheiros serão colocados, acessível ao importador.
- Acordo sobre a nomenclatura dos ficheiros, para que cada ficheiro chegue à custom table pretendida.
- A linha que contém os cabeçalhos das colunas, se não for a primeira.
- Um endereço de e-mail para receber os resumos das execuções.

---

### Monitorização e Tratamento de Erros {#monitoring-and-error-handling}

Cada execução envia um e-mail de resumo com o número de linhas carregadas, os avisos, os erros e o tempo total de execução.

Um ficheiro que não pôde ser totalmente importado é movido para a subpasta **Failure** e pode ser corrigido e colocado de novo. Um ficheiro importado com sucesso é movido para **Success**, o que mantém a pasta de trabalho limpa e dá à agência um registo do que foi processado.

---

### Bom Saber {#good-to-know}

- Só é lida a **primeira folha** de cada ficheiro. As folhas adicionais são ignoradas.
- A importação é uma substituição total da tabela. Tudo o que for removido do ficheiro desaparece da custom table na execução seguinte.
- Como a estrutura da tabela é derivada do ficheiro, alterar as colunas na folha de cálculo altera as colunas no Skills Workflow, o que afeta qualquer vista ou relatório construído sobre ela.
- O importador corre de hora a hora, pelo que um ficheiro colocado logo após uma execução será recolhido na seguinte.
