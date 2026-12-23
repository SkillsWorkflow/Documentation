---
id: vbd
title: 'VBD'
description: "O VBD é onde os jobs da agência são abertos comercialmente: um cliente é cadastrado, um job é numerado e uma campanha é associada a ele."
sidebar_label: VBD
---

### Descrição {#description}

O VBD é onde os jobs da agência são abertos comercialmente: um cliente é cadastrado, um job é numerado e uma campanha é associada a ele. O Skills Workflow é onde esse job é depois planejado, alocado e entregue.

Esta integração elimina o passo de preparação entre os dois. Em vez de alguém ler os novos jobs do dia no VBD e criar manualmente o cliente e o projeto correspondentes, o cliente e o projeto aparecem sozinhos, levando o número do job, a campanha, a categoria, o responsável e o centro de custo que o VBD já tem.

O benefício é velocidade e fidelidade ao mesmo tempo. O trabalho pode começar quase imediatamente depois de aberto comercialmente, e o projeto leva os dados de referência do próprio VBD, e não uma aproximação digitada de novo, de modo que os dois sistemas concordam desde o início sobre qual job é qual.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca roda sobre o web service do VBD, usando um endereço e um token de acesso configurados pela agência. O Skills Workflow consulta o VBD; o VBD não precisa chamar o Skills Workflow, e não são necessários arquivos nem aplicativo instalado localmente.

A integração roda em um **ciclo curto** (verifica se há novos jobs a cada poucos minutos), de modo que um job aberto no VBD aparece no Skills Workflow em minutos, e não no dia seguinte.

A troca é de **mão única**: o VBD é a fonte de verdade do cliente e do job, e o Skills Workflow o acompanha.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

Cada registro que o VBD retorna traz tanto o cliente quanto o job, e ambos são criados se ainda não existirem.

**Clientes**

| Recebido do VBD | Torna-se no Skills Workflow |
| --- | --- |
| Identificação fiscal | O número fiscal do cliente |
| Razão social | Billing client |
| Nome fantasia | Commercial client |
| Código do cliente | A referência externa do cliente |

O commercial client, o billing client e o vínculo entre eles e a empresa são criados juntos, de modo que o cliente chega utilizável, e não pela metade.

**Jobs → Projetos**

| Recebido do VBD | Torna-se no Skills Workflow |
| --- | --- |
| Número do job | Número do projeto |
| Campanha | Nome do projeto |
| Data e hora de abertura | Início do projeto |
| Categoria do job | A classificação do projeto |
| Responsável pelo job | O responsável pelo projeto |
| Indicador de concorrência | Registrado no projeto |

Depois de criado, o projeto é movido automaticamente para a sua primeira etapa disponível, de modo que chega pronto para ser trabalhado.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Um endereço do serviço VBD e um token de acesso** para o Skills Workflow se autenticar.
- **A confirmação de qual classificação de projeto** corresponde a cada categoria de job do VBD.
- **Um workflow no tipo de documento Project** com uma transição de abertura válida, já que os novos projetos são movidos automaticamente para a sua primeira etapa.

---

### Bom Saber {#good-to-know}

- **Os clientes e projetos existentes são reutilizados, não duplicados.** A integração verifica se cada um já existe antes de criar qualquer coisa, de modo que o mesmo job aparecendo em consultas consecutivas não produz um segundo projeto.
- **O cliente é criado a partir do job.** Não há um feed de clientes separado; um cliente chega na primeira vez em que um job é aberto para ele.
- A integração é de mão única: renomear ou reclassificar um projeto no Skills Workflow não altera o job no VBD.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| VBD - Clients and Projects | Automação | 3 | Ativa | Agendador atual: consulta o VBD a cada 5 minutos, delega a criação a `VBD - Create Client` / `VBD - Create Project` |
| VBD - Create Client | Automação | 3 | Ativa | Cria (ou reutiliza) o commercial/billing client de um registro do VBD |
| VBD - Create Project | Automação | 3 | Ativa | Cria o projeto e o move para a sua primeira etapa disponível |
| VBD - Daily Clients and Project Creation | Automação | 2 | Ativa | Versão mais antiga e autossuficiente do mesmo fluxo: consulta a cada 4 minutos e cria clientes/projetos inline, sem delegar |
| VBD-GetClient | Query | 4 | Ativa | Verifica se já existe um commercial client para o registro recebido |
| VBD-GetProject | Query | 4 | Ativa | Verifica se já existe um projeto para o registro recebido |

Tanto a automação v2 quanto o agendador v3, com as suas automações Create Client e Create Project, estão ativos, cada um com o seu próprio agendamento, e consultam o mesmo feed. Cada um verifica se o cliente ou o projeto já existe antes de criá-lo.

#### Como Funciona {#how-it-works}

1. A cada 4–5 minutos, o agendador (`VBD - Daily Clients and Project Creation` ou `VBD - Clients and Projects`) lê a chave de configuração `VBD-Integration` e chama `GET {host}/vbd-skills/client-jobs?since=<yesterday>&token=<token>` no sistema VBD externo.
2. Para cada registro retornado (os campos incluem `CNPJ_CLIENTE`, `RAZAO_SOCIAL`, `NM_FANTASIA`, `COD_CLIENTE`, `NR_JOB`, `DT_INCLUSAO`, `HORA_INCLUSAO`, `STATUS_JOB`, `CATEGORIA_JOB`, `CAMPANHA_JOB`, `RESPONSAVEL_JOB`, `CONCORRENCIA`: campos em português do Brasil para o id fiscal do cliente, a razão social, o nome fantasia, o código do cliente, o número do job, a data/hora de criação, o status, a categoria, a campanha, o responsável e um sinalizador de concorrência):
   - `VBD-GetClient` verifica se o cliente já existe; se não, `VBD - Create Client` o cria (`POST /api/v3/commercial-clients`, `POST /api/v3/billing-clients`, e depois os vincula via `POST /api/v3/commercial-clients/{id}/billing-clients`).
   - `VBD-GetProject` verifica se o projeto já existe; se não, `VBD - Create Project` o cria (`POST /api/v3/projects`), procura a sua primeira transição de workflow disponível (`GET /api/workflowStateTransitions?...`) e a aplica (`POST /api/posts`): o mesmo padrão "criar e depois mover para a primeira etapa" visto nas integrações [7Log](./7log) e [Automations](./automations).
3. No caminho v3, o agendador enfileira `VBD - Create Client` e `VBD - Create Project` como trabalho em segundo plano (espera de 30 segundos) em vez de executá-los inline.

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- Endpoint VBD externo: `GET {host}/vbd-skills/client-jobs?since=&token=`, com host e token vindos da chave de configuração `VBD-Integration`.
- API do próprio Skills Workflow: `POST /api/v3/commercial-clients`, `POST /api/v3/billing-clients`, `POST /api/v3/commercial-clients/{id}/billing-clients`, `POST /api/v3/projects`, `GET /api/workflowStateTransitions`, `POST /api/posts`; named queries `VBD-GetClient`, `VBD-GetProject`.

#### Configuração {#configuration}

- Chave de configuração **`VBD-Integration`**: contém `host` (o endpoint VBD externo) e `token`. A agência fornece os valores.
