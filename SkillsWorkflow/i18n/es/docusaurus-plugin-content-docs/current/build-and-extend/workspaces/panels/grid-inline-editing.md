---
id: allow-inline
title: Allow Inline Editing
description: "En esta página encontrará cómo usar la edición en línea."
sidebar_label: Allow inline editing
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

En esta página encontrará cómo usar la edición en línea.

Para usarla, debe activar el botón allow inline editing.

Cuando este botón está activado, las siguientes propiedades tienen los siguientes valores:

- Allow Updating: true
- mode: "cell"

:::note
Por defecto, todas las columnas aparecen como no editables.

<p>Si quiere habilitar una columna, ponga allowEditing con el valor true</p>
:::

<figure>

![img-box-shadow](/img/craft/grid/allowinlineediting/allowInline-property.png)
<figcaption>Allow inline editing activado en las propiedades del Grid</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/allowinlineediting/gridExample.png)
<figcaption>Celda Comment en edición en línea en la cuadrícula</figcaption>

</figure>

## saveOptions

Una función que se usa para guardar los userfields.

:::note
Para los campos del documento, no necesita usarla.

 <p>Asegúrese de que el nombre del campo en la consulta sea el mismo que aparece en el endpoint PATCH.</p>
:::

### type

Valores aceptados: 'userfield'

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

Indica el tipo de dato; cada tipo de dato corresponde a un número.

```js {4}
{
    saveOptions: {
        type: "userfield",
        dataType: 7
    }
}
```

<h4> fieldName</h4>

Para asignar el nombre con el que quiere guardar el campo.

si el nombre del campo no coincide con el nombre original (el que existe en la base de datos).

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
<figcaption>Consulta que devuelve puf.ProjectComment como Comment</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/allowinlineediting/UserfieldTextColumnExample.png)
<figcaption>Función Set columns con saveOptions en la columna Comment</figcaption>

</figure>

</TabItem>

</Tabs>
