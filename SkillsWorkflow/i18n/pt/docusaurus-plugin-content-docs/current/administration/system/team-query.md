---
id: query

title: Query
description: "Nesta página encontra a forma de criar uma ação do tipo Team baseada em Data Source."
sidebar_label: Query
hide_table_of_contents: true
---

### Descrição {#description}

Nesta página encontra a forma de criar uma ação do tipo Team baseada em Data Source.

Especifica quais os Utilizadores a mostrar em cada Team.

<p>Inclui Departamento e Tipologia.</p>
<p>Colocada como Data Source na Team.</p>

<h3>Utilização Básica</h3>

#### Filtros disponíveis

<table className="custom-table">
    <thead> 
        <tr>
            <th>Parâmetro</th>
            <th>Tipo</th>
            <th>Obrigatório</th>
            <th>Descrição</th>
        </tr>
    </thead>
    <tbody>
    <tr className="selected">
            <td><code>@AssignmentTypeld</code></td>
             <td>Uniqueidentifier</td>
            <td>false</td>
            <td> Id do tipo de atribuição </td>
        </tr>
         <tr className="selected">
            <td><code>@DocumentOid</code></td>
             <td>Uniqueidentifier</td>
            <td>false</td>
            <td> Id do documento </td>
        </tr>
        <tr className="selected">
            <td><code>@DocumentTypeName</code></td>
             <td>String</td>
            <td>false</td>
            <td>Nome do tipo de documento </td>
        </tr>
         <tr className="selected">
            <td><code>@SearchValue</code></td>
             <td>string</td>
            <td>false</td>
             <td>Valor de pesquisa </td>
        </tr>
    </tbody>
</table>

#### Campos obrigatórios para a Query

- UserId
- UserName
- Name
- UserHasImage
- TypologyName
- DepartmentName

```sql
select u.Oid as UserId,
           u.Name as Username,
           u.[Name] as [Name],
           u.HasImage as UserhasImage,
           uty.Name as TypologyName,
           dep.Name as DepartmentName
from   [User] u
                left join UserTypology uty on u.Typology = uty. [0id]
                left join Department dep on .Department = dep. [Oid]
where  u.[Name] like concat('%', @SearchValue, '%') or @SearchValue = ''
order bY u.[Name]

```

<figure>

![img-box-shadow](/img/craft/configuration/action/documentAssignmentType_example.png)
<figcaption>O campo Query da equipa Requester em Document Teams</figcaption>

</figure>
