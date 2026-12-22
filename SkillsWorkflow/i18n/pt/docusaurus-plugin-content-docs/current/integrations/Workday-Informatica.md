---
id: workday-informatica
title: 'Workday Informatica'
description: "O Workday é o sistema de registo de RH: onde os colaboradores pedem ausências e onde estas são aprovadas."
sidebar_label: Workday Informatica
---

### Descrição {#description}

O Workday é o sistema de registo de RH: onde os colaboradores pedem ausências e onde estas são aprovadas. O Skills Workflow é onde se sentem as consequências dessas ausências: o resourcing, o planeamento, a capacidade, o FTE e os timesheets dependem todos de saber quem está realmente disponível.

Esta integração traz as ausências dos RH para o planeamento. Se as ausências existirem apenas no Workday, todas as vistas de resourcing no Skills Workflow ficam erradas sem ninguém dar por isso: alguém aparece como disponível numa semana em que está de férias, e o plano é construído sobre isso. Aqui, as ausências aprovadas aparecem automaticamente na pessoa e voltam a desaparecer se forem canceladas.

Cobre as duas formas de ausência:

- **Ausências individuais**: dias isolados e períodos curtos.
- **Períodos de ausência**: blocos de ausência mais longos e estruturados.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita através de uma **camada de integração Informatica à frente do Workday**, em vez de chamar o Workday diretamente. O Skills Workflow autentica-se nessa camada e pede os dados de ausências publicados para ele.

As duas sincronizações são **agendadas**:

| Sincronização | Corre |
| --- | --- |
| Ausências | Uma vez por dia |
| Períodos de ausência | De 6 em 6 horas |

A troca é **unidirecional**: o Workday é a fonte de verdade, e o Skills Workflow segue-o.

A integração está limitada a um conjunto definido de empresas, pelo que só são processadas as entidades que lhe pertencem.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

**Ausências e períodos de ausência → Ausências (Leave)**

Cada registo de ausência é verificado face ao Skills Workflow antes de ser aplicado o que quer que seja, e depois acontece uma das seguintes situações:

| Situação | Resultado |
| --- | --- |
| A ausência é nova | A ausência é criada no colaborador, registada como se tivesse sido introduzida por ele |
| A ausência foi cancelada no Workday | A ausência correspondente é removida |
| A ausência já existe sem alterações | Nada: é ignorada em vez de ser recriada |
| O colaborador não está abrangido | Ignorada |

Como os cancelamentos são tratados tal como as aprovações, umas férias mais tarde retiradas no Workday deixam de bloquear o calendário no Skills Workflow, em vez de ficarem como uma ausência fantasma.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **Acesso aos endpoints de integração do Workday** publicados através do Informatica, mais as credenciais para o Skills Workflow.
- **Colaboradores presentes no Skills Workflow** e associados ao seu registo do Workday.
- **Tipos de ausência no Skills Workflow** correspondentes aos tipos de ausência que o Workday envia.
- **As empresas abrangidas** pela integração.

---

### Monitorização e Tratamento de Erros {#monitoring-and-error-handling}

A integração não adivinha quando não é possível colocar um registo. Uma ausência é reportada em vez de aplicada quando não é possível associar o colaborador, quando o tipo de ausência não existe no Skills Workflow, quando não é possível resolver o ano da ausência ou quando um cancelamento se refere a uma ausência que não existe.

Em cada caso acontecem duas coisas: é enviada uma **notificação por e-mail** e a tentativa é **registada no log de integração da empresa**, pelo que fica um registo duradouro para rever e não apenas uma mensagem na caixa de entrada de alguém. Um problema com um registo não interrompe a execução.

---

### Bom Saber {#good-to-know}

- **O Workday é a fonte de verdade das ausências.** As ausências introduzidas à mão no Skills Workflow para um colaborador sincronizado são substituídas ou removidas pela execução seguinte.
- **Os tipos de ausência têm de existir primeiro.** Um novo tipo de ausência introduzido no Workday precisa de um tipo de ausência correspondente no Skills Workflow antes de poder ser importado.
- **A ausência é registada no colaborador**, pelo que aparece no resourcing e no planeamento como se tivesse sido ele a introduzi-la.
- As duas sincronizações correm com frequências diferentes, pelo que um período de ausência longo pode aparecer a um ritmo diferente do de uma ausência de um só dia.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| Workday - Absence | Automação | 3 | Ativa | Sincronização diária das ausências de um só dia do Workday para ausências do Skills Workflow |
| Workday - CCW | Automação | 2 | Ativa | Sincronização, de 6 em 6 horas, dos períodos de ausência do Workday para períodos de ausência do Skills Workflow |
| Workday-Absence-Validate-Get | Query | 3 | Ativa | Valida um registo de ausência do Workday e decide criar/eliminar/erro |
| Workday-CCWAbsence-Validate-Get | Query | 3 | Ativa | A mesma validação para os registos de períodos de ausência (CCW) |
| Workday-Companies-Get | Query | 2 | Ativa | Lista as empresas (por um filtro de nome de empresa, excluindo algumas) a que esta integração se aplica |

Origem: `[Workday Informatica] [Integrations] Workday - Absence v3 (Automation) {Active}.json`, `[Workday Informatica] [Integrations] Workday - CCW v2 (Automation) {Active}.json`, `[Workday Informatica] [Integrations] Workday-Absence-Validate-Get v3 (Query) {Active}.json`, `[Workday Informatica] [Integrations] Workday-CCWAbsence-Validate-Get v3 (Query) {Active}.json`, `[Workday Informatica] [Integrations] Workday-Companies-Get v2 (Query) {Active}.json`.

#### Como Funciona {#how-it-works}

As duas automações seguem a mesma forma, chamando os endpoints de integração do Workday alojados no Informatica:

1. Autenticar: `POST {AuthUrl}` com autenticação Basic (credenciais da chave de configuração `workday-informatica`), esperando receber um `access_token` bearer. Uma resposta diferente de 200 termina com "Authentication Failure".
2. Recolher os dados:
   - **Absence**: `POST {BaseUrl}/Workday_Absence_<Customer>_SubscriptionProcess100/v1/Workday_Absence_<Customer>_SubscriptionProcess`.
   - **CCW**: o endpoint equivalente `Workday_Ccw_<Customer>_SubscriptionProcess100`.
   Ambas normalizam a resposta (um único objeto ou um array) numa lista e percorrem cada registo.
3. Para cada registo, uma query nomeada (`Workday-Absence-Validate-Get` / `Workday-CCWAbsence-Validate-Get`) verifica o colaborador, o tipo de férias e o ano face ao Skills Workflow e devolve uma `action`:
   - `Create` → a ausência/período de ausência é criado (`POST /api/leaves` para Absence; `POST /api/v3/leave-periods` e depois `PUT /api/leaves/status` / `PUT /api/v3/leave-periods/{id}` para CCW), personificando o colaborador através de `X-AppUser`.
   - `delete` → a ausência existente é removida (`DELETE /api/leaves?forceDelete=true`).
   - `user` / `create-exists` → ignorado em silêncio (já está atualizado, ou o utilizador não é aplicável).
   - `vacationType`, `year`, `delete-missing` → tratados como erros: é enviado um e-mail em HTML para a equipa de integrações do Skills Workflow e para uma caixa de correio do cliente, e a tentativa é registada através de `POST /api/v3/company-integration-logs` (documentType `Leave`, `documentName: WorkdayLeave`).
4. Uma chamada de criação/atualização que falhe ela própria (diferente de 200) também envia por e-mail a mesma notificação de erro antes de registar no log.

A `Workday-Companies-Get` restringe a integração às empresas cujo nome corresponde a um filtro de nome específico do cliente (com algumas exclusões na sua cláusula `WHERE`): esta é uma integração específica de um cliente.

#### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- Workday (através de uma camada de integração alojada no Informatica): `POST {AuthUrl}` (autenticação Basic), `POST {BaseUrl}/Workday_Absence_<Customer>_SubscriptionProcess100/v1/...` e `.../Workday_Ccw_<Customer>_SubscriptionProcess100/v1/...` (autenticação Bearer).
- API do próprio Skills Workflow: `POST /api/leaves`, `DELETE /api/leaves`, `POST /api/v3/leave-periods`, `PUT /api/leaves/status`, `PUT /api/v3/leave-periods/{id}`, `POST /api/v3/company-integration-logs`, queries nomeadas `Workday-Absence-Validate-Get`, `Workday-CCWAbsence-Validate-Get`, `Workday-Companies-Get`.

#### Configuração {#configuration}

- Chave de configuração **`workday-informatica`**: guarda `AuthUrl`, `AuthorizationHeader` (credenciais da autenticação Basic) e `BaseUrl`. Os valores não fazem parte da exportação.
- Agendador: a Absence corre diariamente; a CCW corre de 6 em 6 horas.
- Os destinatários dos erros/notificações estão fixos no corpo das automações (a equipa de integrações do Skills Workflow e uma caixa de correio do cliente) em vez de configurados.

#### Questões em Aberto {#open-questions}

- "CCW" não é explicado em nenhum ponto da exportação; não é possível determinar o seu significado exato (uma categoria de período de ausência do Workday).
- As regras de validação precisas dentro da `Workday-Absence-Validate-Get` / `Workday-CCWAbsence-Validate-Get` (como são desencadeados os erros `vacationType`, `year` e `delete-missing`) dependem do seu SQL completo, que junta várias tabelas internas de férias/tipologias não totalmente exploradas aqui.
