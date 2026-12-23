---
title: Job Maintenance
description: "Para saber o que a integração iSAP abrange no seu conjunto (colaboradores, clientes, produtos e a troca de jobs), consulte iSAP."
sidebar_label: Job Maintenance
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

A manutenção de jobs no Skills Workflow funciona da seguinte forma quando existe uma interface com o iSAP.

Para saber o que a integração iSAP abrange no seu conjunto (colaboradores, clientes, produtos e a troca de jobs), consulte **[iSAP](./)**.

---

### Criação de Jobs no Skills Workflow {#job-creation-in-skills-workflow}

Depois de um Job ser criado no Skills Workflow, segue automaticamente para o iSAP. Sempre que um job é modificado, a informação é atualizada no iSAP. Uma vez concluído, o job tem de ser fechado no iSAP.

---

### Criação de Jobs no iSAP {#job-creation-in-isap}

Depois de um Job ser criado no iSAP, são criados automaticamente um novo projeto e um novo job no Skills Workflow.

<figure>

![img-box-shadow](/img/integrations/isap-job-maintenance.png)

<figcaption>Campos provenientes do iSAP</figcaption>
</figure>

<Tabs
groupId="actions"
defaultValue="mappings"
values={[
{label: 'Mapeamentos', value: 'mappings'},
{label: 'Workflow', value: 'workflow'},
]
}>

<TabItem value="mappings">

Os campos do job que sincronizam com o iSAP são (nomes SW vs iSAP):

- Number - Job Title
- Title - Job Description (os primeiros 40 caracteres)
- Description - todos os caracteres são adicionados à descrição do job no Skills Workflow
- Company
- Job Type
- Client Code
- Product Code
- Department - Cost Center
- Start Date - Estimated Start Date
- End Date - Estimated EndDate
- Active Flag
- O Account Executive e o Account Manager são incluídos na exportação do job
- O Account Manager é o Project Owner
- O Account Executive é o Job creator
- Para que um job seja exportado para o iSAP, o Project Owner e o Job Creator têm de estar marcados como AM/AE no iSAP; caso contrário, serão gerados erros de integração.

</TabItem>

<TabItem value="workflow">

Sempre que um job é modificado no sistema, é enviado para o iSAP.

- A integração sincroniza os jobs modificados uma vez por hora
- Qualquer alteração aplicada aos seguintes campos do separador Info do Job marca o job para ser enviado para o iSAP:
- Title
- Dates
- Quando um job é fechado no iSAP, é também fechado no Skills Workflow
- Além disso, a data de fim do job é atualizada no SW de acordo com o dia em que foi fechado
- Do lado do iSAP, a data não será sincronizada, a menos que o job seja modificado depois de fechado
- O estado de fecho é definido nas definições da integração

</TabItem>

</Tabs>
