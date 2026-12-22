---
id: argument-axis-label
title: Argument Axis
description: "Una propiedad que se usa para definir el eje de argumentos de un gráfico en un workspace."
sidebar_label: Argument Axis
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Una propiedad que se usa para definir el eje de argumentos de un gráfico en un workspace.

El objeto argumentAxis configura el eje de argumentos de forma individual.

Por defecto, el eje de argumentos muestra solo texto, pero con las propiedades label, format, type y entity puede mostrar una imagen.

```javascript
{
  argumentAxis: {
    label: {
      format: {
        type: "image",
        entity: "user",
        mapping: {
          id: "Oid",
          name: "LoginName",
          hasImage: "HasImage"
        }
      }
    }
  }
}
```

### entity

Para elegir cuál de las entidades mencionadas a continuación se representará.

Valores aceptados: 'client' | 'company' | 'user'

<Tabs
groupId="entity"
defaultValue="user"
values={[
{label: 'User', value: 'user'},
{label: 'Client', value: 'client'},
{label: 'Company', value: 'company'},
]
}>
<TabItem value="user">

```javascript
{
  entity: "user";
}
```

Obligatorio en el origen de datos:

- Id
- Name
- HasImage

</TabItem>
<TabItem value="client">

```javascript
{
  entity: "client";
}
```

Obligatorio en el origen de datos:

- Id
- Name
- HasImage

</TabItem>
<TabItem value="company">

```javascript
{
  entity: "company";
}
```

Obligatorio en el origen de datos:

- Id
- Name
- HasImage

</TabItem>
</Tabs>

#### mapping

Si el origen de datos no coincide con el mapeo de los campos por defecto, se puede mapear con la propiedad mapping:

```javascript
{
  entity: "user",
  format: {
    mapping: {
      id: "UserId",
      name: "UserName",
      hasImage: "UserHasImage"
    }
  }
}
```

#### Propiedades definidas en la configuración del gráfico {#properties-defined-in-the-chart-configuration}

<figure>

![img-box-shadow](/img/craft/panels/chart/argumentaxis/image-label-properties.png)
<figcaption>Format de la etiqueta del eje de argumentos con Type image, Entity user y Mapping</figcaption>

</figure>

#### Interfaz del eje de argumentos del gráfico {#chart-argument-axis-ui}

<figure>

![img-box-shadow](/img/craft/panels/chart/argumentaxis/argument-axis-ui.png)
<figcaption>Eje de argumentos del gráfico con imágenes de usuario como etiquetas</figcaption>

</figure>
