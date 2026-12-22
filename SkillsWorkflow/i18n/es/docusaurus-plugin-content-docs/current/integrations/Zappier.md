---
id: zappier
title: 'Zappier'
description: "Visto es el sistema externo de producción de impresión."
sidebar_label: Zappier
---

:::info Esta es la mitad de salida de la integración con Visto
A pesar de que el paquete del Marketplace se llama "Zappier" (y de que sus archivos llevan el prefijo `Zappier-`), el nombre interno, la categoría (`Visto-Integration`) y el comportamiento de cada componente muestran que este es el lado de **salida** de la integración de producción de impresión [Visto](./visto): notifica a Visto la creación de jobs y los cambios de etapa mediante un webhook de Zapier, sin llamar directamente a Visto. Consulte [Visto](./visto) para el lado de entrada (Visto comunicando a Skills Workflow los cambios de etapa).
:::

### Descripción {#description}

Esta es la mitad de salida de la integración [Visto](./visto), entregada a través de **Zapier**.

[Visto](./visto) es el sistema externo de producción de impresión. Esa página cubre el sentido de entrada: producción comunicando a Skills Workflow que una pieza se ha movido. Este paquete cubre el sentido contrario: Skills Workflow comunicando a Visto que un job está listo para producirse y manteniéndolo informado a medida que el job avanza.

Los dos juntos cierran el ciclo. Un job llega a la etapa en la que debe pasar a producción y producción se entera sin que nadie se lo envíe. A partir de entonces, cada lado comunica sus propios cambios al otro.

Zapier se sitúa en medio como mecanismo de entrega. Skills Workflow no se integra directamente con Visto, sino que envía el job a un webhook de Zapier y Zapier lo encamina. La ventaja práctica es que el encaminamiento se puede cambiar (un nuevo destino, una notificación adicional, una transformación) sin alterar nada en Skills Workflow.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El intercambio es una **única llamada de salida a un webhook de Zapier**, realizada cuando cambia la etapa de un job. No hay programación; la llamada se produce con el propio cambio de etapa.

La dirección del webhook es la credencial (cualquiera que la tenga puede enviar datos a ella), por lo que se trata como un secreto.

---

### Intercambio de Datos (Desde Skills Workflow) {#data-exchange-from-skills-workflow}

**Cambios de etapa de un job → Visto**

La integración reacciona a los jobs que entran en las etapas de producción y envía una cantidad de detalle distinta según si Visto ve el job por primera vez:

| Situación | Qué se envía |
| --- | --- |
| Un job entra en producción por primera vez (*Enviado para Arizona*, desde una etapa distinta de *Devolvido Arizona*) | El detalle completo del job, suficiente para que Visto cree su propio registro |
| Un job vuelve a entrar en producción después de haber sido devuelto (*Enviado para Arizona*, desde *Devolvido Arizona*) | Una actualización de etapa |
| Un job pasa a *Em Ajuste Arizona*, *Em aprovação Arizona* o *Aprovado Arizona* | Una actualización de etapa |
| Cualquier otro cambio de etapa | No se envía nada |

Enviar el registro más completo solo en la primera entrada mantiene ligero el tráfico continuo y, aun así, da a Visto todo lo que necesita desde el principio.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Una cuenta de Zapier** con un catch-hook configurado para recibir los datos del job y encaminarlos a Visto.
- **Las etapas de producción** anteriores en el tipo de documento del job, con nombres que permitan emparejarlas.
- **La dirección del webhook**, configurada en Skills Workflow y tratada como un secreto.

---

### A Tener en Cuenta {#good-to-know}

- **Solo las etapas de producción la disparan.** Los movimientos en otras partes del workflow del job no envían nada.
- **La primera entrada en producción envía más que las posteriores**: es deliberado, no una incoherencia.
- **Zapier es un intermediario, no el destino.** Lo que ocurre finalmente con los datos del job depende de cómo esté configurado el Zap, que se gestiona en Zapier y no en Skills Workflow.
- A pesar de que este paquete se llama "Zappier" en el Marketplace, todo lo que contiene pertenece a la integración con Visto; consulte la página [Visto](./visto) para el otro sentido.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| Visto-StageChanged (nombre del paquete `Zappier-CreateJob`) | Automatización | 3 | Activa | Construye los datos del job y los envía a un webhook de Zapier |
| Visto-StageChanged (nombre del paquete `Zappier-OnJobStageUpdated`) | Webhook | 3 | Activo | Dispara la automatización con los cambios de etapa de Deliverable |
| Visto-JobById-Get (nombre del paquete `Zappier-GetJobById`) | Consulta | 5 | Activa | Construye los datos completos del job, que se usan la primera vez que un job entra en el flujo |
| Visto-JobStageUpdate-Get | Consulta | 2 | Activa | Construye unos datos de actualización de etapa más ligeros, que se usan en los cambios de etapa posteriores |
| Visto-JobTransition-Get | Consulta | 2 | Activa | Está presente en este paquete, pero la automatización exportada no la llama |

Origen: `[Zappier] [Integrations] Zappier-CreateJob v3 (Automation) {Active}.json`, `[Zappier] [Integrations] Zappier-OnJobStageUpdated v3 (Webhook) {Active}.json`, `[Zappier] [Integrations] Zappier-GetJobById v5 (Query) {Active}.json`, `[Zappier] [Integrations] Visto-JobStageUpdate-Get v2 (Query) {Active}.json`, `[Zappier] [Integrations] Visto-JobTransition-Get v2 (Query) {Active}.json`.

#### Cómo Funciona {#how-it-works}

1. El webhook se dispara con `StageUpdated` de un `Deliverable` cuando la etapa de destino es "Enviado para Arizona", "Em Ajuste Arizona" o "Aprovado Arizona" (id de automatización coincidente `98610c89-b3a6-455b-9ecd-e7b2dbe922b4`).
2. La automatización se bifurca según la etapa de **destino**:
   - "Enviado para Arizona" **y** el job venía **de** "Devolvido Arizona" → se trata como una actualización de etapa (`Visto-JobStageUpdate-Get`).
   - "Enviado para Arizona" desde cualquier otra etapa → se trata como un nuevo job que entra en el flujo (`Visto-JobById-Get`, los datos más completos).
   - "Em Ajuste Arizona", "Em aprovação Arizona" o "Aprovado Arizona" → siempre una actualización de etapa (`Visto-JobStageUpdate-Get`).
3. En cualquier caso, los datos resultantes se envían con `POST`, como JSON, a una URL de "catch hook" de Zapier (`https://hooks.zapier.com/hooks/catch/<account>/<hook>/`); presumiblemente Zapier los retransmite después a Visto, aunque lo que Zapier hace con ellos no forma parte de esta exportación.

Esto encaja con la consulta `Visto-JobStageUpdate-Get` documentada en la página [Visto](./visto) como "referenced but not exported": está exportada aquí, en este paquete con otro nombre, y resuelve la pregunta abierta de esa página sobre qué envía las actualizaciones de etapa a Visto.

#### Puntos de Contacto con el Sistema Externo {#external-system-contact-points}

- Zapier: `POST https://hooks.zapier.com/hooks/catch/<account>/<hook>/`, sin más autenticación que el hecho de que la propia URL es un secreto.
- Analíticas propias de Skills Workflow: consultas con nombre `Visto-JobById-Get`, `Visto-JobStageUpdate-Get`.

#### Configuración {#configuration}

- La URL del catch-hook de Zapier está escrita en el código de la automatización y no configurada mediante una clave de configuración.

#### Preguntas Abiertas {#open-questions}

- Lo que hace realmente con los datos el "Zap" de Zapier que hay detrás de esa URL de catch-hook (reenviarlos a Visto, transformarlos, etc.) queda completamente fuera de esta exportación.
- Las versiones de las consultas de aquí (`Visto-JobStageUpdate-Get` v2, `Visto-JobTransition-Get` v2) son más antiguas que las versiones exportadas en el módulo `Visto` (v5, v3) con los mismos nombres; no se puede determinar si este paquete está ejecutando copias desactualizadas o si las dos deben ser distintas.
