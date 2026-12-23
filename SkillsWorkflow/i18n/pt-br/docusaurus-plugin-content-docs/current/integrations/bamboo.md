---
id: bamboo
title: 'BambooHR'
description: "O BambooHR é onde são gerenciadas as pessoas da agência e as suas ausências."
sidebar_label: BambooHR
unlisted: true
---

:::caution Dois dos três agendadores são entregues desligados
Apenas a `BambooHR - Daily Employee Update` é entregue com o agendador ligado. Até que os agendadores da `BambooHR - Daily Create Employee` e da `BambooHr - Leaves Update` sejam ligados, os novos funcionários não são criados automaticamente e as licenças não são sincronizadas com o seu próprio agendamento.
:::

### Descrição

O BambooHR é onde são gerenciadas as pessoas da agência e as suas ausências. Esta integração mantém o Skills Workflow alinhado com o BambooHR em duas frentes:

- **Pessoas**: os funcionários criados no BambooHR se tornam usuários no Skills Workflow.
- **Ausências**: as licenças solicitadas e aprovadas no BambooHR aparecem como licenças no Skills Workflow.

A segunda é a que faz a diferença no dia a dia. O Resourcing, o planejamento, o FTE e os timesheets dependem todos de saber quem está realmente disponível; se as licenças existirem apenas no BambooHR, todas essas visões ficam erradas. Com esta integração, as pessoas marcam as férias uma única vez, no RH, e toda a plataforma fica sabendo.

---

### Tecnologia de Troca de Dados

A integração é entregue como três **automações do Marketplace** separadas, cada uma com o seu próprio agendamento diário. A integração consulta o BambooHR periodicamente; não usa webhooks.

| Automação | Função | Agendador (como entregue) |
| --- | --- | --- |
| BambooHR - Daily Create Employee | Funcionários inseridos no BambooHR → criados como Users | **Desativado** |
| BambooHR - Daily Employee Update | Funcionários atualizados no BambooHR desde ontem → os campos do User correspondente são atualizados | **Ativo** |
| BambooHr - Leaves Update | Solicitações de ausência para o período de fechamento para férias da empresa → licenças criadas, atualizadas ou excluídas no Skills Workflow | **Desativado** |

As duas automações de funcionários perguntam ao BambooHR quais funcionários foram inseridos ou atualizados e, em seguida, leem o registro completo de cada funcionário e o aplicam. Uma execução que atrase ou que pegue o mesmo funcionário duas vezes ainda deixa o Skills Workflow correto.

---

### Troca de Dados (Para o Skills Workflow)

**Funcionários**

Os novos funcionários do BambooHR são criados como Users no Skills Workflow:

| Campo | Origem |
| --- | --- |
| User | O ID do BambooHR, armazenado em **BambooId** |
| UserName | O e-mail do usuário no BambooHR |
| Name | O nome completo do usuário |
| Typology | Criada se não existir |
| Typology Group | Criado se não existir |
| Department | O ID do BambooHR, armazenado em **BambooId** no departamento |
| Responsible | O supervisor do usuário no BambooHR |
| Required Hours | As horas de trabalho registradas no BambooHR |
| E-mail | O e-mail do usuário |
| Hire Date | A data de admissão do usuário |

**Ausências**

Para cada funcionário, a automação lê as suas solicitações de ausência no BambooHR em **todos** os status (aprovada, negada, solicitada, substituída e cancelada) e as reflete no Skills Workflow:

- Uma solicitação que ainda não existe no Skills Workflow é criada como licença e enviada para aprovação.
- A licença é então aprovada ou rejeitada para que o seu estado corresponda à decisão registrada no BambooHR.

Ler todos os status, e não apenas os aprovados, é o que permite que férias canceladas ou negadas mais tarde no BambooHR sejam corrigidas no Skills Workflow e não fiquem bloqueando o calendário.

As licenças são associadas por funcionário e por dia, então executar a automação novamente não cria duplicados.

---

### Onde Esses Dados São Usados

- **Os dados de usuário** aparecem no User Profile, e em Resourcing e Contracted Time.
- **Os dados de ausências** aparecem nas aprovações e no planejamento.
- **O FTE e os Timesheets** usam ambos.

---

### O Que a Agência Precisa Fornecer

- Uma conta BambooHR com acesso à API, o domínio da empresa e uma chave de API. As três automações leem o domínio e a chave a partir de uma chave de configuração do Skills Workflow.
- Confirmação de a quais tipos de licença do Skills Workflow correspondem os tipos de ausência do BambooHR.

---

### Conteúdo do Pacote

Para ativar esta integração, instale o pacote a partir do Marketplace. Ele contém três automações (`BambooHR - Daily Create Employee`, `BambooHR - Daily Employee Update`, `BambooHr - Leaves Update`) e 8 queries nomeadas de suporte (`BambooHr-GetSkillsInformation`, `BambooHr-GerUserByExternalId`, `BambooHr-UserExists`, `BambooHr-GetSupervisorByExternalId`, `BambooHr-GetsupervisorByEmail`, `BambooHr-GetUserLeaveInformation`, `BambooHr-GetUserLeavesForYear`, `BambooHr-GetCompanyCloseVacationsPeriod`).

---

### Segurança

- As três automações chamam o BambooHR com chamadas de saída, de forma agendada. A integração não usa nenhum endpoint público ou de entrada nem nenhuma chave compartilhada.
- Todos os dados são criptografados em trânsito e em repouso.
- Os dados pessoais (PII), e portanto a conformidade com a GDPR para os dados de origem, continuam sendo controlados pelo BambooHR.
- A chave de API do BambooHR é armazenada no Skills Workflow como chave de configuração, não dentro da automação.

---

### Bom Saber

- Os usuários e as licenças são associados pelo ID do BambooHR. Ele não deve ser editado manualmente.
- A integração é unidirecional. Uma licença aprovada no Skills Workflow não cria uma solicitação no BambooHR; o RH continua sendo o local onde as ausências são marcadas.
- As licenças são lidas para os seis meses que começam na data do período de fechamento para férias da empresa. As licenças fora desse intervalo não são carregadas.
