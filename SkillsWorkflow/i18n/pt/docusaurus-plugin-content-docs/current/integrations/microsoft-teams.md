---
id: microsoft-teams
title: Microsoft Teams
description: "Publique um cartão num canal do Microsoft Teams sempre que um evento escolhido acontece no Skills Workflow."
sidebar_label: Microsoft Teams
---

## 1. Visão geral {#1-overview}

Publique um cartão num canal do Microsoft Teams sempre que um evento escolhido acontece no Skills Workflow. A integração é construída a partir de cinco peças:

- **Webhook**: desencadeia a automação no evento que configurar.
- **System Parameters**: guardam o(s) URL(s) de webhook do canal do Teams onde publicar.
- **Template**: o JSON do Adaptive Card, preenchido com os dados da query.
- **Named Query**: obtém os dados que preenchem o Template.
- **Automation Workflow**: liga tudo.

Fluxo:

1. O **Webhook** dispara no evento configurado e desencadeia o **Automation Workflow**.
2. A automação executa a **Named Query**.
3. A automação preenche o **Template** com os resultados da query.
4. A automação publica o cartão no(s) URL(s) guardado(s) em **System Parameters**.

Nada disto está preso a um único cenário:

- O evento do webhook pode ser qualquer [evento de webhook do Skills Workflow](../build-and-extend/api/webhooks#event); `StageUpdated` em `Deliverable` (publicar sempre que um job muda de fase) é apenas um exemplo.
- A Named Query e o Template podem ser trocados ou editados para mostrar dados diferentes, independentemente do webhook.
- Os System Parameters podem conter mais do que um URL de destino, pelo que a mesma automação pode publicar em vários canais do Teams, por exemplo um por projeto ou por cliente.

<!-- image: overview diagram showing Webhook -> Automation -> Query -> Teams channel -->

---

## 2. Conteúdo do Pacote {#2-package-contents}

Para ativar esta integração, importe os cinco itens:

| Item (nome no Marketplace) | Descrição |
|---|---|
| Webhook | Desencadeia a automação no evento que configurar; consulte [Webhooks](../build-and-extend/api/webhooks) |
| System Parameters | Guardam o(s) URL(s) de webhook do canal do Teams, um por canal se precisar de publicar em mais do que um |
| Template | O JSON do Adaptive Card publicado no Teams |
| Named Query | Obtém os dados que preenchem o JSON do Template |
| Automation Workflow | Executa a query, preenche o Template e publica o resultado no Teams |

A coluna **Item** lista o nome exato de cada componente no Marketplace, que é o mesmo em todos os tenants, pelo que serve para pesquisar no seu próprio tenant ou no de um cliente.

Os Templates e as Named Queries são objetos gerais do Skills Workflow, não exclusivos desta integração; reutilize um existente ou construa um novo, conforme necessário.

---

## 3. O Template do Cartão {#3-the-card-template}

O **Template** é o JSON do Adaptive Card publicado no Teams. Um template básico precisa deste envelope:

```json
{
  "type": "message",
  "attachments": [
    {
      "contentType": "application/vnd.microsoft.card.adaptive",
      "content": {
        "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
        "type": "AdaptiveCard",
        "version": "1.5",
        "body": [
          {
            "type": "TextBlock",
            "text": "{{['NamedQuery'].data[0].Title}}",
            "weight": "Bolder",
            "size": "Medium",
            "wrap": true
          },
          {
            "type": "FactSet",
            "facts": [
              { "title": "Number", "value": "{{['NamedQuery'].data[0].Number}}" },
              { "title": "Status", "value": "{{['NamedQuery'].data[0].Status}}" },
              { "title": "Updated by", "value": "{{['NamedQuery'].data[0].UpdatedBy}}" },
              { "title": "Updated on", "value": "{{['NamedQuery'].data[0].UpdatedOn}}" }
            ]
          },
          {
            "type": "TextBlock",
            "text": "{{['NamedQuery'].data[0].Description}}",
            "wrap": true
          }
        ],
        "actions": [
          {
            "type": "Action.OpenUrl",
            "title": "Open in Skills Workflow",
            "url": "{{['NamedQuery'].data[0].Link}}"
          }
        ]
      }
    }
  ]
}
```

Substitua `NamedQuery` pelo alias dado ao passo da Named Query no Automation Workflow e os nomes dos campos por aquilo que a query realmente devolve.

São utilizados dois tipos de marcador:

| Tipo de dados | Como inseri-lo |
|---|---|
| Texto simples ou número | Entre aspas: `"{{['NamedQuery'].data[0].Field}}"` |
| Array JSON (por exemplo, dados de um gráfico) | Sem aspas: `"data": {{['NamedQuery'].data[0].ArrayField}}` |

:::note
O cartão é publicado como um **Adaptive Card**, através do webhook de entrada criado na aplicação Workflows (consulte a [Secção 8](#8-configuring-the-incoming-webhook-in-microsoft-teams)).
:::

---

## 4. Exemplo: Mudança de Fase de um Deliverable {#4-example-deliverable-stage-change}

Um pedido comum: publicar no Teams sempre que um Deliverable passa para uma fase de workflow específica. Utilizando as cinco peças da [Secção 2](#2-package-contents):

- **Webhook**: Event `StageUpdated`, Document `Deliverable`, filtrado por `ToWorkflowStageName` para a fase que o deve desencadear.
- **Template**: o cartão por defeito da [Secção 3](#3-the-card-template) já serve: título, número, estado, quem o desencadeou, quando, uma descrição e uma ligação de regresso ao Deliverable.
- **Named Query**: devolve uma linha com o número do Deliverable, o título, a fase, o utilizador que desencadeou o evento, o carimbo temporal do evento, o seu brief ou descrição mais recente e uma ligação para ele no Skills Workflow.
- **Automation Workflow**: recebe o payload do webhook, executa a query, preenche o Template e publica o resultado no URL do Teams guardado em [System Parameters](#6-configuration).

Se existir um pacote do Marketplace já pronto que corresponda a este cenário, importe-o (consulte a [Secção 5](#5-installation)) em vez de construir cada peça à mão.

:::note Exemplo exportado: `GetDeliverableById`
Uma Named Query implementada para este padrão, `GetDeliverableById` (v1, Active, `[Microsoft Teams] [Integrations] GetDeliverableById v1 (Query) {Active}.json`), procura um job pelo id:

```sql
with brief as (
    select top 1 db.Text
    from DocumentBrief db
    where db.DocumentOid = @Oid
    order by db.CreatedOn desc
)
select d.Number, d.Project, d.Name as Title, d.CreatedOnUtc as CreatedOn, b.Text as Description
from JobLookup d, brief b
where d.Id = @Oid
```

Devolve `Number`, `Project`, `Title`, `CreatedOn` e `Description`, um conjunto mais restrito do que os campos Status/UpdatedBy/UpdatedOn/Link mostrados no cartão de exemplo acima, pelo que o Template e o layout do cartão associados a esta query em particular só conseguiriam mostrar estes cinco campos. O Automation Workflow, o Webhook, o Template e os System Parameters que utilizam esta query não foram incluídos na exportação, pelo que não é possível determinar o resto da configuração desta instância.
:::

---

## 5. Instalação {#5-installation}

Procure no Marketplace um pacote que corresponda ao seu cenário e importe-o, por exemplo **Microsoft Teams Deliverable Notifications** para o exemplo de mudança de fase da [Secção 4](#4-example-deliverable-stage-change). Não há correspondência? Construa os cinco itens por si (consulte a [Secção 2](#2-package-contents)).

Itens a importar:

1. Configuration Keys ou System Parameters
2. Named Query
3. Template
4. Automation Workflow
5. Webhook

<!-- image: marketplace package installation -->

---

## 6. Configuração {#6-configuration}

Configure os **System Parameters** que a automação lê em tempo de execução:

- URL(s) de webhook do canal do Teams, um por canal se publicar em mais do que um
- URL base do Skills Workflow utilizado na ligação do cartão
- Quaisquer valores de filtro de que o webhook precise (por exemplo, nome da fase de workflow, ID do projeto)

Continua a ser necessário importar a query, o template, a automação e o webhook; as Configuration Keys apenas fornecem valores a esses itens, não os substituem.

<!-- image: configuration keys for the Teams package -->

---

## 7. Pré-requisitos {#7-prerequisites}

Antes de configurar a integração, certifique-se de que tem:

- Acesso ao **Marketplace**
- Um canal do Microsoft Teams que deve receber o cartão
- Um URL válido de webhook de entrada do Microsoft Teams para esse canal (consulte a [Secção 8](#8-configuring-the-incoming-webhook-in-microsoft-teams) para criar um)
- Um **Webhook** do Skills Workflow configurado para o evento que deve desencadear a automação (consulte a [referência de Webhooks](../build-and-extend/api/webhooks))
- Um **Template** com a definição do Adaptive Card
- Os valores exigidos pelas **Configuration Keys** ou pelos **System Parameters**

<!-- image: Teams channel connector or incoming webhook configuration -->

---

## 8. Configurar o Webhook de Entrada no Microsoft Teams {#8-configuring-the-incoming-webhook-in-microsoft-teams}

:::note
Os Office 365 Connectors clássicos (o tipo de conector "Incoming Webhook" original) estão a ser descontinuados pela Microsoft. O Teams gera agora os URLs de webhook através da aplicação **Workflows**, que assenta no Power Automate. Os passos abaixo refletem esta abordagem atual. Consulte a [documentação oficial da Microsoft](https://learn.microsoft.com/en-us/microsoftteams/platform/webhooks-and-connectors/how-to/add-incoming-webhook) para as instruções mais atualizadas.
:::

Para gerar o URL de webhook exigido pelas Configuration Keys ou pelos System Parameters do pacote (consulte a [Secção 6](#6-configuration)):

1. No **Microsoft Teams**, vá à equipa e ao canal que devem receber os cartões.
2. Selecione **More options (...)** junto ao nome do canal.
3. Selecione **Workflows**.
4. Na caixa de pesquisa, escreva `Send webhook alerts to a channel` e selecione-o na lista **Templates**.

   <figure>

   ![img-box-shadow](/img/integrations/microsoft-teams/workflow-template-select.png)
   <figcaption>Selecionar o template Send webhook alerts to a channel</figcaption>
   </figure>

5. Em **Parameters**, confirme a **Team the channel is in** e o **Channel** e, de seguida, selecione **Save**.

   <figure>

   ![img-box-shadow](/img/integrations/microsoft-teams/workflow-parameters.png)
   <figcaption>Definir a equipa e o canal do workflow</figcaption>
   </figure>

   O workflow recebe um nome automaticamente, por exemplo `Send webhook alerts to Announcements`, com base no canal. Pode mudar-lhe o nome mais tarde, utilizando o ícone de lápis junto ao título.

6. O workflow abre-se, mostrando-o como **Active**. Selecione **Copy webhook link** para copiar o URL de webhook gerado.

   <figure>

   ![img-box-shadow](/img/integrations/microsoft-teams/workflow-copy-link.png)
   <figcaption>Copiar a ligação do webhook a partir do workflow criado</figcaption>
   </figure>

7. Cole este URL no valor das **Configuration Keys** ou dos **System Parameters** do Skills Workflow relativo ao webhook de entrada do Microsoft Teams.

### Permissões {#permissions}

- Criar um workflow exige acesso à aplicação **Workflows** no Teams e, dependendo do licenciamento e das políticas do Power Automate do tenant, pode exigir aprovação de um administrador.
- Os proprietários da equipa podem controlar quem está autorizado a criar, atualizar ou remover conectores e workflows de um canal em **Team settings > Member permissions > Allow members to create, update, and remove connectors**.

### Gerir o webhook mais tarde {#managing-the-webhook-later}

Para desativar ou remover a integração do lado do Teams, abra o próprio workflow (como mostra a captura de ecrã acima) e selecione **Turn off** para o pausar ou **Delete** para o remover definitivamente. Também pode chegar ao mesmo workflow a partir da aplicação **Workflows**, em **Your workflows**, selecionando **More actions (...)** junto a ele.

Desligar ou eliminar o workflow impede que sejam publicados novos cartões no Teams, mas não altera a configuração do Skills Workflow. Se criar um workflow de substituição, atualize em conformidade o URL de webhook guardado nas Configuration Keys ou nos System Parameters.

---

## 9. Resumo {#9-summary}

- Importe ou construa os cinco itens: Webhook, System Parameters, Template, Named Query, Automation Workflow
- Configure as Configuration Keys ou os System Parameters necessários
- Teste o evento desencadeador
- Confirme que o cartão chega ao Microsoft Teams

Não é necessário criar manualmente a query, o template, o automation workflow, o webhook nem as entradas de configuração se estiver a importar um pacote existente.
