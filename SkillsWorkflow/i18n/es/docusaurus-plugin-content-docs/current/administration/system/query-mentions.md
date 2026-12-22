---
id: queryMentions
title: "Menciones por Query"
description: "En esta página encontrarás cómo usar menciones basadas en queries."
sidebar_label: Menciones por Query
hide_table_of_contents: true
---

### Descripción {#description}

En esta página encontrarás cómo usar menciones basadas en queries.

1. En SQL playground, crea la query.

<figure>

![img-box-shadow](/img/craft/configuration/system/querymentions/query.png)
<figcaption>La query Query Mentions en SQL Playground</figcaption>

</figure>

2. Selecciona la query que has creado.

<figure>

![img-box-shadow](/img/craft/configuration/system/querymentions/query-mentions-configuration.png)
<figcaption>La query seleccionada en Mentions &gt; Query, en la pestaña System de Maintenance &gt; Configuration</figcaption>

</figure>

<h3>Ejemplo</h3>

<figure>

![img-box-shadow](/img/craft/configuration/system/querymentions/query-mentions-example.png)
<figcaption>Al escribir @joa en un comentario se listan los usuarios que devuelve la query</figcaption>

</figure>

<table className="custom-table">
    <thead> 
        <tr>
            <th>Filtros</th>
             <th>Descripción</th>
        </tr>
    </thead>
    <tbody>
     <tr className="selected">
            <td><code> @ClientId</code></td>
            <td> Id del cliente </td>
        </tr>
        <tr className="selected">
            <td><code> @CurrentUserCompanyId</code></td>
            <td> Empresa del usuario</td>
        </tr>
        <tr className="selected">
            <td><code> @CurrentUserDepartmentId</code></td>
                <td> Departamento del Usuario </td>
        </tr>
        <tr className="selected">
            <td><code>@CurrentUserDivisionId</code></td>
                <td> División del Usuario </td>
        </tr>
        <tr className="selected">
            <td><code>@CurrentUserId</code></td>
             <td> Id del Usuario </td>
        </tr>
         <tr className="selected">
            <td><code>DocumentOid</code></td>
                <td> Id del documento </td>
        </tr>
        <tr className="selected">
            <td><code>@SearchValue</code></td>
             <td> Valor de búsqueda </td>
        </tr>
        <tr className="selected">
            <td><code>@DocumentTypeName</code></td>
             <td> Nombre del tipo de documento </td>
        </tr>
    </tbody>
</table>
