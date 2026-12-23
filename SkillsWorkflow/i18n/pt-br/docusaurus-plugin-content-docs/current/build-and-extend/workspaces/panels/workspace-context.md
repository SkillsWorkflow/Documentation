---
id: workspace-context
title: "Workspace Context"
description: "Use o contexto do workspace nas funções dos painéis para ler dados do componente e do workspace e definir, obter e assinar variáveis de contexto."
sidebar_label: Workspace Context
---

Todos os workspaces têm a possibilidade de acessar o contexto, onde é possível encontrar as informações dos componentes e do workspace e executar operações como get, set e subscribe

É possível ter acesso de duas formas:

1. Ao clicar no botão "set default value", que mostra os parâmetros padrão das funções, entre eles o workspaceContext

2. Se já existir uma função e o parâmetro de contexto não estiver declarado, ele pode ser adicionado manualmente.

WorkspaceContext é um objeto com sete propriedades:

- `set` - armazena um valor em uma variável de contexto
- `get` - lê uma variável de contexto
- `subscribe` - escuta as alterações de uma variável de contexto
- `unsubscribe` - deixa de escutar uma variável de contexto
- `definition` - a definição do workspace atual
- `componentDefinition` - a definição do componente ao qual a função pertence
- `currentDocument` - o documento aberto no momento

:::note
Permite definir uma variável de contexto em um workspace e acessar essa variável em outro workspace dentro do mesmo escopo de roteamento.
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
            <td>Qualquer tipo de valor pode ser passado</td>
        </tr>
    </tbody>
</table>

```js
workspaceContext.set("name", value);
```

![img-box-shadow](/img/responses/context_set_usage.png)
<figcaption>Função Set Items chamando workspaceContext.set em onInitialized</figcaption>

:::tip
Variável updateClient definida na função onInitialized, para salvar o componente
:::

---

### Get

Usado para obter o valor salvo anteriormente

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
<figcaption>Função Set Items chamando workspaceContext.get para updateClient</figcaption>

:::tip
Obtenção do valor salvo na variável updateClient
:::

---

### Subscribe

Assine a variável do contexto que você quer escutar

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
            <td>Function</td>
            <td>true</td>
            <td>Uma função callBack</td>
        </tr>
    </tbody>
</table>

#

```js
workspaceContext.subscribe("name", function (value) {});
```

![img-box-shadow](/img/responses/context_subscribe_usage.png)
<figcaption>Função On initialized assinando updateClient</figcaption>

![img-box-shadow](/img/responses/show-pop-up-confirmation.png)
<figcaption>Popup Info com o texto New Client exibido pela assinatura</figcaption>

:::tip

- Assine a variável updateClient definida no início. Neste caso o valor foi usado para mostrar um popup se o cliente existir
- Use o novo valor para fazer as alterações necessárias sempre que o valor da variável for atualizado.
  :::
