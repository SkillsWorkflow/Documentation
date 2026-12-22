---
id: EditWorkspace
title: "Definition"
description: "En esta página encontrará cómo editar los workspaces."
sidebar_label: Definition
---

En esta página encontrará cómo editar los workspaces.

:::note
Para acceder a estas opciones, debe hacer clic en Edit workspace para abrir la configuración del workspace.
:::

---

## Parámetros {#parameters}

<figure>

![img-box-shadow](/img/craft/workspace/definition.png)
<figcaption>Definition en el menú de opciones del workspace</figcaption>

</figure>

<h3>Ejemplo</h3>

1. Elija la pestaña de parámetros e introduzca el nombre y el valor del parámetro.

![img-box-shadow](/img/craft/workspace/parameter.png)
<figcaption>Pestaña Parameters con el parámetro Id y su valor</figcaption>

2. Añada el parámetro creado en la consulta.

![img-box-shadow](/img/craft/workspace/usingParameter.png)
<figcaption>Pestaña Data Source con la consulta filtrada por @Id</figcaption>

---

## Traducciones {#translations}

Traduzca los términos de su workspace que no existen en el sistema por defecto.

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
            <td><code>Language</code></td>
            <td>String</td>
            <td>false</td>
            <td>Seleccione el idioma al que quiere traducir el campo.</td>
        </tr>
        <tr className="selected">
            <td><code>Term</code></td>
            <td>String</td>
            <td>false</td>
            <td>Expresión que se va a traducir.</td>
        </tr>
        <tr className="selected">
            <td><code>Translation</code></td>
            <td>String</td>
            <td>false</td>
            <td>Término traducido.</td>
        </tr>
    </tbody>
</table>

<h3>Ejemplo</h3>

<figure>

![img-box-shadow](/img/craft/workspace/Translation.png)
<figcaption>Pestaña Translations con términos traducidos a en y pt-PT</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/workspace/Translation-example.png)
<figcaption>Workspace con los nombres de las columnas mostrados en portugués</figcaption>

</figure>

---

## Acerca de {#about}

Actualice el workspace a la versión que quiera.

<table className="custom-table">
    <thead>
        <tr>
            <th>Propiedades</th>
            <th>Descripción</th>
        </tr>
    </thead>
    <tbody>
        <tr className="selected">
            <td><code>Days Ago</code></td>
            <td>Días transcurridos desde la publicación de esa versión.</td>
        </tr>
        <tr className="selected">
            <td><code>Modified By</code></td>
            <td>La última persona que modificó el workspace.</td>
        </tr>
        <tr className="selected">
            <td><code>Description</code></td>
            <td>Descripción de lo que se hizo en el workspace.</td>
        </tr>
         <tr className="selected">
            <td><code>Actions</code></td>
            <td>Botón para actualizar la versión del workspace.</td>
        </tr>
    </tbody>
</table>

#

:::note
En la sección Version hay tres colores:

- Verde: indica la versión actual del workspace,
- Amarillo: muestra una versión superior a la versión actual del workspace,
- Gris: muestra una versión inferior del workspace.
  :::

<h3>Ejemplo</h3>

<figure>

![img-box-shadow](/img/craft/workspace/About-example.png)
<figcaption>Pestaña About con la lista de versiones del workspace</figcaption>

</figure>
