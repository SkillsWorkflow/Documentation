---
id: store
title: Store
description: "Nesta página você encontra como criar um workspace usando a Store como DataSource."
sidebar_label: Store
---

Nesta página você encontra como criar um workspace usando a Store como DataSource.

<h3>Uso básico</h3>

<table className="custom-table">
    <thead>
        <tr>
            <th>Parâmetros</th>
            <th>Descrição</th>
        </tr>
    </thead>
    <tbody>
        <tr className="selected">
            <td><code>query</code></td>
            <td>Dados da consulta</td>
        </tr>
         <tr className="selected">
            <td><code>componentDefinitionId</code></td>
            <td>Id do componente</td>
        </tr>
         <tr className="selected">
            <td><code>customOperators</code></td>
            <td>Use este parâmetro para selecionar a fonte de dados</td>
        </tr>
         <tr className="selected">
            <td><code>WorkspaceContext</code></td>
            <td>Use este parâmetro para ter acesso ao contexto do workspace</td>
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

<h3>Exemplo</h3>

<figure>

![img-box-shadow](/img/craft/panels/datasource/query-store.png)
<figcaption>Aba Data Source do workspace com a consulta expense</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/panels/datasource/store-function-example.png)
<figcaption>Aba Data Source do painel com Type definido como Store, selecionando a fonte de dados expense</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/panels/datasource/grid-store-example.png)
<figcaption>Grade carregada a partir da Store, agrupada por Stage</figcaption>

</figure>
