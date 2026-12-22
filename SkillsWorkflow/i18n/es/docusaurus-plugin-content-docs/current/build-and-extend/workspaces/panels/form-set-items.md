---
id: set-items
title: Set Items
description: "Una función que se usa para guardar campos de User, Document y otros en el formulario."
sidebar_label: Set Items
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## saveOptions

Una función que se usa para guardar campos de User, Document y otros en el formulario.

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

Valores aceptados: 'document' | 'userfield' | 'other'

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

- Si el tipo se define como 'others', no es necesario pasar ningún otro parámetro a saveOptions.

- Si se especifica como parámetro en lugar de como objeto. El valor pasado definirá el 'type'.

:::

### fieldName

Para asignar el nombre con el que quiere guardar el campo.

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
Si no se pasa ningún valor, se usará el valor de dataField.
:::

### dataType

Para pasar el User Data Type Id; recibe un valor de tipo number.

:::note
Propiedades válidas solo si la propiedad type está definida como 'userfield'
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

Un parámetro de tipo boolean para permitir la selección múltiple.

Valor por defecto: false.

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

Para definir el nombre del campo de lookup del userfield.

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

Una función que se usa para definir el formato del elemento.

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

Valores aceptados: 'priority'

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
<figcaption>Formulario Jobs con el campo Priority</figcaption>

</figure>

</TabItem>
</Tabs>

---

## useCache

Esta propiedad permite guardar los datos en caché y debe usarse en los campos que tienen la entidad definida

Por defecto el valor es false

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

No funciona con las siguientes entidades:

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

usa el lookup por defecto de la entidad

### name

se usa para guardar el componente (string)

### load

el endpoint que se usa para la carga del selectBox (string o función)

### byKey

el endpoint que se usa como clave del selectBox (si se usa como string pondrá "/" + key + "lookup") (string o función)

### dataSource

en desarrollo

### name (dentro de la propiedad lookup) {#name-inside-the-property-lookup}

el nombre del lookup que no es el predeterminado (string)

### dependencyEditor

el nombre del campo que desbloqueará el campo actual. El campo puede ser un dxSelectBox, dxNumberBox, dxDateBox

(string)

### filterEditors

el nombre del campo que desbloqueará el campo actual. El campo puede ser un dxSelectBox, dxNumberBox, dxDateBox

(string o array)

### filters

name: el nombre del filtro (string)
value: el valor del filtro (boolean, string)

<figure>

![img-box-shadow-popup](/img/craft/form/setitems/info-cascade-example.png)
<figcaption>Función Set Items con filtros de lookup en RateCardId y dependencyEditor en RateCardColumnId</figcaption>

</figure>

<figure>

![img-box-shadow-popup](/img/craft/form/setitems/info-example.png)
<figcaption>Formulario Project Info con Rate Card Column deshabilitado mientras Rate Card está vacío</figcaption>

</figure>
