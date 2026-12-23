---
id: create-estimate
title: Criar um orçamento
description: "Os orçamentos podem estar vinculados a Fees ou ser criados diretamente em uma Empresa, em Leads ou em uma Atividade."
sidebar_label: Criar um orçamento
sidebar_position: 6
unlisted: true
---

Os orçamentos podem estar vinculados a Fees ou ser criados diretamente em uma Empresa, em Leads ou em uma Atividade.

Caso deseje criar um orçamento associado a um Fee específico, consulte nossa lição 3 na seção de contratos.

Para gerar um orçamento em uma Empresa ou Atividade, você deve navegar até o documento no qual deseja gerar o orçamento, pressionar a opção + e escolher "orçamento"

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-1.png)

<figcaption>Menu + de um projeto, com as opções Job e Estimate</figcaption>
</figure>

Preencha os seguintes campos:

- **Departamento** - O sistema sugerirá o departamento do usuário por padrão, mas você pode selecionar outros departamentos planejáveis e configurar diferentes fluxos de trabalho, se necessário.
- **Tipo de Orçamento** - Você pode ter vários tipos de orçamento, que permitem diferentes configurações, como fluxos de trabalho, relatórios de saída, etc.
- Clique na marca de seleção para enviar o post. O sistema mostrará uma mensagem pop-up com a confirmação de que o orçamento foi criado com sucesso.

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-2.png)

<figcaption>Pop-up de criação do orçamento com os campos de título, departamento, tipo, data de início e data de fim</figcaption>
</figure>

Na guia Informações, você pode preencher os seguintes campos:

- **Condições de Pagamento** - Pode ser herdada do Cliente ou escolhida manualmente.
- **Moeda** - Pode ser herdada da moeda padrão definida na Empresa ou escolhida manualmente.
- **Rate Card** e **Rate Card Column** - Pode ser herdada do Cliente ou escolhida manualmente.
- **Overheads** e **Margens** - Definidos manualmente para cada Orçamento (opcional).

## Criar Cotações

Para começar a criar os detalhes do seu Orçamento, navegue até a guia Cotações, onde você encontrará 4 seções diferentes:

- **Entregáveis** - são os serviços vendidos ao cliente (cada linha pode representar entregáveis reais, ou seja, projetos/jobs; um fee mensal, ou qualquer outra estrutura que você queira usar para detalhar o seu Orçamento).
- **Custos de Terceiros** - este é o primeiro componente do orçamento. Dizem respeito a fornecedores externos.
- **Despesas** - este é o segundo componente do orçamento. Transporte, refeições e hotel são apenas alguns exemplos de despesas que podem ser orçadas aqui.
- **Recursos** - este é o componente final do orçamento. Representa os recursos internos/horas-homem que estão sendo considerados.

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-3.png)

<figcaption>Guia de cotações com as seções de entregáveis, terceiros, despesas e recursos</figcaption>
</figure>

Para criar novas Cotações você deve:

1. Pressionar "+" para criar um entregável a orçar.
2. Cada entregável pode representar um mês no fee de retenção; um serviço, etc.

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-4.png)

<figcaption>Nova linha de entregável com a lista de serviços aberta</figcaption>
</figure>

3. Para cada Entregável você deve incluir:

- **Descrição** - Preencha um nome que descreva o que você está vendendo para o Cliente.
- **Serviço** - Escolha o tipo de serviço que você está cotando.
- **Imposto**- Pode vir diretamente do Cliente ou ser inserido manualmente.

### Cotar Terceiros

Para começar a cotar os Terceiros, clique na palavra Terceiros e a seção se abrirá.

1. Selecione no menu suspenso o entregável para o qual deseja cotar.
2. Pressione "+" para adicionar Detalhes do Orçamento.
3. A descrição e o serviço serão herdados da linha do entregável.
4. Selecione o fornecedor (custos externos) e as condições de pagamento do fornecedor.
5. Custo unitário e quantidade (#).
6. Preencha a % de Fee, ou o valor, para obter o seu valor de venda.
7. Clique no ícone Salvar.
8. Repita o processo se precisar adicionar vários custos externos.

:::note
Observe que você pode ter vários custos externos em uma linha de cliente. Dependerá de como você deseja mostrar os detalhes do orçamento aos clientes.
:::

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-5.png)

<figcaption>Seção de terceiros com uma linha cotada no entregável selecionado</figcaption>
</figure>

### Cotar Despesas

Para começar a cotar despesas, clique na palavra "Despesa" e a seção se abrirá.

1. Selecione no menu suspenso o entregável para o qual deseja cotar.
2. Pressione "+" para adicionar Detalhes do Orçamento.
3. Selecione o tipo de despesa que você precisa cotar (por exemplo, Refeições, Hotel).
4. Preencha o custo unitário e a quantidade #.
5. Clique no ícone Salvar.
6. Repita o processo se precisar adicionar várias despesas.

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-6.png)

<figcaption>Seção de despesas com uma linha de despesa no entregável selecionado</figcaption>
</figure>

### Cotar Recursos

Para começar a cotar os recursos, clique na palavra "Recursos" e a seção se abrirá.

1. Selecione no menu suspenso o entregável para o qual deseja cotar.
2. Pressione "+" para adicionar Detalhes do Orçamento, ou adicione várias Tipologias de uma só vez clicando no botão do ícone Tipologias.
3. Você pode definir o escopo com base em tipologias (ou seja, cargos) e/ou em Usuários específicos.

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-7.png)

<figcaption>Seção de recursos com o botão Typologies</figcaption>
</figure>

Para cada Tipologia você terá que preencher os seguintes campos obrigatórios:

- **Table Rate** - Herdada automaticamente da Table Rate escolhida antes na guia Informações.
- **Custo Unitário** - Automaticamente igual à table rate, mas pode ser alterado manualmente. Usado apenas se você quiser usar uma tarifa diferente daquela do Rate Card escolhido (table rate).
- **Horas** - Número de horas vendidas ao Cliente.
- **Custo Total** - Horas x Custo Unitário.
- **Receita Unitária** - Custo Unitário + Margem.
- **Venda Total** - Custo Total + Margem ou Receita Unitária x Horas.

* A Margem é aquela definida na guia Informações do Orçamento.

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-8.png)

<figcaption>Seção de recursos com as tipologias cotadas agrupadas por entregável</figcaption>
</figure>

Conforme você preenche os valores, o total por Entregável na seção Entregáveis, na parte superior, será atualizado automaticamente.

Observe que cada coluna individual do Orçamento é controlada por funções de acesso.

Observe que você pode ter vários custos externos, despesas e recursos em uma linha de cliente. Dependerá de como você deseja mostrar os detalhes do orçamento aos clientes

## Artigos relacionados

- [Criar um Orçamento](/docs/product/commercial/estimates/create-estimate)
- [Criar um Lead](/docs/product/commercial/crm/create-lead)
