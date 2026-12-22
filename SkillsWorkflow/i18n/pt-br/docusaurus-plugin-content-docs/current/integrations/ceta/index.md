---
title: 'CETA'
description: "O CETA é o back office financeiro e de jobs da agência."
sidebar_label: CETA
sidebar_position: 1
---

### Descrição {#description}

O CETA é o back office financeiro e de jobs da agência. Esta integração divide as responsabilidades de forma clara entre os dois sistemas, de modo que cada um é dono daquilo em que é melhor:

- **O Skills Workflow é o dono dos dados mestres comerciais**: os clientes e os produtos são gerenciados nele e enviados ao CETA.
- **O CETA é o dono do trabalho**: os projetos e os jobs são abertos no CETA e trazidos para o Skills Workflow.
- **O Skills Workflow é o dono do tempo**: os timesheets aprovados são enviados de volta ao CETA para custeio e faturamento.

O resultado é que as equipes planejam e registram o trabalho no Skills Workflow, enquanto o CETA continua sendo o sistema oficial da estrutura de jobs e dos dados financeiros, sem redigitação manual em nenhum ponto.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita por **serviços REST** entre os dois sistemas. Não são necessárias transferências de arquivos nem nenhum aplicativo instalado localmente.

---

### O Que Sai Para o CETA {#what-goes-out-to-ceta}

| Enviado ao CETA | Notas |
| --- | --- |
| Clientes | Os novos clientes criados no Skills Workflow são criados automaticamente no CETA, e as alterações posteriores são sincronizadas |
| Produtos | O mesmo: criados e mantidos em sintonia com o Skills Workflow |
| Timesheets | Apenas os timesheets **aprovados** são enviados |

Enviar apenas o tempo aprovado é intencional: o CETA recebe números que a agência já validou, de modo que nada precisa ser estornado depois porque alguém ainda estava editando a sua semana.

---

### O Que Entra no Skills Workflow {#what-comes-into-skills-workflow}

| Recebido do CETA | Notas |
| --- | --- |
| Projetos | Importados quando chegam ao status **Pencil** ou **Confirmed** no CETA |
| Jobs | Todos os jobs são importados. Apenas os jobs **aprovados** são oferecidos como sugestões de timesheet |

Importar os projetos a partir da etapa "Pencil" significa que as equipes podem ver e planejar o trabalho que ainda está sendo negociado, enquanto a regra de sugestão de timesheet garante que as pessoas só registrem tempo em jobs que estão de fato aprovados.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- Acesso de rede entre o CETA e o Skills Workflow, e as credenciais dos serviços do CETA.
- Acordo sobre quais identificadores ligam clientes, produtos, projetos e jobs entre os dois sistemas.
- Confirmação de qual estado de aprovação de timesheet do Skills Workflow conta como aprovado para exportação.

---

### Bom Saber {#good-to-know}

- Os clientes e os produtos são gerenciados no Skills Workflow. As edições feitas no CETA serão sobrescritas.
- Os projetos e os jobs são gerenciados no CETA. Eles não podem ser criados no Skills Workflow e enviados no sentido contrário.
- Um job que não foi aprovado no CETA continua visível no Skills Workflow; ele simplesmente não será sugerido quando alguém preencher um timesheet.

---

Para os mapeamentos campo a campo, veja a **[Referência Técnica](./reference)**.
