---
id: tagbox
title: TagBox
description: "Nesta página você encontra exemplos de TagBox e como configurar uma TagBox."
sidebar_label: TagBox
hide_table_of_contents: true
---

Nesta página você encontra exemplos de TagBox e como configurar uma TagBox.

## Seleção múltipla {#multiple-selection}

![img-box-shadow](/img/craft/panels/form/tagbox/tagbox-selection.png)
<figcaption>TagBox CMS com dois valores selecionados</figcaption>

### Descrição {#description}

Este exemplo mostra como configurar uma TagBox dentro de um Form que:

- Usa campos personalizados
- Campo personalizado de seleção múltipla
- Busca dados na Store do workspace (consulta)

### Exemplo {#example}

#### Definição do item {#item-definition}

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

#### Consulta definida na Store do workspace {#query-defined-in-workspace-store}

<figure>

![img-box-shadow](/img/craft/panels/form/tagbox/query-data.png)
<figcaption>Consulta DeliverableUserfields na aba Data Source do workspace</figcaption>

</figure>
