---
id: ai-set-up
title: Configurar a IA em um tenant
description: "Quatro passos para ativar o Assistente de IA em um tenant: instalar o workspace Agents & Skills, instalar os agentes e as skills, ativar Enable AI e Enable chat, e confirmar que o assistente responde."
sidebar_label: Configurar a IA
sidebar_position: 2
---

Siga estes quatro passos, nesta ordem, para ativar o Assistente de IA no seu tenant. Você precisa de acesso a **Maintenance**.

## 1. Instalar o workspace Agents & Skills

1. Acesse **Maintenance** e digite **Agents & Skills** na caixa de pesquisa.
2. Se aparecer **Agents & Skills**, ele já está instalado. Passe para o passo 2.
3. Se não aparecer, acesse **Maintenance → Marketplace**, pesquise **Agents & Skills** e clique em **⊕** em **Actions** para instalá-lo.

<figure>

![img-box-shadow](/img/ai/setup/marketplace-agents-and-skills.png)
<figcaption>Agents & Skills em Maintenance → Marketplace</figcaption>
</figure>

## 2. Instalar os agentes e as skills

1. Acesse **Maintenance** e abra **Agents & Skills**.
2. À esquerda, clique na aba **Marketplace**.

   <figure>

   ![img-box-shadow](/img/ai/setup/agents-and-skills-marketplace-tab.png)
   <figcaption>A aba Marketplace, à esquerda de Agents & Skills</figcaption>
   </figure>

3. Clique na seta de download abaixo dos filtros e escolha **Importar do Marketplace**.
4. Marque todos os itens desta lista. Deixe **Incluir versões pendentes** desmarcado.

   | Agentes | Skills |
   |---|---|
   | Skilio-Supervisor | analytics-query-builder |
   | brief-validator | brief-writing |
   | brief-writer | date-time |
   | data-agent | document-batch |
   | document-agent | document-operations |
   | estimate-agent | estimate-contract-operations |
   | user-admin-agent | user-lifecycle |
   | workflow-agent | workflow-operations |
   | writing-agent | workspace-suggestions |

   <figure>

   ![img-box-shadow-popup](/img/ai/setup/import-from-marketplace.png)
   <figcaption>Importar do Marketplace: marque os itens da lista</figcaption>
   </figure>

5. Clique em **Revisar importação**.
6. Clique em **Importar … item(ns)** e aguarde o resultado.

<figure>

![img-box-shadow-popup](/img/ai/setup/review-import-from-marketplace.jpg)
<figcaption>A revisão. Clique em Importar … item(ns) para instalar.</figcaption>
</figure>

## 3. Ativar a IA

Duas configurações precisam estar ativadas. Só **Enable AI** não basta: sem **Enable chat**, o assistente não aparece.

1. Acesse **Maintenance → Configuration** e clique na aba **System**.
2. Abra **System configuration** e depois **Artificial Intelligence (AI)**.
3. Clique em **Enable AI** e ative-a no painel da direita.
4. Clique em **Enable chat** e ative-a no painel da direita.
5. Clique na aba **Info** e depois no ícone de salvar, à direita da barra de abas.

<figure>

![img-box-shadow](/img/ai/setup/system-configuration-enable-ai.png)
<figcaption>Enable AI ativada, no painel da direita</figcaption>
</figure>

| Configuração | Ativar? |
|---|---|
| Enable AI | **Sim, obrigatória** |
| Enable chat | **Sim, obrigatória** |
| Enable AI Actions | Opcional. Adiciona o botão AI Actions aos editores de texto. Veja [Ações de IA](/docs/ai/ai-actions). |
| Enable flow logging | Não. Só quando o Suporte pedir. |

## 4. Confirmar que funciona

1. Recarregue a página.
2. Clique no botão do Assistente de IA, no canto inferior direito.
3. Digite uma mensagem e envie. O assistente responde.

Os outros usuários veem o assistente depois de recarregar a página.

## Se algo não funcionar

- **O botão do Assistente de IA não aparece.** Confirme que **Enable AI** e **Enable chat** estão as duas ativadas, que você salvou na aba **Info**, e recarregue a página.
- **A aba Marketplace está vazia.** Recarregue a página. Se continuar vazia, fale com o Suporte.
- **Falta um agente no assistente.** Repita o passo 2 e marque esse agente.
- **Um item falhou na importação.** Repita o passo 2 para esse item.

## Manter os agentes e as skills atualizados

As novas versões são publicadas no Marketplace. Em **Agents & Skills**, na aba **Marketplace**, clique em **Atualizações** para vê-las e instale-as como no passo 2.

## Artigos relacionados

- [AI Assistant](/docs/ai/ai-assistant)
- [AI Agents](/docs/ai/agents)
- [Ações de IA](/docs/ai/ai-actions)
- [Instalar componentes do Marketplace](/docs/administration/system/install-from-marketplace)
