---
id: endpoint
title: Endpoint
description: "Use an Endpoint as the data source of a workspace panel: a function that calls the API with SW.executeAPI and maps the result."
sidebar_label: Endpoint
---

On this page you will find how to create a workspace using an Endpoint as DataSource

<h3>Basic Usage</h3>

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

<h3>Example</h3>

<figure>

![img-box-shadow](/img/craft/panels/datasource/endpoint-datasource.png)
<figcaption>Panel Data Source tab with Type set to Endpoint and the returnEndpoint function</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/panels/datasource/endpoint-datasource-example.png)
<figcaption>Brief form with the Client field filled in</figcaption>

</figure>
