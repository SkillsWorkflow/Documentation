---
id: ai-set-up
title: Configurar la IA para un tenant
description: "Cuatro pasos para activar el Asistente de IA en un tenant: instalar el workspace Agents & Skills, instalar los agentes y las skills, activar Enable AI y Enable chat, y comprobar que el asistente responde."
sidebar_label: Configurar la IA
sidebar_position: 2
---

Sigue estos cuatro pasos, en este orden, para activar el Asistente de IA en tu tenant. Necesitas acceso a **Maintenance**.

## 1. Instalar el workspace Agents & Skills

1. Ve a **Maintenance** y escribe **Agents & Skills** en el buscador.
2. Si aparece **Agents & Skills**, ya está instalado. Pasa al paso 2.
3. Si no aparece, ve a **Maintenance → Marketplace**, busca **Agents & Skills** y haz clic en **⊕** en **Actions** para instalarlo.

<figure>

![img-box-shadow](/img/ai/setup/marketplace-agents-and-skills.png)
<figcaption>Agents & Skills en Maintenance → Marketplace</figcaption>
</figure>

## 2. Instalar los agentes y las skills

1. Ve a **Maintenance** y abre **Agents & Skills**.
2. A la izquierda, haz clic en la pestaña **Marketplace**.

   <figure>

   ![img-box-shadow](/img/ai/setup/agents-and-skills-marketplace-tab.png)
   <figcaption>La pestaña Marketplace, a la izquierda de Agents & Skills</figcaption>
   </figure>

3. Haz clic en la flecha de descarga debajo de los filtros y elige **Importar del Marketplace**.
4. Marca todos los elementos de esta lista. Deja **Incluir versiones pendientes** sin marcar.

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
   <figcaption>Importar del Marketplace: marca los elementos de la lista</figcaption>
   </figure>

5. Haz clic en **Revisar importación**.
6. Haz clic en **Importar … elemento(s)** y espera el resultado.

<figure>

![img-box-shadow-popup](/img/ai/setup/review-import-from-marketplace.jpg)
<figcaption>La revisión. Haz clic en Importar … elemento(s) para instalar.</figcaption>
</figure>

## 3. Activar la IA

Tienen que estar activados dos ajustes. **Enable AI** solo no es suficiente: sin **Enable chat**, el asistente no aparece.

1. Ve a **Maintenance → Configuration** y haz clic en la pestaña **System**.
2. Abre **System configuration** y luego **Artificial Intelligence (AI)**.
3. Haz clic en **Enable AI** y actívalo en el panel de la derecha.
4. Haz clic en **Enable chat** y actívalo en el panel de la derecha.
5. Haz clic en la pestaña **Info** y luego en el icono de guardar, a la derecha de la barra de pestañas.

<figure>

![img-box-shadow](/img/ai/setup/system-configuration-enable-ai.png)
<figcaption>Enable AI activado, en el panel de la derecha</figcaption>
</figure>

| Ajuste | ¿Activar? |
|---|---|
| Enable AI | **Sí, obligatorio** |
| Enable chat | **Sí, obligatorio** |
| Enable AI Actions | Opcional. Añade el botón AI Actions a los editores de texto. Consulta [Acciones de IA](/docs/ai/ai-actions). |
| Enable flow logging | No. Solo cuando Soporte lo pida. |

## 4. Comprobar que funciona

1. Recarga la página.
2. Haz clic en el botón del Asistente de IA, en la esquina inferior derecha.
3. Escribe un mensaje y envíalo. El asistente responde.

Los demás usuarios ven el asistente después de recargar la página.

## Si algo no funciona

- **No aparece el botón del Asistente de IA.** Comprueba que **Enable AI** y **Enable chat** están los dos activados, que guardaste en la pestaña **Info**, y recarga la página.
- **La pestaña Marketplace está vacía.** Recarga la página. Si sigue vacía, contacta con Soporte.
- **Falta un agente en el asistente.** Repite el paso 2 y marca ese agente.
- **Un elemento falló en la importación.** Repite el paso 2 para ese elemento.

## Mantener actualizados los agentes y las skills

Las nuevas versiones se publican en el Marketplace. En **Agents & Skills**, en la pestaña **Marketplace**, haz clic en **Actualizaciones** para verlas e instálalas como en el paso 2.

## Artículos relacionados

- [Asistente de IA](/docs/ai/ai-assistant)
- [Agentes de IA](/docs/ai/agents)
- [Acciones de IA](/docs/ai/ai-actions)
- [Instalar componentes desde el Marketplace](/docs/administration/system/install-from-marketplace)
