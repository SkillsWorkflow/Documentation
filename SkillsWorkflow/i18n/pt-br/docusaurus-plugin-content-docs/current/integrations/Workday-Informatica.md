---
id: workday-informatica
title: 'Workday Informatica'
description: "O Workday é o sistema oficial de RH: onde os funcionários solicitam ausências e onde elas são aprovadas."
sidebar_label: Workday Informatica
---

### Descrição {#description}

O Workday é o sistema oficial de RH: onde os funcionários solicitam ausências e onde elas são aprovadas. O Skills Workflow é onde as consequências dessas ausências são sentidas: resourcing, agendamento, capacidade, FTE e timesheets dependem todos de saber quem está realmente disponível.

Esta integração leva a ausência do RH para o planejamento. Se as licenças existirem apenas no Workday, todas as visões de resourcing no Skills Workflow ficam silenciosamente erradas: alguém aparece como disponível em uma semana em que está de férias, e o plano é construído sobre isso. Aqui, a ausência aprovada aparece automaticamente na pessoa e desaparece de novo se for cancelada.

Ela cobre os dois formatos de ausência:

- **Ausências individuais**: dias avulsos e períodos curtos.
- **Períodos de licença**: blocos de ausência mais longos e estruturados.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita por meio de uma **camada de integração Informatica na frente do Workday**, em vez de chamar o Workday diretamente. O Skills Workflow se autentica nessa camada e solicita os dados de ausência publicados para ele.

As duas sincronizações são **agendadas**:

| Sincronização | Execução |
| --- | --- |
| Ausências | Uma vez por dia |
| Períodos de licença | A cada 6 horas |

A troca é **unidirecional**: o Workday é a fonte da verdade, e o Skills Workflow o acompanha.

A integração está limitada a um conjunto definido de empresas, de modo que apenas as entidades que pertencem a ele são processadas.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

**Ausências e períodos de licença → Licenças**

Cada registro de ausência é verificado no Skills Workflow antes que qualquer coisa seja aplicada, e então acontece uma das seguintes situações:

| Situação | Resultado |
| --- | --- |
| A ausência é nova | A licença é criada no funcionário, registrada como se tivesse sido inserida por ele |
| A ausência foi cancelada no Workday | A licença correspondente é removida |
| A ausência já existe sem alterações | Nada: ela é ignorada em vez de recriada |
| O funcionário não está no escopo | Ignorada |

Como os cancelamentos são tratados, além das aprovações, férias que depois são retiradas no Workday deixam de bloquear o calendário no Skills Workflow, em vez de permanecerem como uma ausência fantasma.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Acesso aos endpoints de integração do Workday** publicados pelo Informatica, mais as credenciais para o Skills Workflow.
- **Funcionários presentes no Skills Workflow** e associados ao seu registro no Workday.
- **Tipos de licença no Skills Workflow** correspondentes aos tipos de ausência que o Workday envia.
- **As empresas no escopo** da integração.

---

### Monitoramento e Tratamento de Erros {#monitoring-and-error-handling}

A integração não adivinha quando um registro não pode ser aplicado. Uma ausência é reportada, em vez de aplicada, quando o funcionário não pode ser associado, o tipo de licença não existe no Skills Workflow, o ano da licença não pode ser resolvido ou um cancelamento se refere a uma licença que não existe.

Em cada caso acontecem duas coisas: uma **notificação por e-mail** é enviada, e a tentativa é **registrada no log de integração da empresa**, de modo que existe um registro durável para revisar, e não apenas uma mensagem na caixa de entrada de alguém. Um problema com um registro não interrompe a execução.

---

### Bom Saber {#good-to-know}

- **O Workday é a fonte da verdade das ausências.** Uma licença inserida manualmente no Skills Workflow para um funcionário sincronizado será sobrescrita ou removida na próxima execução.
- **Os tipos de licença precisam existir primeiro.** Um novo tipo de ausência introduzido no Workday precisa de um tipo de licença correspondente no Skills Workflow antes de poder ser importado.
- **A ausência é registrada no funcionário**, de modo que aparece no resourcing e no agendamento como se ele mesmo a tivesse inserido.
- As duas sincronizações são executadas com frequências diferentes, de modo que um período de licença longo pode aparecer em um ritmo diferente do de uma ausência de um único dia.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| Workday - Absence | Automação | 3 | Ativa | Sincronização diária das ausências de um único dia do Workday para as licenças do Skills Workflow |
| Workday - CCW | Automação | 2 | Ativa | Sincronização, a cada 6 horas, dos períodos de licença do Workday para os períodos de licença do Skills Workflow |
| Workday-Absence-Validate-Get | Query | 3 | Ativa | Valida um registro de ausência do Workday e decide entre criar/excluir/erro |
| Workday-CCWAbsence-Validate-Get | Query | 3 | Ativa | A mesma validação para os registros de período de licença (CCW) |
| Workday-Companies-Get | Query | 2 | Ativa | Lista as empresas (por um filtro de nome de empresa, excluindo algumas) às quais esta integração se aplica |

Origem: `[Workday Informatica] [Integrations] Workday - Absence v3 (Automation) {Active}.json`, `[Workday Informatica] [Integrations] Workday - CCW v2 (Automation) {Active}.json`, `[Workday Informatica] [Integrations] Workday-Absence-Validate-Get v3 (Query) {Active}.json`, `[Workday Informatica] [Integrations] Workday-CCWAbsence-Validate-Get v3 (Query) {Active}.json`, `[Workday Informatica] [Integrations] Workday-Companies-Get v2 (Query) {Active}.json`.

#### Como Funciona {#how-it-works}

As duas automações seguem o mesmo formato, chamando os endpoints de integração do Workday hospedados no Informatica:

1. Autenticação: `POST {AuthUrl}` com autenticação Basic (credenciais da chave de configuração `workday-informatica`), esperando receber de volta um `access_token` bearer. Uma resposta diferente de 200 sai com "Authentication Failure".
2. Busca dos dados:
   - **Absence**: `POST {BaseUrl}/Workday_Absence_<Customer>_SubscriptionProcess100/v1/Workday_Absence_<Customer>_SubscriptionProcess`.
   - **CCW**: o endpoint equivalente `Workday_Ccw_<Customer>_SubscriptionProcess100`.
   Ambas normalizam a resposta (um único objeto ou um array) em uma lista e percorrem cada registro.
3. Para cada registro, uma query nomeada (`Workday-Absence-Validate-Get` / `Workday-CCWAbsence-Validate-Get`) verifica o funcionário, o tipo de férias e o ano no Skills Workflow e retorna uma `action`:
   - `Create` → a ausência/o período de licença é criado (`POST /api/leaves` para Absence; `POST /api/v3/leave-periods` e depois `PUT /api/leaves/status` / `PUT /api/v3/leave-periods/{id}` para CCW), personificando o funcionário via `X-AppUser`.
   - `delete` → a licença existente é removida (`DELETE /api/leaves?forceDelete=true`).
   - `user` / `create-exists` → ignorados silenciosamente (já está atualizado, ou o usuário não se aplica).
   - `vacationType`, `year`, `delete-missing` → tratados como erros: um e-mail em HTML é enviado para a equipe de integrações do Skills Workflow e para uma caixa de e-mail do cliente, e a tentativa é registrada via `POST /api/v3/company-integration-logs` (documentType `Leave`, `documentName: WorkdayLeave`).
4. Uma chamada de criação/atualização que falhe (diferente de 200) também envia por e-mail a mesma notificação de erro antes de registrar no log.

`Workday-Companies-Get` restringe a integração às empresas cujo nome corresponde a um filtro de nome específico do cliente (com algumas exclusões na sua cláusula `WHERE`); esta é uma integração específica de um cliente.

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- Workday (por meio de uma camada de integração hospedada no Informatica): `POST {AuthUrl}` (autenticação Basic), `POST {BaseUrl}/Workday_Absence_<Customer>_SubscriptionProcess100/v1/...` e `.../Workday_Ccw_<Customer>_SubscriptionProcess100/v1/...` (autenticação Bearer).
- API do próprio Skills Workflow: `POST /api/leaves`, `DELETE /api/leaves`, `POST /api/v3/leave-periods`, `PUT /api/leaves/status`, `PUT /api/v3/leave-periods/{id}`, `POST /api/v3/company-integration-logs`, queries nomeadas `Workday-Absence-Validate-Get`, `Workday-CCWAbsence-Validate-Get`, `Workday-Companies-Get`.

#### Configuração {#configuration}

- Chave de configuração **`workday-informatica`**: guarda `AuthUrl`, `AuthorizationHeader` (credenciais de autenticação Basic) e `BaseUrl`. Os valores não fazem parte da exportação.
- Agendador: Absence é executada diariamente; CCW é executada a cada 6 horas.
- Os destinatários de erros/notificações estão fixos nos corpos das automações (a equipe de integrações do Skills Workflow e uma caixa de e-mail do cliente), e não configurados.

#### Questões em Aberto {#open-questions}

- "CCW" não é explicado por extenso em nenhum lugar da exportação; não é possível determinar o seu significado exato (uma categoria de período de licença do Workday).
- As regras de validação precisas dentro de `Workday-Absence-Validate-Get` / `Workday-CCWAbsence-Validate-Get` (como os erros `vacationType`, `year` e `delete-missing` são disparados) dependem do seu SQL completo, que une várias tabelas internas de férias/tipologia não totalmente exploradas aqui.
