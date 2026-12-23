---
id: multi-currency
title: Multimoneda
description: "Registre monedas con sus tasas de compra y venta, y defina la moneda y el cambio en presupuestos, órdenes de compra, facturas y gastos."
sidebar_label: Multimoneda
sidebar_position: 3
---

Los documentos comerciales y financieros llevan una moneda y un cambio. Registre las monedas con las que trabaja cada compañía y después elija la moneda en el documento. El cambio se rellena a partir de la moneda y se puede modificar en el documento.

## Requisitos previos {#prerequisites}

Gestionar monedas requiere los permisos **CurrencyNavigate**, **CurrencyRead**, **CurrencyCreate** y **CurrencyWrite**.

## Registrar una moneda {#register-a-currency}

1. Vaya a **Mantenimiento → Monedas**.
2. Cree una moneda y rellene el formulario.
3. Guarde.

| Campo | Uso |
|---|---|
| **Nombre** | Obligatorio. El nombre que aparece en el campo **Moneda** de los documentos. |
| **Compañia** | Obligatorio. La compañía a la que pertenece la moneda. |
| **Símbolo** | Símbolo de la moneda. |
| **Id Externo** | Identificador de la moneda en un sistema externo. |
| **Activo** | Activado en una moneda nueva. |
| **Predeterminado** | Desactivado en una moneda nueva. |
| **Comprar** | Cambio aplicado a las compras. Empieza en 1. |
| **Venta** | Cambio aplicado a las ventas. Empieza en 1. |
| **Código Iso** | Código ISO de la moneda. |
| **Redondeo de Precio**, **Redondeo de Valor**, **Redondeo de IVA** | Redondeo de precios, valores e IVA. Cada uno empieza en 2. |

<figure>

![img-box-shadow](/img/billing-and-costs/multi-currency-currency-form-placeholder.svg)
<figcaption>Mantenimiento → Monedas: formulario de una moneda con Comprar, Venta y los campos de redondeo</figcaption>
</figure>

Una compañía también tiene su propio campo **Moneda**, en el formulario de la compañía en **Mantenimiento → Compañias**.

## Definir la moneda en un documento {#set-the-currency-on-a-document}

| Documento | Campos | Cambio que se rellena al elegir la moneda |
|---|---|---|
| Presupuesto | **Moneda**, **Cambio** | Tasa **Venta** de la moneda, o 1 cuando la moneda no tiene ninguna |
| Presupuesto, líneas de **Terceros** | **Moneda**, **Cambio** | Tasa **Comprar** de la moneda |
| Orden de compra | **Moneda**, **Cambio** | Tasa **Comprar** de la moneda |
| Factura, nota de crédito, factura de proveedor, nota de proveedor | **Moneda**, **Cambio** | |
| Hoja de gastos | **Moneda**, **Tasa de cambio** | |

En la cuadrícula **Terceros** de un presupuesto, **Moneda** y **Cambio** son columnas ocultas. Añádalas con el selector de columnas.

## Reglas y comportamiento {#rules-and-behaviour}

- La lista de monedas de un documento se limita a las monedas de su compañía.
- Elegir un proveedor en una línea de terceros trae a la línea la moneda y el cambio del proveedor.
- El margen de una línea de terceros divide el ingreso por el **Cambio** del presupuesto y el costo por el **Cambio** de la línea.
- **Cambio** en un presupuesto, y **Moneda** y **Tasa de cambio** en una hoja de gastos, aparecen solo cuando la configuración del documento los hace visibles. Solo se pueden editar cuando los hace editables.
- La integración [Banco Central do Brasil](/docs/integrations/banco-central-brazil) actualiza **Comprar** y **Venta** una vez al día.

## Artículos relacionados {#related-articles}

- [Crear un Estimado](/docs/product/commercial/estimates/create-estimate)
- [Ordenes de Compra](/docs/product/billing-and-costs/billing/purchase-orders)
- [Facturas](/docs/product/billing-and-costs/billing/bills)
- [Crear Hojas de Gastos](/docs/product/billing-and-costs/expenses/expense-sheets)
- [Maintenance](/docs/administration/maintenance)
- [Banco Central do Brasil](/docs/integrations/banco-central-brazil)
