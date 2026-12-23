---
id: set-items
title: Set Items
description: "Uma função usada para guardar campos de User, Document e outros no formulário."
sidebar_label: Set Items
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## saveOptions

Uma função usada para guardar campos de User, Document e outros no formulário.

```js
{
    saveOptions: {
        type: "document",
        fieldName: "Agreed Date",
    },
    dataField: "AgreedDateUtc",
    label: {
        text: "Internal Due Date"
    }
    editorOptions: {
        type: "datetime",
        displayFormat: "dd/MM/yyy HH:mm",
        disabled: false
    },
    editorType: "dxDateBox"
}
```

### type

Valores aceites: 'document' | 'userfield' | 'other'

<Tabs
groupId="type"
defaultValue="document"
values={[
{label: 'document', value: 'document'},
{label: 'userfield', value: 'userfield'},
{label: 'others', value: 'others'},
]
}>
<TabItem value="document">

```js
{
  saveOptions: {
    type: "document";
  }
}
```

```js
{
    saveOptions: "document",
    dataField: "AgreedDateUtc",
    label: {
        text: "Internal Due Date"
    }
    editorOptions: {
        type: "datetime",
        displayFormat: "dd/MM/yyy HH:mm",
        disabled: false
    },
    editorType: "dxDateBox"
}
```

</TabItem>
<TabItem value="userfield">

```js
{
  saveOptions: {
    type: "userfield";
  }
}
```

</TabItem>
<TabItem value="others">

```js
{
  saveOptions: {
    type: "others";
  }
}
```

</TabItem>

</Tabs>

:::note

- Se o tipo for definido como 'others', não é necessário passar mais nenhum parâmetro para saveOptions.

- Se for especificado como parâmetro em vez de um objeto. O valor passado definirá o 'type'.

:::

### fieldName

Para atribuir o nome com que pretende guardar o campo.

```js
{
   saveOptions: {
       type: "userField",
       fieldName: "Priority",
       dataType: 6
   },
   dataField: "Priority"
   editorType: "dxSelectBox"
}
```

:::note
Se não for passado nenhum valor, será usado o valor de dataField.
:::

### dataType

Para passar o User Data Type Id; recebe um valor do tipo number.

:::note
Propriedades válidas apenas se a propriedade type estiver definida como 'userfield'
:::

```js
{
   saveOptions: {
       type: "userField",
       dataType: 6
   },
   dataField: "Priority"
   editorType: "dxSelectBox"
}
```

<table className="custom-table">
    <thead>
        <tr>
            <th>DataType</th>
            <th>Número</th>
            <th></th>
        </tr>
    </thead>
    <tbody>
        <tr className="selected">
            <td><code>Date</code></td>
            <td>1</td>
            <td></td>
        </tr>
        <tr className="selected">
            <td><code>Integer</code></td>
            <td>3</td>
            <td></td>
        </tr>
         <tr className="selected">
            <td><code>Varchar100</code></td>
            <td>6</td>
            <td></td>
        </tr>
         <tr className="selected">
            <td><code>VarcharMax</code></td>
            <td>7</td>
            <td></td>
        </tr>
         <tr className="selected">
            <td><code>UniqueIdentifier</code></td>
            <td>9</td>
            <td></td>
        </tr>
    </tbody>
</table>

### isMultipleSelection

Um parâmetro do tipo boolean para permitir a seleção múltipla.

Valor por omissão: false.

```js
{
   saveOptions: {
       type: "userField",
       dataType: 6,
       isMultipleSelection: true
   },
   dataField: "Priority"
   editorType: "dxSelectBox"
}
```

### lookupFieldName

Para definir o nome do campo de lookup do userfield.

```js
{
   saveOptions: {
       type: "userField",
       dataType: 6,
       isMultipleSelection: true
       lookupfieldName: "lookupPriority"
   },
   dataField: "Priority"
   editorType: "dxSelectBox"
}
```

---

## format

Uma função usada para definir o formato do item.

```js
{
    saveOptions: "document",
    dataField: "Priority",
    label: {
        text: "Priority"
    },
    format: {
        type: "priority"
    }
}
```

### type

Valores aceites: 'priority'

<Tabs
groupId="type"
defaultValue="priority"
values={[
{label: 'priority', value: 'priority'},
]
}>
<TabItem value="priority">

```js
{
  format: {
    type: "priority";
  }
}
```

<figure>

![img-box-shadow-popup](/img/craft/form/setitems/item-format-priority.png)
<figcaption>Formulário Jobs com o campo Priority</figcaption>

</figure>

</TabItem>
</Tabs>

---

## useCache

Esta propriedade permite guardar os dados em cache e deve ser usada nos campos que têm a entidade definida

Por omissão o valor é false

```js
{
    saveOptions: "document",
    dataField: "Client",
    entity: "commercialclient",
    label: {
        text: "Client"
    },
    editorType: "dxSelectBox",
    useCache: true
}
```

:::note

Não funciona com as seguintes entidades:

- stage
- user

:::

---

## lookup

```js
{
        dataField: "CompanyId",
        label: {
            text: "CompanyId"
        },
        editorType: "dxSelectBox",
        entity: "company",
        editorOptions: {
            name: "CompanyId"
            lookup:{
                endpoint: {
                    load: "v3/payment-conditions/lookup",
                    byKey: "v3/payment-conditions"
                },
                dataSource: "",
                name: "lookupTemplate",
                dependencyEditor: "DivisionId",
                filterEditors: ["DivsionId", "DepartmentId"],
                filters: [
                    {
                        name: "DocumentTypeName",
                        value: "Skill.Module.BusinessObjects.PriceTable"
                    },
                ]
            }
        }
    }
```

---

## editorOptions personalizadas {#custom-editoroptions}

```js
{
        dataField: "CompanyId",
        label: {
            text: "CompanyId"
        },
        editorType: "dxSelectBox",
        editorOptions: {
            name: "CompanyId",
            ...SW.UI.SelectBox.getEditorOptions(
                "v3/company",
                {
                    endpointByKey: "v3/company"
                    onBeforeLoad: function(a){
                    }
                }
            )
        }
    }
```

### entity

usa o lookup por omissão da entidade

### name

usado para guardar o componente (string)

### load

o endpoint a usar para o carregamento da selectBox (string ou função)

### byKey

o endpoint a usar como chave da selectBox (se for usado como string, colocará "/" + key + "lookup") (string ou função)

### dataSource

em desenvolvimento

### name (dentro da propriedade lookup) {#name-inside-the-property-lookup}

o nome do lookup que não é o predefinido (string)

### dependencyEditor

o nome do campo que desbloqueará o campo atual. O campo pode ser uma dxSelectBox, dxNumberBox, dxDateBox

(string)

### filterEditors

o nome do campo que desbloqueará o campo atual. O campo pode ser uma dxSelectBox, dxNumberBox, dxDateBox

(string ou array)

### filters

name: o nome do filtro (string)
value: o valor do filtro (boolean, string)

<figure>

![img-box-shadow-popup](/img/craft/form/setitems/info-cascade-example.png)
<figcaption>Função Set Items com filtros de lookup em RateCardId e dependencyEditor em RateCardColumnId</figcaption>

</figure>

<figure>

![img-box-shadow-popup](/img/craft/form/setitems/info-example.png)
<figcaption>Formulário Project Info com Rate Card Column desativado enquanto Rate Card está vazio</figcaption>

</figure>
