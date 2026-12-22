---
id: visto
title: 'Visto'
description: "Visto es el sistema externo de producción de impresión donde los artes finales se envían a salida, se corrigen y se aprueban."
sidebar_label: Visto
---

### Descripción {#description}

Visto es el sistema externo de producción de impresión donde los artes finales se envían a salida, se corrigen y se aprueban. Skills Workflow es donde se gestiona el job al que pertenecen.

Esta integración hace que la etapa del job refleje la realidad. Una vez que una pieza ha pasado a producción, la verdad sobre su situación está en Visto: está en salida, ha vuelto para ajustes, se ha aprobado. Sin la integración, esa verdad hay que transmitirla: alguien de producción se lo dice a alguien de cuentas, que mueve el job. El estado en Skills Workflow se convierte en un relato atrasado y de segunda mano de lo que producción ya sabe.

Con ella, el job se mueve solo. Visto informa del cambio y Skills Workflow lo aplica, de modo que la etapa que cualquiera consulta es la etapa en la que la pieza está realmente.

Los dos sistemas quedan enlazados la primera vez que se empareja un job: la referencia propia de Visto se guarda en el job y, a partir de entonces, ambos lados hablan de la misma pieza.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

Visto llama directamente a Skills Workflow a través de la web cuando cambia la etapa de un job. El intercambio está **basado en eventos**: no hay ejecución programada, por lo que el job se mueve instantes después del cambio en producción.

La mitad de salida de la conexión (Skills Workflow comunicando a Visto que un job está listo o que se ha movido) la proporciona el paquete [Zappier](./zappier), que envía los datos del job y de la etapa a Visto mediante un webhook de Zapier.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

**Cambios de etapa → etapas del job**

Visto envía el número del job, su propia referencia de la pieza y la etapa a la que ha pasado. Skills Workflow encuentra el job, registra la referencia de Visto si todavía no la tiene y mueve el job a la etapa correspondiente.

No se sobrescribe nada más del job: la integración mueve la etapa, no reescribe el briefing, las fechas ni el equipo.

---

### Intercambio de Datos (Desde Skills Workflow) {#data-exchange-from-skills-workflow}

Lo gestiona el paquete [Zappier](./zappier). Los jobs que entran en las etapas de producción (*Enviado para Arizona*, *Em Ajuste Arizona*, *Aprovado Arizona*) se envían a Visto, con el detalle más completo del job la primera vez que un job entra en el flujo y una actualización más ligera en los cambios de etapa posteriores.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Visto configurado para llamar a Skills Workflow** cuando cambia la etapa de un job.
- **Etapas de workflow en el job que coincidan con las de Visto**, con transiciones válidas entre ellas; consulte *A Tener en Cuenta*.
- **Una dirección de correo electrónico de notificación** para recibir alertas cuando no se pueda aplicar una etapa.

---

### Supervisión y Gestión de Errores {#monitoring-and-error-handling}

Si Visto comunica una etapa para la que el job no tiene ninguna transición válida, la integración no la fuerza. Deja el job donde está y envía una alerta por correo electrónico, de modo que se pueda corregir el workflow sin empujar un job a un estado que su propio proceso no permite.

---

### A Tener en Cuenta {#good-to-know}

- **El workflow tiene que permitir el movimiento.** Es el motivo habitual por el que un job parece atascado: Visto comunicó una etapa, pero no existe ninguna transición desde donde está el job actualmente.
- **Los jobs se emparejan por el número de job**, y la referencia de Visto se guarda en el job la primera vez que se enlazan.
- **El flujo de entrada solo actualiza la etapa**; todo lo demás del job se deja como está.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| Visto-HandleWebhookRequest | Automatización | 3 | Activa | Endpoint de entrada: aplica una actualización de etapa de un job solicitada por Visto |
| Visto-JobTransition-Get | Consulta | 3 | Activa | Resuelve la transición de Skills Workflow que corresponde a la etapa solicitada por Visto, a partir del número de job y del código de etapa de Visto |
| Visto-JobStageUpdate-Get | Consulta | 5 | Activa | Construye los datos de salida (job, etiqueta de etapa de Visto, comentario, enlace) de un cambio de etapa en Skills Workflow; la automatización exportada no la llama |
| Visto-jobToStage-Get | Consulta | 1 | Activa | Búsqueda alternativa de la transición hacia una etapa con nombre, a partir del nombre de la etapa y no del código externo de Visto; la automatización exportada no la llama |

Origen: `[Visto] [Integrations] Visto-HandleWebhookRequest v3 (Automation) {Active}.json`, `[Visto] [Integrations] Visto-JobTransition-Get v3 (Query) {Active}.json`, `[Visto] [Integrations] Visto-JobStageUpdate-Get v5 (Query) {Active}.json`, `[Visto] [Integrations] Visto-jobToStage-Get v1 (Query) {Active}.json`.

#### Cómo Funciona {#how-it-works}

**Entrada (Visto → Skills Workflow, exportada):**
1. Visto llama al endpoint HTTP de la automatización con un cuerpo que contiene `Action`, `ID_Skills` (el número de job de Skills Workflow), `ID_VG` (el id de job propio de Visto) y `Etapa` (el código de etapa de Visto).
2. Si `Action` es `Update`, `Visto-JobTransition-Get` busca el job por `ID_Skills` y encuentra la transición cuyo id externo coincide con `Etapa`. También indica si el job ya tiene un `ExternalId` establecido (`Exists`) o no (`Create`).
3. Si no se encuentra ninguna transición que coincida, se envía una alerta por correo electrónico ("... - Transition Not Available") al equipo de integraciones de Skills Workflow.
4. Si el job todavía no tiene un `ExternalId`, se establece en `ID_VG` (`PATCH /api/jobs/{jobId}`).
5. Se aplica la transición (`POST /api/v3/posts`, `Actions.transition`).

**Salida (Skills Workflow → Visto):** `Visto-JobStageUpdate-Get` está construida para ejecutarse cuando un deliverable entra en una de tres etapas, "Enviado para Arizona", "Em Ajuste Arizona" y "Aprovado Arizona" (el nombre sugiere una etapa de salida en una impresora de gran formato de la marca Arizona), y asigna a cada una una etiqueta orientada a Visto (`To do`, `Para ajustar`, `Aprovado`), junto con el último comentario y un enlace de vuelta al job. **Este sentido lo implementa en realidad el paquete [Zappier](./zappier) del Marketplace**: a pesar de su nombre, los componentes de ese paquete se llaman internamente `Visto-StageChanged` / `Visto-JobStageUpdate-Get` / `Visto-JobById-Get` y envían exactamente estos datos a Visto mediante un webhook de Zapier. Consulte esa página para ver el flujo completo.

#### Puntos de Contacto con el Sistema Externo {#external-system-contact-points}

- Entrada: Visto llama al endpoint HTTP propio de esta automatización (URL no incluida) con los datos de la actualización del job.
- Salida: mediante el paquete [Zappier](./zappier): `POST https://hooks.zapier.com/hooks/catch/<account>/<hook>/`.
- API propia de Skills Workflow: `PATCH /api/jobs/{jobId}`, `POST /api/v3/posts`, consulta con nombre `Visto-JobTransition-Get`.

#### Configuración {#configuration}

- No se puede determinar a partir de la exportación: la automatización de entrada no hace referencia a ninguna clave de configuración ni a ningún parámetro de sistema.

#### Preguntas Abiertas {#open-questions}

- Ninguna automatización exportada llama a `Visto-jobToStage-Get`, ni en este paquete ni en [Zappier](./zappier); no se puede determinar si está en desuso, si la usa un componente no exportado o si es una consulta manual o puntual.
- Las copias de `Visto-JobStageUpdate-Get` y `Visto-JobTransition-Get` exportadas en [Zappier](./zappier) son versiones más antiguas (v2) que las de aquí (v5, v3); no se puede determinar si ese paquete está ejecutando copias desactualizadas.
