---
id: workspace-context
title: "Workspace Context"
description: "Use the workspace context in panel functions to read component and workspace info and to set, get and subscribe to context variables."
sidebar_label: Workspace Context
---

All of the workspaces have the possibility to access the context, where it is possible to find the info of the components, the workspace and perform operations like get, set and subscribe

Can have access in two ways:

1. Clicking on the button "set default value", and shows the default parameters of the functions, that includes the workspaceContext

2. If a function already exists and the context parameter isn't declared, it could be added manually.

WorkspaceContext is an object with seven properties:

- `set` - stores a value in a context variable
- `get` - reads a context variable
- `subscribe` - listens for changes to a context variable
- `unsubscribe` - stops listening to a context variable
- `definition` - the definition of the current workspace
- `componentDefinition` - the definition of the component the function belongs to
- `currentDocument` - the document currently open

:::note
It allows you to set a context variable in a workspace and access that variable in another workspace under the same routing scope.
:::

---

### Set

Used to set the the value in a variable to use posteriorly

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
            <td><code>name</code></td>
            <td>String</td>
            <td>true</td>
            <td>Name to reference the valued passed</td>
        </tr>
         <tr className="selected">
            <td><code>value</code></td>
            <td>Any</td>
            <td>true</td>
            <td>Any type of value can be passed</td>
        </tr>
    </tbody>
</table>

```js
workspaceContext.set("name", value);
```

![img-box-shadow](/img/responses/context_set_usage.png)
<figcaption>Set Items function calling workspaceContext.set in onInitialized</figcaption>

:::tip
Variable updateClient set at function onInitialized, to save the component
:::

---

### Get

Used to get the value saved previously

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
            <td><code>name</code></td>
            <td>String</td>
            <td>true</td>
            <td>Name of the reference passed previously</td>
        </tr>
    </tbody>
</table>

```js
workspaceContext.get("name");
```

![img-box-shadow](/img/responses/context_get_usage.png)
<figcaption>Set Items function calling workspaceContext.get for updateClient</figcaption>

:::tip
Getting the value saved at variable updateClient
:::

---

### Subscribe

Subscribe the context's variable you want to listen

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
            <td><code>name</code></td>
            <td>String</td>
            <td>true</td>
            <td>Name to reference the passed value</td>
        </tr>
    </tbody>
    <tbody>
        <tr className="selected">
            <td><code>callBack</code></td>
            <td>Function</td>
            <td>true</td>
            <td>A callBack function</td>
        </tr>
    </tbody>
</table>

#

```js
workspaceContext.subscribe("name", function (value) {});
```

![img-box-shadow](/img/responses/context_subscribe_usage.png)
<figcaption>On initialized function subscribing to updateClient</figcaption>

![img-box-shadow](/img/responses/show-pop-up-confirmation.png)
<figcaption>Info pop-up with the text New Client shown by the subscription</figcaption>

:::tip

- Subscribe the variable updateClient defined at the beggining. In this case the value was used to show a pop-up if the client exists
- Use the new value to make the necessary changes everytime the variable value is updated.
  :::
