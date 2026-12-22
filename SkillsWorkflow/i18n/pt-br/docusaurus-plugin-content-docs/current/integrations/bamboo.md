---
id: bamboo
title: 'BambooHR'
description: "O BambooHR é onde são gerenciadas as pessoas da agência e as suas ausências."
sidebar_label: BambooHR
---

:::caution Mecanismo corrigido, e duas das três tarefas estão atualmente desativadas
Esta página descrevia anteriormente a integração como orientada a eventos, disparada por um webhook do BambooHR. Os componentes exportados (Module `BambooHR`) mostram, em vez disso, três automações **agendadas, com consulta diária**, independentes entre si. Cada uma chama o endpoint `/v1/employees/changed?since=...&type=...` do BambooHR para obter o que mudou desde ontem. Não existe nenhum arquivo de webhook nesta exportação. A seção "Tecnologia de Troca de Dados" abaixo foi corrigida de acordo.

Mais importante: das três, **apenas a `BambooHR - Daily Employee Update` está com o agendador ligado** (`isActive: true`). A `BambooHR - Daily Create Employee` e a `BambooHr - Leaves Update` são ambas exportadas com `isActive: false` no agendador. Isso significa que, como exportadas, os novos funcionários não estão sendo criados automaticamente e as licenças não estão sendo sincronizadas; apenas são sincronizadas as alterações nos campos dos usuários existentes. Se esse não for o estado atual pretendido, ele precisa ser corrigido na plataforma, não nesta página.
:::

### Descrição

O BambooHR é onde são gerenciadas as pessoas da agência e as suas ausências. Esta integração mantém o Skills Workflow alinhado com o BambooHR em duas frentes:

- **Pessoas**: os funcionários criados no BambooHR se tornam usuários no Skills Workflow.
- **Ausências**: as licenças solicitadas e aprovadas no BambooHR aparecem como licenças no Skills Workflow.

A segunda é a que faz a diferença no dia a dia. O Resourcing, o planejamento, o FTE e os timesheets dependem todos de saber quem está realmente disponível; se as licenças existirem apenas no BambooHR, todas essas visões ficam erradas. Com esta integração, as pessoas marcam as férias uma única vez, no RH, e toda a plataforma fica sabendo.

---

### Tecnologia de Troca de Dados

A integração é entregue como três **automações do Marketplace** separadas, cada uma com o seu próprio agendamento diário; não é orientada a eventos:

| Automação | Função | Agendador (como exportado) |
| --- | --- | --- |
| BambooHR - Daily Create Employee | Novos funcionários alterados ou inseridos no BambooHR desde ontem → criados como Users | **Desativado** (`isActive: false`) |
| BambooHR - Daily Employee Update | Funcionários atualizados no BambooHR desde ontem → os campos do User correspondente são atualizados | **Ativo** |
| BambooHr - Leaves Update | Solicitações de ausência para o período de fechamento para férias da empresa → licenças criadas, atualizadas ou excluídas no Skills Workflow | **Desativado** (`isActive: false`) |

Cada execução chama o endpoint de "funcionários alterados" do BambooHR (`GET /v1/employees/changed?since=<yesterday>&type=...`) e, em seguida, para cada id retornado obtém o registro completo desse funcionário (`GET /v1/employees/{id}?fields=...`) e o aplica. Ao ler o estado atual, sem confiar no conteúdo do evento ou da lista, uma execução que atrase ou que pegue o mesmo id duas vezes ainda deixa o Skills Workflow correto.

Origem: `[BambooHR] [Integrations] Daily Create Employee v17 (Automation) {Active}.json`, `[BambooHR] [Integrations] Daily Employee Update v15 (Automation) {Active}.json`, `[BambooHR] [Integrations] Leaves Update v17 (Automation) {Active}.json`, mais 8 queries nomeadas de suporte (`BambooHr-GetSkillsInformation`, `BambooHr-GerUserByExternalId`, `BambooHr-UserExists`, `BambooHr-GetSupervisorByExternalId`, `BambooHr-GetsupervisorByEmail`, `BambooHr-GetUserLeaveInformation`, `BambooHr-GetUserLeavesForYear`, `BambooHr-GetCompanyCloseVacationsPeriod`).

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

- Uma conta BambooHR com acesso à API, o domínio da empresa e uma chave de API (lida por meio de uma chave de configuração `Config` referenciada pelas três automações; o seu nome exato e o seu valor não fazem parte da exportação).
- Confirmação de a quais tipos de licença do Skills Workflow correspondem os tipos de ausência do BambooHR.

---

### Conteúdo do Pacote

Para ativar esta integração, instale o pacote a partir do Marketplace. Como exportado, ele contém três automações (`BambooHR - Daily Create Employee`, `BambooHR - Daily Employee Update`, `BambooHr - Leaves Update`) e 8 queries nomeadas de suporte, e não a única automação e a única query documentadas aqui anteriormente.

---

### Segurança

- As três automações consultam o BambooHR com chamadas de saída, de forma agendada. No que foi exportado não há nenhum endpoint público ou de entrada nem nenhuma chave compartilhada (a descrição anterior, "endpoint público com uma chave compartilhada", não corresponde; não é possível determinar se uma versão mais antiga funcionava assim).
- Todos os dados são criptografados em trânsito e em repouso.
- Os dados pessoais (PII), e portanto a conformidade com a GDPR para os dados de origem, continuam sendo controlados pelo BambooHR.
- A chave de API do BambooHR é armazenada no Skills Workflow como chave de configuração, não dentro da automação.

---

### Bom Saber

- Os usuários e as licenças são associados pelo ID do BambooHR. Ele não deve ser editado manualmente.
- A integração é unidirecional. Uma licença aprovada no Skills Workflow não cria uma solicitação no BambooHR; o RH continua sendo o local onde as ausências são marcadas.
- Por ser orientada a eventos, as licenças que já existiam antes de a integração ser ligada não são carregadas retroativamente de forma automática.
