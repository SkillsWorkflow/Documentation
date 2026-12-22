---
title: 'CETA'
description: "O CETA é o back office de jobs e financeiro da agência."
sidebar_label: CETA
sidebar_position: 1
---

### Descrição {#description}

O CETA é o back office de jobs e financeiro da agência. Esta integração divide claramente as responsabilidades entre os dois sistemas, para que cada um seja dono daquilo que faz melhor:

- **O Skills Workflow é dono dos dados mestre comerciais**: os clientes e os produtos são geridos aí e enviados para o CETA.
- **O CETA é dono do trabalho**: os projetos e os jobs são abertos no CETA e recolhidos para o Skills Workflow.
- **O Skills Workflow é dono do tempo**: os timesheets aprovados são enviados de volta para o CETA para custeio e faturação.

O resultado é que as equipas planeiam e registam o trabalho no Skills Workflow, enquanto o CETA continua a ser o sistema de registo da estrutura de jobs e dos valores financeiros, sem reintrodução manual de dados em nenhum ponto.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita através de **serviços REST** entre os dois sistemas. Não é necessária nenhuma transferência de ficheiros nem nenhuma aplicação instalada localmente.

---

### O Que Sai Para o CETA {#what-goes-out-to-ceta}

| Enviado para o CETA | Notas |
| --- | --- |
| Clientes | Os novos clientes criados no Skills Workflow são criados automaticamente no CETA, e as alterações posteriores são sincronizadas |
| Produtos | O mesmo: criados e mantidos a par do Skills Workflow |
| Timesheets | Só são enviados os timesheets **aprovados** |

Enviar apenas o tempo aprovado é intencional: o CETA recebe valores que a agência já validou, pelo que nada tem de ser revertido mais à frente porque alguém ainda estava a editar a sua semana.

---

### O Que Entra no Skills Workflow {#what-comes-into-skills-workflow}

| Recebido do CETA | Notas |
| --- | --- |
| Projetos | Importados quando chegam ao estado **Pencil** ou **Confirmed** no CETA |
| Jobs | Todos os jobs são importados. Só os jobs **aprovados** são propostos como sugestões de timesheet |

Importar os projetos a partir da etapa "Pencil" significa que as equipas podem ver e planear trabalho que ainda está a ser negociado, enquanto a regra das sugestões de timesheet garante que as pessoas só registam tempo em jobs que estão realmente aprovados.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- Acesso de rede entre o CETA e o Skills Workflow, e as credenciais dos serviços do CETA.
- Acordo sobre que identificadores ligam clientes, produtos, projetos e jobs entre os dois sistemas.
- Confirmação de que estado de aprovação de timesheets do Skills Workflow conta como aprovado para exportação.

---

### Bom Saber {#good-to-know}

- Os clientes e os produtos são geridos no Skills Workflow. As edições feitas no CETA são substituídas.
- Os projetos e os jobs são geridos no CETA. Não podem ser criados no Skills Workflow e enviados no sentido inverso.
- Um job que não foi aprovado no CETA continua visível no Skills Workflow; simplesmente não é sugerido quando alguém preenche um timesheet.

---

Para os mapeamentos campo a campo, consulte a **[Referência Técnica](./reference)**.
