---
title: Job Maintenance
description: "Para saber qué cubre la integración con iSAP en conjunto (empleados, clientes, productos y el intercambio de jobs), consulte iSAP."
sidebar_label: Job Maintenance
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

El mantenimiento de jobs en Skills Workflow funciona como se describe a continuación cuando hay una interfaz con iSAP en marcha.

Para saber qué cubre la integración con iSAP en conjunto (empleados, clientes, productos y el intercambio de jobs), consulte **[iSAP](./)**.

---

### Creación de Jobs en Skills Workflow {#job-creation-in-skills-workflow}

Después de crear un Job en Skills Workflow, este pasará automáticamente a iSAP. Cada vez que se modifique un job, se actualizará la información en iSAP. Una vez terminado, el job debe cerrarse en iSAP.

---

### Creación de Jobs en iSAP {#job-creation-in-isap}

Después de crear un Job en iSAP, se creará automáticamente un nuevo proyecto y un nuevo job en Skills Workflow.

<figure>

![img-box-shadow](/img/integrations/isap-job-maintenance.png)

<figcaption>Campos que llegan de iSAP</figcaption>
</figure>

<Tabs
groupId="actions"
defaultValue="mappings"
values={[
{label: 'Mapeos', value: 'mappings'},
{label: 'Workflow', value: 'workflow'},
]
}>

<TabItem value="mappings">

Los campos del job que se sincronizan con iSAP son (nombres en SW frente a iSAP):

- Number - Job Title
- Title - Job Description (los primeros 40 caracteres)
- Description - todos los caracteres se añaden a la descripción del job en Skills Workflow
- Company
- Job Type
- Client Code
- Product Code
- Department - Cost Center
- Start Date - Estimated Start Date
- End Date - Estimated EndDate
- Active Flag
- El Account Executive y el Account Manager se incluyen en la exportación del job
- El Account Manager es el Project Owner
- El Account Executive es el Job creator
- Para que un job se exporte a iSAP, el Project Owner y el Job Creator deben estar marcados como AM/AE en iSAP; de lo contrario, se generarán errores de integración.

</TabItem>

<TabItem value="workflow">

Cada vez que un job se modifica en el sistema, se envía a iSAP.

- La integración sincroniza los jobs modificados una vez cada hora
- Cualquier cambio aplicado a los siguientes campos de la pestaña Info del job marcará el job para enviarlo a iSAP:
- Title
- Dates
- Cuando un job se cierra en iSAP, también se cierra en Skills Workflow
- Además, la fecha de fin del job se actualiza en SW según el día en que se cerró
- En el lado de iSAP, la fecha no se sincronizará a menos que el job se modifique después de cerrarse
- El estado de cierre se define en los ajustes de la integración

</TabItem>

</Tabs>
