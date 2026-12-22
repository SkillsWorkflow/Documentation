---
id: store
title: Store
description: "En esta página encontrará cómo crear un workspace usando el Store como DataSource."
sidebar_label: Store
---

En esta página encontrará cómo crear un workspace usando el Store como DataSource.

<h3>Uso básico</h3>

<table className="custom-table">
    <thead>
        <tr>
            <th>Parámetros</th>
            <th>Descripción</th>
        </tr>
    </thead>
    <tbody>
        <tr className="selected">
            <td><code>query</code></td>
            <td>Datos de la consulta</td>
        </tr>
         <tr className="selected">
            <td><code>componentDefinitionId</code></td>
            <td>Id del componente</td>
        </tr>
         <tr className="selected">
            <td><code>customOperators</code></td>
            <td>Use este parámetro para seleccionar el origen de datos</td>
        </tr>
         <tr className="selected">
            <td><code>WorkspaceContext</code></td>
            <td>Use este parámetro para acceder al contexto del workspace</td>
        </tr>
    </tbody>
</table>

##

```js
(
  query,
  creators,
  operators,
  componentDefinitionId,
  customOperators,
  workspaceContext
) =>
  creators.of(query).pipe(
    customOperators.selectDataSource("expense"),
    operators.map((queryData) => {
      const data = queryData.Data;
      return { Data: [...data], Filters: query.Filters };
    })
  );
```

<h3>Ejemplo</h3>

<figure>

![img-box-shadow](/img/craft/panels/datasource/query-store.png)
<figcaption>Pestaña Data Source del workspace con la consulta expense</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/panels/datasource/store-function-example.png)
<figcaption>Pestaña Data Source del panel con Type definido como Store, seleccionando el origen de datos expense</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/panels/datasource/grid-store-example.png)
<figcaption>Cuadrícula cargada desde el Store, agrupada por Stage</figcaption>

</figure>
