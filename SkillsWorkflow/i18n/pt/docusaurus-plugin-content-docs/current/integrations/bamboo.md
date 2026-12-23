---
id: bamboo
title: 'BambooHR'
description: "O BambooHR é onde são geridas as pessoas da agência e as suas ausências."
sidebar_label: BambooHR
unlisted: true
---

:::caution Dois dos três agendadores são entregues desligados
Apenas a `BambooHR - Daily Employee Update` é entregue com o agendador ligado. Até serem ligados os agendadores da `BambooHR - Daily Create Employee` e da `BambooHr - Leaves Update`, os novos colaboradores não são criados automaticamente e as ausências não são sincronizadas com o seu próprio agendamento.
:::

### Descrição

O BambooHR é onde são geridas as pessoas da agência e as suas ausências. Esta integração mantém o Skills Workflow alinhado com o BambooHR em duas frentes:

- **Pessoas**: os colaboradores criados no BambooHR tornam-se utilizadores no Skills Workflow.
- **Ausências**: as ausências pedidas e aprovadas no BambooHR aparecem como ausências no Skills Workflow.

A segunda é a que faz a diferença no dia a dia. O Resourcing, o planeamento, o FTE e os timesheets dependem todos de saber quem está realmente disponível; se as ausências existirem apenas no BambooHR, todas essas vistas ficam erradas. Com esta integração, as pessoas marcam as férias uma única vez, nos RH, e toda a plataforma fica a saber.

---

### Tecnologia de Troca de Dados

A integração é entregue como três **automações do Marketplace** separadas, cada uma com o seu próprio agendamento diário. A integração sonda o BambooHR; não utiliza webhooks.

| Automação | Função | Agendador (tal como entregue) |
| --- | --- | --- |
| BambooHR - Daily Create Employee | Colaboradores inseridos no BambooHR → criados como Users | **Desativado** |
| BambooHR - Daily Employee Update | Colaboradores atualizados no BambooHR desde ontem → os campos do User correspondente são atualizados | **Ativo** |
| BambooHr - Leaves Update | Pedidos de ausência para o período de encerramento para férias da empresa → ausências criadas, atualizadas ou eliminadas no Skills Workflow | **Desativado** |

As duas automações de colaboradores perguntam ao BambooHR que colaboradores foram inseridos ou atualizados e, de seguida, leem o registo completo de cada colaborador e aplicam-no. Uma execução que se atrase ou que apanhe o mesmo colaborador duas vezes deixa na mesma o Skills Workflow correto.

---

### Troca de Dados (Para o Skills Workflow)

**Colaboradores**

Os novos colaboradores do BambooHR são criados como Users no Skills Workflow:

| Campo | Origem |
| --- | --- |
| User | O ID do BambooHR, guardado em **BambooId** |
| UserName | O e-mail do utilizador no BambooHR |
| Name | O nome completo do utilizador |
| Typology | Criada se não existir |
| Typology Group | Criado se não existir |
| Department | O ID do BambooHR, guardado em **BambooId** no departamento |
| Responsible | O supervisor do utilizador no BambooHR |
| Required Hours | As horas de trabalho registadas no BambooHR |
| E-mail | O e-mail do utilizador |
| Hire Date | A data de admissão do utilizador |

**Ausências**

Para cada colaborador, a automação lê os seus pedidos de ausência no BambooHR em **todos** os estados (aprovado, recusado, pedido, substituído e cancelado) e reflete-os no Skills Workflow:

- Um pedido que ainda não existe no Skills Workflow é criado como ausência e enviado para aprovação.
- A ausência é depois aprovada ou rejeitada para que o seu estado corresponda à decisão registada no BambooHR.

Ler todos os estados, e não apenas os aprovados, é o que permite que umas férias mais tarde canceladas ou recusadas no BambooHR sejam corrigidas no Skills Workflow e não fiquem a bloquear o calendário.

As ausências são associadas por colaborador e por dia, pelo que voltar a executar a automação não cria duplicados.

---

### Onde São Utilizados Estes Dados

- **Os dados de utilizador** aparecem no User Profile, e em Resourcing e Contracted Time.
- **Os dados de ausências** aparecem nas aprovações e no planeamento.
- **O FTE e os Timesheets** utilizam ambos.

---

### O Que a Agência Tem de Fornecer

- Uma conta BambooHR com acesso à API, o domínio da empresa e uma chave de API. As três automações leem o domínio e a chave a partir de uma chave de configuração do Skills Workflow.
- Confirmação de a que tipos de ausências do Skills Workflow correspondem os tipos de ausência do BambooHR.

---

### Conteúdo do Pacote

Para ativar esta integração, instale o pacote a partir do Marketplace. Contém três automações (`BambooHR - Daily Create Employee`, `BambooHR - Daily Employee Update`, `BambooHr - Leaves Update`) e 8 queries nomeadas de suporte (`BambooHr-GetSkillsInformation`, `BambooHr-GerUserByExternalId`, `BambooHr-UserExists`, `BambooHr-GetSupervisorByExternalId`, `BambooHr-GetsupervisorByEmail`, `BambooHr-GetUserLeaveInformation`, `BambooHr-GetUserLeavesForYear`, `BambooHr-GetCompanyCloseVacationsPeriod`).

---

### Segurança

- As três automações chamam o BambooHR com chamadas de saída, de forma agendada. A integração não utiliza nenhum endpoint público ou de entrada nem nenhuma chave partilhada.
- Todos os dados são encriptados em trânsito e em repouso.
- Os dados pessoais (PII), e portanto a conformidade com o RGPD para os dados de origem, continuam a ser controlados pelo BambooHR.
- A chave de API do BambooHR é guardada no Skills Workflow como chave de configuração, não dentro da automação.

---

### Bom Saber

- Os utilizadores e as ausências são associados pelo ID do BambooHR. Não deve ser editado manualmente.
- A integração é unidirecional. Uma ausência aprovada no Skills Workflow não cria um pedido no BambooHR; os RH continuam a ser o local onde as ausências são marcadas.
- As ausências são lidas para os seis meses que começam na data do período de encerramento para férias da empresa. As ausências fora desse intervalo não são carregadas.
