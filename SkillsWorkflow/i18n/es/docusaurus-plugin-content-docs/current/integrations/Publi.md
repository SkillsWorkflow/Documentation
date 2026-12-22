---
id: publi
title: 'Publi'
description: "Publi es el sistema de compra de medios de la agencia, donde se registran los presupuestos de medios y se compra con cargo a ellos."
sidebar_label: Publi
---

### Descripción {#description}

Publi es el sistema de compra de medios de la agencia, donde se registran los presupuestos de medios y se compra con cargo a ellos. Skills Workflow es donde se construye y se aprueba con el cliente el presupuesto (Estimate) que hay detrás de ese presupuesto de medios.

Esta integración entrega el presupuesto en el momento en que se aprueba. Un presupuesto en Skills Workflow puede ser un documento considerable (cliente, contrato, moneda, proveedor y un conjunto de líneas facturadas), y volver a teclearlo en un sistema de medios es lento y es el tipo de tarea en la que una cifra traspuesta sale cara. Aquí todo se reúne y se envía en un solo paso, y la referencia que asigna Publi se escribe de vuelta en el presupuesto, de modo que los dos sistemas apuntan al mismo presupuesto de medios.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El intercambio se realiza a través del servicio web de Publi. Skills Workflow inicia sesión con un usuario dedicado y después envía el presupuesto. No se necesitan archivos ni ninguna aplicación instalada localmente.

Está **basado en eventos**: se dispara cuando el presupuesto llega a la etapa que significa que está aprobado para medios. Antes de eso no se envía nada.

El inicio de sesión se realiza **por empresa**: la división a la que pertenece el presupuesto determina en qué empresa de Publi se registra, de modo que un grupo con varias empresas de medios envía los presupuestos de cada una al lugar correcto.

---

### Intercambio de Datos (Desde Skills Workflow) {#data-exchange-from-skills-workflow}

**Presupuestos → Orçamentos (presupuestos de medios)**

Cuando un presupuesto llega a la etapa **Integrado**, se envía a Publi como presupuesto de medios, con su cliente, contrato, moneda, proveedor y líneas facturadas.

El identificador que devuelve Publi se guarda en el presupuesto y es la señal visible de que la entrega se ha realizado correctamente.

Un presupuesto que ya se ha enviado **no se vuelve a enviar** si cambia de etapa una segunda vez, por lo que volver a dispararlo no crea un presupuesto duplicado en el sistema de medios.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Una dirección del servicio web de Publi**, además de un usuario y una contraseña dedicados para Skills Workflow.
- **Registros de división con su código de empresa de Publi**, ya que la división es lo que selecciona la empresa de Publi en la que se inicia sesión.
- **Una etapa *Integrado*** en el tipo de documento Estimate, ya que llegar a ella es lo que dispara la entrega.

---

### A Tener en Cuenta {#good-to-know}

- **No se envía nada hasta que el presupuesto está aprobado.** Mover un presupuesto entre otras etapas nunca registra un presupuesto de medios por accidente.
- **Un presupuesto solo se envía una vez.** La integración lo comprueba antes de enviar, por lo que no se crea un presupuesto de medios duplicado.
- **La división decide la empresa de Publi.** Si a una división le falta su código de Publi, no se puede iniciar sesión para ese presupuesto.
- La integración es unidireccional: cambiar el presupuesto de medios en Publi no actualiza el presupuesto en Skills Workflow.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| Publi-EstimateWithBills-Integrate | Automatización | 1 | Activa | Inicia sesión en Publi y envía los datos del presupuesto y de las facturas |
| Publi-Estimate-StageUpdated | Webhook | 1 | Activo | Dispara la automatización cuando un Estimate pasa a "Integrado" |
| Publi-EstimateById | Consulta | 2 | Activa | Construye los datos completos del presupuesto con sus facturas ("orçamento") que se envían a Publi |
| Publi-EstimateDivisionExternalId | Consulta | 1 | Activa | Busca el id externo de la división, que se usa para iniciar sesión en Publi como la "empresa" correcta |

Origen: `[Publi] [Integrations] Publi-EstimateWithBills-Integrate v1 (Automation) {Active}.json`, `[Publi] [Integrations] Publi-Estimate-StageUpdated v1 (Webhook) {Active}.json`, `[Publi] [Integrations] Publi-EstimateById v2 (Query) {Active}.json`, `[Publi] [Integrations] Publi-EstimateDivisionExternalId v1 (Query) {Active}.json`.

#### Cómo Funciona {#how-it-works}

1. El webhook escucha `StageUpdated` en `Skill.Module.BusinessObjects.Estimate` cuando `toWorkflowStageName` es igual a "Integrado" y dispara `Publi-EstimateWithBills-Integrate` (id de automatización coincidente `ff2184c4-f71b-4640-82ff-e13a0654885e`).
2. La automatización lee la clave de configuración `publi-integration` (host y credenciales de Publi) y después ejecuta `Publi-EstimateDivisionExternalId` para obtener el id externo de la división.
3. Inicia sesión en Publi (`GET {host}/publiweb/Services/IntegracaoService.svc/Login?usuario=&senha=&empresa=`), un servicio web de estilo SOAP, usando esa división como la "empresa".
4. Ejecuta `Publi-EstimateById`, pasándole el id del presupuesto y el token de inicio de sesión; esta consulta reúne el presupuesto completo (incluidos los datos de facturas, líneas de factura, proveedor, cliente, contrato y moneda) en un único contenido `json` que representa un "orçamento" (presupuesto de medios) con un indicador `operation`.
5. Si `operation` es `INCLUSAO` (inserción, es decir, todavía no enviado), envía el contenido con `POST` a Publi (`.../IntegracaoService.svc/SaveOrcamento`) y escribe la descripción devuelta en el Estimate como su `ExternalId` (`PATCH /api/estimates/{id}`). Si el presupuesto ya estaba integrado, termina sin volver a enviarlo.

#### Puntos de Contacto con el Sistema Externo {#external-system-contact-points}

- Servicio web de Publi (host procedente de la clave de configuración `publi-integration`): `GET .../publiweb/Services/IntegracaoService.svc/Login`, `POST .../publiweb/Services/IntegracaoService.svc/SaveOrcamento`.
- Analíticas y API propias de Skills Workflow: consultas con nombre `Publi-EstimateDivisionExternalId`, `Publi-EstimateById`; `PATCH /api/estimates/{id}`.

#### Configuración {#configuration}

- Clave de configuración **`publi-integration`**: contiene el host de Publi (`host`), el usuario (`usuario`) y la contraseña (`senha`). Los valores no forman parte de la exportación.

#### Preguntas Abiertas {#open-questions}

- La forma exacta y la correspondencia de campos del JSON de "orçamento" que construye `Publi-EstimateById` (más allá de las tablas que combina: facturas, líneas de factura, proveedor, cliente, contrato, moneda) no se pueden determinar por completo sin el texto SQL completo de la consulta.
- A partir de la exportación no se puede determinar qué significa "already integrated" (`operation` distinto de `INCLUSAO`) para un cambio de etapa que se vuelve a disparar, ni si las actualizaciones se reenvían alguna vez.
