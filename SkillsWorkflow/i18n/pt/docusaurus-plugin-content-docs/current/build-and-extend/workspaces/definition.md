---
id: EditWorkspace
title: "Definition"
description: "Nesta página encontra como editar os workspaces."
sidebar_label: Definition
---

Nesta página encontra como editar os workspaces.

:::note
Para ter acesso a estas opções, tem de clicar em Edit workspace para abrir a configuração do workspace.
:::

---

## Parâmetros {#parameters}

<figure>

![img-box-shadow](/img/craft/workspace/definition.png)
<figcaption>Definition no menu de opções do workspace</figcaption>

</figure>

<h3>Exemplo</h3>

1. Escolha o separador de parâmetros e insira o nome e o valor do parâmetro.

![img-box-shadow](/img/craft/workspace/parameter.png)
<figcaption>Separador Parameters com o parâmetro Id e o respetivo valor</figcaption>

2. Adicione o parâmetro criado na query.

![img-box-shadow](/img/craft/workspace/usingParameter.png)
<figcaption>Separador Data Source com a query filtrada por @Id</figcaption>

---

## Traduções {#translations}

Traduza os termos do seu workspace que não existem no sistema por omissão.

<table className="custom-table">
    <thead>
        <tr>
            <th>Propriedades</th>
            <th>Tipo</th>
            <th>Obrigatório</th>
            <th>Descrição</th>
        </tr>
    </thead>
    <tbody>
        <tr className="selected">
            <td><code>Language</code></td>
            <td>String</td>
            <td>false</td>
            <td>Selecione o idioma para o qual pretende traduzir o campo.</td>
        </tr>
        <tr className="selected">
            <td><code>Term</code></td>
            <td>String</td>
            <td>false</td>
            <td>Expressão a traduzir.</td>
        </tr>
        <tr className="selected">
            <td><code>Translation</code></td>
            <td>String</td>
            <td>false</td>
            <td>Termo traduzido.</td>
        </tr>
    </tbody>
</table>

<h3>Exemplo</h3>

<figure>

![img-box-shadow](/img/craft/workspace/Translation.png)
<figcaption>Separador Translations com termos traduzidos para en e pt-PT</figcaption>

</figure>

<figure>

![img-box-shadow](/img/craft/workspace/Translation-example.png)
<figcaption>Workspace com os nomes das colunas apresentados em português</figcaption>

</figure>

---

## Acerca de {#about}

Atualize o workspace para a versão que pretender.

<table className="custom-table">
    <thead>
        <tr>
            <th>Propriedades</th>
            <th>Descrição</th>
        </tr>
    </thead>
    <tbody>
        <tr className="selected">
            <td><code>Days Ago</code></td>
            <td>Dias decorridos desde a publicação dessa versão.</td>
        </tr>
        <tr className="selected">
            <td><code>Modified By</code></td>
            <td>A última pessoa que modificou o workspace.</td>
        </tr>
        <tr className="selected">
            <td><code>Description</code></td>
            <td>Descrição do que foi feito no workspace.</td>
        </tr>
         <tr className="selected">
            <td><code>Actions</code></td>
            <td>Botão para atualizar a versão do workspace.</td>
        </tr>
    </tbody>
</table>

#

:::note
Na secção Version existem três cores:

- Verde: indica a versão atual do workspace,
- Amarelo: mostra uma versão superior à versão atual do workspace,
- Cinzento: mostra uma versão inferior do workspace.
  :::

<h3>Exemplo</h3>

<figure>

![img-box-shadow](/img/craft/workspace/About-example.png)
<figcaption>Separador About com a lista de versões do workspace</figcaption>

</figure>
