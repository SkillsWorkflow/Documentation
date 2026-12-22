---
id: visto
title: 'Visto'
description: "O Visto é o sistema externo de produção gráfica para onde a arte final é enviada para saída, corrigida e aprovada."
sidebar_label: Visto
---

### Descrição {#description}

O Visto é o sistema externo de produção gráfica para onde a arte final é enviada para saída, corrigida e aprovada. O Skills Workflow é onde é gerido o job a que ela pertence.

Esta integração mantém a etapa do job fiel à realidade. Depois de uma peça ir para produção, a verdade sobre o ponto em que está vive no Visto: está em saída, voltou para ajuste, foi aprovada. Sem a integração, essa verdade tem de ser transmitida: alguém da produção diz a alguém da gestão de contas, que move o job. O estado no Skills Workflow torna-se um relato atrasado e em segunda mão do que a produção já sabe.

Com ela, o job move-se sozinho. O Visto reporta a alteração e o Skills Workflow aplica-a, pelo que a etapa que qualquer pessoa vê é a etapa em que a peça está realmente.

Os dois sistemas ficam ligados da primeira vez que um job é associado: a referência do próprio Visto é guardada no job e, a partir daí, os dois lados falam da mesma peça.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

O Visto chama o Skills Workflow diretamente através da web quando a etapa de um job muda. A troca é **orientada a eventos**: não há execução agendada, pelo que o job se move momentos depois da alteração na produção.

A metade de saída da ligação (o Skills Workflow a dizer ao Visto que um job está pronto ou que mudou) é entregue pelo pacote [Zappier](./zappier), que envia os dados do job e da etapa para o Visto através de um webhook do Zapier.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

**Mudanças de etapa → etapas do job**

O Visto envia o número do job, a sua própria referência da peça e a etapa para a qual passou. O Skills Workflow encontra o job, regista a referência do Visto se ainda não a tiver e move o job para a etapa correspondente.

Nada mais no job é substituído: a integração move a etapa, não reescreve o briefing, as datas nem a equipa.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

Tratada pelo pacote [Zappier](./zappier). Os jobs que entram nas etapas de produção (*Enviado para Arizona*, *Em Ajuste Arizona*, *Aprovado Arizona*) são enviados para o Visto, com o detalhe mais completo do job enviado da primeira vez que um job entra no fluxo e uma atualização mais leve nas mudanças de etapa seguintes.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **O Visto configurado para chamar o Skills Workflow** quando a etapa de um job muda.
- **Etapas de workflow no job que correspondam às do Visto**, com transições válidas entre elas; consulte *Bom Saber*.
- **Um endereço de e-mail de notificação** para receber alertas quando uma etapa não pode ser aplicada.

---

### Monitorização e Tratamento de Erros {#monitoring-and-error-handling}

Se o Visto reportar uma etapa para a qual o job não tem nenhuma transição válida, a integração não a força. Deixa o job onde está e envia um alerta por e-mail, para que o workflow possa ser corrigido, em vez de um job ser empurrado para um estado que o seu próprio processo não permite.

---

### Bom Saber {#good-to-know}

- **O workflow tem de permitir a mudança.** Este é o motivo habitual para um job parecer parado: o Visto reportou uma etapa, mas não existe nenhuma transição a partir do ponto em que o job está.
- **Os jobs são associados pelo número do job**, e a referência do Visto é guardada no job da primeira vez que são ligados.
- **Só a etapa é atualizada** pelo fluxo de entrada; tudo o resto no job fica como está.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| Visto-HandleWebhookRequest | Automação | 3 | Ativa | Endpoint de entrada: aplica uma atualização de etapa de job pedida pelo Visto |
| Visto-JobTransition-Get | Query | 3 | Ativa | Resolve a transição do Skills Workflow correspondente à etapa pedida pelo Visto, identificada pelo número do job e pelo código de etapa do Visto |
| Visto-JobStageUpdate-Get | Query | 5 | Ativa | Constrói o payload de saída (job, etiqueta de etapa do Visto, comentário, ligação) para uma mudança de etapa no Skills Workflow; não é chamada pela automação exportada |
| Visto-jobToStage-Get | Query | 1 | Ativa | Pesquisa alternativa da transição para uma etapa com nome, identificada pelo nome da etapa e não pelo código externo do Visto; não é chamada pela automação exportada |

Origem: `[Visto] [Integrations] Visto-HandleWebhookRequest v3 (Automation) {Active}.json`, `[Visto] [Integrations] Visto-JobTransition-Get v3 (Query) {Active}.json`, `[Visto] [Integrations] Visto-JobStageUpdate-Get v5 (Query) {Active}.json`, `[Visto] [Integrations] Visto-jobToStage-Get v1 (Query) {Active}.json`.

#### Como Funciona {#how-it-works}

**Entrada (Visto → Skills Workflow, exportado):**
1. O Visto chama o endpoint HTTP da automação com um corpo que contém `Action`, `ID_Skills` (o número do job no Skills Workflow), `ID_VG` (o id do job no próprio Visto) e `Etapa` (o código de etapa do Visto).
2. Se `Action` for `Update`, a `Visto-JobTransition-Get` procura o job por `ID_Skills` e encontra a transição cujo id externo corresponde a `Etapa`. Indica também se o job já tem um `ExternalId` definido (`Exists`) ou não (`Create`).
3. Se não for encontrada nenhuma transição correspondente, é enviado um alerta por e-mail ("... - Transition Not Available") para a equipa de integrações do Skills Workflow.
4. Se o job ainda não tiver um `ExternalId`, este é definido com `ID_VG` (`PATCH /api/jobs/{jobId}`).
5. A transição é aplicada (`POST /api/v3/posts`, `Actions.transition`).

**Saída (Skills Workflow → Visto):** a `Visto-JobStageUpdate-Get` foi construída para correr quando um deliverable entra numa de três etapas, "Enviado para Arizona", "Em Ajuste Arizona", "Aprovado Arizona" (o nome sugere uma etapa de saída numa impressora de grande formato da marca Arizona), e mapeia cada uma para uma etiqueta do lado do Visto (`To do`, `Para ajustar`, `Aprovado`), juntamente com o comentário mais recente e uma ligação de volta ao job. **Esta direção é, na verdade, implementada pelo pacote do Marketplace [Zappier](./zappier)**: apesar do nome, os componentes desse pacote têm internamente os nomes `Visto-StageChanged` / `Visto-JobStageUpdate-Get` / `Visto-JobById-Get` e enviam exatamente estes dados para o Visto através de um webhook do Zapier. Consulte essa página para o fluxo completo.

#### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- Entrada: o Visto chama o endpoint HTTP desta automação (URL não incluído) com o payload de atualização do job.
- Saída: através do pacote [Zappier](./zappier): `POST https://hooks.zapier.com/hooks/catch/<account>/<hook>/`.
- API do próprio Skills Workflow: `PATCH /api/jobs/{jobId}`, `POST /api/v3/posts`, query nomeada `Visto-JobTransition-Get`.

#### Configuração {#configuration}

- Não é possível determinar a partir da exportação: a automação de entrada não referencia nenhuma chave de configuração nem nenhum parâmetro de sistema.

#### Questões em Aberto {#open-questions}

- A `Visto-jobToStage-Get` não é chamada por nenhuma automação exportada, nem neste pacote nem no [Zappier](./zappier). Não é possível determinar se está morta, se é usada por um componente não exportado ou se é uma query manual/pontual.
- As cópias da `Visto-JobStageUpdate-Get` e da `Visto-JobTransition-Get` exportadas no [Zappier](./zappier) são versões mais antigas (v2) do que as daqui (v5, v3). Não é possível determinar se esse pacote está a correr cópias desatualizadas.
