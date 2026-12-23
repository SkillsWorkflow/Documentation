---
id: create-estimate
title: Criar um orçamento
description: "Os orçamentos podem estar ligados a Fees ou ser criados diretamente numa Empresa, em Leads ou numa Atividade."
sidebar_label: Criar um orçamento
sidebar_position: 6
unlisted: true
---

Os orçamentos podem estar ligados a Fees ou ser criados diretamente numa Empresa, em Leads ou numa Atividade.

Se pretender criar um orçamento associado a um Fee específico, consulte a nossa lição 3 na secção de contratos.

Para gerar um orçamento numa Empresa ou Atividade, deverá navegar para o documento no qual pretende gerar o orçamento, pressionar a opção + e escolher "orçamento"

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-1.png)

<figcaption>Menu + de um projeto, com as opções Job e Estimate</figcaption>
</figure>

Preencha os seguintes campos:

- **Departamento** - O sistema sugere por defeito o departamento do utilizador, mas pode selecionar outros departamentos planeáveis e configurar workflows diferentes, se necessário.
- **Tipo de Orçamento** - Pode ter vários tipos de orçamento, que permitem configurações diferentes, como workflows, relatórios de saída, etc.
- Clique no visto para submeter o post. O sistema mostra uma mensagem pop-up com a confirmação de que o orçamento foi criado com sucesso.

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-2.png)

<figcaption>Pop-up de criação do orçamento com os campos de título, departamento, tipo, data de início e data de fim</figcaption>
</figure>

Na guia Informações, pode preencher os seguintes campos:

- **Condições de Pagamento** - Pode ser herdada do Cliente ou escolhida manualmente.
- **Moeda** - Pode ser herdada da moeda por defeito definida na Empresa ou escolhida manualmente.
- **Rate Card** e **Rate Card Column** - Pode ser herdada do Cliente ou escolhida manualmente.
- **Overheads** e **Margens** - Definidos manualmente para cada Orçamento (opcional).

## Criar Cotações

Para começar a construir os detalhes do seu Orçamento, navegue para a guia Cotações, onde encontrará 4 secções diferentes:

- **Entregáveis** - são os serviços vendidos ao cliente (cada linha pode representar entregáveis reais, ou seja, projetos/jobs; um fee mensal, ou qualquer outra estrutura que queira usar para detalhar o seu Orçamento).
- **Custos de Terceiros** - é o primeiro componente do orçamento. Dizem respeito a fornecedores externos.
- **Despesas** - é o segundo componente do orçamento. Transporte, refeições e hotel são apenas alguns exemplos de despesas que podem ser orçamentadas aqui.
- **Recursos** - é o componente final do orçamento. Representa os recursos internos/horas-homem que estão a ser considerados.

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-3.png)

<figcaption>Guia de cotações com as secções de entregáveis, terceiros, despesas e recursos</figcaption>
</figure>

Para criar novas Cotações deverá:

1. Pressionar "+" para criar um entregável a orçamentar.
2. Cada entregável pode representar um mês no fee de avença; um serviço, etc.

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-4.png)

<figcaption>Nova linha de entregável com a lista de serviços aberta</figcaption>
</figure>

3. Para cada Entregável deverá incluir:

- **Descrição** - Preencha um nome que descreva o que está a vender ao Cliente.
- **Serviço** - Escolha o tipo de serviço que está a cotar.
- **Imposto**- Pode vir diretamente do Cliente ou ser introduzido manualmente.

### Cotar Terceiros

Para começar a cotar os Terceiros, clique na palavra Terceiros e a secção abre-se.

1. Selecione na lista o entregável para o qual pretende cotar.
2. Pressione "+" para adicionar Detalhes do Orçamento.
3. A descrição e o serviço são herdados da linha do entregável.
4. Selecione o fornecedor (custos externos) e as condições de pagamento do fornecedor.
5. Custo unitário e quantidade (#).
6. Preencha a % de Fee, ou o valor, para obter o seu valor de venda.
7. Clique no ícone Guardar.
8. Repita o processo se precisar de adicionar vários custos externos.

:::note
Tenha em conta que pode ter vários custos externos numa linha de cliente. Depende de como pretende mostrar os detalhes do orçamento aos clientes.
:::

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-5.png)

<figcaption>Secção de terceiros com uma linha cotada no entregável selecionado</figcaption>
</figure>

### Cotar Despesas

Para começar a cotar despesas, clique na palavra "Despesa" e a secção abre-se.

1. Selecione na lista o entregável para o qual pretende cotar.
2. Pressione "+" para adicionar Detalhes do Orçamento.
3. Selecione o tipo de despesa que precisa de cotar (por exemplo, Refeições, Hotel).
4. Preencha o custo unitário e a quantidade #.
5. Clique no ícone Guardar.
6. Repita o processo se precisar de adicionar várias despesas.

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-6.png)

<figcaption>Secção de despesas com uma linha de despesa no entregável selecionado</figcaption>
</figure>

### Cotar Recursos

Para começar a cotar os recursos, clique na palavra "Recursos" e a secção abre-se.

1. Selecione na lista o entregável para o qual pretende cotar.
2. Pressione "+" para adicionar Detalhes do Orçamento, ou adicione várias Tipologias de uma só vez clicando no botão do ícone Tipologias.
3. Pode definir o âmbito com base em tipologias (ou seja, cargos) e/ou em Utilizadores específicos.

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-7.png)

<figcaption>Secção de recursos com o botão Typologies</figcaption>
</figure>

Para cada Tipologia terá de preencher os seguintes campos obrigatórios:

- **Table Rate** - Herdada automaticamente da Table Rate escolhida antes na guia Informações.
- **Custo Unitário** - Automaticamente igual à table rate, mas pode ser alterado manualmente. Usado apenas se quiser usar uma tarifa diferente da do Rate Card escolhido (table rate).
- **Horas** - Número de horas vendidas ao Cliente.
- **Custo Total** - Horas x Custo Unitário.
- **Receita Unitária** - Custo Unitário + Margem.
- **Venda Total** - Custo Total + Margem ou Receita Unitária x Horas.

* A Margem é a definida na guia Informações do Orçamento.

<figure>

![img-box-shadow](/img/university/estimates/estimates-lesson1-8.png)

<figcaption>Secção de recursos com as tipologias cotadas agrupadas por entregável</figcaption>
</figure>

À medida que preenche os valores, o total por Entregável na secção Entregáveis, no topo, é atualizado automaticamente.

Note que cada coluna individual do Orçamento é controlada por perfis de acesso.

Tenha em conta que pode ter vários custos externos, despesas e recursos numa linha de cliente. Depende de como pretende mostrar os detalhes do orçamento aos clientes

## Artigos relacionados

- [Criar um Orçamento](/docs/product/commercial/estimates/create-estimate)
- [Criar um Lead](/docs/product/commercial/crm/create-lead)
