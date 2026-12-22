---
id: siphon
title: 'Siphon'
description: "Quando um briefing é marcado como Client Approved, a integração Siphon envia os seus dados para o sistema externo que produz a ligação partilhada."
sidebar_label: Siphon
---

### Descrição {#description}

Quando um cliente aprova um briefing, os assets abrangidos por esse briefing têm normalmente de ser disponibilizados a alguém fora do Skills Workflow: um parceiro de produção, um detentor de meios ou o próprio cliente. Produzir essa ligação partilhável é uma tarefa pequena, mas é manual, e está diretamente no caminho entre a aprovação e o início efetivo do trabalho.

Esta integração elimina esse passo. No momento em que um briefing é marcado como **Client Approved**, os seus dados são entregues ao sistema externo que produz a ligação partilhada, sem ninguém ter de a pedir.

O valor está no momento e não no volume: a aprovação e a disponibilização passam a ser o mesmo evento, pelo que nada fica à espera de que alguém se lembre de gerar uma ligação.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é **uma única chamada de saída através da web**, autenticada com uma chave de acesso guardada na configuração do Skills Workflow. Não são necessários ficheiros nem nenhuma aplicação instalada localmente.

É **orientada a eventos**: dispara na própria aprovação, e nada é enviado em nenhum outro momento.

Tanto o endereço de destino como a chave são configurados e não fixos, pelo que o mesmo mecanismo pode apontar para o serviço que a agência utilizar para produzir as ligações.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

**Briefings aprovados → um pedido de ligação**

Quando um Request chega à etapa **Client Approved**, é enviado o seguinte:

| Enviado | Significado |
| --- | --- |
| Identificador e nome do briefing | Que briefing foi aprovado |
| Nome do cliente | Quem o aprovou |
| Nome e número da marca | Para que serve |

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **O endereço de destino** do serviço que produz as ligações partilhadas, mais a chave de acesso com que o Skills Workflow se autentica.
- **Uma etapa *Client Approved*** no tipo de documento Request, uma vez que é a chegada a essa etapa que dispara a passagem.

---

### Bom Saber {#good-to-know}

- **Só a aprovação do cliente a dispara.** Um briefing que passe entre quaisquer outras etapas não envia nada.
- **O Skills Workflow não guarda a ligação.** Entrega os dados do briefing; produzir e distribuir a ligação é tarefa do sistema que os recebe, pelo que a ligação aparece lá e não no Request.
- A integração é unidirecional e não espera resposta: nada é escrito de volta no briefing.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| Swivle - Request brief shared link | Automação | 1 | Ativa | Reencaminha os dados do briefing aprovado para um webhook externo, para que possa ser criada uma ligação partilhada |
| Request to create Brief shared link | Webhook | 1 | Ativo | Dispara a automação quando a etapa de um Request muda para "Client Approved" |
| GetBriefData | Query | 1 | Ativa | Procura o id e o nome do briefing, o nome do cliente, o nome da marca e o número da marca |

Origem: `[Siphon] [Integrations] Swivle - Request brief shared link v1 (Automation) {Active}.json`, `[Siphon] [Integrations] Request to create Brief shared link v1 (Webhook) {Active}.json`, `[Siphon] [Integrations] GetBriefData v1 (Query) {Active}.json`.

#### Como Funciona {#how-it-works}

1. O webhook escuta eventos `StageUpdated` em `Skill.Module.BusinessObjects.Request` em que `toWorkflowStageName` é igual a "Client Approved", e chama a automação `Swivle - Request brief shared link` (id `9fa9842e-26ec-4807-9d1b-da1471e8020c`).
2. A automação lê a chave de configuração `Siphon` (que guarda um URL de destino e uma chave de autenticação) e depois executa a query `GetBriefData` (`POST /api/v3/analytics/named-query/GetBriefData/execute`) com o id do Request, que devolve `briefId`, `briefName`, `clientName`, `brandName` e `brandNumber`.
3. Faz `POST` desses dados em JSON para o URL guardado na chave de configuração (`Authorization: Bearer <key>`) e termina.

O nome da automação (`Swivle - Request brief shared link`) indica que se espera que o endpoint que recebe os dados crie uma ligação partilhada no Swivle, o DAM da agência (ver a integração [Swivle](./swivle)). No entanto, a exportação só mostra a chamada de saída para um destino de webhook com o nome genérico `Siphon`, não o lado que a recebe.

#### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- Webhook de saída: o URL e a chave bearer são ambos lidos da chave de configuração `Siphon` em tempo de execução, não estão fixos no código; o endpoint real não faz parte da exportação.
- API de analytics do próprio Skills Workflow: `POST /api/v3/analytics/named-query/GetBriefData/execute`.

#### Configuração {#configuration}

- Chave de configuração **`Siphon`**: guarda `webhooksUrl` (o destino de saída) e `key` (token bearer). Os valores não fazem parte da exportação.

#### Questões em Aberto {#open-questions}

- Não é possível determinar a partir da exportação que sistema recebe realmente o webhook "Siphon" nem o que faz com os dados do briefing. O nome da automação sugere que resulta numa ligação partilhada do Swivle, mas isso não é confirmado por nenhum ficheiro do lado do Swivle.
