---
id: visto
title: 'Visto'
description: "O Visto é o sistema externo de produção gráfica para onde a arte é enviada para saída, corrigida e aprovada."
sidebar_label: Visto
---

### Descrição {#description}

O Visto é o sistema externo de produção gráfica para onde a arte é enviada para saída, corrigida e aprovada. O Skills Workflow é onde o job ao qual ela pertence é gerenciado.

Esta integração mantém a etapa do job fiel à realidade. Depois que uma peça vai para a produção, a verdade sobre a situação dela está no Visto: está na saída, voltou para ajuste, foi aprovada. Sem a integração, essa verdade precisa ser repassada: alguém da produção avisa alguém do atendimento, que move o job. O status no Skills Workflow se torna um relato atrasado e de segunda mão do que a produção já sabe.

Com ela, o job se move sozinho. O Visto reporta a mudança e o Skills Workflow a aplica, de modo que a etapa que qualquer pessoa vê é a etapa em que a peça realmente está.

Os dois sistemas são ligados na primeira vez em que um job é associado: a referência do próprio Visto é armazenada no job, e a partir de então os dois lados estão falando da mesma peça.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

O Visto chama o Skills Workflow diretamente pela web quando a etapa de um job muda. A troca é **orientada a eventos**: não há execução agendada, de modo que o job se move instantes depois da mudança na produção.

A metade de saída da conexão (o Skills Workflow avisando o Visto de que um job está pronto ou se moveu) é entregue pelo pacote [Zappier](./zappier), que envia os dados de job e de etapa ao Visto por meio de um webhook do Zapier.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

**Mudanças de etapa → etapas do job**

O Visto envia o número do job, a sua própria referência da peça e a etapa para a qual ela passou. O Skills Workflow encontra o job, registra a referência do Visto se ainda não a tiver e move o job para a etapa correspondente.

Nada mais do job é sobrescrito: a integração move a etapa, não reescreve o brief, as datas nem a equipe.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

Tratada pelo pacote [Zappier](./zappier). Os jobs que entram nas etapas de produção (*Enviado para Arizona*, *Em Ajuste Arizona*, *Aprovado Arizona*) são enviados ao Visto, com o detalhe mais completo do job enviado na primeira vez em que um job entra no fluxo e uma atualização mais leve nas mudanças de etapa seguintes.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **O Visto configurado para chamar o Skills Workflow** quando a etapa de um job muda.
- **Etapas de workflow no job correspondentes às do Visto**, com transições válidas entre elas; veja *Bom Saber*.
- **Um endereço de e-mail de notificação** para receber alertas quando uma etapa não puder ser aplicada.

---

### Monitoramento e Tratamento de Erros {#monitoring-and-error-handling}

Se o Visto reportar uma etapa para a qual o job não tem transição válida, a integração não a força. Ela deixa o job onde está e envia um alerta por e-mail, de modo que o workflow possa ser corrigido, em vez de um job ser empurrado para um estado que o seu próprio processo não permite.

---

### Bom Saber {#good-to-know}

- **O workflow precisa permitir a movimentação.** Este é o motivo habitual para um job parecer travado: o Visto reportou uma etapa, mas não existe transição a partir de onde o job está no momento.
- **Os jobs são associados pelo número do job**, e a referência do Visto é armazenada no job na primeira vez em que são ligados.
- **Apenas a etapa é atualizada** pelo fluxo de entrada; todo o resto do job fica como está.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| Visto-HandleWebhookRequest | Automação | 3 | Ativa | Endpoint de entrada: aplica uma atualização de etapa de job solicitada pelo Visto |
| Visto-JobTransition-Get | Query | 3 | Ativa | Resolve a transição do Skills Workflow correspondente à etapa solicitada pelo Visto, identificada pelo número do job e pelo código de etapa do Visto |
| Visto-JobStageUpdate-Get | Query | 5 | Ativa | Monta o payload de saída (job, rótulo de etapa do Visto, comentário, link) de uma mudança de etapa no Skills Workflow; não é chamada pela automação exportada |
| Visto-jobToStage-Get | Query | 1 | Ativa | Busca alternativa da transição para uma etapa nomeada, identificada pelo nome da etapa e não pelo código externo do Visto; não é chamada pela automação exportada |

Origem: `[Visto] [Integrations] Visto-HandleWebhookRequest v3 (Automation) {Active}.json`, `[Visto] [Integrations] Visto-JobTransition-Get v3 (Query) {Active}.json`, `[Visto] [Integrations] Visto-JobStageUpdate-Get v5 (Query) {Active}.json`, `[Visto] [Integrations] Visto-jobToStage-Get v1 (Query) {Active}.json`.

#### Como Funciona {#how-it-works}

**Entrada (Visto → Skills Workflow, exportado):**
1. O Visto chama o endpoint HTTP da automação com um corpo contendo `Action`, `ID_Skills` (o número do job no Skills Workflow), `ID_VG` (o id do job no próprio Visto) e `Etapa` (o código de etapa do Visto).
2. Se `Action` for `Update`, `Visto-JobTransition-Get` procura o job por `ID_Skills` e encontra a transição cujo id externo corresponde a `Etapa`. Ela também informa se o job já tem um `ExternalId` definido (`Exists`) ou não (`Create`).
3. Se nenhuma transição correspondente for encontrada, um alerta por e-mail é enviado ("... - Transition Not Available") para a equipe de integrações do Skills Workflow.
4. Se o job ainda não tiver um `ExternalId`, ele é definido como `ID_VG` (`PATCH /api/jobs/{jobId}`).
5. A transição é aplicada (`POST /api/v3/posts`, `Actions.transition`).

**Saída (Skills Workflow → Visto):** `Visto-JobStageUpdate-Get` foi construída para ser executada quando um deliverable entra em uma de três etapas, "Enviado para Arizona", "Em Ajuste Arizona", "Aprovado Arizona" (o nome sugere uma etapa de saída em uma impressora de grande formato da marca Arizona), e mapeia cada uma para um rótulo voltado ao Visto (`To do`, `Para ajustar`, `Aprovado`), junto com o comentário mais recente e um link de volta para o job. **Esta direção é, na verdade, implementada pelo pacote [Zappier](./zappier) do Marketplace**: apesar do nome, os componentes desse pacote são nomeados internamente como `Visto-StageChanged` / `Visto-JobStageUpdate-Get` / `Visto-JobById-Get` e enviam exatamente esses dados ao Visto por meio de um webhook do Zapier. Veja essa página para o fluxo completo.

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- Entrada: o Visto chama o endpoint HTTP da própria automação (URL não incluída) com o payload de atualização do job.
- Saída: via pacote [Zappier](./zappier): `POST https://hooks.zapier.com/hooks/catch/<account>/<hook>/`.
- API do próprio Skills Workflow: `PATCH /api/jobs/{jobId}`, `POST /api/v3/posts`, query nomeada `Visto-JobTransition-Get`.

#### Configuração {#configuration}

- Não é possível determinar pela exportação: nenhuma chave de configuração nem parâmetro de sistema é referenciado pela automação de entrada.

#### Questões em Aberto {#open-questions}

- `Visto-jobToStage-Get` não é chamada por nenhuma automação exportada, nem neste pacote nem no [Zappier](./zappier); não é possível determinar se ela está morta, se é usada por um componente não exportado ou se é uma query manual/pontual.
- As cópias de `Visto-JobStageUpdate-Get` e `Visto-JobTransition-Get` exportadas em [Zappier](./zappier) são versões mais antigas (v2) do que as daqui (v5, v3); não é possível determinar se esse pacote está executando cópias desatualizadas.
