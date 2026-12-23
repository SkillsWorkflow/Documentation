---
id: set-columns
title: Set Columns
description: "Una función que se usa para definir las columnas de la cuadrícula en un workspace."
sidebar_label: Set Columns
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Una función que se usa para definir las columnas de la cuadrícula en un workspace.

Por defecto, se crea una columna para cada campo de un objeto del origen de datos, pero en la mayoría de los casos es redundante. Para especificar el conjunto de columnas que se crearán en una cuadrícula, asigne a la propiedad columns un array que especifique esas columnas.

Cada objeto del array configura una sola columna. Si una columna no necesita personalización, este array puede incluir el nombre del campo que proporciona los datos de esa columna.

Cada columna de la cuadrícula se representa en este array con un objeto que contiene la configuración de la columna o con el campo del origen de datos al que está enlazada.

Las propiedades de la columna definen el comportamiento y la apariencia de una columna de la cuadrícula.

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

Al configurar la propiedad Entity, se usa la presentación estándar.
Si es necesario configurar la presentación de la celda, la propiedad format permite definir otras presentaciones por defecto según el tipo seleccionado.
Según el tipo que se vaya a presentar en la columna (imagen, enlace o texto), algunos campos adicionales deben estar disponibles en el origen de datos.

Valores aceptados: 'client' | 'company' | 'stage' | 'user' | 'team'

<Tabs
groupId="entity"
defaultValue="client"
values={[
{label: 'Client', value: 'client'},
{label: 'Company', value: 'company'},
{label: 'Stage', value: 'stage'},
{label: 'User', value: 'user'},
{label: 'Team', value: 'team'},
{label: 'Entidades con color', value: 'color'}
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

Si el origen de datos no se corresponde con los nombres de los campos por defecto, se puede mapear con la propiedad mapping:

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

<h3>Ejemplo</h3>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/entity-team-mapping-example.png)
<figcaption>Función Set columns con la columna Requesters usando la entidad team y un mapping</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/entity-team-example.png)
<figcaption>Columna Requesters mostrando las imágenes del equipo en la cuadrícula</figcaption>

</figure>

</TabItem>

<TabItem value="color">

<h3>Descripción</h3>

Personalice el texto y el fondo de la etiqueta del tipo usando la entidad de la columna.

Por defecto, el fondo aparece sin color y el texto aparece en negro.

Para elegir el color de cada entidad, primero debe ir al mantenimiento y definir los colores del fondo y del texto

Entidades aceptadas: "jobtype" | "leavetype"

#

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/configuration-color-for-jobtype-example.png)
<figcaption>Background Color y Title Color de un tipo en Maintenance</figcaption>

</figure>

<h3>Uso básico</h3>

<table className="custom-table">
    <thead>
        <tr>
            <th>Nombre de la columna</th>
            <th>Tipo</th>
            <th>Obligatorio</th>
            <th>Descripción</th>
        </tr>
    </thead>
    <tbody>
        <tr className="selected">
            <td><code>StyleJson</code></td>
            <td>Json</td>
            <td>true</td>
            <td>Añada la columna StyleJson en el DataSource</td>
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

<h3>Ejemplo</h3>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/style-query.png)
<figcaption>Consulta que devuelve jt.StyleJson como style</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/format-column-style-example.png)
<figcaption>Función Set columns con la columna Job Type usando la entidad jobtype y format style</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/grid-colorType-example.png)
<figcaption>Columna Job Type con etiquetas de colores en la cuadrícula</figcaption>

</figure>

:::note
Para usar la entidad sin el format, el dataSource espera "nombre de la entidad + style" como nombre de columna.
:::

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/queryColorType.png)
<figcaption>Consulta que devuelve jt.StyleJson como jobtypestyle</figcaption>

</figure>

</TabItem>
</Tabs>

---

## format

Da formato a la celda antes de mostrarla.

Hay algunos formatos estándar disponibles. Al especificar su tipo, se mostrará el formato correspondiente.

### type

Valores aceptados: 'undefined' | 'image' | 'link' | 'document' | 'date' | 'currency' | 'read' | 'priority' | 'stage'

Para configurar el tipo Image, es necesario que el origen de datos incluya de la entidad:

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

Las propiedades dentro de la propiedad format personalizan el comportamiento y la apariencia de una presentación por defecto.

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
<p>Para ocultar el nombre del cliente en la columna y mantener solo la imagen del cliente, defina esta propiedad como true.</p>

<h5>size:</h5>

<p>Para definir el tamaño de la imagen. </p>
<p>Valores aceptados: 'small' | 'medium' | 'large'</p>

<h3>Ejemplo</h3>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/client_image_normal.png)
<figcaption>Columna Client con la imagen y el nombre del cliente</figcaption>

</figure>
<figure>

![img-box-shadow](/img/craft/grid/setcolumns/client_image_grouped.png)
<figcaption>Cuadrícula agrupada por Client, con la imagen del cliente en cada grupo</figcaption>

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

Los siguientes ejemplos muestran cómo presentar juntos el nombre y la imagen del documento.

- Con la entidad definida.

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
<figcaption>Función Set Columns con format type document en la columna Name</figcaption>

</figure>

- Sin la entidad definida.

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

El nombre definido en el dataField.

<h5>title:</h5>

Define el nombre que aparece en la interfaz. Puede ser diferente del nombre del dataField.

<h3>Ejemplo</h3>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/document-image-without-entity-property.png)
<figcaption>Función Set Columns con format type document y un mapping en la columna Document</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/document-image-example.png)
<figcaption>Columna Document mostrando la imagen y el nombre del documento</figcaption>

</figure>

</TabItem>

<TabItem value="date">

<h3>Uso básico</h3>

El siguiente ejemplo muestra cómo convertir una fecha UTC a local.

Por defecto, la fecha se convierte de Utc a local en el formato "DD/MMMM/YYYY HH:mm".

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

Los siguientes ejemplos muestran cómo personalizar la apariencia del comportamiento por defecto.

<h5>format:</h5>
<p>Personalice el formato de la fecha en la interfaz.</p>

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
            <th>Obligatorio</th>
            <th>Ejemplo</th>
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

<p>Permite mostrar la fecha en UTC.</p>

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

<h3>Ejemplo</h3>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/convertUtcDateToLocal-example.png)
<figcaption>Columna Created On en hora local junto a Created On Utc</figcaption>

</figure>

<h4>enableColoring</h4>

<p>Si está habilitado, define el color de fondo de una fecha según las siguientes condiciones:</p>
<ul>
  <li>Rojo, si la fecha ya ha vencido;</li>
  <li>Naranja, si la fecha vence en dos días o menos;</li>
  <li>Verde, si la fecha vence en más de 2 días.</li>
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

<h3>Ejemplo</h3>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/enableColoring-example.png)
<figcaption>Columna End Date con fondos rojo, naranja y verde</figcaption>

</figure>

</TabItem>

<TabItem value="currency">

<h3>Uso básico</h3>

Los siguientes ejemplos muestran cómo presentar el símbolo de la moneda en una columna de moneda.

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
<figcaption>Función Set columns con format type currency en la columna Cost</figcaption>

</figure>

<h4>properties</h4>

<h5>precision:</h5>

Para elegir cuántos decimales se muestran.

<h5>symbol:</h5>

El nombre del campo de datos que contiene los símbolos de moneda.

<h3>Ejemplo</h3>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/currency-symbol-example.png)
<figcaption>Columna Cost mostrando cada valor con su símbolo de moneda</figcaption>

</figure>

</TabItem>

<TabItem value="read">

Los siguientes ejemplos muestran cómo presentar el símbolo de leído/no leído en una columna booleana.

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
<figcaption>Función Set columns con format type read en la columna AlreadyRead</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/read-symbol-example.png)
<figcaption>Columna Read con un punto en algunas filas</figcaption>

</figure>

</TabItem>

<TabItem value="priority">

El siguiente ejemplo muestra cómo presentar el tipo priority.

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
<figcaption>Función Set columns con format type priority en la columna Priority</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/priority-example.png)
<figcaption>Columna Priority mostrando el icono de prioridad</figcaption>

</figure>

</TabItem>

<TabItem value="stage">

Los siguientes ejemplos muestran cómo presentar el tipo stage.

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
<figcaption>Consulta que devuelve el Name y el Color de cada tipo de etapa</figcaption>

</figure>

<h3> properties </h3>

<h4> stage </h4>

Una propiedad para mapear el nombre de la etapa.

<h4> color </h4>

Una propiedad para mapear el color de la etapa.

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/query-column.png)
<figcaption>Función Set columns con la entidad stage y el mapping de color y stage</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/type-stage-example.png)
<figcaption>Nombres de las etapas mostrados con su color en la cuadrícula</figcaption>

</figure>

</TabItem>

</Tabs>

---

## caption

Especifica un título para la columna.

## dataType

Convierte los valores de la columna a un tipo de dato específico

Valores aceptados: 'string' | 'number' | 'date' | 'boolean' | 'object' | 'datetime'

## dataField

Enlaza la columna a un campo del dataSource.

## alignment

Alinea el contenido de la columna

Valores aceptados: undefined | 'center' | 'left' | 'right'

## width

Especifica el ancho de la columna en píxeles o como porcentaje. Se ignora si es menor que minWidth.

Tipo: Number | String

La propiedad admite los siguientes tipos de valores:

- Number - El ancho de la columna en píxeles.
- String - Una medida de ancho de columna aceptada por CSS (por ejemplo, "55px", "80%" y "auto"), excepto unidades relativas como em, ch, vh, etc.

## allowEditing

Un indicador para permitir la edición de la columna

## required

Hace que sea obligatorio rellenar una columna

Tipo: Boolean

```javascript
{
    dataField: "example",
    required: true
}
```

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/document-image-required.png)
<figcaption>Columnas obligatorias marcadas con un asterisco, con las celdas vacías resaltadas</figcaption>

</figure>

## showZeroes

muestra u oculta los valores cero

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
<figcaption>Función Set columns con showZeroes definido como false en la columna From0To60</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/showZeros-column-example.png)
<figcaption>Cuadrícula Client Ageing con los valores cero en blanco</figcaption>

</figure>

## header

Personalice el encabezado de la columna

por defecto el color de fondo es gris y la etiqueta tiene el estilo por defecto del sistema.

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
<figcaption>Función Set columns con la propiedad header en la columna People</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/headerColor-customize-example.png)
<figcaption>Encabezado People con fondo verde y etiqueta blanca en Times New Roman</figcaption>

</figure>

### color

Cambia el color de fondo del encabezado.

Tipo: string

Valores aceptados: nombre del color, código HEX, código RGB

### label

Personalice la etiqueta de la columna.

Tipo: object

#### color

Cambia el color del texto.

Tipo: string

Valores aceptados: nombre del color, código HEX, código RGB

### font

Cambia el tamaño y la familia de la fuente.

Tipo: string

- size: el valor debe estar en píxeles
- family: nombre de la familia de la fuente

## caretPosition

Al definir la propiedad, el cursor se coloca en una posición determinada.
Si se representa el cursor con un | , consulte el ejemplo siguiente:

- editorOptions: `{caretPosition: 0}` el cursor se colocará en la posición 0 = |00:00
- editorOptions: `{caretPosition: 1}` el cursor se colocará en la posición 1 = 0|0:00

```javascript
{...
    editorOptions: {
        caretPosition: 1
    }
}
```

<figure>

![img-box-shadow](/img/craft/grid/setcolumns/caretPosition-example.png)
<figcaption>Celda en modo de edición con el cursor en la posición 1 de 00:00</figcaption>

</figure>
