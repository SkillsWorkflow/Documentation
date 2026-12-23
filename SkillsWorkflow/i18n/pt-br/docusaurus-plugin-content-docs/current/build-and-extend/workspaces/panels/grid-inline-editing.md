---
id: allow-inline
title: Allow Inline Editing
description: "Nesta página você encontra como usar a edição inline."
sidebar_label: Allow inline editing
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Nesta página você encontra como usar a edição inline.

Para usá-la, você precisa ativar o botão allow inline editing.

Quando este botão está ativado, as propriedades a seguir ficam com os seguintes valores:

- Allow Updating: true
- mode: "cell"

:::note
Por padrão, todas as colunas aparecem como não editáveis.

<p>Se você quiser habilitar uma coluna, coloque allowEditing com o valor true</p>
:::

<figure>

![img-box-shadow](/img/craft/grid/allowinlineediting/allowInline-property.png)
<figcaption>Allow inline editing ativado nas propriedades do Grid</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/allowinlineediting/gridExample.png)
<figcaption>Célula Comment sendo editada inline na grade</figcaption>

</figure>

## saveOptions

Uma função usada para salvar os userfields.

:::note
Para os campos do documento, você não precisa usá-la.

 <p>Certifique-se de que o nome do campo na consulta seja o mesmo que aparece no endpoint PATCH.</p>
:::

### type

Valores aceitos: 'userfield'

<Tabs
groupId="type"
defaultValue="userfield"
values={[
{label: 'userfield', value: 'userfield'}
]
}>

<TabItem value="userfield">

<h4></h4>

```js {3}
{
  saveOptions: {
    type: "userfield";
  }
}
```

<h4> dataType </h4>

Indica o tipo de dado; cada tipo de dado corresponde a um número.

```js {4}
{
    saveOptions: {
        type: "userfield",
        dataType: 7
    }
}
```

<h4> fieldName</h4>

Para atribuir o nome com que você quer salvar o campo.

se o nome do campo não corresponder ao nome original (o que existe no banco de dados).

```js {5}
{
    saveOptions: {
        type: "userfield",
        dataType: 7
        fieldName: "ProjectComment"
    },
    dataField: 'Comment',
    dataType: 'string',
    allowEditing: true
}
```

<figure>

![img-box-shadow](/img/craft/grid/allowinlineediting/queryExample.png)
<figcaption>Consulta retornando puf.ProjectComment como Comment</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/allowinlineediting/UserfieldTextColumnExample.png)
<figcaption>Função Set columns com saveOptions na coluna Comment</figcaption>

</figure>

</TabItem>

</Tabs>
