---
id: tagbox
title: TagBox
description: "En esta página encontrará ejemplos de TagBox y cómo configurar un TagBox."
sidebar_label: TagBox
hide_table_of_contents: true
---

En esta página encontrará ejemplos de TagBox y cómo configurar un TagBox.

## Selección múltiple {#multiple-selection}

![img-box-shadow](/img/craft/panels/form/tagbox/tagbox-selection.png)
<figcaption>TagBox CMS con dos valores seleccionados</figcaption>

### Descripción {#description}

Este ejemplo muestra cómo configurar un TagBox dentro de un Form que:

- Usa campos personalizados
- Campo personalizado de selección múltiple
- Busca datos en el Store del workspace (consulta)

### Ejemplo {#example}

#### Definición del elemento {#item-definition}

```js
 {
    editorType: "dxTagBox",
    dataField: "CMS",
    saveOptions: {
        type: "userfield",
        fieldName: "CMS",
        dataType: 7,
        isMultipleSelection: true
    },
    label: {
        text: "CMS"
    },
    editorOptions: {
        searchEnabled: false,
        dataSource: {
            load: function (loadOptions) {
                return SW.Store.get('DeliverableUserfields').then( r => r.find(usf => usf.ColumnName == 'CMS').LookupValues.split(';'))
            },
            byKey: function (e) {
                if (e) {
                    return e;
                }
            }
        }
    }
}
```

#### Consulta definida en el Store del workspace {#query-defined-in-workspace-store}

<figure>

![img-box-shadow](/img/craft/panels/form/tagbox/query-data.png)
<figcaption>Consulta DeliverableUserfields en la pestaña Data Source del workspace</figcaption>

</figure>
