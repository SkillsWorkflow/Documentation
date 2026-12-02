---
id: ai-set-up
title: Configurar a IA num tenant
description: "Ative o Assistente de IA num tenant: instale o workspace Agents & Skills a partir do Marketplace, instale os agentes e as skills por omissão, ligue Enable AI e Enable chat em Maintenance → Configuration e confirme que o assistente responde."
sidebar_label: Configurar a IA
sidebar_position: 2
---

Configurar a IA num tenant é instalar os agentes e as skills que eles leem e depois ligar a IA para os utilizadores do tenant. Os passos abaixo são para um administrador do tenant. O que os utilizadores fazem depois com o assistente está em [Assistente de IA](/docs/ai/ai-assistant).

## Pré-requisitos

- Acesso a **Maintenance**, incluindo **Configuration**, **Marketplace** e a área **AI**.
- O tenant consegue aceder ao Marketplace da Skills Workflow.

## Instalar o workspace Agents & Skills

Os agentes e as skills instalam-se e mantêm-se atualizados no workspace **Agents & Skills**.

1. Vá a **Maintenance** e procure **Agents & Skills**. Se aparecer na área **AI**, passe à secção seguinte.
2. Caso contrário, vá a **Maintenance → Marketplace** e procure **Agents & Skills**. Está na categoria **Maintenance**, módulo **Artificial Intelligence (AI)**.
3. Instale-o com **⊕** em **Actions**.

O procedimento completo está em [Instalar componentes do Marketplace](/docs/administration/system/install-from-marketplace).

<figure>

![img-box-shadow](/img/ai/setup/marketplace-agents-and-skills.png)
<figcaption>Agents & Skills em Maintenance → Marketplace, categoria Maintenance, módulo Artificial Intelligence (AI)</figcaption>
</figure>

## Instalar os agentes e as skills

Instale todos os agentes e skills da tabela. São os que a Skills Workflow marca como predefinidos.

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

1. Vá a **Maintenance** e abra **Agents & Skills**.
2. Abra o separador **Marketplace**, à esquerda. Mostra o que o Marketplace oferece a este tenant, com o estado de cada agente e skill por baixo do nome.

   <figure>

   ![img-box-shadow](/img/ai/setup/agents-and-skills-marketplace-tab.png)
   <figcaption>O separador Marketplace de Agents & Skills, com o estado de cada agente</figcaption>
   </figure>

3. Clique no botão de importar (a seta de descarga por baixo dos filtros) e escolha **Importar do Marketplace**.
4. Deixe **Incluir versões pendentes** desligado. Selecione os agentes e as skills da tabela e clique em **Rever importação**.

   <figure>

   ![img-box-shadow-popup](/img/ai/setup/import-from-marketplace.png)
   <figcaption>Importar do Marketplace, com a versão do Marketplace e a versão deste tenant</figcaption>
   </figure>

5. Reveja a lista. Ainda nada foi gravado. Cada item mostra o seu estado: um item que já está no tenant mostra **Actualização** ou **Sem alterações**, e os itens sem alterações são ignorados.
6. Clique em **Importar … item(s)**.

<figure>

![img-box-shadow-popup](/img/ai/setup/review-import-from-marketplace.jpg)
<figcaption>Rever a importação do Marketplace, antes de gravar o que quer que seja</figcaption>
</figure>

No fim, um resumo mostra cada item como criado, atualizado, sem alterações, inválido ou com erro. Uma falha não interrompe os restantes: importe de novo os itens com erro.

Para instalar um só item, selecione-o na lista e clique em **Instalar vN**.

## Confirmar que não falta nenhuma skill

No separador **Marketplace**, clique em **Necessários**. Lista as skills que um agente instalado usa e que não estão no tenant. Tem de mostrar **0**. Se não mostrar, instale as skills listadas.

## Ligar a IA

1. Vá a **Maintenance → Configuration** e abra o separador **System**.
2. Expanda **System configuration → Artificial Intelligence (AI)**.
3. Clique em cada definição da tabela e ligue-a no painel da direita.

   | Definição | Ligue para |
   |---|---|
   | Enable AI | Permitir todas as funcionalidades de IA. As outras não têm efeito enquanto estiver desligada. |
   | Enable chat | Mostrar o painel do Assistente de IA aos utilizadores. |
   | Enable AI Actions | Mostrar o botão AI Actions nos editores de texto formatado. Veja [Ações de IA](/docs/ai/ai-actions). |

   Deixe **Enable flow logging** desligado. Ligue-o só enquanto o Suporte diagnostica um problema.

4. Abra o separador **Info** e clique no ícone de gravar, à direita da barra de separadores.

<figure>

![img-box-shadow](/img/ai/setup/system-configuration-enable-ai.png)
<figcaption>Enable AI em Maintenance → Configuration → System → Artificial Intelligence (AI)</figcaption>
</figure>

Os utilizadores que já têm a Skills Workflow aberta veem a alteração depois de recarregarem a página.

## Confirmar que o assistente responde

1. Recarregue a página.
2. Clique no botão do Assistente de IA, no canto inferior direito.
3. Abra **Agente e contexto**, escolha **Skilio Supervisor** e envie uma mensagem.

Se o botão não aparecer, confirme que **Enable AI** e **Enable chat** estão ligados e gravados. Se faltar um agente na lista, confirme que está instalado em **Agents & Skills**.

## Manter os agentes e as skills atualizados

A Skills Workflow publica novas versões dos agentes e das skills no Marketplace. No separador **Marketplace** de **Agents & Skills**, **Atualizações** lista os itens instalados que têm uma versão aprovada mais recente. Instale-os com **Importar do Marketplace**, como acima, ou um a um com **Atualizar para vN**.

## Artigos relacionados

- [Assistente de IA](/docs/ai/ai-assistant)
- [Agentes de IA](/docs/ai/agents)
- [Ações de IA](/docs/ai/ai-actions)
- [Adicionar as Suas Skills, Agents e Tools](/docs/ai/ai-extend)
- [Instalar componentes do Marketplace](/docs/administration/system/install-from-marketplace)
- [Maintenance](/docs/administration/maintenance)
