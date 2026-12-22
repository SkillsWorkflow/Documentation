---
id: menu
title: "Menú"
description: "En esta página encontrarás cómo modificar únicamente el icono que aparece en el menú."
sidebar_label: Menú
hide_table_of_contents: true
---

### Descripción {#description}

En esta página encontrarás cómo modificar únicamente el icono que aparece en el menú.
:::note
Para activar una o más propiedades del nuevo menú, el botón Show new menu debe estar habilitado
:::

<table className="custom-table">
    <thead> 
        <tr>
            <th>Propiedades</th>
            <th>Tipo</th>
            <th>Obligatorio</th>
            <th>Descripción</th>
        </tr>
    </thead>
    <tbody>
        <tr className="selected">
            <td><code>Show new menu</code></td>
            <td>Boolean</td>
            <td>false</td>
            <td>Muestra el nuevo menú.</td> 
        </tr>
        <tr className="selected">
            <td><code>On Initialized</code></td>
            <td>Function</td>
            <td>false</td>
            <td>Una función que se utiliza para guardar la instancia del componente de UI.</td> 
        </tr>
        <tr className="selected">
            <td><code>On Item Click</code></td>
            <td>Function | String</td>
            <td>false</td>
            <td>Una función que se ejecuta cuando se hace clic o se toca un elemento de la colección.</td> 
        </tr>
        <tr className="selected">
            <td><code>On Showing</code></td>
            <td>Function</td>
            <td>false</td>
             <td>Una función que se ejecuta antes de que se muestre el menú contextual.</td> 
        </tr>
    </tbody>
</table>

##

<figure>

![img-box-shadow](/img/craft/configuration/system/properties.png)
<figcaption>Las propiedades de Left menu, en la pestaña System de Maintenance &gt; Configuration</figcaption>

</figure>

### Uso básico {#basic-usage}

```javascript
function onShowing(menus) {
  let obj = menus.find((a) => a.id == "Contracts");
  if (obj) {
    obj.icon = "fas fa-calendar-alt";
  }
  return menus;
}
```

<h3>Ejemplo</h3>

<figure>

![img-box-shadow](/img/craft/configuration/system/menu-icon-property-example.png)
<figcaption>La función On showing de Left menu</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/configuration/system/menu-icon-example.png)
<figcaption>La entrada de menú Fees con el icono de calendario</figcaption>

</figure>
