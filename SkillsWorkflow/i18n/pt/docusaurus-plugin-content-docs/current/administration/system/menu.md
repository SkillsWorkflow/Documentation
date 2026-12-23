---
id: menu
title: "Menu"
description: "Nesta página encontra a forma de alterar apenas o ícone que aparece no menu."
sidebar_label: Menu
hide_table_of_contents: true
---

### Descrição {#description}

Nesta página encontra a forma de alterar apenas o ícone que aparece no menu.
:::note
Para ativar uma ou mais propriedades do novo menu, o botão Show new menu deve estar ativado
:::

<table className="custom-table">
    <thead> 
        <tr>
            <th>Propriedades</th>
            <th>Tipo</th>
            <th>Obrigatório</th>
            <th>Descrição</th>
        </tr>
    </thead>
    <tbody>
        <tr className="selected">
            <td><code>Show new menu</code></td>
            <td>Boolean</td>
            <td>false</td>
            <td>Apresenta o novo menu.</td> 
        </tr>
        <tr className="selected">
            <td><code>On Initialized</code></td>
            <td>Function</td>
            <td>false</td>
            <td>Uma função usada para guardar a instância do componente de UI.</td> 
        </tr>
        <tr className="selected">
            <td><code>On Item Click</code></td>
            <td>Function | String</td>
            <td>false</td>
            <td>Uma função que é executada quando se clica ou toca num item da coleção.</td> 
        </tr>
        <tr className="selected">
            <td><code>On Showing</code></td>
            <td>Function</td>
            <td>false</td>
             <td>Uma função que é executada antes de o menu de contexto ser apresentado.</td> 
        </tr>
    </tbody>
</table>

##

<figure>

![img-box-shadow](/img/craft/configuration/system/properties.png)
<figcaption>As propriedades do Left menu, no separador System de Maintenance &gt; Configuration</figcaption>

</figure>

### Utilização Básica {#basic-usage}

```javascript
function onShowing(menus) {
  let obj = menus.find((a) => a.id == "Contracts");
  if (obj) {
    obj.icon = "fas fa-calendar-alt";
  }
  return menus;
}
```

<h3>Exemplo</h3>

<figure>

![img-box-shadow](/img/craft/configuration/system/menu-icon-property-example.png)
<figcaption>A função On showing do Left menu</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/configuration/system/menu-icon-example.png)
<figcaption>A entrada de menu Fees com o ícone de calendário</figcaption>

</figure>
