---
id:  zonza
title: 'Zonza'
description: "Página não publicada. O conteúdo da integração Zonza não está verificado e é mantido apenas para histórico."
sidebar_label: Zonza
unlisted: true
---

:::caution Não publicada: conteúdo não verificado
Esta página está oculta do site.

Não foi encontrada nenhuma integração Zonza na plataforma. O único vestígio do Zonza no código é um
botão num dashboard inicial específico de um cliente que abre `https://skills.zonza.tv/upload/`
num novo separador: uma ligação direta, não uma troca de dados.

O conteúdo abaixo foi copiado da página HR-Link e descreve um feed de colaboradores que esta
integração não fornece. É mantido apenas para histórico. Substitua-o pelo comportamento real
ou elimine o ficheiro.

**Nova pista (2026-08-11):** os Workspaces `Sitecore` e `Swivle` exportados do Marketplace (`Content Library`,
`[Sitecore] [Integrations] Content Library v2 (Workspace) {Active}.json` e
`[Swivle] [Integrations] Content Library v3 (Workspace) {Active}.json`) chamam ambos as mesmas três automações de
integration-workflow do Skills Workflow por id (`7f03ffb3-8a37-45b4-951a-f8369e98ad50`,
`24737319-db17-4145-b9db-a01013f1e5fa` e, apenas na versão Sitecore, `352a1423-6d00-4ac1-9045-ecf20d510763`)
para pesquisar num DAM, listar filtros e listar utilizadores. O JavaScript da lista de utilizadores da versão Sitecore dá à sua variável de
resposta o nome `zonzaResult`, e ambos os workspaces consultam campos personalizados chamados `Zonza Reference` / `Zonza 4 ID` / `Zonza 5 ID`.
Nenhuma das três automações foi incluída nessa exportação, pelo que isto não confirma o que elas chamam, mas é
uma pista concreta de que existe uma ligação real ao Zonza por trás desses Workspaces, o que contradiz "não foi encontrada
nenhuma integração Zonza". Consulte [Sitecore](./sitecore) e [Swivle](./swivle) para ver o que é exportado.
:::

### Descrição {#description}

Esta é a Documentação de como a Integração entre o Zonza e o `Skills Workflow`. Esta documentação destina-se ao Skills Workflow localizado na Cloud.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

No Skills Workflow só serão recebidos os colaboradores de uma empresa, com base no código da Empresa.
Tem de ser instalada localmente uma aplicação adicional para permitir a troca de informação.
O âmbito dos dados trocados nesta integração são os Dados do Utilizador.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

Os dados são trocados através de Views disponíveis no sistema.


**Podem ser mapeados os seguintes campos de Employee:** <br />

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

Estiverem preenchidos, todos os colaboradores terão o mesmo departamento e a mesma tipologia por defeito, mesmo que venha um diferente no ficheiro.

Todos os estados ativos provenientes do HRLink devem ser preenchidos no campo: "User Active Status". Ou seja, o estado de licença como "L" e o ativo como "A".

Os colaboradores que cessaram funções serão inativados automaticamente no Skills Workflow.
O SSO Username será preenchido com o e-mail proveniente do Zonza.
O External ID é preenchido com o e-mail do utilizador apenas na criação.

---

### Conclusão {#conclusion}

O conteúdo deste documento estabelece a base da metodologia de comunicação de dados e de processos entre o Skills Workflow e as Agências. As transferências de dados e de processos atualmente conhecidas estão contidas neste documento, mas poderão ser criadas outras à medida que forem identificadas necessidades adicionais de dados e de processos.
