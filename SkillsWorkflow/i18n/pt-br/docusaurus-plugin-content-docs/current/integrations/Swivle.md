---
id: swivle
title: 'Swivle'
description: "O Swivle é o sistema de Digital Asset Management da agência: a biblioteca dos assets criativos aprovados, com os metadados que permitem encontrá-los."
sidebar_label: Swivle
---

### Descrição {#description}

O Swivle é o sistema de Digital Asset Management da agência: a biblioteca onde ficam os assets criativos aprovados, com os metadados que permitem encontrá-los. O Skills Workflow é onde o trabalho que usa esses assets é solicitado e entregue.

Esta integração traz a biblioteca **para dentro do Request**. Em vez de uma sincronização em segundo plano, ela é uma tela de trabalho: quem abre ou atende uma solicitação pesquisa o Swivle, filtra, escolhe os assets de que precisa e os adiciona ao Request como itens de linha, sem sair do Skills Workflow e sem baixar e reenviar nada.

O valor está em o asset nunca precisar ser copiado para ser usado. A biblioteca continua sendo a fonte única do asset e dos seus metadados; o Skills Workflow o referencia. Isso significa que não há uma segunda cópia ficando desatualizada, não há ambiguidade sobre qual versão foi usada e não há troca de contexto para quem faz o trabalho.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A Content Library é um **painel interativo dentro do Request**: é executada quando alguém abre o Request, não de forma agendada.

Quando a pessoa pesquisa ou filtra, o Skills Workflow consulta o Swivle em tempo real e apresenta os resultados. Os assets selecionados são gravados de volta como itens do Request pela API do próprio Skills Workflow. Nada é copiado para o Skills Workflow além da referência e dos metadados necessários para exibi-la.

---

### O Que o Usuário Vê {#what-the-user-sees}

- **Pesquisar** a biblioteca por texto livre e refinar os resultados com filtros vindos dos metadados do próprio Swivle, incluindo mercado e idioma.
- **Navegar** pelos resultados em blocos ou em lista, ordená-los e paginá-los.
- **Inspecionar** os detalhes de cada asset: tipo de asset, nome e formato do arquivo, data de criação, dimensões, resolução, orientação, ponto de contato, canal, status, varejista, marca e referência, além de quem o importou e quem o modificou por último.
- **Reunir** assets em um carrinho e depois adicionar o conteúdo do carrinho ao Request como itens.

Os arquivos de apoio ficam ocultos por padrão, de modo que os resultados mostram os assets que as pessoas realmente procuram, e não todos os artefatos por trás deles.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Uma conta Swivle com acesso à API**, e a conexão configurada no Skills Workflow.
- **Acordo sobre quais campos de metadados do Swivle** devem ser mostrados como colunas e oferecidos como filtros.

---

### Bom Saber {#good-to-know}

- **É uma tela, não uma sincronização.** Nenhum asset é importado para o Skills Workflow em segundo plano; a biblioteca é consultada em tempo real quando alguém a usa.
- **Adicionar um asset cria um item do Request**, que é o que leva a referência adiante para o trabalho.
- **A biblioteca é a fonte da verdade do asset.** Os metadados mostrados no Skills Workflow refletem o que está no Swivle naquele momento.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| Content Library | Workspace | 3 | Ativo | Painel de dashboard incorporado em um Request: pesquisar/navegar pelos assets do Swivle e adicioná-los como itens do request |

Origem: `[Swivle] [Integrations] Content Library v3 (Workspace) {Active}.json`.

#### Como Funciona {#how-it-works}

O Workspace é um dashboard de 12 componentes de UI (caixa de pesquisa, filtros, visualizações em blocos/lista, carrinho, ordenador, paginação etc.) vinculado a uma `DataSourceConfiguration` com cinco fontes de dados:

- **`assets`**: a pesquisa no DAM propriamente dita. A sua fonte de dados `main` é JavaScript inline que chama `SW.executeAPI('POST', 'integration-workflows/7f03ffb3-8a37-45b4-951a-f8369e98ad50/execute', ...)`, passando a pesquisa por texto livre, a paginação e os filtros escolhidos, e mapeia os metadados brutos do asset no DAM (campos como `cf_assetType`, `filename`, `dimension`, `cf_touchPoint`, `cf_channels`, `status`, `cf_retailers`, `cf_brand`, `thumbnailUrl`, `previewUrl`, `originalUrl`) para as colunas da grade.
- **`filters`**: preenche a lista de filtros por meio de uma segunda automação, `integration-workflows/24737319-db17-4145-b9db-a01013f1e5fa/execute` (chamada com o corpo `"GetFilters"`).
- **`request-items`**: SQL sobre o banco de dados do próprio Skills Workflow (`RequestItem` / `RequestItem_Userfields`) para mostrar o que já foi adicionado ao Request atual, incluindo os campos `Zonza 4 ID`, `Zonza 5 ID` e `Zonza Reference`.
- **`markets`** / **`languages`**: consultas SQL simples (tabelas `Market`, `Idiom`).
- Adicionar/remover itens do carrinho chama diretamente a API do próprio Skills Workflow: `POST v3/request-items` para adicionar, `DELETE v3/request-items` (em massa ou individual) para remover.

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- Duas **automações de integration-workflow** do Skills Workflow (ids `7f03ffb3-8a37-45b4-951a-f8369e98ad50` para a pesquisa de assets e `24737319-db17-4145-b9db-a01013f1e5fa` para os filtros) são a ponte real com o Swivle. **Nenhuma das duas está incluída nesta exportação**: este arquivo de Workspace mostra apenas que o dashboard as chama pelo id; não é possível determinar pela exportação como elas se autenticam no Swivle e montam a requisição.
- API do próprio Skills Workflow: `POST /v3/request-items`, `DELETE /v3/request-items`.

#### Configuração {#configuration}

- Não é possível determinar pela exportação: o endpoint do DAM, as credenciais e o mapeamento de campos dos assets ficam todos dentro das duas automações referenciadas, que não fazem parte desta exportação.

#### Questões em Aberto {#open-questions}

- As duas automações das quais o Workspace depende (`7f03ffb3-8a37-45b4-951a-f8369e98ad50`, `24737319-db17-4145-b9db-a01013f1e5fa`) não faziam parte desta exportação, de modo que não é possível determinar as chamadas reais à API do Swivle, a autenticação e o tratamento de erros.
- **Este Workspace é funcionalmente idêntico ao Workspace `Content Library` do [Sitecore](./sitecore)**: ambos chamam os mesmos dois ids de automação acima. A versão do Sitecore chama adicionalmente uma terceira automação (`352a1423-6d00-4ac1-9045-ecf20d510763`).
