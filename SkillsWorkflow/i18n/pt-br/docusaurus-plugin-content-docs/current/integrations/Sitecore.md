---
id: sitecore
title: 'Sitecore'
description: "Assets & Orders e Content Library são dois workspaces dentro do Request para especificar pedidos de publicidade e adicionar assets aprovados como itens."
sidebar_label: Sitecore
---

### Descrição {#description}

**Assets & Orders** e **Content Library** são dois workspaces no `Skills Workflow`.

Eles não são uma troca de dados em segundo plano: são duas telas de trabalho integradas ao próprio Request, para equipes cujo trabalho é fazer pedidos de publicidade em publicações e reutilizar assets aprovados para isso.

- **Assets & Orders** é onde um pedido de publicidade é especificado: o tipo de pedido (impresso, vídeo, banner digital ou master assets), a publicação e a seção em que ele é veiculado, e a especificação de produção exata que essa seção exige: tamanho do anúncio, sangria e margens de segurança. Também controla quando o brief pode ser enviado.
- **Content Library** é onde são encontrados os assets para atender a esse pedido: uma biblioteca pesquisável e filtrável dos assets aprovados da organização, navegada em grade ou em lista, reunida em um carrinho e adicionada ao Request como itens de pedido.

O valor está em o pedido inteiro ser especificado em um único lugar. Tradicionalmente, a especificação fica na ficha técnica de uma publicação, os assets ficam em um sistema de gestão de ativos digitais e o pedido fica em um terceiro lugar, de modo que produzir um pedido significa três ferramentas e muita cópia. Aqui a especificação, a seleção de assets e o pedido são a mesma tela, e o que é selecionado se torna diretamente os itens de linha do próprio Request.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

Os dois workspaces são **painéis interativos dentro do Request**: são executados quando alguém abre o Request, não de forma agendada.

O painel **Assets & Orders** é servido inteiramente a partir dos dados do próprio Skills Workflow: publicações, seções, especificações e os itens do próprio Request.

O painel **Content Library** se conecta à biblioteca de assets da organização para pesquisar, buscar os filtros disponíveis e resolver usuários. Os assets selecionados ali são gravados de volta como itens do Request pela API do próprio Skills Workflow.

---

### O Que o Usuário Vê {#what-the-user-sees}

**Assets & Orders**

- Escolher o tipo de pedido: Print, Video, Digital Banner, Master Assets, ou ver todos.
- Ver os dados de entrega da publicação e a especificação de produção da seção (tamanho do anúncio, altura e largura da sangria, altura e largura de segurança).
- Adicionar pedidos ao brief e enviá-lo.

O controle **Submit** só é habilitado quando há algo novo para enviar: ele compara quando o Request foi alterado pela última vez com quando o seu status mudou pela última vez, de modo que um brief não pode ser enviado duas vezes sem nenhuma alteração entre os envios.

**Content Library**

- Pesquisar a biblioteca de assets por texto livre e refinar com filtros, incluindo mercado e idioma.
- Alternar entre uma visualização em blocos e uma visualização em lista, ordenar e paginar os resultados.
- Adicionar assets a um carrinho e depois adicionar o conteúdo do carrinho ao Request como itens de pedido.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Uma conexão com a biblioteca de assets da organização**, configurada para que a biblioteca possa ser pesquisada e os seus filtros listados.
- **Publicações e seções** cadastradas no Skills Workflow com as suas especificações de produção, já que a tela de pedido as apresenta.
- **Os tipos de pedido** que a agência usa, mapeados para as opções do painel.

---

### Bom Saber {#good-to-know}

- **São telas, não uma sincronização.** Nada acontece em segundo plano; os painéis agem quando alguém os usa.
- **O que é selecionado se torna itens do Request.** Remover um asset do carrinho remove a linha correspondente.
- **O controle Submit é intencionalmente condicional**: se ele aparecer desabilitado, normalmente significa que nada mudou desde o último envio.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| Assets & Orders | Workspace | 43 | Ativo | Painel de seleção do tipo de pedido e de envio do brief de um Request, apoiado inteiramente no banco de dados do próprio Skills Workflow |
| Content Library | Workspace | 2 | Ativo | Painel de pesquisa/navegação/carrinho de assets incorporado em um Request |

Origem: `[Sitecore] [Integrations] Assets & Orders v43 (Workspace) {Active}.json`, `[Sitecore] [Integrations] Content Library v2 (Workspace) {Active}.json`.

#### Como Funciona {#how-it-works}

**Assets & Orders**: toda fonte de dados é SQL simples sobre as tabelas do próprio Skills Workflow, sem chamadas externas:
- `request-items` / `request-detail`: os itens e os detalhes de pedido do Request (idioma, mercado, tamanhos, datas), incluindo os campos personalizados `Zonza Reference` / `Zonza 5 ID`.
- `submit-button-status`: compara o horário da última modificação no Request/RequestDetail com o `Post` mais recente de mudança de status, para decidir se o botão Submit deve ser habilitado (há alterações não salvas desde o último envio).
- `publication-data` / `section-data`: dados de entrega da publicação e especificações da seção (tamanhos de sangria/segurança, tamanho do anúncio) usados para compor o pedido.
- `deliverable-userfields`: os valores permitidos de "Media Type" para um Deliverable.

**Content Library**: um dashboard de 12 componentes de UI (pesquisa, filtros, visualizações em blocos/lista, carrinho) cujas fontes de dados `assets`, `filters` e `users` são JavaScript inline que chama três automações de integration-workflow do Skills Workflow pelo id (nenhuma incluída nesta exportação):
- `integration-workflows/7f03ffb3-8a37-45b4-951a-f8369e98ad50/execute`: pesquisa de assets.
- `integration-workflows/24737319-db17-4145-b9db-a01013f1e5fa/execute`: lista de filtros.
- `integration-workflows/352a1423-6d00-4ac1-9045-ecf20d510763/execute`: lista de usuários; o seu JavaScript nomeia a variável de resposta como `zonzaResult`.

Adicionar/remover itens usa a API do próprio Skills Workflow (`POST`/`DELETE v3/request-items`), o mesmo padrão da Content Library do [Swivle](./swivle).

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- Três automações de integration-workflow do Skills Workflow (ids acima) são a ponte real com a biblioteca de assets externa. **Nenhuma está incluída nesta exportação.**
- API do próprio Skills Workflow: `POST /v3/request-items`, `DELETE /v3/request-items`.

#### Configuração {#configuration}

- Não é possível determinar pela exportação: o endpoint, as credenciais e o mapeamento de campos da biblioteca de assets ficam dentro das três automações referenciadas, nenhuma das quais faz parte desta exportação.

#### Questões em Aberto {#open-questions}

- **Este Workspace é funcionalmente idêntico ao Workspace `Content Library` do [Swivle](./swivle)**: ambos chamam os mesmos ids de automação `7f03ffb3-8a37-45b4-951a-f8369e98ad50` e `24737319-db17-4145-b9db-a01013f1e5fa`, e esta versão chama adicionalmente `352a1423-6d00-4ac1-9045-ecf20d510763` para uma lista de usuários.
- Nada em nenhum dos arquivos exportados faz referência ao produto Sitecore CMS (nenhuma URL do domínio `sitecore`, API ou campo). "Sitecore" aqui é muito provavelmente um nome de cliente/tenant, e não o produto de CMS; não é possível determinar pela exportação.
- As três automações de integration-workflow que fazem o trabalho real não fazem parte desta exportação, de modo que não é possível determinar a sua autenticação nem os sistemas externos que elas chamam.
