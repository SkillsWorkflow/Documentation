---
id: query

title: Query
description: "En esta página encontrarás cómo crear una acción de tipo Team basada en un Data Source."
sidebar_label: Query
hide_table_of_contents: true
---

### Descripción {#description}

En esta página encontrarás cómo crear una acción de tipo Team basada en un Data Source.

Especifica qué Usuarios se muestran en cada Equipo.

<p>Incluye Departamento y Tipología.</p>
<p>Se coloca como Data Source en el Equipo.</p>

<h3>Uso básico</h3>

#### Filtros disponibles {#available-filters}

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
            <td><code>@AssignmentTypeld</code></td>
             <td>Uniqueidentifier</td>
            <td>false</td>
            <td> Id del tipo de asignación </td>
        </tr>
         <tr className="selected">
            <td><code>@DocumentOid</code></td>
             <td>Uniqueidentifier</td>
            <td>false</td>
            <td> Id del documento </td>
        </tr>
        <tr className="selected">
            <td><code>@DocumentTypeName</code></td>
             <td>String</td>
            <td>false</td>
            <td>Nombre del tipo de documento </td>
        </tr>
         <tr className="selected">
            <td><code>@SearchValue</code></td>
             <td>string</td>
            <td>false</td>
             <td>Valor de búsqueda </td>
        </tr>
    </tbody>
</table>

#### Campos obligatorios para la Query {#required-fields-for-query}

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
<figcaption>El campo Query del equipo Requester en Document Teams</figcaption>

</figure>
