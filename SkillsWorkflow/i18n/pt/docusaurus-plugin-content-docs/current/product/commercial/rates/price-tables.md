---
id: price-tables
title: Tabelas de Preços
description: "Uma Tabela de Preços guarda os preços usados ao orçamentar trabalho, associada a uma empresa e a uma moeda, e válida entre uma data de início e uma data de fim."
sidebar_label: Tabelas de Preços
sidebar_position: 2
---

# Tabelas de Preços

Uma Tabela de Preços guarda os preços usados quando o trabalho é orçamentado. É a sua própria
área no menu principal, e um Contrato tem de estar associado a uma.

## Disponibilidade

Abrir Tabelas de Preços precisa da permissão **PriceTableNavigate**; ver uma precisa de
**PriceTableRead**, criar uma precisa de **PriceTableCreate**, e editar uma precisa de
**PriceTableWrite**.

## Trabalhar com uma tabela de preços

Os campos próprios de uma tabela de preços são o seu **Nome**, **Empresa**, **Moeda**, **Data
de Início**, **Data de Fim** e **Etapa**. As datas delimitam o período em que a tabela é
válida.

Uma tabela de preços também tem secções de **Info**, **Ficheiros** e **Feed**, e pode ter
workspaces.

## Itens da tabela de preços {#price-table-items}

Os itens de uma tabela de preços são as suas linhas com preço, editadas numa grelha.

Cada linha precisa de um **Grupo de Serviço**, de um **Serviço**, ou de ambos. A lista de **Grupo de Serviço** contém os grupos da **Empresa** da tabela de preços. Guardar uma linha sem nenhum dos dois mostra o aviso "É necessario adicionar mais informação ao documento".

- Ao escolher um **Serviço**, o respetivo **Grupo de Serviço** é preenchido. O **Departamento** também é preenchido quando a linha não tem nenhum.
- Alterar o **Grupo de Serviço** ou o **Departamento** limpa o **Serviço**.
- **Grupos de Mercado**, **Grupo de Idioma** e **Departamento** limitam uma linha a um grupo de mercado, a um grupo de idioma ou a um departamento. Estas colunas estão ocultas até as adicionar com o seletor de colunas.
- **Divisão**, **Descrição**, **Sow**, **Unitário** e **Correções** são só de leitura. Também estão ocultas por omissão.

A grelha tem uma coluna de preço por cada coluna de preço da tabela, com o nome da coluna como título. Um preço deixado vazio é guardado como 0. As colunas de preço são mantidas em **Price Table Columns**, em [Maintenance](/docs/administration/maintenance).

Adicionar uma linha precisa da permissão **PriceTableCreate** e editar um preço precisa de **PriceTableWrite**. A opção **Importar** do menu da grelha é mostrada aos utilizadores com **MaintenanceWrite**. Para remover uma linha, clique no ícone da respetiva coluna **Ações**.

## Artigos relacionados

- [Mercados, Grupos de Mercado e Marcas](/docs/product/commercial/crm/markets-and-brands)
- [Criar Rate Cards](/docs/product/commercial/rates/rate-cards)
- [Contratos](/docs/product/commercial/fees)
- [Criar Orçamento](/docs/product/commercial/estimates/create-estimate)
