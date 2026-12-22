---
id: box
title: Box
description: "O Box é onde ficam os arquivos da organização, com os seus próprios controles de compartilhamento, permissões, versionamento e conformidade."
sidebar_label: Box
---

### Descrição {#description}

O Box é onde ficam os arquivos da organização, com os seus próprios controles de compartilhamento, permissões, versionamento e conformidade. O Skills Workflow é onde é conduzido o trabalho ao qual esses arquivos pertencem.

Com a integração, não é preciso abrir mão de nenhum dos dois. Os arquivos continuam no Box, regidos pela segurança do Box e acessíveis a todos os que já trabalham lá, enquanto as pessoas que entregam o trabalho os enviam, visualizam e encontram de dentro do job no Skills Workflow, sem trocar de ferramenta nem procurar a pasta certa.

Duas coisas fazem isso funcionar:

- **A estrutura de pastas se constrói sozinha.** Criar um cliente, um projeto ou um job no Skills Workflow cria a pasta correspondente no Box, aninhada corretamente, seguindo o template da própria agência. Ninguém cria pastas manualmente, e ninguém precisa lembrar a convenção de nomenclatura.
- **Os arquivos são acessados como a pessoa, não como o sistema.** Os uploads e as visualizações são executados com as permissões do Box do próprio usuário, de modo que o que alguém pode ver no Skills Workflow é exatamente o que tem direito de ver no Box.

O resultado é que o arquivo está em um único lugar, uma única vez, com um único conjunto de permissões, e pode ser acessado a partir do job sem que ninguém mantenha uma árvore de pastas paralela.

---

### O Que o Usuário Vê {#what-the-user-sees}

- **As pastas aparecem automaticamente** à medida que clientes, projetos e jobs são criados, seguindo a hierarquia Client → Project → Job → o template de pastas de job da agência.
- **Os arquivos são enviados de dentro do Skills Workflow**, direto para a pasta mapeada do Box.
- **Os arquivos são visualizados no próprio lugar**, sem baixá-los nem abrir o Box.
- **Comentários e anotações** podem ser feitos no arquivo, quando habilitados.
- **Os links compartilhados permanecem consistentes** entre os dois sistemas.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Uma conta Box e um Box App personalizado**, configurado conforme descrito abaixo, com o client id e o secret guardados no Skills Workflow.
- **Um template de pastas de job** que defina as pastas que cada novo job deve receber.
- **Endereços de e-mail correspondentes** entre o Skills Workflow e o Box, já que é assim que um usuário é identificado para agir com as suas próprias permissões.

---

### Bom Saber {#good-to-know}

- **As permissões vêm do Box.** O Skills Workflow não concede acesso a arquivos; um usuário vê o que a sua conta do Box permite.
- **Cada registro armazena a referência da sua pasta do Box**, que é o que liga os dois; veja o campo *Box Folder* abaixo.
- **A criação de pastas de cliente está desligada no momento** nesta configuração; as pastas de projeto e de job não são afetadas. Veja a referência da exportação no fim desta página.

---

## 1. Visão Geral {#1-overview}
A **integração com o Box** permite o gerenciamento automático de pastas e arquivos diretamente da plataforma Skills Workflow, mantendo uma hierarquia sincronizada de clientes, projetos e jobs com o ambiente Box da organização.  
O objetivo é centralizar a gestão de documentos e arquivos no Skills Workflow, mantendo os recursos de colaboração e segurança do Box.

<!-- image: general integration diagram -->

---

## 2. Autenticação {#2-authentication}
A integração usa o fluxo **OAuth2 Client Credentials** configurado em um **Box App** personalizado.

**Configuração necessária no Box App:**
- Habilite as seguintes opções:
  - “Allow as-user header”
  - “Generate user access token”

**Chaves e tokens:**
- O `Client ID` e o `Client Secret` são obtidos no Box App e configurados nos **System Parameters** do Skills Workflow.
- Os tokens de acesso são gerados por um **workflow de automação** no Skills Workflow.
  - Os tokens de aplicação são usados para criar pastas globais.
  - Os tokens de usuário são usados para enviar e acessar arquivos de acordo com as permissões do usuário.
- O **refresh token** é gerenciado automaticamente pelo backend por meio de um workflow de automação.

<!-- image: Box app configuration with enabled options -->

---

## 3. Fluxos Suportados {#3-supported-flows}
- Criação automática de pastas com base na estrutura do Skills:
- Client > Project > Job > template de pastas de Job (Os templates de pastas de Job são definidos nos System Parameters.)
- Os uploads de arquivos são feitos diretamente no Skills pelo **widget do Box** incorporado, respeitando a pasta mapeada do Box.
- Visualização de arquivos diretamente dentro do Skills.
- Sincronização de links compartilhados entre o Box e o Skills.
- Criação automática de pastas quando novos objetos (Clients, Projects, Jobs) são criados no Skills.

<!-- image: folder structure example (Skills > Box) -->

---

## 4. Configuração de Pastas (User Field) {#4-folder-configuration-user-field}
Cada **Job** ou **Document** inclui um *User Field* chamado `Box Folder` que armazena o **Box Folder ID**.  
Esse ID é usado pelo uploader do Box para associar os arquivos enviados à pasta correta.

<!-- image: example of user field "Box Folder" -->

---

## 5. Webhooks {#5-webhooks}
Os webhooks são configurados no **Skills Workflow** para disparar a **criação de pastas no Box** quando documentos ou jobs são criados.  
Esses webhooks são internos ao Skills Workflow e se conectam diretamente aos workflows de automação responsáveis pelo gerenciamento de pastas.

<!-- image: webhook configuration example -->

---

## 6. Workflows de Automação {#6-automation-workflows}
Os **workflows de automação** podem criar e mapear pastas do Box automaticamente.

**Exemplo:**
- **Gatilho:** `Job Created`
- **Ações:**
1. `Create Box Folder`
2. Atualizar o user field `Box Folder` no Job.

Isso garante que todo novo job seja associado imediatamente à sua pasta do Box correspondente, seguindo a hierarquia definida.

<!-- image: automation workflow example -->

---

## 7. Configuração no Skills Workflow {#7-skills-workflow-configuration}

### Ativação Global {#global-activation}
Navegue até:  
`Maintenance > Configurations > System > Preview > Box Integration`  
Habilite a opção: **Enabled**

### Opções Adicionais {#additional-options}
- Habilite **Box Annotations** para permitir comentários diretamente no Box.  
- Defina os **níveis de acesso** aos arquivos de acordo com as funções dos usuários.  
- No nível do documento:  
`Document > Configurations > FileSystem > Enable Box`

### Mapeamento de Usuários {#user-mapping}
- O mapeamento de usuários é baseado no **endereço de e-mail** do perfil do usuário no Skills.  
- O mesmo e-mail precisa existir no Box.  
- O Box App User precisa ter acesso a esses usuários para obter o **Box User ID** deles e executar operações de arquivo com as permissões deles.

<!-- image: configuration screen showing Enable Box and user mapping -->

---

## 8. Erros Comuns e Depuração {#8-common-errors-and-debugging}

| Problema | Causa Provável | Solução |
|--------|----------------|-----------|
| “BoxNoFolderConfigured” | Valor do campo *Box Folder* ausente | Verifique se o workflow de automação criou a pasta corretamente |
| Token expirado | Sessão expirada ou erro de refresh token | Dispare uma nova autenticação OAuth2 |
| Upload não visível no Box | A automação de criação de pasta falhou | Verifique os logs do workflow de automação |
| O usuário não consegue acessar o arquivo | Mapeamento de e-mail incorreto | Confirme que o e-mail do usuário no Box corresponde ao perfil no Skills |
| O webhook não dispara | Configuração incorreta | Revise a configuração do webhook ou do gatilho da automação |

<!-- image: example of automation or integration log output -->

---

## 9. Referência da Exportação do Marketplace {#9-marketplace-export-reference}

### Componentes {#components}

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| Box - Create client folder | Webhook | 1 | Ativo | Dispara na criação de um Commercial Client |
| Box - Create client folder | Automação | 2 | **Desativada** (`active: false` na exportação) | Criaria a pasta do cliente no Box; atualmente desligada |
| Box - Create job folder | Webhook | 1 | Ativo | Dispara na criação de um Deliverable (job) |
| Box - Create job folder | Automação | 3 | Ativa | Cria a pasta do job no Box |
| Box - Create project folder | Webhook | 1 | Ativo | Dispara na criação de um Project |
| Box - Create project folder | Automação | 4 | Ativa | Cria a pasta do projeto no Box |
| Box - Get access token | Automação | 5 | Ativa | Auxiliar compartilhada: obtém um token de acesso do Box corporativo (app) ou por usuário |
| Box - Ziflow - Create temporary shared link | Automação | 1 | Ativa | Cria links compartilhados temporários do Box para uma lista de arquivos, para uso pelo [Ziflow](../ziflow) |
| Box | Parâmetro de Sistema | 1 | Ativo | Credenciais do app do Box (Developer Token, Client Id/Secret, Box Subject Id/Type, Grant Type, Root Folder) |
| Box | Workspace | 1 (Job) / 2 (Project) / 2 (Commercial Client) | Ativo | O painel do Box incorporado mostrado nos registros de Job, Project e Commercial Client |
| GetParentBoxFolderId | Query | 1 | Ativa | Procura o id da pasta pai de um Deliverable, para aninhar a pasta de um job dentro do seu projeto |

Origem: `[Box] [Integrations] Box - Create client folder v1 (Webhook) {Active}.json`, `[Box] [Integrations] Box - Create client folder v2 (Automation) {Active}.json`, `[Box] [Integrations] Box - Create job folder v1 (Webhook) {Active}.json`, `[Box] [Integrations] Box - Create job folder v3 (Automation) {Active}.json`, `[Box] [Integrations] Box - Create project folder v1 (Webhook) {Active}.json`, `[Box] [Integrations] Box - Create project folder v4 (Automation) {Active}.json` (exportado 3 vezes, mesmo conteúdo), `[Box] [Integrations] Box - Get access token v5 (Automation) {Active}.json`, `[Box] [Integrations] Box - Ziflow - Create temporary shared link v1 (Automation) {Active}.json`, `[Box] [Integrations] Box v1 (System Parameter) {Active}.json`, `[Box] [Integrations] Box v1 (Workspace) {Active}.json`, `[Box] [Integrations] Box v2 (Workspace) {Active}.json` (variantes de job/projeto/cliente), `[Box] [Integrations] GetParentBoxFolderId v1 (Query) {Active}.json`.

:::caution A criação de pastas de cliente está desligada
Ao contrário das automações de pastas de job e de projeto, `Box - Create client folder` (v2) é exportada com `"active": false`: o seu webhook continua Ativo e vai disparar, mas a automação que ele chama não vai criar uma pasta. Conforme exportado, os novos clientes não recebem uma pasta automática no Box; apenas os projetos e os jobs recebem.
:::

### Como Funciona {#how-it-works}

- Cada uma das três automações "Create ... folder" chama `Box - Get access token` (via `ExecuteIntegrationWorkflow`) para obter um token no nível do app, depois `POST https://api.box.com/2.0/folders` para criar a pasta (as pastas de job procuram o id da pasta do seu projeto pai via `GetParentBoxFolderId` para ficarem aninhadas corretamente), e grava o id da nova pasta de volta no campo personalizado `Box Folder` do registro (`PUT /api/v3/documentUserFieldValues`).
- `Box - Get access token` troca as credenciais do app do Parâmetro de Sistema `Box` por um token de acesso corporativo (`POST https://api.box.com/oauth2/token`, `grant_type` vindo do parâmetro). Se o chamador passar um cabeçalho `x-userid`, ela adicionalmente procura o e-mail desse usuário do Skills Workflow e resolve o usuário correspondente do Box (`GET https://api.box.com/2.0/users?filter_term=`), para operações que devem ser executadas como essa pessoa, e não como o app.
- `Box - Ziflow - Create temporary shared link` obtém um token de acesso da mesma forma, depois percorre uma lista de arquivos e cria um link compartilhado temporário para cada um (`PUT https://api.box.com/2.0/files/{id}?fields=shared_link`); é isso que leva as visualizações de arquivos do Box para a revisão de provas no [Ziflow](../ziflow).

### Configuração {#configuration}

- Parâmetro de Sistema **`Box`**: `DeveloperAccessToken`, `ClientId`, `ClientSecret`, `BoxSubjectId`, `BoxSubjectType`, `GrantType`, `RootFolder`. Os valores estão ocultados na exportação.
- Campo personalizado **`Box Folder`** em Job/Project/Commercial Client: armazena o id da pasta do Box.

### Questões em Aberto {#open-questions}

- Não é possível determinar pela exportação se o fato de a criação automática de pastas de cliente estar desativada é intencional (por exemplo, as pastas de cliente são criadas de outra forma) ou um descuido.
