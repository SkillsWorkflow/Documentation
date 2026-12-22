---
id: set-columns
title: Set Columns
description: "Uma função usada para definir as colunas da grade em um workspace."
sidebar_label: Set Columns
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Uma função usada para definir as colunas da grade em um workspace.

Por padrão, é criada uma coluna para cada campo de um objeto da fonte de dados, mas na maioria dos casos isso é redundante. Para especificar o conjunto de colunas a criar em uma grade, atribua à propriedade columns um array que especifique essas colunas.

Cada objeto do array configura uma única coluna. Se uma coluna não precisar ser personalizada, este array pode incluir o nome do campo que fornece os dados dessa coluna.

Cada coluna da grade é representada neste array por um objeto com as configurações da coluna ou pelo campo da fonte de dados ao qual a coluna está vinculada.

As propriedades da coluna definem o comportamento e a aparência de uma coluna da grade.

```javascript
{
    entity: "client",
    format: {
        type: "image",
        mapping: {
            id: "ClientId",
            name: "ClientName",
            hasImage: "ClientHasImage"
        },
        properties: {
            hideName: true,
            size: "small",
            forceImage: false
        }
    },
    caption: "Client",
    dataType: "string",
    dataField: "ClientName",
    alignment: "center",
    width: 50,
    allowEditing: false
}
```

## entity

Ao configurar a propriedade Entity, é usada a exibição padrão.
Se for necessário configurar a exibição da célula, a propriedade format permite definir outras exibições padrão de acordo com o tipo selecionado.
De acordo com o tipo a ser apresentado na coluna (imagem, link ou texto), alguns campos adicionais precisam estar disponíveis na fonte de dados.

Valores aceitos: 'client' | 'company' | 'stage' | 'user' | 'team'

<Tabs
groupId="entity"
defaultValue="client"
values={[
{label: 'Client', value: 'client'},
{label: 'Company', value: 'company'},
{label: 'Stage', value: 'stage'},
{label: 'User', value: 'user'},
{label: 'Team', value: 'team'},
{label: 'Entidades com cor', value: 'color'}
]
}>
<TabItem value="client">

<h3>Uso básico</h3>

```javascript
{
  entity: "client";
}
```

</TabItem>

<TabItem value="company">

<h3>Uso básico</h3>

```javascript
{
  entity: "company";
}
```

</TabItem>

<TabItem value="stage">

<h3>Uso básico</h3>

```javascript
{
  entity: "stage";
}
```

</TabItem>

<TabItem value="user">

<h3>Uso básico</h3>

```javascript
{
  entity: "user";
}
```

</TabItem>
<TabItem value="team">

<h3>Uso básico</h3>

```javascript
{
  entity: "team";
}
```

<h4> mapping </h4>

Se a fonte de dados não corresponder aos nomes dos campos padrão, ela pode ser mapeada com a propriedade mapping:

```javascript
{
    caption: "Requesters",
    dataType: "string",
    dataField: "RequestersNames",
    visible: false,
    alignment: "center",
    width: 150,
    entity: "team",
    format: {
        mapping: {
            id: "RequestersIds",
            name: "RequestersNames",
            hasImage: "RequestersHasImage"
        }
    }
}

```

<h3>Exemplo</h3>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/entity-team-mapping-example.png)
<figcaption>Função Set columns com a coluna Requesters usando a entidade team e um mapping</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/entity-team-example.png)
<figcaption>Coluna Requesters mostrando as imagens da equipe na grade</figcaption>

</figure>

</TabItem>

<TabItem value="color">

<h3>Descrição</h3>

Personalize o texto e o fundo do rótulo do tipo usando a entidade da coluna.

Por padrão, o fundo aparece sem cor e o texto aparece em preto.

Para escolher a cor de cada entidade, primeiro você precisa ir à manutenção e definir as cores do fundo e do texto

Entidades aceitas: "jobtype" | "leavetype"

#

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/configuration-color-for-jobtype-example.png)
<figcaption>Background Color e Title Color de um tipo em Maintenance</figcaption>

</figure>

<h3>Uso básico</h3>

<table className="custom-table">
    <thead>
        <tr>
            <th>Nome da coluna</th>
            <th>Tipo</th>
            <th>Obrigatório</th>
            <th>Descrição</th>
        </tr>
    </thead>
    <tbody>
        <tr className="selected">
            <td><code>StyleJson</code></td>
            <td>Json</td>
            <td>true</td>
            <td>Adicione a coluna StyleJson no DataSource</td>
        </tr>
    </tbody>
</table>

```javascript {6}
{
    dataField: "JobType",
    caption: "Job Type",
    entity: "jobtype",
    format: {
        style: "style"
    },
    dataType: "string"

}
```

<h3>Exemplo</h3>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/style-query.png)
<figcaption>Consulta retornando jt.StyleJson como style</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/format-column-style-example.png)
<figcaption>Função Set columns com a coluna Job Type usando a entidade jobtype e format style</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/grid-colorType-example.png)
<figcaption>Coluna Job Type com rótulos coloridos na grade</figcaption>

</figure>

:::note
Para usar a entidade sem o format, o dataSource espera "nome da entidade + style" como nome da coluna.
:::

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/queryColorType.png)
<figcaption>Consulta retornando jt.StyleJson como jobtypestyle</figcaption>

</figure>

</TabItem>
</Tabs>

---

## format

Formata a célula antes de ela ser exibida.

Há alguns formatos padrão disponíveis. Ao especificar o tipo, o formato correspondente será exibido.

### type

Valores aceitos: 'undefined' | 'image' | 'link' | 'document' | 'date' | 'currency' | 'read' | 'priority' | 'stage'

Para configurar o tipo Image, é necessário que a fonte de dados inclua da entidade:

- Id
- Name
- HasImage

<Tabs
groupId="type"
defaultValue="image"
values={[
{label: 'Image', value: 'image'},
{label: 'Link', value: 'link'},
{label: 'Document', value: 'document'},
{label: 'Date', value: 'date'},
{label: 'Currency', value: 'currency'},
{label: 'Read', value: 'read'},
{label: 'Priority', value: 'priority'},
{label: 'Stage', value: 'stage'}
]
}>

<TabItem value="image">

<h3>Uso básico</h3>

```javacript
{
    entity: "client",
    format: {
        type: "image"
    }
}
```

<h4>properties</h4>

As propriedades dentro da propriedade format personalizam o comportamento e a aparência de uma exibição padrão.

```javacript
{
    entity: "client",
    format: {
        type: "image",
        properties: {
            hideName: true,
            size: "small"
        }
}
```

<h5>hideName:</h5>
<p>Para ocultar o nome do cliente na coluna e manter apenas a imagem do cliente, defina esta propriedade como true.</p>

<h5>size:</h5>

<p>Para definir o tamanho da imagem. </p>
<p>Valores aceitos: 'small' | 'medium' | 'large'</p>

<h3>Exemplo</h3>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/client_image_normal.png)
<figcaption>Coluna Client com a imagem e o nome do cliente</figcaption>

</figure>
<figure>

![img-box-shadow](/img/craft/grid/setcolumns/client_image_grouped.png)
<figcaption>Grade agrupada por Client, com a imagem do cliente em cada grupo</figcaption>

</figure>

</TabItem>

<TabItem value="link">

<h3>Uso básico</h3>

```javacript
{
    entity: "client",
    format: {
        type: "link"
    }
}
```

</TabItem>

<TabItem value="document">

<h3>Uso básico</h3>

Os exemplos a seguir mostram como exibir juntos o nome e a imagem do documento.

- Com a entidade definida.

```javacript
{
    dataField: "Name",
    caption: "Title",
    format: {
        type: "document",
        properties: {
            hideName: false,
            size: "small"
        }
    }
}
```

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/document-image-with-entity-property.png)
<figcaption>Função Set Columns com format type document na coluna Name</figcaption>

</figure>

- Sem a entidade definida.

```javacript
{
    dataField: "Document",
    caption: "Title",
    format: {
        type: "document",
        properties: {
            hideName: false,
            size: "small"
        },
        mapping: {
            documentName: "Document",
            title: "Name"
        }
    }
}
```

<h4>properties</h4>

<h5>documentName:</h5>

O nome definido no dataField.

<h5>title:</h5>

Define o nome que aparece na interface. Pode ser diferente do nome do dataField.

<h3>Exemplo</h3>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/document-image-without-entity-property.png)
<figcaption>Função Set Columns com format type document e um mapping na coluna Document</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/document-image-example.png)
<figcaption>Coluna Document mostrando a imagem e o nome do documento</figcaption>

</figure>

</TabItem>

<TabItem value="date">

<h3>Uso básico</h3>

O exemplo a seguir mostra como converter uma data UTC para local.

Por padrão, a data é convertida de Utc para local no formato "DD/MMMM/YYYY HH:mm".

```javascript
{
    dataField: "CreatedOnUtc",
    caption: "Created On",
    format: {
        type: "date"
    }
}
```

<h4>properties</h4>

Os exemplos a seguir mostram como personalizar a aparência do comportamento padrão.

<h5>format:</h5>
<p>Personalize o formato da data na interface.</p>

```javascript
{
    dataField: "CreatedOnUtc",
    caption: "Created On",
    format: {
        type: "date",
        properties: {
          format:  "DD/MMM/YYY"
    }
}
```

<table className="custom-table">
    <thead>
        <tr>
            <th>Formato</th>
            <th>Tipo</th>
            <th>Obrigatório</th>
            <th>Exemplo</th>
        </tr>
    </thead>
    <tbody>
        <tr className="selected">
            <td><code>"HH:mm"</code></td>
            <td>string</td>
            <td>false</td>
            <td>12:06</td>
        </tr>
    </tbody>
     <tbody>
        <tr className="selected">
            <td><code>"DD/MM/YYYY"</code></td>
            <td>string</td>
            <td>false</td>
            <td>12/05/2022</td>
        </tr>
    </tbody>
     <tbody>
        <tr className="selected">
            <td><code>"DD/MM/YYYY HH:mm"</code></td>
            <td>string</td>
            <td>false</td>
            <td>12/05/2022 12:06</td>
        </tr>
    </tbody>
     <tbody>
        <tr className="selected">
            <td><code>"DD/MMM/YYYY HH:mm"</code></td>
            <td>string</td>
            <td>false</td>
            <td>12/May/2022 12:06</td>
        </tr>
    </tbody>
</table>

<h5>displayInUtc:</h5>

<p>Permite exibir a data em UTC.</p>

```javascript
{
    dataField: "CreatedOnUtc",
    caption: "Created On",
    format: {
        type: "date",
        properties: {
          format:  "DD/MMM/YYY",
          displayInUtC: true
        }
    }
}
```

<h3>Exemplo</h3>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/convertUtcDateToLocal-example.png)
<figcaption>Coluna Created On em horário local ao lado de Created On Utc</figcaption>

</figure>

<h4>enableColoring</h4>

<p>Se estiver habilitado, define a cor de fundo de uma data de acordo com as seguintes condições:</p>
<ul>
  <li>Vermelho, se a data já tiver expirado;</li>
  <li>Laranja, se a data vencer em dois dias ou menos;</li>
  <li>Verde, se a data vencer em mais de 2 dias.</li>
</ul>

```javascript
{
    dataField: "CreatedOnUtc",
    caption: "Created On",
    format: {
        type: "date",
        enableColoring: true
    }
}
```

<h3>Exemplo</h3>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/enableColoring-example.png)
<figcaption>Coluna End Date com fundos vermelho, laranja e verde</figcaption>

</figure>

</TabItem>

<TabItem value="currency">

<h3>Uso básico</h3>

Os exemplos a seguir mostram como exibir o símbolo da moeda em uma coluna de moeda.

```javascript
{
    dataField: "Cost",
    caption: "Cost",
    format: {
        type: "currency",
        properties: {
            precision: 1
        },
        mapping: {
            code: "CurrencyCode"
        }
    }
}
```

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/currency-symbol.png)
<figcaption>Função Set columns com format type currency na coluna Cost</figcaption>

</figure>

<h4>properties</h4>

<h5>precision:</h5>

Para escolher quantas casas decimais são exibidas.

<h5>symbol:</h5>

O nome do campo de dados que contém os símbolos de moeda.

<h3>Exemplo</h3>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/currency-symbol-example.png)
<figcaption>Coluna Cost mostrando cada valor com o seu símbolo de moeda</figcaption>

</figure>

</TabItem>

<TabItem value="read">

Os exemplos a seguir mostram como exibir o símbolo de lido/não lido em uma coluna booleana.

```javascript
{
    dataField: "AlreadyRead",
    caption: "Read",
    format: {
        type: "read"
    }
}
```

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/read-symbol-config.png)
<figcaption>Função Set columns com format type read na coluna AlreadyRead</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/read-symbol-example.png)
<figcaption>Coluna Read com um ponto em algumas linhas</figcaption>

</figure>

</TabItem>

<TabItem value="priority">

O exemplo a seguir mostra como exibir o tipo priority.

```javascript
{
    dataField: "Priority",
    caption: "Priority",
    dataType: "number",
    format: {
        type: "priority"
    }
}
```

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/priority-column.png)
<figcaption>Função Set columns com format type priority na coluna Priority</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/priority-example.png)
<figcaption>Coluna Priority mostrando o ícone de prioridade</figcaption>

</figure>

</TabItem>

<TabItem value="stage">

Os exemplos a seguir mostram como exibir o tipo stage.

```javascript
{

    dataField: "Name",
    entity: "stage",
    format: {
        mapping: {
            color: "Color",
            name: "Name"
        }
    }
}
```

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/query-stage.png)
<figcaption>Consulta retornando o Name e o Color de cada tipo de stage</figcaption>

</figure>

<h3> properties </h3>

<h4> stage </h4>

Uma propriedade para mapear o nome do stage.

<h4> color </h4>

Uma propriedade para mapear a cor do stage.

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/query-column.png)
<figcaption>Função Set columns com a entidade stage e o mapping de color e stage</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/type-stage-example.png)
<figcaption>Nomes dos stages exibidos com a sua cor na grade</figcaption>

</figure>

</TabItem>

</Tabs>

---

## caption

Especifica um título para a coluna.

## dataType

Converte os valores da coluna para um tipo de dado específico

Valores aceitos: 'string' | 'number' | 'date' | 'boolean' | 'object' | 'datetime'

## dataField

Vincula a coluna a um campo do dataSource.

## alignment

Alinha o conteúdo da coluna

Valores aceitos: undefined | 'center' | 'left' | 'right'

## width

Especifica a largura da coluna em pixels ou em porcentagem. É ignorada se for menor que minWidth.

Tipo: Number | String

A propriedade aceita os seguintes tipos de valores:

- Number - A largura da coluna em pixels.
- String - Uma medida de largura de coluna aceita por CSS (por exemplo, "55px", "80%" e "auto"), exceto unidades relativas como em, ch, vh, etc.

## allowEditing

Um indicador para permitir a edição da coluna

## required

Torna obrigatório o preenchimento de uma coluna

Tipo: Boolean

```javascript
{
    dataField: "example",
    required: true
}
```

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/document-image-required.png)
<figcaption>Colunas obrigatórias marcadas com um asterisco, com as células vazias destacadas</figcaption>

</figure>

## showZeroes

mostra ou oculta os valores zero

Tipo: Boolean

```javascript
 {
        dataField: "From0To60",
        visible: true,
        dataType: "number",
        alignment: "right",
        format: {
            type: "fixedPoint",
            precision: 2,
        },
        showZeroes: false
}
```

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/showZeros-property-example.png)
<figcaption>Função Set columns com showZeroes definido como false na coluna From0To60</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/showZeros-column-example.png)
<figcaption>Grade Client Ageing com os valores zero deixados em branco</figcaption>

</figure>

## header

Personalize o cabeçalho da coluna

por padrão a cor de fundo é cinza e o rótulo tem o estilo padrão do sistema.

Tipo: object

```javascript
{
    dataField: "People",
    alignment: "center",
    header: {
        color: "green",
        label: {
            color: "white",
            font: {
                size: "25px",
                family: "Times New Roman"
            }
        }
    }
}
```

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/headerColor-column-customize-example.png)
<figcaption>Função Set columns com a propriedade header na coluna People</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/headerColor-customize-example.png)
<figcaption>Cabeçalho People com fundo verde e rótulo branco em Times New Roman</figcaption>

</figure>

### color

Altera a cor de fundo do cabeçalho.

Tipo: string

Valores aceitos: nome da cor, código HEX, código RGB

### label

Personalize o rótulo da coluna.

Tipo: object

#### color

Altera a cor do texto.

Tipo: string

Valores aceitos: nome da cor, código HEX, código RGB

### font

Altera o tamanho e a família da fonte.

Tipo: string

- size: o valor precisa estar em pixels
- family: nome da família da fonte

## caretPosition

Ao definir a propriedade, o cursor é colocado em uma determinada posição.
Representando o cursor com um | , veja o exemplo abaixo:

- editorOptions: `{caretPosition: 0}` o cursor será colocado na posição 0 = |00:00
- editorOptions: `{caretPosition: 1}` o cursor será colocado na posição 1 = 0|0:00

```javascript
{...
    editorOptions: {
        caretPosition: 1
    }
}
```

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/caretPosition-example.png)
<figcaption>Célula em modo de edição com o cursor na posição 1 de 00:00</figcaption>

</figure>
