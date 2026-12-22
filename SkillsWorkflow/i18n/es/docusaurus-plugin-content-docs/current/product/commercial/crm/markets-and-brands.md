---
title: Mercados, Grupos de Mercado y Marcas
description: "Mercados, Grupos de Mercado y Marcas son listas de referencia que se mantienen en Maintenance y se usan en jobs, proyectos, briefs, tablas de precios y rate cards."
sidebar_label: Mercados y Marcas
sidebar_position: 7
---

Mercados, Grupos de Mercado y Marcas son listas de referencia. Un administrador las mantiene en Maintenance, y el equipo elige de ellas en jobs, proyectos, briefs, tablas de precios y rate cards.

## Disponibilidad {#availability}

Cada lista tiene sus propios cuatro permisos: uno para abrirla, uno para ver un registro, uno para crear y uno para editar.

| Lista | Abrir | Ver | Crear | Editar |
|---|---|---|---|---|
| Markets | **MarketNavigate** | **MarketRead** | **MarketCreate** | **MarketWrite** |
| Market Groups | **MarketGroupNavigate** | **MarketGroupRead** | **MarketGroupCreate** | **MarketGroupWrite** |
| Brands | **BrandNavigate** | **BrandRead** | **BrandCreate** | **BrandWrite** |

Consulte [Roles y Perfiles](/docs/administration/system-roles-profiles) para añadir un permiso a un perfil.

## Crear un grupo de mercado, un mercado o una marca {#create-a-market-group-a-market-or-a-brand}

1. Abra [Maintenance](/docs/administration/maintenance) y seleccione el área **Clients, suppliers & markets**.
2. Abra **Market Groups**, **Markets** o **Brands**.
3. Añada un registro y rellene sus campos.
4. Guarde.

Cree primero el grupo de mercado. Un mercado no se puede guardar sin uno.

### Campos del grupo de mercado {#market-group-fields}

Un grupo de mercado tiene un **Nombre**, que es obligatorio.

### Campos del mercado {#market-fields}

- **Nombre**, obligatorio.
- **Grupos de Mercado**, obligatorio.
- **Código**.
- **Activo**.

### Campos de la marca {#brand-fields}

- **Nombre**, obligatorio.
- **Cliente**, obligatorio. Una marca pertenece a un cliente.
- **Sector**.
- **Responsable**, un usuario.
- **Código**.
- **Activo** y **Bloqueado**.

## Dónde se usan los mercados y las marcas {#where-markets-and-brands-are-used}

- El campo **Mercado** de un job muestra cada mercado con su grupo de mercado debajo del nombre.
- El campo **Marca** de un proyecto muestra las marcas del cliente del proyecto.
- Un brief tiene un campo **Marca**.
- Los ítems de una tabla de precios y de un rate card tienen una columna **Grupos de Mercado**.

## Artículos relacionados {#related-articles}

- [Maintenance](/docs/administration/maintenance)
- [Tablas de Precios](/docs/product/commercial/rates/price-tables)
- [Crear Rate Cards](/docs/product/commercial/rates/rate-cards)
- [Crear un nuevo cliente comercial](/docs/product/commercial/crm/create-commercial-client)
