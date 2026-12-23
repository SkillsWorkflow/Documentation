---
id:  ui-workspaces
title: 'Workspaces'
description: "All settings directly regarding workspaces configuration properties (advanced) All the workspaces configuration functions have context as last parameter."
sidebar_label: Workspaces
---

## info

All settings directly regarding workspaces configuration properties (advanced)

![img-box-shadow](/img/responses/workspaces_info_usage.png)
<figcaption>Properties of a Grid panel</figcaption>


## contextParameter

### Description

All the workspaces configuration functions have context as last parameter. Context is an object whose main methods are Set, Get and Subscribe; the full list is in [Workspace context](/docs/build-and-extend/workspaces/panels/workspace-context). It allows you to set a context variable in workspace and access that variable in another workspace under the same routing scope.

### Typical function

```js {3}
1 function onPointClick(e, context){ }
```

### Set

```js {3}
1 context.set('name', value);
```
<table className="custom-table">
    <thead>
        <tr>
            <th>Parameter</th>
            <th>Type</th>
            <th>Required</th>
            <th>Defaults</th>
            <th>Description</th>
        </tr>
    </thead>
    <tbody>
        <tr className="selected">
            <td><code>name</code></td>
            <td>String</td>
            <td>true</td>
            <td></td>
            <td>Name to reference the passed value</td>
        </tr>
         <tr className="selected">
            <td><code>value</code></td>
            <td>any</td>
            <td>true</td>
            <td></td>
            <td>Any type of value can be passed</td>
        </tr>
    </tbody>
</table>


### Basic Usage


![img-box-shadow](/img/responses/context_set_usage.png)
<figcaption>workspaceContext.set called in the Set Items property of a form</figcaption>

:::note

Variable ExecutorName set on workspace A
:::

### Get

```js {3}
1 context.get('name');
```
<table className="custom-table">
    <thead>
        <tr>
            <th>Parameter</th>
            <th>Type</th>
            <th>Required</th>
            <th>Defaults</th>
            <th>Description</th>
        </tr>
    </thead>
    <tbody>
        <tr className="selected">
            <td><code>name</code></td>
            <td>String</td>
            <td>true</td>
            <td></td>
            <td>Name to reference the passed value</td>
        </tr>
    </tbody>
</table>


### Basic Usage


![img-box-shadow](/img/responses/context_get_usage.png)
<figcaption>workspaceContext.get called in the Set Items property of a form</figcaption>

:::note

Get used on workspace B to access variable ExecutorName previously set on Workspace A
:::

### Subscribe

Subscribe context's variable you want to listen

```js {3}
1 context.get('name', callBack function);
```
<table className="custom-table">
    <thead>
        <tr>
            <th>Parameter</th>
            <th>Type</th>
            <th>Required</th>
            <th>Defaults</th>
            <th>Description</th>
        </tr>
    </thead>
    <tbody>
        <tr className="selected">
            <td><code>name</code></td>
            <td>String</td>
            <td>true</td>
            <td></td>
            <td>Name to reference the passed value</td>
        </tr>
    </tbody>
    <tbody>
        <tr className="selected">
            <td><code>callBack</code></td>
            <td>String</td>
            <td>true</td>
            <td></td>
            <td>A callBack function</td>
        </tr>
    </tbody>
</table>


### Basic Usage


![img-box-shadow](/img/responses/context_subscribe_usage.png)
<figcaption>workspaceContext.subscribe called in the On initialized property of a form</figcaption>

:::note

Subscribe to variable previously set on worspace A. Use the new value to make the necessary changes everytime the variable value is updated.
:::