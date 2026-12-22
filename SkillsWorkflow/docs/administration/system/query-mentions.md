---
id: queryMentions
title: "Query Mentions"
description: "On this page you will find how to use mentions based on queries."
sidebar_label: Query Mentions
hide_table_of_contents: true
---

### Description

On this page you will find how to use mentions based on queries.

1. In SQL playground create the query.

<figure>

![img-box-shadow](/img/craft/configuration/system/querymentions/query.png)
<figcaption>The Query Mentions query in SQL Playground</figcaption>

</figure>

2. Select the query that you created.

<figure>

![img-box-shadow](/img/craft/configuration/system/querymentions/query-mentions-configuration.png)
<figcaption>The query selected under Mentions &gt; Query, on the System tab of Maintenance &gt; Configuration</figcaption>

</figure>

<h3>Example</h3>

<figure>

![img-box-shadow](/img/craft/configuration/system/querymentions/query-mentions-example.png)
<figcaption>Typing @joa in a comment lists the users the query returns</figcaption>

</figure>

<table className="custom-table">
    <thead> 
        <tr>
            <th>Filters</th>
             <th>Description</th>
        </tr>
    </thead>
    <tbody>
     <tr className="selected">
            <td><code> @ClientId</code></td>
            <td> Id of the client </td>
        </tr>
        <tr className="selected">
            <td><code> @CurrentUserCompanyId</code></td>
            <td> Company of the user</td>
        </tr>
        <tr className="selected">
            <td><code> @CurrentUserDepartmentId</code></td>
                <td> Department of the User </td>
        </tr>
        <tr className="selected">
            <td><code>@CurrentUserDivisionId</code></td>
                <td> Division of the User </td>
        </tr>
        <tr className="selected">
            <td><code>@CurrentUserId</code></td>
             <td> Id of the User </td>
        </tr>
         <tr className="selected">
            <td><code>DocumentOid</code></td>
                <td> Id of the document </td>
        </tr>
        <tr className="selected">
            <td><code>@SearchValue</code></td>
             <td> Search value </td>
        </tr>
        <tr className="selected">
            <td><code>@DocumentTypeName</code></td>
             <td> Name of the document type </td>
        </tr>
    </tbody>
</table>
