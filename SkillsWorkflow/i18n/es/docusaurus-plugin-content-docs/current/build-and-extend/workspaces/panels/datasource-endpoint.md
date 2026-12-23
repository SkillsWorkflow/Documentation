---
id: endpoint
title: Endpoint
description: "Use un Endpoint como origen de datos de un panel de workspace: una función que llama a la API con SW.executeAPI y mapea el resultado."
sidebar_label: Endpoint
---

En esta página encontrará cómo crear un workspace usando un Endpoint como DataSource

<h3>Uso básico</h3>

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

<h3>Ejemplo</h3>

<figure>

![img-box-shadow](/img/craft/panels/datasource/endpoint-datasource.png)
<figcaption>Pestaña Data Source del panel con Type definido como Endpoint y la función returnEndpoint</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/panels/datasource/endpoint-datasource-example.png)
<figcaption>Formulario Brief con el campo Client rellenado</figcaption>

</figure>
