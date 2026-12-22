---
title: Manutenção de Jobs
description: "Para saber o que a integração iSAP cobre no geral (funcionários, clientes, produtos e a troca de jobs), consulte iSAP."
sidebar_label: Manutenção de Jobs
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

A manutenção de jobs no Skills Workflow funciona da seguinte forma quando existe uma interface com o iSAP.

Para saber o que a integração iSAP cobre no geral (funcionários, clientes, produtos e a troca de jobs), consulte **[iSAP](./)**.

---

### Criação de Jobs no Skills Workflow {#job-creation-in-skills-workflow}

Depois que um Job é criado no Skills Workflow, ele flui automaticamente para o iSAP. Toda vez que um job é modificado, as informações são atualizadas no iSAP. Depois de concluído, o job precisa ser encerrado no iSAP.

---

### Criação de Jobs no iSAP {#job-creation-in-isap}

Depois que um Job é criado no iSAP, um novo projeto e um novo job são criados automaticamente no Skills Workflow.

<figure>

![img-box-shadow](/img/integrations/isap-job-maintenance.png)

<figcaption>Campos vindos do iSAP</figcaption>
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

Os campos do job que são sincronizados com o iSAP são (nomes no SW vs no iSAP):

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
- Para que um job seja exportado para o iSAP, o Project Owner e o Job Creator precisam estar marcados como AM/AE no iSAP; caso contrário, serão gerados erros de integração.

</TabItem>

<TabItem value="workflow">

Toda vez que um job é modificado no sistema, ele é enviado ao iSAP.

- A integração sincroniza os jobs modificados uma vez a cada hora
- Qualquer alteração aplicada aos seguintes campos na aba Info do Job marcará o job para ser enviado ao iSAP:
- Title
- Dates
- Quando um job é encerrado no iSAP, ele também é encerrado no Skills Workflow
- Além disso, a data de término do job é atualizada no SW de acordo com o dia em que ele foi encerrado
- Do lado do iSAP, a data não será sincronizada a menos que o job seja modificado depois de encerrado
- O estado de encerramento é definido nas configurações da integração

</TabItem>

</Tabs>
