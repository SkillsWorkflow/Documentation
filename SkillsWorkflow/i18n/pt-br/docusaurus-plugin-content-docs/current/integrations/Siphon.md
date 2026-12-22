---
id: siphon
title: 'Siphon'
description: "Quando um brief é marcado como Client Approved, a integração Siphon envia os seus dados ao sistema externo que gera o link compartilhado."
sidebar_label: Siphon
---

### Descrição {#description}

Quando um cliente aprova um brief, os assets que esse brief cobre normalmente precisam ser disponibilizados a alguém de fora do Skills Workflow: um parceiro de produção, um veículo de mídia ou o próprio cliente. Gerar esse link compartilhável é uma tarefa pequena, mas manual, e fica exatamente no caminho entre a aprovação e o início efetivo do trabalho.

Esta integração elimina esse passo. No momento em que um brief é marcado como **Client Approved**, os seus dados são entregues ao sistema externo que gera o link compartilhado, sem que ninguém precise pedir.

O valor está no momento, e não no volume: aprovação e disponibilidade passam a ser o mesmo evento, de modo que nada fica esperando alguém lembrar de gerar um link.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é uma **única chamada de saída pela web**, autenticada com uma chave de acesso guardada na configuração do Skills Workflow. Não são necessários arquivos nem nenhum aplicativo instalado localmente.

Ela é **orientada a eventos**: é disparada na própria aprovação, e nada é enviado em nenhum outro momento.

Tanto o endereço de destino quanto a chave são configurados, e não fixos, de modo que o mesmo mecanismo pode apontar para o serviço que a agência usa para gerar os links.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

**Briefs aprovados → uma solicitação de link**

Quando um Request chega à etapa **Client Approved**, é enviado o seguinte:

| Enviado | Significado |
| --- | --- |
| Identificador e nome do brief | Qual brief foi aprovado |
| Nome do cliente | Quem o aprovou |
| Nome e número da marca | Para que ele serve |

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **O endereço de destino** do serviço que gera os links compartilhados, mais a chave de acesso para o Skills Workflow se autenticar.
- **Uma etapa *Client Approved*** no tipo de documento Request, já que chegar a ela é o que dispara o envio.

---

### Bom Saber {#good-to-know}

- **Apenas a aprovação do cliente a dispara.** Um brief que se move entre quaisquer outras etapas não envia nada.
- **O Skills Workflow não guarda o link.** Ele entrega os dados do brief; gerar e distribuir o link é tarefa do sistema que os recebe, de modo que o link em si aparece lá, e não no Request.
- A integração é unidirecional e do tipo "enviar e esquecer": nenhuma resposta é gravada de volta no brief.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| Swivle - Request brief shared link | Automação | 1 | Ativa | Encaminha os dados do brief aprovado a um webhook externo para que um link compartilhado possa ser criado |
| Request to create Brief shared link | Webhook | 1 | Ativo | Dispara a automação quando a etapa de um Request muda para "Client Approved" |
| GetBriefData | Query | 1 | Ativa | Procura o id e o nome do brief, o nome do cliente, o nome da marca e o número da marca |

Origem: `[Siphon] [Integrations] Swivle - Request brief shared link v1 (Automation) {Active}.json`, `[Siphon] [Integrations] Request to create Brief shared link v1 (Webhook) {Active}.json`, `[Siphon] [Integrations] GetBriefData v1 (Query) {Active}.json`.

#### Como Funciona {#how-it-works}

1. O webhook escuta eventos `StageUpdated` em `Skill.Module.BusinessObjects.Request` em que `toWorkflowStageName` é igual a "Client Approved" e chama a automação `Swivle - Request brief shared link` (id `9fa9842e-26ec-4807-9d1b-da1471e8020c`).
2. A automação lê a chave de configuração `Siphon` (que guarda uma URL de destino e uma chave de autenticação) e depois executa a query `GetBriefData` (`POST /api/v3/analytics/named-query/GetBriefData/execute`) com o id do Request, retornando `briefId`, `briefName`, `clientName`, `brandName` e `brandNumber`.
3. Ela envia esses dados por `POST`, como JSON, para a URL armazenada na chave de configuração (`Authorization: Bearer <key>`) e depois sai.

O nome da automação (`Swivle - Request brief shared link`) indica que se espera que o endpoint de recebimento crie um link compartilhado no Swivle, o DAM da agência (veja a integração [Swivle](./swivle)), mas a exportação mostra apenas a chamada de saída para um destino de webhook com o nome genérico `Siphon`, e não o lado de recebimento.

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- Webhook de saída: a URL e a chave bearer são ambas lidas da chave de configuração `Siphon` em tempo de execução, e não fixas no código; o endpoint real não faz parte da exportação.
- API de analytics do próprio Skills Workflow: `POST /api/v3/analytics/named-query/GetBriefData/execute`.

#### Configuração {#configuration}

- Chave de configuração **`Siphon`**: guarda `webhooksUrl` (o destino de saída) e `key` (token bearer). Os valores não fazem parte da exportação.

#### Questões em Aberto {#open-questions}

- Não é possível determinar pela exportação qual sistema de fato recebe o webhook "Siphon" nem o que ele faz com os dados do brief; o nome da automação sugere que o resultado é um link compartilhado no Swivle, mas isso não é confirmado por nenhum arquivo do lado do Swivle.
