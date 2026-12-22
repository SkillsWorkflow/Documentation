---
id: bamboo
title: 'BambooHR'
description: "O BambooHR é onde são geridas as pessoas da agência e as suas ausências."
sidebar_label: BambooHR
---

:::caution Mecanismo corrigido, e duas das três tarefas estão atualmente desativadas
Esta página descrevia anteriormente a integração como orientada a eventos, disparada por um webhook do BambooHR. Os componentes exportados (Module `BambooHR`) mostram, em vez disso, três automações **agendadas, com sondagem diária**, independentes entre si. Cada uma chama o endpoint `/v1/employees/changed?since=...&type=...` do BambooHR para obter o que mudou desde ontem. Não existe nenhum ficheiro de webhook nesta exportação. A secção "Tecnologia de Troca de Dados" abaixo foi corrigida em conformidade.

Mais importante: das três, **apenas a `BambooHR - Daily Employee Update` tem o agendador ligado** (`isActive: true`). A `BambooHR - Daily Create Employee` e a `BambooHr - Leaves Update` são ambas exportadas com `isActive: false` no agendador. Isto significa que, tal como exportadas, os novos colaboradores não estão a ser criados automaticamente e as ausências não estão a ser sincronizadas; apenas são sincronizadas as alterações aos campos dos utilizadores existentes. Se esse não for o estado atual pretendido, tem de ser corrigido na plataforma, não nesta página.
:::

### Descrição

O BambooHR é onde são geridas as pessoas da agência e as suas ausências. Esta integração mantém o Skills Workflow alinhado com o BambooHR em duas frentes:

- **Pessoas**: os colaboradores criados no BambooHR tornam-se utilizadores no Skills Workflow.
- **Ausências**: as ausências pedidas e aprovadas no BambooHR aparecem como ausências no Skills Workflow.

A segunda é a que faz a diferença no dia a dia. O Resourcing, o planeamento, o FTE e os timesheets dependem todos de saber quem está realmente disponível; se as ausências existirem apenas no BambooHR, todas essas vistas ficam erradas. Com esta integração, as pessoas marcam as férias uma única vez, nos RH, e toda a plataforma fica a saber.

---

### Tecnologia de Troca de Dados

A integração é entregue como três **automações do Marketplace** separadas, cada uma com o seu próprio agendamento diário; não é orientada a eventos:

| Automação | Função | Agendador (tal como exportado) |
| --- | --- | --- |
| BambooHR - Daily Create Employee | Novos colaboradores alterados ou inseridos no BambooHR desde ontem → criados como Users | **Desativado** (`isActive: false`) |
| BambooHR - Daily Employee Update | Colaboradores atualizados no BambooHR desde ontem → os campos do User correspondente são atualizados | **Ativo** |
| BambooHr - Leaves Update | Pedidos de ausência para o período de encerramento para férias da empresa → ausências criadas, atualizadas ou eliminadas no Skills Workflow | **Desativado** (`isActive: false`) |

Cada execução chama o endpoint de "colaboradores alterados" do BambooHR (`GET /v1/employees/changed?since=<yesterday>&type=...`) e, de seguida, para cada id devolvido obtém o registo completo desse colaborador (`GET /v1/employees/{id}?fields=...`) e aplica-o. Ao ler o estado atual, sem confiar no conteúdo do evento ou da lista, uma execução que se atrase ou que apanhe o mesmo id duas vezes deixa na mesma o Skills Workflow correto.

Origem: `[BambooHR] [Integrations] Daily Create Employee v17 (Automation) {Active}.json`, `[BambooHR] [Integrations] Daily Employee Update v15 (Automation) {Active}.json`, `[BambooHR] [Integrations] Leaves Update v17 (Automation) {Active}.json`, mais 8 queries nomeadas de suporte (`BambooHr-GetSkillsInformation`, `BambooHr-GerUserByExternalId`, `BambooHr-UserExists`, `BambooHr-GetSupervisorByExternalId`, `BambooHr-GetsupervisorByEmail`, `BambooHr-GetUserLeaveInformation`, `BambooHr-GetUserLeavesForYear`, `BambooHr-GetCompanyCloseVacationsPeriod`).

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

- Uma conta BambooHR com acesso à API, o domínio da empresa e uma chave de API (lida através de uma chave de configuração `Config` referenciada pelas três automações; o seu nome exato e o seu valor não fazem parte da exportação).
- Confirmação de a que tipos de ausências do Skills Workflow correspondem os tipos de ausência do BambooHR.

---

### Conteúdo do Pacote

Para ativar esta integração, instale o pacote a partir do Marketplace. Tal como exportado, contém três automações (`BambooHR - Daily Create Employee`, `BambooHR - Daily Employee Update`, `BambooHr - Leaves Update`) e 8 queries nomeadas de suporte, e não a única automação e a única query anteriormente documentadas aqui.

---

### Segurança

- As três automações sondam o BambooHR com chamadas de saída, de forma agendada. No que foi exportado não há nenhum endpoint público ou de entrada nem nenhuma chave partilhada (a descrição anterior, "endpoint público com uma chave partilhada", não corresponde; não é possível determinar se uma versão mais antiga funcionava assim).
- Todos os dados são encriptados em trânsito e em repouso.
- Os dados pessoais (PII), e portanto a conformidade com o RGPD para os dados de origem, continuam a ser controlados pelo BambooHR.
- A chave de API do BambooHR é guardada no Skills Workflow como chave de configuração, não dentro da automação.

---

### Bom Saber

- Os utilizadores e as ausências são associados pelo ID do BambooHR. Não deve ser editado manualmente.
- A integração é unidirecional. Uma ausência aprovada no Skills Workflow não cria um pedido no BambooHR; os RH continuam a ser o local onde as ausências são marcadas.
- Por ser orientada a eventos, as ausências que já existiam antes de a integração ser ligada não são carregadas retroativamente de forma automática.
