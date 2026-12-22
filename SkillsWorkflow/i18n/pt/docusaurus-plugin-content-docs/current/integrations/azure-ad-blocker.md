---
id: azure-ad-blocker
title: Azure AD Blocker
description: "O tempo não registado é uma das coisas mais difíceis de corrigir numa agência."
sidebar_label: Azure AD Blocker
---

### Descrição {#description}

O tempo não registado é uma das coisas mais difíceis de corrigir numa agência. Os timesheets são a última prioridade de toda a gente, os lembretes são ignorados e, quando a falha se torna visível num relatório, já tem semanas; com ela perde-se a capacidade de faturar com rigor, de medir a utilização ou de confiar no custo de um projeto.

Esta integração dá consequências a esse problema. Quem é obrigado a preencher timesheets e se atrasa fica com o **início de sessão do Microsoft 365 desativado**, e recupera-o submetendo um pedido de desbloqueio depois de ter tudo em dia. É um instrumento intencionalmente contundente, e funciona porque faz do registo de tempo o caminho mais fácil, em vez de ser aquilo que pode sempre esperar até amanhã.

As duas metades são automáticas: o bloqueio e a reposição.

---

### Como Funciona {#how-it-works}

**Bloqueio**

O Skills Workflow identifica os utilizadores ativos que são obrigados a preencher timesheets e estão em atraso, e desativa a conta Microsoft correspondente. O utilizador é depois marcado no Skills Workflow como bloqueado, pelo que o estado fica visível nos dois sistemas.

**Desbloqueio**

O utilizador (ou o seu responsável) abre um **pedido de desbloqueio** no Skills Workflow. A criação desse pedido é o trigger (nenhum administrador tem de o tratar) e a conta Microsoft é reativada automaticamente.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **Um registo de aplicação no Microsoft Entra ID**, com as permissões e o client secret descritos abaixo, para que o Skills Workflow possa ativar e desativar contas.
- **Acordo sobre quem está abrangido**: a integração só considera os utilizadores assinalados como obrigados a preencher timesheets.
- **Um processo para os pedidos de desbloqueio**, uma vez que é a abertura de um pedido que repõe o acesso.

---

### Bom Saber {#good-to-know}

- **Só são afetados os utilizadores obrigados a preencher timesheets.** Quem não tem essa obrigação fica totalmente fora do âmbito.
- **O bloqueio desativa a conta Microsoft, não a conta do Skills Workflow**: retira o acesso ao e-mail e a tudo o resto que está por trás do início de sessão corporativo, e é isso que lhe dá efeito.
- **O desbloqueio é imediato e self-service.** Abrir o pedido reativa a conta; ninguém tem de esperar pelo IT.
- A ligação depende do client secret do Entra ID indicado abaixo, que expira. Se o bloqueio ou o desbloqueio deixarem de funcionar sem aviso, essa credencial é a primeira coisa a verificar.

---

## Configuração no Portal do Azure {#azure-portal-configuration}

No Microsoft Entra ID, é necessário criar um registo de aplicação para permitir a autenticação da Integração com o AD e a atualização de utilizadores:

### Criar um Novo Registo de Aplicação {#create-new-app-registration}

- Navegue até **App Registration**
- Prima **New Registration**
- Defina o nome conforme mostrado abaixo
- Prima **Register**

![img-box-shadow](/img/integrations/azure-ad-blocker/adblocker-app-registrations.png)
<figcaption>Página App registrations com o botão New registration</figcaption>

![img-box-shadow](/img/integrations/azure-ad-blocker/adblocker-register.png)
<figcaption>Formulário Register an application com o nome preenchido</figcaption>

### Permissões de API para a Graph Api {#api-permissions-for-graph-api}

- Navegue até **Api permissions**
- Adicione as seguintes permissões para a Graph Api:
  - User.ManageIdentities.All
  - User.ReadWrite.All
- Conceda o consentimento de administrador para "Tenant Name"

![img-box-shadow](/img/integrations/azure-ad-blocker/adblocker-api-permissions.png)
<figcaption>API permissions com as duas permissões do Microsoft Graph concedidas</figcaption>

> Note que todas as permissões devem ter um **Status** verde.

### Client Secret {#client-secret}

- Navegue até **Certificates & secrets**
- Navegue até ao separador **Client Secrets**
- Adicione um novo Client Secret com a data de expiração mais longa

![img-box-shadow](/img/integrations/azure-ad-blocker/adblocker-client-secret.png)
<figcaption>Separador Client secrets em Certificates & secrets</figcaption>

> Copie o valor da chave logo após a criação, pois só é mostrado uma vez

### Definições {#definitions}

A criação do App Registration deve resultar numa combinação dos seguintes valores:

- TenantId
- ClientId
- Client Secret (criado no passo acima)

![img-box-shadow](/img/integrations/azure-ad-blocker/adblocker-definitions.png)
<figcaption>Vista geral do registo de aplicação com o client ID e o tenant ID</figcaption>

---

## Instalação {#installation}

Para instalar a integração Azure AD Blocker, vá ao Marketplace e instale o pacote Azure AD Blocker

### Conteúdo do Pacote {#package-content}

O pacote exportado (ficheiros de origem do Marketplace abaixo) é composto por:

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| Office365 - Block Missing TimeSheets | Automação | 0 | Ativa | Procura utilizadores em incumprimento e desativa a sua conta do Azure AD |
| Office365 - Unblock Missing Timesheets | Automação | 0 | Ativa | Reativa uma conta do Azure AD quando é criado um pedido de desbloqueio |
| Get Delinquent Users | Query | 1 | Ativa | Lista os utilizadores obrigados a preencher timesheets, ativos, com um nome de utilizador do AD válido |
| Office365-ShouldBlockUser-Get | Query | 1 | Ativa | Verifica se um determinado nome de utilizador ainda tem de ser bloqueado |
| Office365 - UnblockUserRequest | Webhook | 1 | Ativo | Dispara a automação de desbloqueio quando é criado um `UnblockUserRequest` |
| Office365 - UnblockUserRequest.Create | Webhook | (sem versão) | Ativo | Um segundo webhook apontado diretamente para o URL de execução da mesma automação, num tenant `playground-dev`; parece ser um resto de teste/duplicado e não o trigger de produção |

Origem: `[Azure AD Blocker] [Integrations] Block Missing Time Sheets v0 (Automation) {Active}.json`, `[Azure AD Blocker] [Integrations] Unblock Missing Timesheets v0 (Automation) {Active}.json`, `[Azure AD Blocker] [Integrations] Get Delinquent Users v1 (Query) {Active}.json`, `[Azure AD Blocker] [Integrations] Office365-ShouldBlockUser-Get v1 (Query) {Active}.json`, `[Azure AD Blocker] [Integrations] Unblock User Request v1 (Webhook) {Active}.json`, `[Azure AD Blocker] [Integrations] Unblock User Request Create v1 (Webhook) {Active}.json`.

Isto é mais uma Query e mais um Webhook do que as "2 Automações, 1 Query, 1 Webhook" anteriormente documentadas aqui. Ficam acima em vez de serem removidos, uma vez que nada na exportação contradiz a contagem original; está apenas incompleta.

### Como Funciona {#how-it-works-1}

1. **Bloqueio** (`Office365 - Block Missing TimeSheets`, disparada a pedido através de um pedido HTTP que transporta um `TenantName`; não há nenhum agendador nesta exportação, pelo que não é mostrado o que a invoca realmente com uma cadência): autentica-se no Azure AD, chama o endpoint de analytics do próprio Skills Workflow para executar a `GetDelinquentUsers` (utilizadores que têm de preencher timesheets, estão ativos e têm um nome de utilizador do AD válido) e depois, para cada um, desativa a conta do Azure AD (`PATCH https://graph.microsoft.com/beta/users/{AdUserName}`, `accountEnabled: false`) e, em caso de sucesso, altera no Skills Workflow a flag do próprio utilizador "está bloqueado no AD".
2. **Desbloqueio**: o webhook `Office365 - UnblockUserRequest` dispara a `Office365 - Unblock Missing Timesheets` (confirmado pela correspondência do id da automação `e9c93597-a950-4176-8ae5-00e5e95b0d34`) sempre que é criado um documento `UnblockUserRequest`. A automação reativa a conta do Azure AD correspondente (`PATCH https://graph.microsoft.com/beta/users/{userName}`, `accountEnabled: true`).

### Configuração {#configuration}

Em ambas as Automações é necessário definir os parâmetros do Azure AD obtidos, na Action **AzureAdAuthentication**:

- tenantId
- clientId
- clientSecret

:::danger Credenciais encontradas na exportação
As automações exportadas `Block Missing Time Sheets` e `Unblock Missing Timesheets` têm um `tenantId`/`clientId`/`clientSecret` com aspeto de reais incorporados diretamente na action `AzureAdAuthentication`, em vez de os lerem de uma chave de configuração, e os dois ficheiros de Webhook têm os seus próprios valores de `secret` partilhado em texto simples. Nenhum destes valores é reproduzido aqui. Se esta exportação for genuína, trate a credencial da aplicação do Azure AD e os dois segredos de webhook como comprometidos e substitua-os.
:::

### Questões em Aberto {#open-questions}

- Não há nenhum agendador na `Block Missing Time Sheets` nesta exportação, pelo que não é possível determinar o que dispara realmente a verificação periódica (nem com que frequência); sabe-se apenas que espera um pedido HTTP com um parâmetro de query `TenantName`.
- O `Office365 - UnblockUserRequest.Create` aponta para o URL de um tenant `playground-dev` e não tem `automationId`. Não é possível determinar a partir da exportação se continua ativo ou se é um artefacto de teste que ficou esquecido.
