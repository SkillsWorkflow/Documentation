---
id: siphon
title: 'Siphon'
description: "Cuando un briefing se marca como Client Approved, la integración Siphon envía sus datos al sistema externo que genera el enlace compartido."
sidebar_label: Siphon
---

### Descripción {#description}

Cuando un cliente aprueba un briefing, los recursos que cubre ese briefing suelen tener que ponerse a disposición de alguien ajeno a Skills Workflow: un socio de producción, un propietario de medios o el propio cliente. Generar ese enlace para compartir es una tarea pequeña, pero es manual y se sitúa justo en el camino entre la aprobación y el inicio real del trabajo.

Esta integración elimina ese paso. En el momento en que un briefing se marca como **Client Approved**, sus datos se entregan al sistema externo que genera el enlace compartido, sin que nadie tenga que pedirlo.

El valor está en el momento y no en el volumen: la aprobación y la disponibilidad pasan a ser el mismo evento, por lo que nada espera a que alguien se acuerde de generar un enlace.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El intercambio es una **única llamada de salida a través de la web**, autenticada con una clave de acceso guardada en la configuración de Skills Workflow. No se necesitan archivos ni ninguna aplicación instalada localmente.

Está **basado en eventos**: se dispara con la propia aprobación y no se envía nada en ningún otro momento.

Tanto la dirección de destino como la clave son configurables y no fijas, por lo que el mismo mecanismo puede apuntar al servicio que la agencia use para generar los enlaces.

---

### Intercambio de Datos (Desde Skills Workflow) {#data-exchange-from-skills-workflow}

**Briefings aprobados → una solicitud de enlace**

Cuando un Request llega a la etapa **Client Approved**, se envía lo siguiente:

| Enviado | Significado |
| --- | --- |
| Identificador y nombre del briefing | Qué briefing se aprobó |
| Nombre del cliente | Quién lo aprobó |
| Nombre y número de la marca | Para qué es |

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **La dirección de destino** del servicio que genera los enlaces compartidos, además de la clave de acceso con la que Skills Workflow se autentica.
- **Una etapa *Client Approved*** en el tipo de documento Request, ya que llegar a ella es lo que dispara la entrega.

---

### A Tener en Cuenta {#good-to-know}

- **Solo la aprobación del cliente la dispara.** Un briefing que se mueve entre cualesquiera otras etapas no envía nada.
- **Skills Workflow no guarda el enlace.** Entrega los datos del briefing; generar y distribuir el enlace es tarea del sistema receptor, por lo que el enlace aparece allí y no en el Request.
- La integración es unidireccional y no espera respuesta: no se escribe ninguna respuesta de vuelta en el briefing.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| Swivle - Request brief shared link | Automatización | 1 | Activa | Reenvía los datos del briefing aprobado a un webhook externo para que se pueda crear un enlace compartido |
| Request to create Brief shared link | Webhook | 1 | Activo | Dispara la automatización cuando la etapa de un Request cambia a "Client Approved" |
| GetBriefData | Consulta | 1 | Activa | Busca el id y el nombre del briefing, el nombre del cliente, y el nombre y el número de la marca |

Origen: `[Siphon] [Integrations] Swivle - Request brief shared link v1 (Automation) {Active}.json`, `[Siphon] [Integrations] Request to create Brief shared link v1 (Webhook) {Active}.json`, `[Siphon] [Integrations] GetBriefData v1 (Query) {Active}.json`.

#### Cómo Funciona {#how-it-works}

1. El webhook escucha los eventos `StageUpdated` en `Skill.Module.BusinessObjects.Request` cuando `toWorkflowStageName` es igual a "Client Approved" y llama a la automatización `Swivle - Request brief shared link` (id `9fa9842e-26ec-4807-9d1b-da1471e8020c`).
2. La automatización lee la clave de configuración `Siphon` (que contiene una URL de destino y una clave de autenticación) y después ejecuta la consulta `GetBriefData` (`POST /api/v3/analytics/named-query/GetBriefData/execute`) con el id del Request, que devuelve `briefId`, `briefName`, `clientName`, `brandName` y `brandNumber`.
3. Envía esos datos con `POST`, como JSON, a la URL guardada en la clave de configuración (`Authorization: Bearer <key>`) y termina.

El nombre de la automatización (`Swivle - Request brief shared link`) indica que se espera que el endpoint receptor cree un enlace compartido en Swivle, el DAM de la agencia (véase la integración [Swivle](./swivle)), pero la exportación solo muestra la llamada de salida a un destino de webhook con el nombre genérico `Siphon`, no el lado receptor.

#### Puntos de Contacto con el Sistema Externo {#external-system-contact-points}

- Webhook de salida: tanto la URL como la clave bearer se leen de la clave de configuración `Siphon` en tiempo de ejecución, no están escritas en el código; el endpoint real no forma parte de la exportación.
- API de analíticas propia de Skills Workflow: `POST /api/v3/analytics/named-query/GetBriefData/execute`.

#### Configuración {#configuration}

- Clave de configuración **`Siphon`**: contiene `webhooksUrl` (el destino de salida) y `key` (token bearer). Los valores no forman parte de la exportación.

#### Preguntas Abiertas {#open-questions}

- A partir de la exportación no se puede determinar qué sistema recibe realmente el webhook "Siphon" ni qué hace con los datos del briefing: el nombre de la automatización sugiere que da lugar a un enlace compartido de Swivle, pero ningún archivo del lado de Swivle lo confirma.
