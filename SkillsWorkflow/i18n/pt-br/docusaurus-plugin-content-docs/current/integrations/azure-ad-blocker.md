---
id: azure-ad-blocker
title: Azure AD Blocker
description: "O tempo não registrado é uma das coisas mais difíceis de corrigir em uma agência."
sidebar_label: Azure AD Blocker
---

### Descrição {#description}

O tempo não registrado é uma das coisas mais difíceis de corrigir em uma agência. Os timesheets são a menor prioridade de todo mundo, os lembretes são ignorados e, quando a lacuna aparece em um relatório, ela já tem semanas; e com ela se vai a capacidade de faturar com precisão, medir a utilização ou confiar no custo de um projeto.

Esta integração dá consequências a esse problema. Quem é obrigado a preencher timesheets e fica em atraso tem o seu **login do Microsoft 365 desabilitado** e o recupera enviando uma solicitação de desbloqueio assim que estiver em dia. É um instrumento intencionalmente duro, e funciona porque torna o registro de tempo o caminho de menor resistência, e não aquilo que sempre pode esperar até amanhã.

As duas metades são automáticas: o bloqueio e a restauração.

---

### Como Funciona {#how-it-works}

**Bloqueio**

O Skills Workflow identifica os usuários ativos que são obrigados a preencher timesheets e estão em atraso e desabilita a conta Microsoft correspondente. O usuário é então marcado no Skills Workflow como bloqueado, de modo que o estado fica visível nos dois sistemas.

**Desbloqueio**

O usuário (ou o seu gestor) abre uma **solicitação de desbloqueio** no Skills Workflow. A criação dessa solicitação é o gatilho (nenhum administrador precisa tratá-la), e a conta Microsoft é reabilitada automaticamente.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Um registro de aplicativo no Microsoft Entra ID**, com as permissões e o client secret descritos abaixo, para que o Skills Workflow possa habilitar e desabilitar contas.
- **Acordo sobre quem está no escopo**: a integração só considera os usuários marcados como obrigados a preencher timesheets.
- **Um processo para as solicitações de desbloqueio**, já que abrir uma é o que restaura o acesso.

---

### Bom Saber {#good-to-know}

- **Apenas os usuários obrigados a preencher timesheets são afetados.** Quem não tem essa obrigação está totalmente fora do escopo.
- **O bloqueio desabilita a conta Microsoft, não a conta do Skills Workflow**: ele remove o acesso ao e-mail e a tudo o mais que está por trás do login corporativo, e é isso que lhe dá efeito.
- **O desbloqueio é imediato e de autoatendimento.** Abrir a solicitação reabilita a conta; ninguém precisa esperar pela TI.
- A conexão depende do client secret do Entra ID abaixo, que expira. Se o bloqueio ou o desbloqueio parar de funcionar silenciosamente, essa credencial é a primeira coisa a verificar.

---

## Configuração no Portal do Azure {#azure-portal-configuration}

Usando o Microsoft Entra ID, é necessário criar um registro de aplicativo para habilitar a autenticação da Integração com o AD, permitindo atualizar usuários:

### Criar um Novo Registro de Aplicativo {#create-new-app-registration}

- Navegue até **App Registration**
- Pressione **New Registration**
- Defina o nome como Mostrado Abaixo
- Pressione **Register**

![img-box-shadow](/img/integrations/azure-ad-blocker/adblocker-app-registrations.png)
<figcaption>Página App registrations com o botão New registration</figcaption>

![img-box-shadow](/img/integrations/azure-ad-blocker/adblocker-register.png)
<figcaption>Formulário Register an application com o nome preenchido</figcaption>

### Permissões de API para a Graph Api {#api-permissions-for-graph-api}

- Navegue até **Api permissions**
- Adicione a seguinte permissão para a Graph Api:
  - User.ManageIdentities.All
  - User.ReadWrite.All
- Conceda o consentimento de administrador para "Tenant Name"

![img-box-shadow](/img/integrations/azure-ad-blocker/adblocker-api-permissions.png)
<figcaption>API permissions com as duas permissões do Microsoft Graph concedidas</figcaption>

> Note que todas as permissões devem ter o **Status** verde.

### Client Secret {#client-secret}

- Navegue até **Certificates & secrets**
- Navegue até a aba **Client Secrets**
- Adicione um novo Client Secret com a maior data de expiração

![img-box-shadow](/img/integrations/azure-ad-blocker/adblocker-client-secret.png)
<figcaption>Aba Client secrets em Certificates & secrets</figcaption>

> Copie o valor da chave logo depois da criação, pois ele só é mostrado uma vez

### Definições {#definitions}

A criação do App Registration deve ter uma combinação dos seguintes:

- TenantId
- ClientId
- Client Secret (criado no passo acima)

![img-box-shadow](/img/integrations/azure-ad-blocker/adblocker-definitions.png)
<figcaption>Visão geral do registro de aplicativo com o client ID e o tenant ID</figcaption>

---

## Instalação {#installation}

Para instalar a integração Azure AD Blocker, vá até o Marketplace e instale o Pacote Azure AD Blocker

### Conteúdo do Pacote {#package-content}

O pacote consiste em:

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| Office365 - Block Missing TimeSheets | Automação | 0 | Ativa | Procura os usuários em atraso e desabilita a conta do Azure AD deles |
| Office365 - Unblock Missing Timesheets | Automação | 0 | Ativa | Reabilita uma conta do Azure AD quando uma solicitação de desbloqueio é criada |
| Get Delinquent Users | Query | 1 | Ativa | Lista os usuários obrigados a preencher timesheets, ativos e com um nome de usuário do AD válido |
| Office365-ShouldBlockUser-Get | Query | 1 | Ativa | Verifica se um único nome de usuário ainda precisa ser bloqueado |
| Office365 - UnblockUserRequest | Webhook | 1 | Ativo | Dispara a automação de desbloqueio quando um `UnblockUserRequest` é criado |
| Office365 - UnblockUserRequest.Create | Webhook | (sem versão) | Ativo | Um segundo webhook apontado diretamente para a URL de execução da mesma automação |

### Como Funciona {#how-it-works-1}

1. **Bloqueio** (`Office365 - Block Missing TimeSheets`, disparada sob demanda por uma requisição HTTP com um `TenantName`; não tem agendador próprio): autentica-se no Azure AD, chama o endpoint de analytics do próprio Skills Workflow para executar `GetDelinquentUsers` (usuários que precisam preencher timesheets, estão ativos e têm um nome de usuário do AD válido) e depois, para cada um, desabilita a conta do Azure AD (`PATCH https://graph.microsoft.com/beta/users/{AdUserName}`, `accountEnabled: false`) e, em caso de sucesso, aplica um patch no flag "está bloqueado no AD" do próprio usuário no Skills Workflow.
2. **Desbloqueio**: o webhook `Office365 - UnblockUserRequest` dispara `Office365 - Unblock Missing Timesheets` sempre que um documento `UnblockUserRequest` é criado. A automação reabilita a conta do Azure AD correspondente (`PATCH https://graph.microsoft.com/beta/users/{userName}`, `accountEnabled: true`).

### Configuração {#configuration}

Nas duas Automações é necessário definir os parâmetros do Azure AD obtidos na Action **AzureAdAuthentication**:

- tenantId
- clientId
- clientSecret

Estes valores são definidos nas automações. Cada um dos dois webhooks carrega ainda o seu próprio segredo. A agência fornece todos eles.
