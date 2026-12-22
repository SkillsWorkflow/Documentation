---
title: 'Primavera'
description: "Primavera es donde trabaja el equipo financiero de la agencia."
sidebar_label: Primavera
sidebar_position: 1
---

### Descripción {#description}

El ERP Primavera es donde trabaja el equipo financiero de la agencia. Esta integración elimina la doble introducción de datos entre los dos sistemas: los datos maestros que finanzas ya mantiene en Primavera (clientes, proveedores, IVA, monedas, condiciones de pago) llegan a Skills Workflow para que los equipos operativos registren el trabajo sobre los registros correctos, y los documentos financieros que producen esos equipos vuelven a Primavera para la facturación y el pago.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El intercambio se basa en **vistas**. El ERP está instalado localmente en el servidor de la agencia, y la integración lee y escribe a través de vistas disponibles en el sistema.

---

### Qué Entra en Skills Workflow {#what-comes-into-skills-workflow}

Primavera es la fuente de verdad de los datos maestros financieros:

| Recibido de Primavera | Por qué importa |
| --- | --- |
| Clientes | Los equipos registran el trabajo sobre los mismos registros de cliente que factura finanzas |
| Proveedores | Las órdenes de compra y las facturas de proveedor hacen referencia a proveedores reales y aprobados |
| Artículos | El catálogo de ítems facturables |
| IVA | Tipos impositivos correctos en cada documento |
| Moneda | El trabajo en varias monedas se valora de forma coherente en ambos sistemas |
| Condiciones de pago | Las condiciones de pago viajan con el cliente |
| Tipos de ítem de gasto | Los gastos se clasifican como espera finanzas |
| Motivos de anulación | Las notas de crédito llevan un motivo que finanzas reconoce |
| Empleados | Los registros de personas se mantienen alineados |

Los registros nuevos creados en Primavera se crean automáticamente en Skills Workflow, y los cambios posteriores se sincronizan.

---

### Qué Sale Hacia Primavera {#what-goes-out-to-primavera}

Los documentos financieros producidos en Skills Workflow se envían a Primavera:

- Facturas
- Notas de crédito de cliente
- Gastos
- Órdenes de compra
- Facturas de proveedor
- Notas de proveedor

Los documentos se exportan a nivel de ítem, de modo que Primavera recibe el detalle que hay detrás de cada total y no un único importe global.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- Una instalación de Primavera accesible para la integración, con las vistas necesarias disponibles.
- Confirmación de qué empresas entran en el alcance.
- Un acuerdo sobre cómo se identifican los registros de datos maestros en ambos lados, para que los registros coincidan y no se dupliquen.

---

### Conviene Saber {#good-to-know}

- Primavera es la fuente de verdad de los datos maestros. Los cambios hechos manualmente en Skills Workflow en clientes, proveedores, IVA o monedas serán sobrescritos.
- Skills Workflow es la fuente de verdad de los documentos que produce.
- Los registros se emparejan por su identificador externo. Cambiarlo manualmente en cualquiera de los dos lados provocará duplicados.

---

Para los mapeos campo a campo, consulte la **[Referencia Técnica](./reference)**.
