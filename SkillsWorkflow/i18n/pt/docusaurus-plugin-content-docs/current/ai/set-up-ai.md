---
id: ai-set-up
title: Configurar a IA num tenant
description: "Quatro passos para ativar o Assistente de IA num tenant: instalar o workspace Agents & Skills, instalar os agentes e as skills, ligar Enable AI e Enable chat, e confirmar que o assistente responde."
sidebar_label: Configurar a IA
sidebar_position: 2
---

Siga estes quatro passos, por esta ordem, para ativar o Assistente de IA no seu tenant. Precisa de acesso a **Maintenance**.

## 1. Instalar o workspace Agents & Skills

1. Vá a **Maintenance** e escreva **Agents & Skills** na caixa de pesquisa.
2. Se aparecer **Agents & Skills**, já está instalado. Passe ao passo 2.
3. Se não aparecer, vá a **Maintenance → Marketplace**, procure **Agents & Skills** e clique em **⊕** em **Actions** para o instalar.

<figure>

![img-box-shadow](/img/ai/setup/marketplace-agents-and-skills.png)
<figcaption>Agents & Skills em Maintenance → Marketplace</figcaption>
</figure>

## 2. Instalar os agentes e as skills

1. Vá a **Maintenance** e abra **Agents & Skills**.
2. À esquerda, clique no separador **Marketplace**.

   <figure>

   ![img-box-shadow](/img/ai/setup/agents-and-skills-marketplace-tab.png)
   <figcaption>O separador Marketplace, à esquerda de Agents & Skills</figcaption>
   </figure>

3. Clique na seta de descarga por baixo dos filtros e escolha **Importar do Marketplace**.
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

5. Clique em **Rever importação**.
6. Clique em **Importar … item(s)** e aguarde o resultado.

<figure>

![img-box-shadow-popup](/img/ai/setup/review-import-from-marketplace.jpg)
<figcaption>A revisão. Clique em Importar … item(s) para instalar.</figcaption>
</figure>

## 3. Ligar a IA

Têm de estar ligadas duas definições. Só **Enable AI** não chega: sem **Enable chat**, o assistente não aparece.

1. Vá a **Maintenance → Configuration** e clique no separador **System**.
2. Abra **System configuration** e depois **Artificial Intelligence (AI)**.
3. Clique em **Enable AI** e ligue-a no painel da direita.
4. Clique em **Enable chat** e ligue-a no painel da direita.
5. Clique no separador **Info** e depois no ícone de gravar, à direita da barra de separadores.

<figure>

![img-box-shadow](/img/ai/setup/system-configuration-enable-ai.png)
<figcaption>Enable AI ligada, no painel da direita</figcaption>
</figure>

| Definição | Ligar? |
|---|---|
| Enable AI | **Sim, obrigatória** |
| Enable chat | **Sim, obrigatória** |
| Enable AI Actions | Opcional. Acrescenta o botão AI Actions aos editores de texto. Veja [Ações de IA](/docs/ai/ai-actions). |
| Enable flow logging | Não. Só quando o Suporte pedir. |

## 4. Confirmar que funciona

1. Recarregue a página.
2. Clique no botão do Assistente de IA, no canto inferior direito.
3. Escreva uma mensagem e envie-a. O assistente responde.

Os outros utilizadores veem o assistente depois de recarregarem a página.

## Se algo não funcionar

- **O botão do Assistente de IA não aparece.** Confirme que **Enable AI** e **Enable chat** estão as duas ligadas, que gravou no separador **Info**, e recarregue a página.
- **O separador Marketplace está vazio.** Recarregue a página. Se continuar vazio, contacte o Suporte.
- **Falta um agente no assistente.** Repita o passo 2 e marque esse agente.
- **Um item falhou na importação.** Repita o passo 2 para esse item.

## Manter os agentes e as skills atualizados

As novas versões são publicadas no Marketplace. Em **Agents & Skills**, no separador **Marketplace**, clique em **Atualizações** para as ver e instale-as como no passo 2.

## Artigos relacionados

- [Assistente de IA](/docs/ai/ai-assistant)
- [Agentes de IA](/docs/ai/agents)
- [Ações de IA](/docs/ai/ai-actions)
- [Instalar componentes do Marketplace](/docs/administration/system/install-from-marketplace)
