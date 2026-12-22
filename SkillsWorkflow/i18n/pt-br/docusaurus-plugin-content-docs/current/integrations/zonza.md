---
id:  zonza
title: 'Zonza'
description: "Página não publicada. O conteúdo da integração Zonza não foi verificado e é mantido apenas para histórico."
sidebar_label: Zonza
unlisted: true
---

:::caution Não publicada: conteúdo não verificado
Esta página está oculta do site.

Nenhuma integração Zonza foi encontrada na plataforma. O único vestígio do Zonza no código é um
botão em um dashboard inicial específico de um cliente que abre `https://skills.zonza.tv/upload/`
em uma nova aba: um deep link, não uma troca de dados.

O conteúdo abaixo foi copiado da página HR-Link e descreve um feed de funcionários que esta
integração não fornece. Ele é mantido apenas para histórico. Substitua-o pelo comportamento
real ou exclua o arquivo.

**Nova pista (2026-08-11):** os Workspaces `Sitecore` e `Swivle` exportados do Marketplace (`Content Library`,
`[Sitecore] [Integrations] Content Library v2 (Workspace) {Active}.json` e
`[Swivle] [Integrations] Content Library v3 (Workspace) {Active}.json`) chamam ambos, pelo id, as mesmas três automações
de integration-workflow do Skills Workflow (`7f03ffb3-8a37-45b4-951a-f8369e98ad50`,
`24737319-db17-4145-b9db-a01013f1e5fa` e, apenas na versão Sitecore, `352a1423-6d00-4ac1-9045-ecf20d510763`)
para pesquisar em um DAM, listar filtros e listar usuários. O JavaScript de lista de usuários da versão Sitecore dá à sua variável
de resposta o nome `zonzaResult`, e os dois workspaces consultam custom fields chamados `Zonza Reference` / `Zonza 4 ID` / `Zonza 5 ID`.
Nenhuma das três automações foi incluída nessa exportação, então isso não confirma o que elas chamam, mas é
uma pista concreta de que existe uma conexão Zonza real por trás desses Workspaces, contradizendo "nenhuma integração
Zonza foi encontrada". Consulte [Sitecore](./sitecore) e [Swivle](./swivle) para ver o que foi exportado.
:::

### Descrição {#description}

Esta é a Documentação de como a Integração entre o Zonza e o `Skills Workflow`. Esta documentação se refere ao Skills Workflow localizado na Nuvem.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

No Skills Workflow, apenas os funcionários de uma empresa serão recebidos, com base no código da Empresa.
Um aplicativo adicional deve ser instalado localmente para permitir a troca de informações.
O escopo dos dados trocados nesta integração são os Dados do Usuário.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

Os dados são trocados por meio de Views disponíveis no sistema.


**Os seguintes campos de Employee podem ser mapeados:** <br />

Os `Employees` são recebidos pelo Skills Workflow. 

Os novos Employees criados no Zonza são criados automaticamente no Skills Workflow.
Depois da criação, os únicos campos atualizados são "IsActive" e "Termination Date".
Dados de Employees Trocados

Os campos preenchidos no Skills Workflow:

- Name
- UserName
- Company
- Company Code
- Department
- Typology
- E-mail
- Phone
- Hire Date
- IsActive
- SSO Username

Além disso, nas External Settings, se os campos:

- Department External Id
- Typology External Id

Estiverem preenchidos, todos os funcionários terão o mesmo departamento e a mesma tipologia por padrão, mesmo que venha um diferente no arquivo.

Todo status de atividade vindo do HRLink deve ser preenchido no campo: "User Active Status". Ou seja, o status de licença como "L" e o ativo como "A".

Os funcionários desligados serão inativados automaticamente no Skills Workflow.
O SSO Username será preenchido com o e-mail vindo do Zonza.
O External ID é preenchido com o e-mail do usuário apenas na criação.

---

### Conclusão {#conclusion}

O conteúdo deste documento cria a base da metodologia de comunicação de dados e processos entre o Skills Workflow e as Agências. As transferências de dados e de processos conhecidas atualmente estão contidas neste documento, mas outras poderão ser criadas à medida que novas necessidades de dados e processos forem descobertas.
