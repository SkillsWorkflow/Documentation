---
id: workspace-context
title: "Workspace Context"
description: "Use el contexto del workspace en funciones de panel para leer datos del componente y del workspace y definir, obtener y suscribir variables de contexto."
sidebar_label: Workspace Context
---

Todos los workspaces pueden acceder al contexto, donde es posible encontrar la información de los componentes y del workspace y realizar operaciones como get, set y subscribe

Se puede acceder de dos formas:

1. Al hacer clic en el botón "set default value", que muestra los parámetros por defecto de las funciones, entre ellos workspaceContext

2. Si ya existe una función y el parámetro de contexto no está declarado, se puede añadir manualmente.

WorkspaceContext es un objeto con siete propiedades:

- `set` - guarda un valor en una variable de contexto
- `get` - lee una variable de contexto
- `subscribe` - escucha los cambios de una variable de contexto
- `unsubscribe` - deja de escuchar una variable de contexto
- `definition` - la definición del workspace actual
- `componentDefinition` - la definición del componente al que pertenece la función
- `currentDocument` - el documento abierto en ese momento

:::note
Permite definir una variable de contexto en un workspace y acceder a esa variable en otro workspace dentro del mismo ámbito de enrutamiento.
:::

---

### Set

Se usa para definir el valor de una variable y usarlo posteriormente

<table className="custom-table">
    <thead>
        <tr>
            <th>Parámetro</th>
            <th>Tipo</th>
            <th>Obligatorio</th>
            <th>Descripción</th>
        </tr>
    </thead>
    <tbody>
        <tr className="selected">
            <td><code>name</code></td>
            <td>String</td>
            <td>true</td>
            <td>Nombre para referenciar el valor pasado</td>
        </tr>
         <tr className="selected">
            <td><code>value</code></td>
            <td>Any</td>
            <td>true</td>
            <td>Se puede pasar cualquier tipo de valor</td>
        </tr>
    </tbody>
</table>

```js
workspaceContext.set("name", value);
```

![img-box-shadow](/img/responses/context_set_usage.png)
<figcaption>Función Set Items que llama a workspaceContext.set en onInitialized</figcaption>

:::tip
Variable updateClient definida en la función onInitialized, para guardar el componente
:::

---

### Get

Se usa para obtener el valor guardado anteriormente

<table className="custom-table">
    <thead>
        <tr>
            <th>Parámetro</th>
            <th>Tipo</th>
            <th>Obligatorio</th>
            <th>Descripción</th>
        </tr>
    </thead>
    <tbody>
        <tr className="selected">
            <td><code>name</code></td>
            <td>String</td>
            <td>true</td>
            <td>Nombre de la referencia pasada anteriormente</td>
        </tr>
    </tbody>
</table>

```js
workspaceContext.get("name");
```

![img-box-shadow](/img/responses/context_get_usage.png)
<figcaption>Función Set Items que llama a workspaceContext.get para updateClient</figcaption>

:::tip
Obtención del valor guardado en la variable updateClient
:::

---

### Subscribe

Suscriba la variable del contexto que quiere escuchar

<table className="custom-table">
    <thead>
        <tr>
            <th>Parámetro</th>
            <th>Tipo</th>
            <th>Obligatorio</th>
            <th>Descripción</th>
        </tr>
    </thead>
    <tbody>
        <tr className="selected">
            <td><code>name</code></td>
            <td>String</td>
            <td>true</td>
            <td>Nombre para referenciar el valor pasado</td>
        </tr>
    </tbody>
    <tbody>
        <tr className="selected">
            <td><code>callBack</code></td>
            <td>Function</td>
            <td>true</td>
            <td>Una función callBack</td>
        </tr>
    </tbody>
</table>

#

```js
workspaceContext.subscribe("name", function (value) {});
```

![img-box-shadow](/img/responses/context_subscribe_usage.png)
<figcaption>Función On initialized que se suscribe a updateClient</figcaption>

![img-box-shadow](/img/responses/show-pop-up-confirmation.png)
<figcaption>Ventana emergente Info con el texto New Client mostrada por la suscripción</figcaption>

:::tip

- Suscriba la variable updateClient definida al principio. En este caso el valor se usó para mostrar una ventana emergente si el cliente existe
- Use el nuevo valor para hacer los cambios necesarios cada vez que se actualice el valor de la variable.
  :::
