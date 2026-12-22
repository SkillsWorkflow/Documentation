---
id: argument-axis-label
title: Argument Axis
description: "Uma propriedade usada para definir o eixo de argumentos de um gráfico num workspace."
sidebar_label: Argument Axis
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Uma propriedade usada para definir o eixo de argumentos de um gráfico num workspace.

O objeto argumentAxis configura o eixo de argumentos individualmente.

Por omissão, o eixo de argumentos mostra apenas texto, mas com as propriedades label, format, type e entity pode mostrar uma imagem.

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

Para escolher qual das entidades mencionadas abaixo será representada.

Valores aceites: 'client' | 'company' | 'user'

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

Obrigatório na fonte de dados:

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

Obrigatório na fonte de dados:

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

Obrigatório na fonte de dados:

- Id
- Name
- HasImage

</TabItem>
</Tabs>

#### mapping

Se a fonte de dados não corresponder ao mapeamento dos campos por omissão, pode ser mapeada com a propriedade mapping:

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

#### Propriedades definidas na configuração do gráfico {#properties-defined-in-the-chart-configuration}

<figure>

![img-box-shadow](/img/craft/panels/chart/argumentaxis/image-label-properties.png)
<figcaption>Format da etiqueta do eixo de argumentos com Type image, Entity user e Mapping</figcaption>

</figure>

#### Interface do eixo de argumentos do gráfico {#chart-argument-axis-ui}

<figure>

![img-box-shadow](/img/craft/panels/chart/argumentaxis/argument-axis-ui.png)
<figcaption>Eixo de argumentos do gráfico com imagens de utilizador como etiquetas</figcaption>

</figure>
