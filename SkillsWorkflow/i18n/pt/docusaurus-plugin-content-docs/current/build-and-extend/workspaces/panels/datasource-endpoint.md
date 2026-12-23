---
id: endpoint
title: Endpoint
description: "Use um Endpoint como fonte de dados de um painel de workspace: uma função que chama a API com SW.executeAPI e mapeia o resultado."
sidebar_label: Endpoint
---

Nesta página encontra como criar um workspace usando um Endpoint como DataSource

<h3>Utilização básica</h3>

```js
function returnEndpoint(mapper) {
  var clientId = SW.Application.Workspace.context().currentDocument.Oid;
  return SW.executeAPI(
    "GET",
    "v3/commercial-clients/" + clientId + "/requests/new"
  ).then((result) => {
    return mapper(result.Request);
  });
}
```

<h3>Exemplo</h3>

<figure>

![img-box-shadow](/img/craft/panels/datasource/endpoint-datasource.png)
<figcaption>Separador Data Source do painel com Type definido como Endpoint e a função returnEndpoint</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/panels/datasource/endpoint-datasource-example.png)
<figcaption>Formulário Brief com o campo Client preenchido</figcaption>

</figure>
