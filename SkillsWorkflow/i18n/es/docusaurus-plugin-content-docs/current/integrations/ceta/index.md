---
title: 'CETA'
description: "CETA es el back office de jobs y financiero de la agencia."
sidebar_label: CETA
sidebar_position: 1
---

### Descripción {#description}

CETA es el back office de jobs y financiero de la agencia. Esta integración reparte las responsabilidades con claridad entre los dos sistemas, de modo que cada uno es propietario de aquello que hace mejor:

- **Skills Workflow es el propietario de los datos maestros comerciales**: los clientes y los productos se gestionan allí y se envían a CETA.
- **CETA es el propietario del trabajo**: los proyectos y los jobs se abren en CETA y se traen a Skills Workflow.
- **Skills Workflow es el propietario del tiempo**: los timesheets aprobados se envían de vuelta a CETA para el cálculo de costes y la facturación.

El resultado es que los equipos planifican y registran el trabajo en Skills Workflow, mientras que CETA sigue siendo el sistema de referencia de la estructura de jobs y de los datos financieros, sin volver a teclear nada manualmente en ningún momento.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El intercambio se realiza mediante **servicios REST** entre los dos sistemas. No se necesita transferencia de archivos ni ninguna aplicación instalada localmente.

---

### Qué Sale Hacia CETA {#what-goes-out-to-ceta}

| Enviado a CETA | Notas |
| --- | --- |
| Clientes | Los nuevos clientes creados en Skills Workflow se crean automáticamente en CETA y los cambios posteriores se sincronizan |
| Productos | Igual: se crean y se mantienen al mismo paso que en Skills Workflow |
| Timesheets | Solo se envían los timesheets **aprobados** |

Enviar solo el tiempo aprobado es deliberado: CETA recibe cifras que la agencia ya ha validado, por lo que no hay que anular nada más adelante porque alguien seguía editando su semana.

---

### Qué Entra en Skills Workflow {#what-comes-into-skills-workflow}

| Recibido de CETA | Notas |
| --- | --- |
| Proyectos | Se importan cuando llegan al estado **Pencil** o **Confirmed** en CETA |
| Jobs | Se importan todos los jobs. Solo los jobs **aprobados** se ofrecen como sugerencias de timesheet |

Importar los proyectos desde la etapa "Pencil" permite a los equipos ver y planificar el trabajo que todavía se está negociando, mientras que la regla de sugerencias de timesheet garantiza que las personas solo imputan tiempo a jobs que están realmente aprobados.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- Acceso de red entre CETA y Skills Workflow, y las credenciales de los servicios de CETA.
- Un acuerdo sobre qué identificadores enlazan los clientes, productos, proyectos y jobs entre los dos sistemas.
- Confirmación de qué estado de aprobación de timesheets de Skills Workflow cuenta como aprobado para la exportación.

---

### A Tener en Cuenta {#good-to-know}

- Los clientes y los productos se gestionan en Skills Workflow. Si se editan en CETA, se sobrescribirán.
- Los proyectos y los jobs se gestionan en CETA. No se pueden crear en Skills Workflow y enviar en el otro sentido.
- Un job que no ha sido aprobado en CETA sigue siendo visible en Skills Workflow; simplemente no se sugerirá cuando alguien rellene un timesheet.

---

Para las correspondencias campo por campo, consulte la **[Referencia Técnica](./reference)**.
