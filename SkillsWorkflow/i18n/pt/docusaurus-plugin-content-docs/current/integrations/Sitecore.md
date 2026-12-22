---
id: sitecore
title: 'Sitecore'
description: "Assets & Orders e Content Library são dois workspaces dentro do Request para especificar encomendas de publicidade e adicionar assets aprovados como itens."
sidebar_label: Sitecore
---

### Descrição {#description}

**Assets & Orders** e **Content Library** são dois workspaces do `Skills Workflow`.

Não são uma troca de dados em segundo plano: são dois ecrãs de trabalho integrados no próprio Request, para equipas cuja função é colocar encomendas de publicidade em publicações e reutilizar assets aprovados para o fazer.

- **Assets & Orders** é onde se especifica uma encomenda de publicidade: o tipo de encomenda (imprensa, vídeo, banner digital ou master assets), a publicação e a secção em que sai, e a especificação de produção exata que essa secção exige (tamanho do anúncio, sangria e margens de segurança). Também controla quando o briefing pode ser submetido.
- **Content Library** é onde se encontram os assets para satisfazer essa encomenda: uma biblioteca pesquisável e filtrável dos assets aprovados da organização, consultada em grelha ou em lista, reunidos num carrinho e adicionados ao Request como itens de encomenda.

O valor está em toda a encomenda ser especificada num só local. Tradicionalmente, a especificação está na ficha técnica de uma publicação, os assets estão num sistema de gestão de ativos digitais e a encomenda está num terceiro local, pelo que produzir uma encomenda significa três ferramentas e muita cópia. Aqui, a especificação, a seleção de assets e a encomenda são o mesmo ecrã, e o que é selecionado passa diretamente a ser as linhas do próprio Request.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

Ambos os workspaces são **painéis interativos dentro do Request**: correm quando alguém abre o Request, não de forma agendada.

O painel **Assets & Orders** é servido inteiramente a partir dos dados do próprio Skills Workflow: publicações, secções, especificações e os itens do próprio Request.

O painel **Content Library** contacta a biblioteca de assets da organização para pesquisar, para obter os filtros disponíveis e para resolver utilizadores. Os assets aí selecionados são escritos de volta como itens do Request através da API do próprio Skills Workflow.

---

### O Que o Utilizador Vê {#what-the-user-sees}

**Assets & Orders**

- Escolher o tipo de encomenda: Print, Video, Digital Banner, Master Assets, ou ver todos.
- Ver os dados de entrega da publicação e a especificação de produção da secção (tamanho do anúncio, altura e largura da sangria, altura e largura de segurança).
- Adicionar encomendas ao briefing e submetê-lo.

O controlo **Submit** só fica ativo quando há algo novo para submeter: compara o momento em que o Request foi alterado pela última vez com o momento em que o seu estado mudou pela última vez, pelo que um briefing não pode ser submetido duas vezes sem nada ter sido alterado entretanto.

**Content Library**

- Pesquisar a biblioteca de assets por texto livre e restringir com filtros, incluindo mercado e idioma.
- Alternar entre uma vista de mosaicos e uma vista de lista, ordenar e percorrer as páginas de resultados.
- Adicionar assets a um carrinho e depois adicionar o conteúdo do carrinho ao Request como itens de encomenda.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **Uma ligação à biblioteca de assets da organização**, configurada para que a biblioteca possa ser pesquisada e os seus filtros listados.
- **Publicações e secções** registadas no Skills Workflow com as suas especificações de produção, uma vez que o ecrã de encomendas as apresenta.
- **Os tipos de encomenda** que a agência utiliza, mapeados para as opções do painel.

---

### Bom Saber {#good-to-know}

- **São ecrãs, não uma sincronização.** Nada acontece em segundo plano; os painéis atuam quando alguém os usa.
- **O que é selecionado passa a ser itens do Request.** Remover um asset do carrinho remove a linha correspondente.
- **O controlo Submit é intencionalmente condicional**: se aparecer desativado, normalmente significa que nada mudou desde a última submissão.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| Assets & Orders | Workspace | 43 | Ativo | Painel de seleção do tipo de encomenda e de submissão do briefing para um Request, suportado inteiramente pela base de dados do próprio Skills Workflow |
| Content Library | Workspace | 2 | Ativo | Painel de pesquisa/consulta/carrinho de assets incorporado num Request |

Origem: `[Sitecore] [Integrations] Assets & Orders v43 (Workspace) {Active}.json`, `[Sitecore] [Integrations] Content Library v2 (Workspace) {Active}.json`.

#### Como Funciona {#how-it-works}

**Assets & Orders**: todas as origens de dados são SQL simples sobre as tabelas do próprio Skills Workflow, sem chamadas externas:
- `request-items` / `request-detail`: os itens e os detalhes de encomenda do Request (idioma, mercado, tamanhos, datas), incluindo os campos personalizados `Zonza Reference` / `Zonza 5 ID`.
- `submit-button-status`: compara a data de modificação mais recente do Request/RequestDetail com o `Post` de mudança de estado mais recente, para decidir se o botão Submit deve estar ativo (há alterações não guardadas desde a última submissão).
- `publication-data` / `section-data`: dados de entrega da publicação e especificações da secção (tamanhos de sangria/segurança, tamanho do anúncio) usados para compor a encomenda.
- `deliverable-userfields`: os valores de "Media Type" permitidos para um Deliverable.

**Content Library**: um dashboard de 12 componentes de interface (pesquisa, filtros, vistas de mosaicos/lista, carrinho) cujas origens de dados `assets`, `filters` e `users` são JavaScript inline que chama três automações integration-workflow do Skills Workflow pelo id (nenhuma incluída nesta exportação):
- `integration-workflows/7f03ffb3-8a37-45b4-951a-f8369e98ad50/execute`: pesquisa de assets.
- `integration-workflows/24737319-db17-4145-b9db-a01013f1e5fa/execute`: lista de filtros.
- `integration-workflows/352a1423-6d00-4ac1-9045-ecf20d510763/execute`: lista de utilizadores; o seu JavaScript dá à variável de resposta o nome `zonzaResult`.

Adicionar/remover itens usa a API do próprio Skills Workflow (`POST`/`DELETE v3/request-items`), o mesmo padrão da Content Library do [Swivle](./swivle).

#### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- Três automações integration-workflow do Skills Workflow (ids acima) são a ponte efetiva para a biblioteca de assets externa. **Nenhuma está incluída nesta exportação.**
- API do próprio Skills Workflow: `POST /v3/request-items`, `DELETE /v3/request-items`.

#### Configuração {#configuration}

- Não é possível determinar a partir da exportação: o endpoint, as credenciais e o mapeamento de campos da biblioteca de assets estão dentro das três automações referidas, nenhuma das quais faz parte desta exportação.

#### Questões em Aberto {#open-questions}

- **Este Workspace é funcionalmente idêntico ao Workspace `Content Library` do [Swivle](./swivle)**: ambos chamam os mesmos ids de automação `7f03ffb3-8a37-45b4-951a-f8369e98ad50` e `24737319-db17-4145-b9db-a01013f1e5fa`, e esta versão chama adicionalmente `352a1423-6d00-4ac1-9045-ecf20d510763` para uma lista de utilizadores.
- Nada em nenhum dos ficheiros exportados faz referência ao produto Sitecore CMS (nenhum URL, API ou campo do domínio `sitecore`). "Sitecore" é aqui, muito provavelmente, um nome de cliente/tenant e não o produto CMS; não é possível determiná-lo a partir da exportação.
- As três automações integration-workflow que fazem o trabalho real não fazem parte desta exportação, pelo que não é possível determinar a sua autenticação nem o(s) sistema(s) externo(s) que chamam.
