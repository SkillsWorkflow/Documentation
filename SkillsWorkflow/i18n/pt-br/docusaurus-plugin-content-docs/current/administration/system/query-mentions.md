---
id: queryMentions
title: "Query Mentions"
description: "Nesta página você encontra como usar menções baseadas em queries."
sidebar_label: Query Mentions
hide_table_of_contents: true
---

### Descrição {#description}

Nesta página você encontra como usar menções baseadas em queries.

1. No SQL playground, crie a query.

<figure>

![img-box-shadow](/img/craft/configuration/system/querymentions/query.png)
<figcaption>A query de Query Mentions no SQL Playground</figcaption>

</figure>

2. Selecione a query que você criou.

<figure>

![img-box-shadow](/img/craft/configuration/system/querymentions/query-mentions-configuration.png)
<figcaption>A query selecionada em Mentions &gt; Query, na aba System de Maintenance &gt; Configuration</figcaption>

</figure>

<h3>Exemplo</h3>

<figure>

![img-box-shadow](/img/craft/configuration/system/querymentions/query-mentions-example.png)
<figcaption>Digitar @joa em um comentário lista os usuários que a query retorna</figcaption>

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
            <td> Empresa do usuário</td>
        </tr>
        <tr className="selected">
            <td><code> @CurrentUserDepartmentId</code></td>
                <td> Departamento do Usuário </td>
        </tr>
        <tr className="selected">
            <td><code>@CurrentUserDivisionId</code></td>
                <td> Divisão do Usuário </td>
        </tr>
        <tr className="selected">
            <td><code>@CurrentUserId</code></td>
             <td> Id do Usuário </td>
        </tr>
         <tr className="selected">
            <td><code>DocumentOid</code></td>
                <td> Id do documento </td>
        </tr>
        <tr className="selected">
            <td><code>@SearchValue</code></td>
             <td> Valor de busca </td>
        </tr>
        <tr className="selected">
            <td><code>@DocumentTypeName</code></td>
             <td> Nome do tipo de documento </td>
        </tr>
    </tbody>
</table>
