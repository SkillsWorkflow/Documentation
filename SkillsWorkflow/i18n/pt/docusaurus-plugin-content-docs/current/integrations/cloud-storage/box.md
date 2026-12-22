---
id: box
title: Box
description: "O Box é onde vivem os ficheiros da organização, com os seus próprios controlos de partilha, permissões, versões e conformidade."
sidebar_label: Box
---

### Descrição {#description}

O Box é onde vivem os ficheiros da organização, com os seus próprios controlos de partilha, permissões, versões e conformidade. O Skills Workflow é onde é gerido o trabalho a que esses ficheiros pertencem.

Com a integração, não é preciso abdicar de nenhum dos dois. Os ficheiros ficam no Box, regidos pela segurança do Box e acessíveis a todos os que já lá trabalham, enquanto quem entrega o trabalho os carrega, pré-visualiza e encontra a partir do job no Skills Workflow, sem mudar de ferramenta nem andar à procura da pasta certa.

Há duas coisas que tornam isto possível:

- **A estrutura de pastas constrói-se sozinha.** Criar um cliente, um projeto ou um job no Skills Workflow cria a pasta correspondente no Box, corretamente aninhada, seguindo o modelo da própria agência. Ninguém cria pastas à mão, e ninguém tem de se lembrar da convenção de nomes.
- **Os ficheiros são acedidos em nome da pessoa, não do sistema.** Os carregamentos e as pré-visualizações correm com as permissões do Box do próprio utilizador, pelo que aquilo que alguém consegue ver no Skills Workflow é exatamente aquilo que tem direito a ver no Box.

O resultado é que o ficheiro está num só local, uma só vez, com um só conjunto de permissões, e é acessível a partir do job sem ninguém manter uma árvore de pastas paralela.

---

### O Que o Utilizador Vê {#what-the-user-sees}

- **As pastas aparecem automaticamente** à medida que são criados clientes, projetos e jobs, seguindo a hierarquia Cliente → Projeto → Job → modelo de pastas de job da agência.
- **Os ficheiros são carregados a partir do Skills Workflow**, diretamente para a pasta do Box mapeada.
- **Os ficheiros são pré-visualizados no local**, sem os descarregar nem abrir o Box.
- **Podem ser feitos comentários e anotações** no ficheiro, quando ativados.
- **As ligações partilhadas mantêm-se consistentes** entre os dois sistemas.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **Uma conta Box e uma Box App personalizada**, configurada como descrito abaixo, com o client id e o secret guardados no Skills Workflow.
- **Um modelo de pastas de job** que defina as pastas que cada novo job deve receber.
- **Endereços de e-mail coincidentes** entre o Skills Workflow e o Box, uma vez que é assim que um utilizador é identificado para atuar com as suas próprias permissões.

---

### Bom Saber {#good-to-know}

- **As permissões vêm do Box.** O Skills Workflow não concede acesso a ficheiros; um utilizador vê o que a sua conta do Box permite.
- **Cada registo guarda a referência da sua pasta do Box**, que é o que liga os dois; veja o campo *Box Folder* abaixo.
- **A criação de pastas de cliente está atualmente desligada** nesta configuração; as pastas de projeto e de job não são afetadas. Consulte a referência da exportação no fim desta página.

---

## 1. Visão Geral {#1-overview}
A **integração com o Box** permite a gestão automática de pastas e ficheiros diretamente a partir da plataforma Skills Workflow, mantendo uma hierarquia sincronizada de clientes, projetos e jobs com o ambiente Box da organização.  
O objetivo é centralizar a gestão de documentos e ficheiros no Skills Workflow, mantendo as funcionalidades de colaboração e segurança do Box.

<!-- image: general integration diagram -->

---

## 2. Autenticação {#2-authentication}
A integração usa o fluxo **OAuth2 Client Credentials** configurado numa **Box App** personalizada.

**Configuração necessária na Box App:**
- Ativar as seguintes opções:
  - “Allow as-user header”
  - “Generate user access token”

**Chaves e tokens:**
- O `Client ID` e o `Client Secret` são obtidos na Box App e configurados nos **System Parameters** do Skills Workflow.
- Os tokens de acesso são gerados através de um **automation workflow** no Skills Workflow.
  - Os tokens de aplicação são usados para criar pastas globais.
  - Os tokens de utilizador são usados para carregar e aceder a ficheiros de acordo com as permissões do utilizador.
- O **refresh token** é gerido automaticamente pelo backend através de um automation workflow.

<!-- image: Box app configuration with enabled options -->

---

## 3. Fluxos Suportados {#3-supported-flows}
- Criação automática de pastas com base na estrutura do Skills:
- Cliente > Projeto > Job > Modelo de pastas de job (os modelos de pastas de job são definidos nos System Parameters.)
- Os carregamentos de ficheiros são feitos diretamente no Skills através do **widget do Box** incorporado, respeitando a pasta do Box mapeada.
- Pré-visualização de ficheiros diretamente no Skills.
- Sincronização das ligações partilhadas entre o Box e o Skills.
- Criação automática de pastas quando são criados novos objetos (Clientes, Projetos, Jobs) no Skills.

<!-- image: folder structure example (Skills > Box) -->

---

## 4. Configuração da Pasta (User Field) {#4-folder-configuration-user-field}
Cada **Job** ou **Document** inclui um *User Field* chamado `Box Folder` que guarda o **Box Folder ID**.  
Este ID é usado pelo uploader do Box para associar os ficheiros carregados à pasta correta.

<!-- image: example of user field "Box Folder" -->

---

## 5. Webhooks {#5-webhooks}
Os webhooks são configurados no **Skills Workflow** para disparar a **criação de pastas no Box** quando são criados documentos ou jobs.  
Estes webhooks são internos ao Skills Workflow e ligam-se diretamente aos automation workflows responsáveis pela gestão de pastas.

<!-- image: webhook configuration example -->

---

## 6. Automation Workflows {#6-automation-workflows}
Os **automation workflows** podem criar e mapear automaticamente pastas do Box.

**Exemplo:**
- **Trigger:** `Job Created`
- **Ações:**
1. `Create Box Folder`
2. Atualizar o user field `Box Folder` no Job.

Isto garante que cada novo job fica imediatamente associado à pasta do Box correspondente, seguindo a hierarquia definida.

<!-- image: automation workflow example -->

---

## 7. Configuração do Skills Workflow {#7-skills-workflow-configuration}

### Ativação Global {#global-activation}
Navegue até:  
`Maintenance > Configurations > System > Preview > Box Integration`  
Ative a opção: **Enabled**

### Opções Adicionais {#additional-options}
- Ative **Box Annotations** para permitir comentar diretamente no Box.  
- Defina os **níveis de acesso** aos ficheiros de acordo com os perfis dos utilizadores.  
- Ao nível do documento:  
`Document > Configurations > FileSystem > Enable Box`

### Mapeamento de Utilizadores {#user-mapping}
- O mapeamento de utilizadores baseia-se no **endereço de e-mail** do perfil do utilizador no Skills.  
- O mesmo e-mail tem de existir no Box.  
- O Box App User tem de ter acesso a estes utilizadores para obter o seu **Box User ID** e fazer operações sobre ficheiros com as permissões deles.

<!-- image: configuration screen showing Enable Box and user mapping -->

---

## 8. Erros Comuns e Depuração {#8-common-errors-and-debugging}

| Problema | Causa Provável | Solução |
|--------|----------------|-----------|
| “BoxNoFolderConfigured” | Falta o valor do campo *Box Folder* | Verifique se o automation workflow criou a pasta corretamente |
| Token expirado | Sessão expirada ou erro no refresh token | Dispare uma nova autenticação OAuth2 |
| Carregamento não visível no Box | A automação de criação de pastas falhou | Consulte os logs do automation workflow |
| O utilizador não consegue aceder ao ficheiro | Mapeamento de e-mail incorreto | Confirme que o e-mail do utilizador no Box coincide com o do perfil no Skills |
| O webhook não dispara | Configuração incorreta | Reveja a configuração do webhook ou do trigger da automação |

<!-- image: example of automation or integration log output -->

---

## 9. Referência da Exportação do Marketplace {#9-marketplace-export-reference}

### Componentes {#components}

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| Box - Create client folder | Webhook | 1 | Ativo | Dispara na criação de um Commercial Client |
| Box - Create client folder | Automação | 2 | **Desativada** (`active: false` na exportação) | Criaria a pasta do Box do cliente; atualmente desligada |
| Box - Create job folder | Webhook | 1 | Ativo | Dispara na criação de um Deliverable (job) |
| Box - Create job folder | Automação | 3 | Ativa | Cria a pasta do Box do job |
| Box - Create project folder | Webhook | 1 | Ativo | Dispara na criação de um Project |
| Box - Create project folder | Automação | 4 | Ativa | Cria a pasta do Box do projeto |
| Box - Get access token | Automação | 5 | Ativa | Auxiliar partilhado: obtém um token de acesso do Box de empresa (app) ou por utilizador |
| Box - Ziflow - Create temporary shared link | Automação | 1 | Ativa | Cria ligações partilhadas temporárias do Box para uma lista de ficheiros, para uso pelo [Ziflow](../ziflow) |
| Box | Parâmetro de Sistema | 1 | Ativo | Credenciais da app do Box (Developer Token, Client Id/Secret, Box Subject Id/Type, Grant Type, Root Folder) |
| Box | Workspace | 1 (Job) / 2 (Project) / 2 (Commercial Client) | Ativo | O painel do Box incorporado mostrado nos registos de Job, Project e Commercial Client |
| GetParentBoxFolderId | Query | 1 | Ativa | Procura o id da pasta-mãe de um Deliverable, para aninhar a pasta de um job dentro da do seu projeto |

Origem: `[Box] [Integrations] Box - Create client folder v1 (Webhook) {Active}.json`, `[Box] [Integrations] Box - Create client folder v2 (Automation) {Active}.json`, `[Box] [Integrations] Box - Create job folder v1 (Webhook) {Active}.json`, `[Box] [Integrations] Box - Create job folder v3 (Automation) {Active}.json`, `[Box] [Integrations] Box - Create project folder v1 (Webhook) {Active}.json`, `[Box] [Integrations] Box - Create project folder v4 (Automation) {Active}.json` (exportado 3 vezes, com o mesmo conteúdo), `[Box] [Integrations] Box - Get access token v5 (Automation) {Active}.json`, `[Box] [Integrations] Box - Ziflow - Create temporary shared link v1 (Automation) {Active}.json`, `[Box] [Integrations] Box v1 (System Parameter) {Active}.json`, `[Box] [Integrations] Box v1 (Workspace) {Active}.json`, `[Box] [Integrations] Box v2 (Workspace) {Active}.json` (variantes de job/projeto/cliente), `[Box] [Integrations] GetParentBoxFolderId v1 (Query) {Active}.json`.

:::caution A criação de pastas de cliente está desligada
Ao contrário das automações de pastas de job e de projeto, a `Box - Create client folder` (v2) é exportada com `"active": false`. O seu webhook continua Ativo e dispara, mas a automação que chama não cria nenhuma pasta. Tal como exportada, os novos clientes não recebem uma pasta do Box automática; só os projetos e os jobs recebem.
:::

### Como Funciona {#how-it-works}

- Cada uma das três automações "Create ... folder" chama a `Box - Get access token` (através de `ExecuteIntegrationWorkflow`) para obter um token ao nível da app, e depois `POST https://api.box.com/2.0/folders` para criar a pasta (as pastas de job procuram o id da pasta do seu projeto-pai através da `GetParentBoxFolderId` para ficarem corretamente aninhadas), e escreve o id da nova pasta de volta no campo personalizado `Box Folder` do registo (`PUT /api/v3/documentUserFieldValues`).
- A `Box - Get access token` troca as credenciais da app do Parâmetro de Sistema `Box` por um token de acesso de empresa (`POST https://api.box.com/oauth2/token`, `grant_type` do parâmetro). Se o chamador passar um cabeçalho `x-userid`, procura adicionalmente o e-mail desse utilizador do Skills Workflow e resolve o utilizador do Box correspondente (`GET https://api.box.com/2.0/users?filter_term=`), para as operações que devem correr em nome dessa pessoa e não da app.
- A `Box - Ziflow - Create temporary shared link` obtém um token de acesso da mesma forma, e depois percorre uma lista de ficheiros e cria uma ligação partilhada temporária para cada um (`PUT https://api.box.com/2.0/files/{id}?fields=shared_link`); é isto que alimenta as pré-visualizações de ficheiros do Box no proofing do [Ziflow](../ziflow).

### Configuração {#configuration}

- Parâmetro de Sistema **`Box`**: `DeveloperAccessToken`, `ClientId`, `ClientSecret`, `BoxSubjectId`, `BoxSubjectType`, `GrantType`, `RootFolder`. Os valores estão ocultados na exportação.
- Campo personalizado **`Box Folder`** em Job/Project/Commercial Client: guarda o id da pasta do Box.

### Questões em Aberto {#open-questions}

- Não é possível determinar a partir da exportação se a desativação da criação automática de pastas de cliente é intencional (por exemplo, as pastas de cliente são criadas de outra forma) ou um lapso.
