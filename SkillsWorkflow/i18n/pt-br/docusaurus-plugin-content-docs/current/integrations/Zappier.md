---
id: zappier
title: 'Zappier'
description: "O Visto é o sistema externo de produção gráfica."
sidebar_label: Zappier
---

:::info Esta é a metade de saída da integração com o Visto
Apesar de o pacote do Marketplace se chamar "Zappier" (e de os seus arquivos terem o prefixo `Zappier-`), o nome interno, a categoria (`Visto-Integration`) e o comportamento de todos os componentes mostram que este é o lado de **saída** da integração de produção gráfica [Visto](./visto): ele notifica o Visto sobre a criação de jobs e as mudanças de etapa por meio de um webhook do Zapier, em vez de chamar o Visto diretamente. Veja [Visto](./visto) para o lado de entrada (o Visto avisando o Skills Workflow sobre mudanças de etapa).
:::

### Descrição {#description}

Esta é a metade de saída da integração com o [Visto](./visto), entregue por meio do **Zapier**.

O [Visto](./visto) é o sistema externo de produção gráfica. Aquela página cobre a direção de entrada: a produção avisando o Skills Workflow de que uma peça se moveu. Este pacote cobre a direção oposta: o Skills Workflow avisando o Visto de que um job está pronto para ser produzido e mantendo-o informado à medida que o job avança.

Os dois juntos fecham o ciclo. Um job chega à etapa em que deve ir para a produção, e a produção fica sabendo sem que ninguém precise enviá-lo. A partir de então, cada lado reporta as suas próprias mudanças ao outro.

O Zapier fica no meio como mecanismo de entrega. Em vez de o Skills Workflow se integrar diretamente com o Visto, ele envia o job a um webhook do Zapier, e o Zapier o encaminha adiante. O benefício prático é que o encaminhamento pode ser alterado (um novo destino, uma notificação extra, uma transformação) sem mudar nada no Skills Workflow.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é uma **única chamada de saída a um webhook do Zapier**, feita quando a etapa de um job muda. Não há agendamento; a chamada acontece na própria mudança de etapa.

O endereço do webhook é a credencial (qualquer pessoa que o tenha pode enviar dados a ele), por isso é tratado como um segredo.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

**Mudanças de etapa do job → Visto**

A integração reage aos jobs que entram nas etapas de produção e envia uma quantidade diferente de detalhes dependendo de o Visto estar ou não recebendo o job pela primeira vez:

| Situação | O que é enviado |
| --- | --- |
| Um job entra em produção pela primeira vez (*Enviado para Arizona*, a partir de uma etapa diferente de *Devolvido Arizona*) | O detalhe completo do job, suficiente para o Visto criar o seu próprio registro |
| Um job volta a entrar em produção depois de ter sido devolvido (*Enviado para Arizona*, a partir de *Devolvido Arizona*) | Uma atualização de etapa |
| Um job passa para *Em Ajuste Arizona*, *Em aprovação Arizona* ou *Aprovado Arizona* | Uma atualização de etapa |
| Qualquer outra mudança de etapa | Nada é enviado |

Enviar o registro mais completo apenas na primeira entrada mantém leve o tráfego contínuo e ainda dá ao Visto tudo de que ele precisa logo de início.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Uma conta Zapier** com um catch-hook configurado para receber os dados do job e encaminhá-los ao Visto.
- **As etapas de produção** acima no tipo de documento do job, nomeadas de forma que possam ser associadas.
- **O endereço do webhook**, configurado no Skills Workflow e tratado como um segredo.

---

### Bom Saber {#good-to-know}

- **Apenas as etapas de produção a disparam.** A movimentação em outros pontos do workflow do job não envia nada.
- **A primeira entrada em produção envia mais do que as seguintes**: isso é intencional, não uma inconsistência.
- **O Zapier é um intermediário, não o destino.** O que acontece no fim com os dados do job depende de como o Zap está configurado, o que é gerenciado no Zapier, e não no Skills Workflow.
- Apesar de este pacote se chamar "Zappier" no Marketplace, tudo nele pertence à integração com o Visto; veja a página [Visto](./visto) para a outra direção.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| Visto-StageChanged (nome do pacote `Zappier-CreateJob`) | Automação | 3 | Ativa | Monta o payload do job e o envia a um webhook do Zapier |
| Visto-StageChanged (nome do pacote `Zappier-OnJobStageUpdated`) | Webhook | 3 | Ativo | Dispara a automação nas mudanças de etapa de Deliverable |
| Visto-JobById-Get (nome do pacote `Zappier-GetJobById`) | Query | 5 | Ativa | Monta o payload completo do job, usado na primeira vez em que um job entra no fluxo |
| Visto-JobStageUpdate-Get | Query | 2 | Ativa | Monta um payload mais leve de atualização de etapa, usado nas mudanças de etapa seguintes |
| Visto-JobTransition-Get | Query | 2 | Ativa | Presente neste pacote, mas não chamada pela automação exportada |

Origem: `[Zappier] [Integrations] Zappier-CreateJob v3 (Automation) {Active}.json`, `[Zappier] [Integrations] Zappier-OnJobStageUpdated v3 (Webhook) {Active}.json`, `[Zappier] [Integrations] Zappier-GetJobById v5 (Query) {Active}.json`, `[Zappier] [Integrations] Visto-JobStageUpdate-Get v2 (Query) {Active}.json`, `[Zappier] [Integrations] Visto-JobTransition-Get v2 (Query) {Active}.json`.

#### Como Funciona {#how-it-works}

1. O webhook dispara em `StageUpdated` para um `Deliverable` em que a etapa de destino é "Enviado para Arizona", "Em Ajuste Arizona" ou "Aprovado Arizona" (id de automação correspondente `98610c89-b3a6-455b-9ecd-e7b2dbe922b4`).
2. A automação ramifica pela etapa de **destino**:
   - "Enviado para Arizona" **e** o job veio **de** "Devolvido Arizona" → tratado como uma atualização de etapa (`Visto-JobStageUpdate-Get`).
   - "Enviado para Arizona" a partir de qualquer outra etapa → tratado como um novo job entrando no fluxo (`Visto-JobById-Get`, o payload mais completo).
   - "Em Ajuste Arizona", "Em aprovação Arizona" ou "Aprovado Arizona" → sempre uma atualização de etapa (`Visto-JobStageUpdate-Get`).
3. Em qualquer caso, o payload resultante é enviado por `POST`, como JSON, a uma URL de "catch hook" do Zapier (`https://hooks.zapier.com/hooks/catch/<account>/<hook>/`); presumivelmente o Zapier então o repassa ao Visto, embora o que o Zapier faz com ele não faça parte desta exportação.

Isso bate com a query `Visto-JobStageUpdate-Get` documentada na página [Visto](./visto) como "referenciada, mas não exportada": ela é exportada aqui, neste pacote com outro nome, e resolve a questão em aberto daquela página sobre o que envia as atualizações de etapa ao Visto.

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- Zapier: `POST https://hooks.zapier.com/hooks/catch/<account>/<hook>/`; sem autenticação além de a própria URL ser um segredo.
- Analytics do próprio Skills Workflow: queries nomeadas `Visto-JobById-Get`, `Visto-JobStageUpdate-Get`.

#### Configuração {#configuration}

- A URL do catch-hook do Zapier está fixa na automação, e não configurada por meio de uma chave de configuração.

#### Questões em Aberto {#open-questions}

- O que o "Zap" do Zapier por trás dessa URL de catch-hook realmente faz com o payload (encaminhá-lo ao Visto, transformá-lo etc.) está totalmente fora desta exportação.
- As versões das queries aqui (`Visto-JobStageUpdate-Get` v2, `Visto-JobTransition-Get` v2) são mais antigas do que as versões exportadas no módulo `Visto` (v5, v3) com os mesmos nomes; não é possível determinar se este pacote está executando cópias desatualizadas ou se as duas devem divergir.
