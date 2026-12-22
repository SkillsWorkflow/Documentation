---
id: microsoft-teams
title: Microsoft Teams
description: "Publique um cartão em um canal do Microsoft Teams sempre que um evento escolhido acontecer no Skills Workflow."
sidebar_label: Microsoft Teams
---

## 1. Visão Geral {#1-overview}

Publique um cartão em um canal do Microsoft Teams sempre que um evento escolhido acontecer no Skills Workflow. A integração é formada por cinco peças:

- **Webhook**: dispara a automação no evento que você configurar.
- **System Parameters**: armazenam a(s) URL(s) de webhook do canal do Teams em que publicar.
- **Template**: o JSON do Adaptive Card, preenchido com os dados da query.
- **Named Query**: obtém os dados que preenchem o Template.
- **Automation Workflow**: liga tudo.

Fluxo:

1. O **Webhook** é acionado no evento configurado e dispara o **Automation Workflow**.
2. A automação executa a **Named Query**.
3. A automação preenche o **Template** com os resultados da query.
4. A automação publica o cartão na(s) URL(s) armazenada(s) em **System Parameters**.

Nada disso está preso a um único cenário:

- O evento do webhook pode ser qualquer [evento de webhook do Skills Workflow](../build-and-extend/api/webhooks#event); `StageUpdated` em `Deliverable` (publicar sempre que um job muda de etapa) é apenas um exemplo.
- A Named Query e o Template podem ser trocados ou editados para mostrar dados diferentes, independentemente do webhook.
- Os System Parameters podem conter mais de uma URL de destino, de modo que a mesma automação pode publicar em vários canais do Teams, um por projeto ou cliente, por exemplo.

<!-- image: overview diagram showing Webhook -> Automation -> Query -> Teams channel -->

---

## 2. Conteúdo do Pacote {#2-package-contents}

Para ativar esta integração, importe os cinco itens:

| Item (nome no Marketplace) | Descrição |
|---|---|
| Webhook | Dispara a automação no evento que você configurar; consulte [Webhooks](../build-and-extend/api/webhooks) |
| System Parameters | Armazena a(s) URL(s) de webhook do canal do Teams, uma por canal se você precisar publicar em mais de um |
| Template | O JSON do Adaptive Card publicado no Teams |
| Named Query | Obtém os dados que preenchem o JSON do Template |
| Automation Workflow | Executa a query, preenche o Template e publica o resultado no Teams |

A coluna **Item** lista o nome exato de cada componente no Marketplace, o mesmo em todos os tenants, de modo que serve para pesquisar no seu próprio tenant ou no de um cliente.

Templates e Named Queries são objetos gerais do Skills Workflow, não exclusivos desta integração; reutilize um existente ou crie um novo conforme necessário.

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

Substitua `NamedQuery` pelo alias dado ao passo da Named Query no Automation Workflow, e os nomes dos campos pelo que a query realmente retorna.

São usados dois tipos de marcador:

| Tipo de dado | Como inserir |
|---|---|
| Texto simples ou número | Entre aspas: `"{{['NamedQuery'].data[0].Field}}"` |
| Array JSON (por exemplo, dados de gráfico) | Sem aspas: `"data": {{['NamedQuery'].data[0].ArrayField}}` |

:::note
O cartão é publicado como um **Adaptive Card**, pelo webhook de entrada criado por meio do aplicativo Workflows (consulte a [Seção 8](#8-configuring-the-incoming-webhook-in-microsoft-teams)).
:::

---

## 4. Exemplo: Mudança de Etapa de um Deliverable {#4-example-deliverable-stage-change}

Um pedido comum: publicar no Teams sempre que um Deliverable passar para uma etapa de workflow específica. Usando as cinco peças da [Seção 2](#2-package-contents):

- **Webhook**: Event `StageUpdated`, Document `Deliverable`, filtrado por `ToWorkflowStageName` para a etapa que deve dispará-lo.
- **Template**: o cartão padrão da [Seção 3](#3-the-card-template) já serve: título, número, status, quem o disparou, quando, uma descrição e um link de volta para o Deliverable.
- **Named Query**: retorna uma linha com o número do Deliverable, o título, a etapa, o usuário que disparou o evento, a data e hora do evento, o seu brief ou descrição mais recente e um link para ele no Skills Workflow.
- **Automation Workflow**: recebe o payload do webhook, executa a query, preenche o Template e publica o resultado na URL do Teams armazenada em [System Parameters](#6-configuration).

Se um pacote pronto do Marketplace corresponder a este cenário, importe-o (consulte a [Seção 5](#5-installation)) em vez de construir cada peça manualmente.

:::note Exemplo exportado: `GetDeliverableById`
Uma Named Query implantada para este padrão, `GetDeliverableById` (v1, Active, `[Microsoft Teams] [Integrations] GetDeliverableById v1 (Query) {Active}.json`), procura um job pelo id:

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

Ela retorna `Number`, `Project`, `Title`, `CreatedOn` e `Description`, um conjunto mais restrito do que os campos Status/UpdatedBy/UpdatedOn/Link mostrados no cartão de exemplo acima, de modo que o Template e o layout do cartão usados com esta query em particular só conseguiriam mostrar estes cinco campos. O Automation Workflow, o Webhook, o Template e os System Parameters que usam esta query não foram incluídos na exportação, então o restante da ligação desta instância não pode ser determinado.
:::

---

## 5. Instalação {#5-installation}

Pesquise no Marketplace um pacote que corresponda ao seu cenário e importe-o, por exemplo **Microsoft Teams Deliverable Notifications** para o exemplo de mudança de etapa da [Seção 4](#4-example-deliverable-stage-change). Não encontrou? Construa você mesmo os cinco itens (consulte a [Seção 2](#2-package-contents)).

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

- URL(s) de webhook do canal do Teams, uma por canal se for publicar em mais de um
- URL base do Skills Workflow usada no link do cartão
- Quaisquer valores de filtro de que o webhook precise (por exemplo, nome da etapa de workflow, ID do projeto)

Isso ainda exige a importação da query, do template, da automação e do webhook: as Configuration Keys apenas fornecem valores a esses itens, não os substituem.

<!-- image: configuration keys for the Teams package -->

---

## 7. Pré-requisitos {#7-prerequisites}

Antes de configurar a integração, verifique se você tem:

- Acesso ao **Marketplace**
- Um canal do Microsoft Teams que deve receber o cartão
- Uma URL válida de webhook de entrada do Microsoft Teams para esse canal (consulte a [Seção 8](#8-configuring-the-incoming-webhook-in-microsoft-teams) para criar uma)
- Um **Webhook** do Skills Workflow configurado para o evento que deve disparar a automação (consulte a [referência de Webhooks](../build-and-extend/api/webhooks))
- Um **Template** com a definição do Adaptive Card
- Os valores exigidos pelas **Configuration Keys** ou pelos **System Parameters**

<!-- image: Teams channel connector or incoming webhook configuration -->

---

## 8. Configurar o Webhook de Entrada no Microsoft Teams {#8-configuring-the-incoming-webhook-in-microsoft-teams}

:::note
Os Office 365 Connectors clássicos (o tipo de conector "Incoming Webhook" original) estão sendo descontinuados pela Microsoft. O Teams agora gera as URLs de webhook por meio do aplicativo **Workflows**, que usa o Power Automate. Os passos abaixo refletem essa abordagem atual. Consulte a [documentação oficial da Microsoft](https://learn.microsoft.com/en-us/microsoftteams/platform/webhooks-and-connectors/how-to/add-incoming-webhook) para as instruções mais atualizadas.
:::

Para gerar a URL de webhook exigida pelas Configuration Keys ou pelos System Parameters do pacote (consulte a [Seção 6](#6-configuration)):

1. No **Microsoft Teams**, vá até a equipe e o canal que devem receber os cartões.
2. Selecione **More options (...)** ao lado do nome do canal.
3. Selecione **Workflows**.
4. Na caixa de pesquisa, digite `Send webhook alerts to a channel` e selecione-o na lista **Templates**.

   <figure>

   ![img-box-shadow](/img/integrations/microsoft-teams/workflow-template-select.png)
   <figcaption>Selecionando o template Send webhook alerts to a channel</figcaption>
   </figure>

5. Em **Parameters**, confirme **Team the channel is in** e **Channel** e, em seguida, selecione **Save**.

   <figure>

   ![img-box-shadow](/img/integrations/microsoft-teams/workflow-parameters.png)
   <figcaption>Definindo a equipe e o canal do workflow</figcaption>
   </figure>

   O workflow recebe um nome automaticamente, por exemplo `Send webhook alerts to Announcements`, com base no canal. Você pode renomeá-lo depois usando o ícone de lápis ao lado do título.

6. O workflow é aberto e aparece como **Active**. Selecione **Copy webhook link** para copiar a URL de webhook gerada.

   <figure>

   ![img-box-shadow](/img/integrations/microsoft-teams/workflow-copy-link.png)
   <figcaption>Copiando o link do webhook a partir do workflow criado</figcaption>
   </figure>

7. Cole esta URL no valor das **Configuration Keys** ou dos **System Parameters** do Skills Workflow referente ao webhook de entrada do Microsoft Teams.

### Permissões {#permissions}

- Criar um workflow exige acesso ao aplicativo **Workflows** no Teams e, dependendo do licenciamento e das políticas do Power Automate do tenant, pode exigir aprovação de um administrador.
- Os proprietários da equipe podem controlar quem tem permissão para criar, atualizar ou remover conectores e workflows de um canal em **Team settings > Member permissions > Allow members to create, update, and remove connectors**.

### Gerenciar o webhook depois {#managing-the-webhook-later}

Para desativar ou remover a integração do lado do Teams, abra o próprio workflow (como mostrado na captura de tela acima) e selecione **Turn off** para pausá-lo ou **Delete** para removê-lo permanentemente. Você também pode chegar ao mesmo workflow pelo aplicativo **Workflows**, em **Your workflows**, selecionando **More actions (...)** ao lado dele.

Desligar ou excluir o workflow faz com que novos cartões deixem de ser publicados no Teams, mas não altera a configuração do Skills Workflow. Se você criar um workflow substituto, atualize a URL de webhook armazenada nas Configuration Keys ou nos System Parameters.

---

## 9. Resumo {#9-summary}

- Importe ou construa os cinco itens: Webhook, System Parameters, Template, Named Query, Automation Workflow
- Configure as Configuration Keys ou os System Parameters necessários
- Teste o evento de disparo
- Confirme que o cartão chega ao Microsoft Teams

Não é necessário criar manualmente a query, o template, o automation workflow, o webhook ou as entradas de configuração se você estiver importando um pacote existente.
