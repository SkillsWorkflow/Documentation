---
title: 'JAM'
description: "JAM es el sistema de administración de jobs de la agencia."
sidebar_label: JAM
sidebar_position: 1
---

### Descripción {#description}

JAM es el sistema de administración de jobs de la agencia. Esta integración hace de Skills Workflow el lugar donde se mantiene la estructura comercial, y de JAM el lugar donde vive la parte administrativa del job, con los dos sincronizados automáticamente.

La consecuencia más clara para la agencia: **el mantenimiento de clientes y productos se desactiva en JAM una vez habilitada la integración**. Hay exactamente un lugar donde crear un cliente, y es Skills Workflow. Eso elimina la causa más habitual de registros que no coinciden entre los dos sistemas.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El intercambio se realiza mediante **servicios REST**, usando la Integration API de Skills Workflow. Las solicitudes se autentican con credenciales emitidas por el equipo de Skills Workflow.

Opcionalmente, las llamadas se pueden hacer *en nombre de* un usuario concreto, de modo que una acción que llega de JAM se atribuye a la persona correcta en Skills Workflow y respeta sus permisos, sin que todo parezca proceder de una cuenta de integración genérica.

---

### Qué Sale Hacia JAM {#what-goes-out-to-jam}

| Enviado a JAM | Conocido en JAM como | Notas |
| --- | --- | --- |
| Clientes | *Anunciante* | Se crean y actualizan automáticamente desde Skills Workflow |
| Productos | *Produto* | Se crean con su cliente, nombre y código |
| Proyectos | *Campanha* | Se envían automáticamente al crearse |
| Jobs | — | Se envían cuando el job cambia de estado en Skills Workflow |

**Cómo se disparan los jobs.** Los jobs no se envían con un temporizador. Se exportan cuando un job pasa de un estado a otro en Skills Workflow y esa transición está configurada con la acción **SendToExternal**. Esto significa que la agencia controla exactamente qué cambios de etapa envían un job a JAM, configurando el workflow y sin pedir un cambio de código.

---

### Qué Entra en Skills Workflow {#what-comes-into-skills-workflow}

| Recibido de JAM | Notas |
| --- | --- |
| Cambios de estado del job | Un cambio de estado en JAM mueve el job en Skills Workflow y puede publicar un comentario en él |
| Asignaciones de equipo | Se pueden añadir personas al equipo del job o quitarlas de él |
| Archivos | Se cargan en el feed del job en Skills Workflow, de modo que la conversación y los assets permanecen juntos |
| Fechas | Se puede actualizar la fecha solicitada |

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- Acceso de red entre JAM y Skills Workflow.
- Confirmación de qué transiciones del workflow deben llevar la acción **SendToExternal**.
- Un acuerdo sobre los códigos de estado usados en ambos lados, para que un cambio de estado en un sistema corresponda a la etapa correcta en el otro.

Skills Workflow emite las credenciales de la API.

---

### Conviene Saber {#good-to-know}

- Los clientes y los productos no se pueden editar en JAM mientras la integración está habilitada: esos módulos están desactivados por diseño.
- Los proyectos y los jobs se crean en Skills Workflow. JAM cambia su estado y su contenido; no los crea.
- Como la exportación de jobs depende de las transiciones del workflow, añadir una nueva etapa al workflow no exporta automáticamente desde ella: la acción tiene que configurarse en esa transición.

---

Para las llamadas a la API, los payloads y los mapeos de campos, consulte la **[Referencia Técnica](./reference)**.
