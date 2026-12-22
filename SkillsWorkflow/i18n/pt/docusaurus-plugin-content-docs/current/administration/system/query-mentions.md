---
id: queryMentions
title: "Query Mentions"
description: "Nesta página encontra a forma de utilizar menções baseadas em queries."
sidebar_label: Query Mentions
hide_table_of_contents: true
---

### Descrição {#description}

Nesta página encontra a forma de utilizar menções baseadas em queries.

1. No SQL playground, crie a query.

<figure>

![img-box-shadow](/img/craft/configuration/system/querymentions/query.png)
<figcaption>A query Query Mentions no SQL Playground</figcaption>

</figure>

2. Selecione a query que criou.

<figure>

![img-box-shadow](/img/craft/configuration/system/querymentions/query-mentions-configuration.png)
<figcaption>A query selecionada em Mentions &gt; Query, no separador System de Maintenance &gt; Configuration</figcaption>

</figure>

<h3>Exemplo</h3>

<figure>

![img-box-shadow](/img/craft/configuration/system/querymentions/query-mentions-example.png)
<figcaption>Ao escrever @joa num comentário, são listados os utilizadores que a query devolve</figcaption>

</figure>

<table className="custom-table">
    <thead> 
        <tr>
            <th>Filtros</th>
             <th>Descrição</th>
        </tr>
    </thead>
    <tbody>
     <tr className="selected">
            <td><code> @ClientId</code></td>
            <td> Id do cliente </td>
        </tr>
        <tr className="selected">
            <td><code> @CurrentUserCompanyId</code></td>
            <td> Empresa do utilizador</td>
        </tr>
        <tr className="selected">
            <td><code> @CurrentUserDepartmentId</code></td>
                <td> Departamento do Utilizador </td>
        </tr>
        <tr className="selected">
            <td><code>@CurrentUserDivisionId</code></td>
                <td> Divisão do Utilizador </td>
        </tr>
        <tr className="selected">
            <td><code>@CurrentUserId</code></td>
             <td> Id do Utilizador </td>
        </tr>
         <tr className="selected">
            <td><code>DocumentOid</code></td>
                <td> Id do documento </td>
        </tr>
        <tr className="selected">
            <td><code>@SearchValue</code></td>
             <td> Valor de pesquisa </td>
        </tr>
        <tr className="selected">
            <td><code>@DocumentTypeName</code></td>
             <td> Nome do tipo de documento </td>
        </tr>
    </tbody>
</table>
