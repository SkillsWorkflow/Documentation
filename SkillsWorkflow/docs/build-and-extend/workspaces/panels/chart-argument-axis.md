---
id: argument-axis-label
title: Argument Axis
description: "A property used to set chart's argument axis in a workspace."
sidebar_label: Argument Axis
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

A property used to set chart's argument axis in a workspace.

The argumentAxis object, configures the argument axis individually.

By default, the argument axis will show just text, but by using the properties label, format, type and entity it can show a image.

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

To choose which of the entities mentioned below will be represented.

Accepted Values: 'client' | 'company' | 'user'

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

Required on data source:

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

Required on data source:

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

Required on data source:

- Id
- Name
- HasImage

</TabItem>
</Tabs>

#### mapping

If the data source doesn't match the mapping to the default fields, it can be mapped by using the mapping property:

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

#### Properties defined in the chart configuration

<figure>

![img-box-shadow](/img/craft/panels/chart/argumentaxis/image-label-properties.png)
<figcaption>Argument axis label Format with Type image, Entity user and Mapping</figcaption>

</figure>

#### Chart argument axis UI

<figure>

![img-box-shadow](/img/craft/panels/chart/argumentaxis/argument-axis-ui.png)
<figcaption>Chart argument axis with user images as labels</figcaption>

</figure>
