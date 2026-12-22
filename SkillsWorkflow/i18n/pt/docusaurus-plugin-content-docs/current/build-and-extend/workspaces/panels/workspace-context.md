---
id: workspace-context
title: "Workspace Context"
description: "Use o contexto do workspace nas funções dos painéis para ler dados do componente e do workspace e definir, obter e subscrever variáveis de contexto."
sidebar_label: Workspace Context
---

Todos os workspaces têm a possibilidade de aceder ao contexto, onde é possível encontrar a informação dos componentes e do workspace e executar operações como get, set e subscribe

É possível ter acesso de duas formas:

1. Ao clicar no botão "set default value", que mostra os parâmetros por omissão das funções, entre os quais o workspaceContext

2. Se já existir uma função e o parâmetro de contexto não estiver declarado, pode ser adicionado manualmente.

WorkspaceContext é uma função que tem três propriedades principais:

- Set
- Get
- Subscribe
- Definition
- ComponentDefinition

:::note
Permite definir uma variável de contexto num workspace e aceder a essa variável noutro workspace dentro do mesmo âmbito de routing.
:::

---

### Set

Usado para definir o valor de uma variável para usar posteriormente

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
            <td><code>name</code></td>
            <td>String</td>
            <td>true</td>
            <td>Nome para referenciar o valor passado</td>
        </tr>
         <tr className="selected">
            <td><code>value</code></td>
            <td>Any</td>
            <td>true</td>
            <td>Pode ser passado qualquer tipo de valor</td>
        </tr>
    </tbody>
</table>

```js
workspaceContext.set("name", value);
```

![img-box-shadow](/img/responses/context_set_usage.png)
<figcaption>Função Set Items a chamar workspaceContext.set em onInitialized</figcaption>

:::tip
Variável updateClient definida na função onInitialized, para guardar o componente
:::

---

### Get

Usado para obter o valor guardado anteriormente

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
            <td><code>name</code></td>
            <td>String</td>
            <td>true</td>
            <td>Nome da referência passada anteriormente</td>
        </tr>
    </tbody>
</table>

```js
workspaceContext.get("name");
```

![img-box-shadow](/img/responses/context_get_usage.png)
<figcaption>Função Set Items a chamar workspaceContext.get para updateClient</figcaption>

:::tip
Obtenção do valor guardado na variável updateClient
:::

---

### Subscribe

Subscreva a variável do contexto que pretende escutar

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
            <td><code>name</code></td>
            <td>String</td>
            <td>true</td>
            <td>Nome para referenciar o valor passado</td>
        </tr>
    </tbody>
    <tbody>
        <tr className="selected">
            <td><code>callBack</code></td>
            <td>String</td>
            <td>true</td>
            <td>Uma função callBack</td>
        </tr>
    </tbody>
</table>

#

```js
 workspaceContext.get('name', callBack function(){});
```

![img-box-shadow](/img/responses/context_subscribe_usage.png)
<figcaption>Função On initialized a subscrever updateClient</figcaption>

![img-box-shadow](/img/responses/show-pop-up-confirmation.png)
<figcaption>Popup Info com o texto New Client apresentado pela subscrição</figcaption>

:::tip

- Subscreva a variável updateClient definida no início. Neste caso o valor foi usado para mostrar um popup se o cliente existir
- Use o novo valor para fazer as alterações necessárias sempre que o valor da variável for atualizado.
  :::
