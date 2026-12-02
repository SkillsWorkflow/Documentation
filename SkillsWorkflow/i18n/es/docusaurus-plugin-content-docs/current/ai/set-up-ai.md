---
id: ai-set-up
title: Configurar la IA para un tenant
description: "Activa el Asistente de IA en un tenant: instala el workspace Agents & Skills desde el Marketplace, instala los agentes y las skills por defecto, activa Enable AI y Enable chat en Maintenance → Configuration y comprueba que el asistente responde."
sidebar_label: Configurar la IA
sidebar_position: 2
---

Configurar la IA en un tenant consiste en instalar los agentes y las skills que leen, y después activar la IA para los usuarios del tenant. Los pasos siguientes son para un administrador del tenant. Lo que los usuarios hacen después con el asistente está en [Asistente de IA](/docs/ai/ai-assistant).

## Requisitos previos

- Acceso a **Maintenance**, incluidos **Configuration**, **Marketplace** y el área **AI**.
- El tenant puede acceder al Marketplace de Skills Workflow.

## Instalar el workspace Agents & Skills

Los agentes y las skills se instalan y se mantienen actualizados desde el workspace **Agents & Skills**.

1. Ve a **Maintenance** y busca **Agents & Skills**. Si aparece en el área **AI**, pasa a la sección siguiente.
2. Si no aparece, ve a **Maintenance → Marketplace** y busca **Agents & Skills**. Está en la categoría **Maintenance**, módulo **Artificial Intelligence (AI)**.
3. Instálalo con **⊕** en **Actions**.

El procedimiento completo está en [Instalar componentes desde el Marketplace](/docs/administration/system/install-from-marketplace).

<figure>

![img-box-shadow](/img/ai/setup/marketplace-agents-and-skills.png)
<figcaption>Agents & Skills en Maintenance → Marketplace, categoría Maintenance, módulo Artificial Intelligence (AI)</figcaption>
</figure>

## Instalar los agentes y las skills

Instala todos los agentes y skills de la tabla. Son los que Skills Workflow marca como predeterminados.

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

1. Ve a **Maintenance** y abre **Agents & Skills**.
2. Abre la pestaña **Marketplace**, a la izquierda. Muestra lo que el Marketplace ofrece a este tenant, con el estado de cada agente y skill debajo de su nombre.

   <figure>

   ![img-box-shadow](/img/ai/setup/agents-and-skills-marketplace-tab.png)
   <figcaption>La pestaña Marketplace de Agents & Skills, con el estado de cada agente</figcaption>
   </figure>

3. Haz clic en el botón de importar (la flecha de descarga debajo de los filtros) y elige **Importar del Marketplace**.
4. Deja desactivado **Incluir versiones pendientes**. Selecciona los agentes y las skills de la tabla y haz clic en **Revisar importación**.

   <figure>

   ![img-box-shadow-popup](/img/ai/setup/import-from-marketplace.png)
   <figcaption>Importar del Marketplace, con la versión del Marketplace y la versión de este tenant</figcaption>
   </figure>

5. Revisa la lista. Todavía no se ha guardado nada. Cada elemento muestra su estado: un elemento que ya está en el tenant muestra **Actualización** o **Sin cambios**, y los elementos sin cambios se omiten.
6. Haz clic en **Importar … elemento(s)**.

<figure>

![img-box-shadow-popup](/img/ai/setup/review-import-from-marketplace.jpg)
<figcaption>Revisar importación del Marketplace, antes de guardar nada</figcaption>
</figure>

Al terminar, un resumen muestra cada elemento como creado, actualizado, sin cambios, no válido o con error. Un fallo no detiene el resto: vuelve a importar los elementos con error.

Para instalar un solo elemento, selecciónalo en la lista y haz clic en **Instalar vN**.

## Comprobar que no falta ninguna skill

En la pestaña **Marketplace**, haz clic en **Necesarios**. Muestra las skills que usa un agente instalado y que no están en el tenant. Debe mostrar **0**. Si no es así, instala las skills que aparecen.

## Activar la IA

1. Ve a **Maintenance → Configuration** y abre la pestaña **System**.
2. Despliega **System configuration → Artificial Intelligence (AI)**.
3. Haz clic en cada ajuste de la tabla y actívalo en el panel de la derecha.

   | Ajuste | Actívalo para |
   |---|---|
   | Enable AI | Permitir todas las funciones de IA. Los demás no tienen efecto mientras está desactivado. |
   | Enable chat | Mostrar el panel del Asistente de IA a los usuarios. |
   | Enable AI Actions | Mostrar el botón AI Actions en los editores de texto enriquecido. Consulta [Acciones de IA](/docs/ai/ai-actions). |

   Deja **Enable flow logging** desactivado. Actívalo solo mientras Soporte diagnostica un problema.

4. Abre la pestaña **Info** y haz clic en el icono de guardar, a la derecha de la barra de pestañas.

<figure>

![img-box-shadow](/img/ai/setup/system-configuration-enable-ai.png)
<figcaption>Enable AI en Maintenance → Configuration → System → Artificial Intelligence (AI)</figcaption>
</figure>

Los usuarios que ya tienen Skills Workflow abierto ven el cambio después de recargar la página.

## Comprobar que el asistente responde

1. Recarga la página.
2. Haz clic en el botón del Asistente de IA, en la esquina inferior derecha.
3. Abre **Agente y contexto**, elige **Skilio Supervisor** y envía un mensaje.

Si el botón no aparece, comprueba que **Enable AI** y **Enable chat** están activados y guardados. Si falta un agente en la lista, comprueba que está instalado en **Agents & Skills**.

## Mantener actualizados los agentes y las skills

Skills Workflow publica nuevas versiones de los agentes y las skills en el Marketplace. En la pestaña **Marketplace** de **Agents & Skills**, **Actualizaciones** muestra los elementos instalados que tienen una versión aprobada más reciente. Instálalos con **Importar del Marketplace**, como arriba, o uno a uno con **Actualizar a vN**.

## Artículos relacionados

- [Asistente de IA](/docs/ai/ai-assistant)
- [Agentes de IA](/docs/ai/agents)
- [Acciones de IA](/docs/ai/ai-actions)
- [Añadir tus Propias Skills, Agents y Tools](/docs/ai/ai-extend)
- [Instalar componentes desde el Marketplace](/docs/administration/system/install-from-marketplace)
- [Maintenance](/docs/administration/maintenance)
