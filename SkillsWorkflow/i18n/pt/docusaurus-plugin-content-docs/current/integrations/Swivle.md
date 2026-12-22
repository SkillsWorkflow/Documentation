---
id: swivle
title: 'Swivle'
description: "O Swivle é o sistema de Digital Asset Management da agência: a biblioteca onde vivem os assets criativos aprovados, com os metadados que permitem encontrá-los."
sidebar_label: Swivle
---

### Descrição {#description}

O Swivle é o sistema de Digital Asset Management da agência: a biblioteca onde vivem os assets criativos aprovados, com os metadados que permitem encontrá-los. O Skills Workflow é onde o trabalho que usa esses assets é pedido e entregue.

Esta integração traz a biblioteca para **dentro do Request**. Em vez de uma sincronização em segundo plano, é um ecrã de trabalho: quem abre ou satisfaz um pedido pesquisa o Swivle, filtra-o, escolhe os assets de que precisa e adiciona-os ao Request como linhas, sem sair do Skills Workflow e sem descarregar e voltar a carregar nada.

O valor está em o asset nunca ter de ser copiado para ser usado. A biblioteca continua a ser a única origem do asset e dos seus metadados; o Skills Workflow referencia-o. Isto significa que não há uma segunda cópia a ficar desatualizada, não há ambiguidade sobre que versão foi usada e não há mudança de contexto para quem faz o trabalho.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A Content Library é um **painel interativo dentro do Request**: corre quando alguém abre o Request, não de forma agendada.

Quando se pesquisa ou filtra, o Skills Workflow consulta o Swivle em tempo real e apresenta os resultados. Os assets selecionados são escritos de volta como itens do Request através da API do próprio Skills Workflow. Nada é copiado para o Skills Workflow para além da referência e dos metadados necessários para a apresentar.

---

### O Que o Utilizador Vê {#what-the-user-sees}

- **Pesquisar** a biblioteca por texto livre e restringir os resultados com filtros obtidos dos metadados do próprio Swivle, incluindo mercado e idioma.
- **Percorrer** os resultados em mosaicos ou em lista, ordená-los e navegar pelas páginas.
- **Inspecionar** os detalhes de cada asset: tipo de asset, nome e formato do ficheiro, data de criação, dimensões, resolução, orientação, touch point, canal, estado, retalhista, marca e referência, mais quem o importou e quem o modificou pela última vez.
- **Reunir** assets num carrinho e depois adicionar o conteúdo do carrinho ao Request como itens.

Os ficheiros de suporte ficam ocultos por defeito, pelo que os resultados mostram os assets que as pessoas realmente procuram e não todos os artefactos por trás deles.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **Uma conta Swivle com acesso à API** e a ligação configurada no Skills Workflow.
- **Acordo sobre que campos de metadados do Swivle** devem ser mostrados como colunas e oferecidos como filtros.

---

### Bom Saber {#good-to-know}

- **É um ecrã, não uma sincronização.** Nenhum asset é importado para o Skills Workflow em segundo plano; a biblioteca é consultada em tempo real quando alguém a usa.
- **Adicionar um asset cria um item do Request**, que é o que transporta a referência para o trabalho.
- **A biblioteca é a fonte de verdade do asset.** Os metadados mostrados no Skills Workflow refletem o que está no Swivle nesse momento.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| Content Library | Workspace | 3 | Ativo | Painel de dashboard incorporado num Request: pesquisar/percorrer os assets do Swivle e adicioná-los como itens do pedido |

Origem: `[Swivle] [Integrations] Content Library v3 (Workspace) {Active}.json`.

#### Como Funciona {#how-it-works}

O Workspace é um dashboard de 12 componentes de interface (caixa de pesquisa, filtros, vistas de mosaicos/lista, carrinho, ordenação, paginação, etc.) ligados a uma `DataSourceConfiguration` com cinco origens de dados:

- **`assets`**: a própria pesquisa no DAM. A sua origem de dados `main` é JavaScript inline que chama `SW.executeAPI('POST', 'integration-workflows/7f03ffb3-8a37-45b4-951a-f8369e98ad50/execute', ...)`, passando a pesquisa por texto livre, a paginação e os filtros escolhidos, e mapeia os metadados brutos de assets do DAM (campos como `cf_assetType`, `filename`, `dimension`, `cf_touchPoint`, `cf_channels`, `status`, `cf_retailers`, `cf_brand`, `thumbnailUrl`, `previewUrl`, `originalUrl`) para as colunas da grelha.
- **`filters`**: preenche a lista de filtros através de uma segunda automação, `integration-workflows/24737319-db17-4145-b9db-a01013f1e5fa/execute` (chamada com o corpo `"GetFilters"`).
- **`request-items`**: SQL sobre a base de dados do próprio Skills Workflow (`RequestItem` / `RequestItem_Userfields`) para mostrar o que já foi adicionado ao Request atual, incluindo os campos `Zonza 4 ID`, `Zonza 5 ID` e `Zonza Reference`.
- **`markets`** / **`languages`**: pesquisas em SQL simples (tabelas `Market`, `Idiom`).
- Adicionar/remover itens do carrinho chama diretamente a API do próprio Skills Workflow: `POST v3/request-items` para adicionar, `DELETE v3/request-items` (em bloco ou individual) para remover.

#### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- Duas **automações integration-workflow** do Skills Workflow (ids `7f03ffb3-8a37-45b4-951a-f8369e98ad50` para a pesquisa de assets e `24737319-db17-4145-b9db-a01013f1e5fa` para os filtros) são a ponte efetiva para o Swivle. **Nenhuma está incluída nesta exportação**: este ficheiro de Workspace só mostra que o dashboard as chama pelo id; não é possível determinar a partir da exportação como se autenticam no Swivle nem como constroem o pedido.
- API do próprio Skills Workflow: `POST /v3/request-items`, `DELETE /v3/request-items`.

#### Configuração {#configuration}

- Não é possível determinar a partir da exportação: o endpoint do DAM, as credenciais e o mapeamento de campos dos assets estão todos dentro das duas automações referidas, que não fazem parte desta exportação.

#### Questões em Aberto {#open-questions}

- As duas automações de que o Workspace depende (`7f03ffb3-8a37-45b4-951a-f8369e98ad50`, `24737319-db17-4145-b9db-a01013f1e5fa`) não faziam parte desta exportação, pelo que não é possível determinar as chamadas efetivas à API do Swivle, a autenticação nem o tratamento de erros.
- **Este Workspace é funcionalmente idêntico ao Workspace `Content Library` do [Sitecore](./sitecore)**: ambos chamam os mesmos dois ids de automação acima. A versão do Sitecore chama adicionalmente uma terceira automação (`352a1423-6d00-4ac1-9045-ecf20d510763`).
