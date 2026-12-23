---
title: Mercados, Grupos de Mercado e Marcas
description: "Mercados, Grupos de Mercado e Marcas são listas de referência mantidas em Maintenance e usadas em entregas, projetos, briefs, tabelas de preços e rate cards."
sidebar_label: Mercados e Marcas
sidebar_position: 7
---

Mercados, Grupos de Mercado e Marcas são listas de referência. Um administrador mantém-nas em Maintenance, e a equipa escolhe a partir delas em entregas, projetos, briefs, tabelas de preços e rate cards.

## Disponibilidade {#availability}

Cada lista tem as suas próprias quatro permissões: uma para a abrir, uma para ver um registo, uma para criar e uma para editar.

| Lista | Abrir | Ver | Criar | Editar |
|---|---|---|---|---|
| Markets | **MarketNavigate** | **MarketRead** | **MarketCreate** | **MarketWrite** |
| Market Groups | **MarketGroupNavigate** | **MarketGroupRead** | **MarketGroupCreate** | **MarketGroupWrite** |
| Brands | **BrandNavigate** | **BrandRead** | **BrandCreate** | **BrandWrite** |

Consulte [Roles e Perfis](/docs/administration/system-roles-profiles) para adicionar uma permissão a um perfil.

## Criar um grupo de mercado, um mercado ou uma marca {#create-a-market-group-a-market-or-a-brand}

1. Abra [Maintenance](/docs/administration/maintenance) e selecione a área **Clients, suppliers & markets**.
2. Abra **Market Groups**, **Markets** ou **Brands**.
3. Adicione um registo e preencha os campos.
4. Guarde.

Crie primeiro o grupo de mercado. Um mercado não pode ser guardado sem um.

### Campos do grupo de mercado {#market-group-fields}

Um grupo de mercado tem um **Nome**, que é obrigatório.

### Campos do mercado {#market-fields}

- **Nome**, obrigatório.
- **Grupos de Mercado**, obrigatório.
- **Código**.
- **Ativo**.

### Campos da marca {#brand-fields}

- **Nome**, obrigatório.
- **Cliente**, obrigatório. Uma marca pertence a um cliente.
- **Sector**.
- **Gestor**, um utilizador.
- **Código**.
- **Ativo** e **Bloqueado**.

## Onde são usados os mercados e as marcas {#where-markets-and-brands-are-used}

- O campo **Mercado** de uma entrega mostra cada mercado com o respetivo grupo de mercado por baixo do nome.
- O campo **Marca** de um projeto mostra as marcas do cliente do projeto.
- Um brief tem um campo **Marca**.
- Os itens de uma tabela de preços e de um rate card têm uma coluna **Grupos de Mercado**.

## Artigos relacionados {#related-articles}

- [Maintenance](/docs/administration/maintenance)
- [Tabelas de Preços](/docs/product/commercial/rates/price-tables)
- [Criar Rate Cards](/docs/product/commercial/rates/rate-cards)
- [Como criar um Cliente Comercial?](/docs/product/commercial/crm/create-commercial-client)
