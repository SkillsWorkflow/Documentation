---
id: query

title: Query
description: "On this page you will find how to create an action of the type Team based in Data Source."
sidebar_label: Query
hide_table_of_contents: true
---

### Description

On this page you will find how to create an action of the type Team based in Data Source.

Specifies which Users to show in each Team.

<p>Includes Department and Typology.</p>
<p>Placed as Data Source in the Team.</p>

<h3>Basic Usage</h3>

#### Available filters

<table className="custom-table">
    <thead> 
        <tr>
            <th>Parameter</th>
            <th>Type</th>
            <th>Required</th>
            <th>Description</th>
        </tr>
    </thead>
    <tbody>
    <tr className="selected">
            <td><code>@AssignmentTypeld</code></td>
             <td>Uniqueidentifier</td>
            <td>false</td>
            <td> Id of the assignment type </td>
        </tr>
         <tr className="selected">
            <td><code>@DocumentOid</code></td>
             <td>Uniqueidentifier</td>
            <td>false</td>
            <td> Id of the document </td>
        </tr>
        <tr className="selected">
            <td><code>@DocumentTypeName</code></td>
             <td>String</td>
            <td>false</td>
            <td>Name of the document type </td>
        </tr>
         <tr className="selected">
            <td><code>@SearchValue</code></td>
             <td>string</td>
            <td>false</td>
             <td>Search value </td>
        </tr>
    </tbody>
</table>

#### Required fields for Query

- UserId
- UserName
- Name
- UserHasImage
- TypologyName
- DepartmentName

```sql
select u.Oid as UserId,
           u.Name as UserName,
           u.[Name] as [Name],
           u.HasImage as UserHasImage,
           uty.Name as TypologyName,
           dep.Name as DepartmentName
from   [User] u
                left join UserTypology uty on u.Typology = uty.[Oid]
                left join Department dep on u.Department = dep.[Oid]
where  u.[Name] like concat('%', @SearchValue, '%') or @SearchValue = ''
order by u.[Name]

```

<figure>

![img-box-shadow](/img/craft/configuration/action/documentAssignmentType_example.png)
<figcaption>The Query field of the Requester team in Document Teams</figcaption>

</figure>
