---
id: ai-set-up
title: Configurar a IA em um tenant
description: "Ative o Assistente de IA em um tenant: instale o workspace Agents & Skills a partir do Marketplace, instale os agentes e as skills padrão, ative Enable AI e Enable chat em Maintenance → Configuration e confirme que o assistente responde."
sidebar_label: Configurar a IA
sidebar_position: 2
---

Configurar a IA em um tenant é instalar os agentes e as skills que eles leem e depois ativar a IA para os usuários do tenant. Os passos abaixo são para um administrador do tenant. O que os usuários fazem depois com o assistente está em [AI Assistant](/docs/ai/ai-assistant).

## Pré-requisitos

- Acesso a **Maintenance**, incluindo **Configuration**, **Marketplace** e a área **AI**.
- O tenant consegue acessar o Marketplace da Skills Workflow.

## Instalar o workspace Agents & Skills

Os agentes e as skills são instalados e mantidos atualizados no workspace **Agents & Skills**.

1. Acesse **Maintenance** e pesquise **Agents & Skills**. Se ele aparecer na área **AI**, passe para a seção seguinte.
2. Caso contrário, acesse **Maintenance → Marketplace** e pesquise **Agents & Skills**. Ele está na categoria **Maintenance**, módulo **Artificial Intelligence (AI)**.
3. Instale-o com **⊕** em **Actions**.

O procedimento completo está em [Instalar componentes do Marketplace](/docs/administration/system/install-from-marketplace).

<figure>

![img-box-shadow](/img/ai/setup/marketplace-agents-and-skills.png)
<figcaption>Agents & Skills em Maintenance → Marketplace, categoria Maintenance, módulo Artificial Intelligence (AI)</figcaption>
</figure>

## Instalar os agentes e as skills

Instale todos os agentes e skills da tabela. São os que a Skills Workflow marca como padrão.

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

1. Acesse **Maintenance** e abra **Agents & Skills**.
2. Abra a aba **Marketplace**, à esquerda. Ela mostra o que o Marketplace oferece a este tenant, com o status de cada agente e skill abaixo do nome.

   <figure>

   ![img-box-shadow](/img/ai/setup/agents-and-skills-marketplace-tab.png)
   <figcaption>A aba Marketplace de Agents & Skills, com o status de cada agente</figcaption>
   </figure>

3. Clique no botão de importar (a seta de download abaixo dos filtros) e escolha **Importar do Marketplace**.
4. Deixe **Incluir versões pendentes** desativado. Selecione os agentes e as skills da tabela e clique em **Revisar importação**.

   <figure>

   ![img-box-shadow-popup](/img/ai/setup/import-from-marketplace.png)
   <figcaption>Importar do Marketplace, com a versão do Marketplace e a versão deste tenant</figcaption>
   </figure>

5. Revise a lista. Nada foi salvo ainda. Cada item mostra o seu status: um item que já está no tenant mostra **Atualização** ou **Sem alterações**, e os itens sem alterações são ignorados.
6. Clique em **Importar … item(ns)**.

<figure>

![img-box-shadow-popup](/img/ai/setup/review-import-from-marketplace.jpg)
<figcaption>Revisar a importação do Marketplace, antes de salvar qualquer coisa</figcaption>
</figure>

No final, um resumo mostra cada item como criado, atualizado, sem alterações, inválido ou com erro. Uma falha não interrompe os demais: importe de novo os itens com erro.

Para instalar um único item, selecione-o na lista e clique em **Instalar vN**.

## Confirmar que não falta nenhuma skill

Na aba **Marketplace**, clique em **Necessários**. Ela lista as skills que um agente instalado usa e que não estão no tenant. Tem de mostrar **0**. Se não mostrar, instale as skills listadas.

## Ativar a IA

1. Acesse **Maintenance → Configuration** e abra a aba **System**.
2. Expanda **System configuration → Artificial Intelligence (AI)**.
3. Clique em cada configuração da tabela e ative-a no painel da direita.

   | Configuração | Ative para |
   |---|---|
   | Enable AI | Permitir todos os recursos de IA. As outras não têm efeito enquanto ela estiver desativada. |
   | Enable chat | Mostrar o painel do Assistente de IA aos usuários. |
   | Enable AI Actions | Mostrar o botão AI Actions nos editores de texto formatado. Veja [Ações de IA](/docs/ai/ai-actions). |

   Deixe **Enable flow logging** desativado. Ative-o só enquanto o Suporte diagnostica um problema.

4. Abra a aba **Info** e clique no ícone de salvar, à direita da barra de abas.

<figure>

![img-box-shadow](/img/ai/setup/system-configuration-enable-ai.png)
<figcaption>Enable AI em Maintenance → Configuration → System → Artificial Intelligence (AI)</figcaption>
</figure>

Os usuários que já estão com a Skills Workflow aberta veem a alteração depois de recarregar a página.

## Confirmar que o assistente responde

1. Recarregue a página.
2. Clique no botão do Assistente de IA, no canto inferior direito.
3. Abra **Agente e contexto**, escolha **Skilio Supervisor** e envie uma mensagem.

Se o botão não aparecer, confirme que **Enable AI** e **Enable chat** estão ativados e salvos. Se faltar um agente na lista, confirme que ele está instalado em **Agents & Skills**.

## Manter os agentes e as skills atualizados

A Skills Workflow publica novas versões dos agentes e das skills no Marketplace. Na aba **Marketplace** de **Agents & Skills**, **Atualizações** lista os itens instalados que têm uma versão aprovada mais recente. Instale-os com **Importar do Marketplace**, como acima, ou um a um com **Atualizar para vN**.

## Artigos relacionados

- [AI Assistant](/docs/ai/ai-assistant)
- [AI Agents](/docs/ai/agents)
- [Ações de IA](/docs/ai/ai-actions)
- [Add Your Own Skills, Agents and Tools](/docs/ai/ai-extend)
- [Instalar componentes do Marketplace](/docs/administration/system/install-from-marketplace)
- [Maintenance](/docs/administration/maintenance)
