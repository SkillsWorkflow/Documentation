---
id: omie
title: 'Omie'
description: "Integración con Omie: los clientes y las facturas salen hacia Omie y la NFS-e que emite Omie se escribe de vuelta en la factura en Skills Workflow."
sidebar_label: Omie
---

### Descripción {#description}

Omie es el ERP brasileño en la nube que muchas agencias usan para la contabilidad y el cumplimiento fiscal, incluida la emisión de la *NFS-e*, la factura electrónica de servicios que es un requisito legal para facturar servicios en Brasil. Skills Workflow es donde se gestiona el trabajo que se factura.

Esta integración cierra el ciclo de facturación de principio a fin, y su rasgo distintivo es que va **en ambos sentidos sobre el mismo documento**:

- **Los clientes se envían a Omie** cada día, de modo que contabilidad registra las facturas sobre los mismos registros de cliente con los que trabaja la agencia.
- **Una factura se envía a Omie** como orden de servicio (*Ordem de Serviço*) cuando está lista.
- **La factura emitida vuelve.** Cuando Omie emite la NFS-e de esa orden de servicio, la referencia de la factura se escribe automáticamente en la factura en Skills Workflow.

Ese último paso es lo que hace que merezca la pena. Sin él, alguien tiene que vigilar Omie hasta que se emita la factura y después volver para registrar el número en el job, que es exactamente el tipo de conciliación manual que acaba desactualizada. Con él, la factura en Skills Workflow muestra su propio número de factura fiscal, de modo que operaciones y finanzas ven el mismo dato.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El intercambio se realiza a través de la API web de Omie, con credenciales configuradas por la agencia. No se necesitan archivos ni ninguna aplicación instalada localmente.

Ocurren tres cosas con ritmos distintos:

- **El envío de clientes se ejecuta a diario** y envía los clientes registrados o modificados ese día.
- **Las facturas se envían a medida que están listas**, no según una programación.
- **La NFS-e vuelve cuando Omie la emite**: Omie llama a Skills Workflow, por lo que el número de la factura llega en cuanto existe, sin esperar a la siguiente ejecución.

Hay disponible una carga en bloque para la población inicial y una actualización de clientes bajo demanda para correcciones puntuales.

---

### Intercambio de Datos (Desde Skills Workflow) {#data-exchange-from-skills-workflow}

| Enviado a Omie | Como |
| --- | --- |
| **Clientes** | Clientes de Omie, con sus datos de facturación y el país resuelto en la lista de países propia de Omie |
| **Facturas** | Órdenes de servicio (*Ordem de Serviço*), con sus líneas |

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

| Recibido de Omie | Resultado |
| --- | --- |
| **NFS-e emitida** para una orden de servicio | La referencia de la factura electrónica se escribe en la factura correspondiente |

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- **Una cuenta de Omie con acceso a la API**, además de la clave y el secreto de aplicación para Skills Workflow.
- **Omie configurado para notificar a Skills Workflow** cuando se emite una NFS-e, para que la referencia se pueda devolver automáticamente.
- **Clientes cuya empresa y cuya configuración de facturación existan en Omie**; consulte *A Tener en Cuenta*.

---

### Supervisión y Gestión de Errores {#monitoring-and-error-handling}

Si una factura no se puede resolver a una empresa o un cliente válidos en Omie, la integración se detiene en esa factura y lo comunica, sin enviar un documento incompleto a un sistema contable. Las demás facturas no se ven afectadas.

---

### A Tener en Cuenta {#good-to-know}

- **El cliente tiene que llegar a Omie antes que sus facturas.** El envío diario de clientes es lo que hace posible la facturación, por lo que un cliente totalmente nuevo facturado el mismo día puede necesitar que el envío se ejecute antes.
- **Las facturas se emparejan con su orden de servicio de Omie**, y la orden de servicio con su NFS-e, de modo que la cadena del job a la factura fiscal se puede rastrear en ambos sentidos.
- **El número de la factura llega cuando Omie la emite**, lo que puede ocurrir algún tiempo después de enviar la factura; una factura que todavía no tiene número no ha fallado necesariamente.

---

### Referencia Técnica {#technical-reference}

#### Componentes {#components}

| Nombre | Tipo | Versión | Estado | Función |
| --- | --- | --- | --- | --- |
| Omie-Clients | Automatización | 2 | Activa | Diaria: envía a Omie los clientes nuevos o modificados de hoy |
| Omie-Clients-FirstLoad | Automatización | 1 | Activa | Variante bajo demanda del mismo envío de clientes, sin el filtro de fecha "today"; para una carga inicial en bloque |
| Omie-BulkClientUpdate | Automatización | 1 | Activa | Bajo demanda: envía a Omie la actualización de un cliente y actualiza su correo electrónico de facturación |
| Omie-Send Bills | Automatización | 6 | Activa | Envía una factura y sus líneas a Omie como orden de servicio |
| Omie-Recieve_NFS-e | Automatización | 2 | Activa | Entrada: recibe la notificación de NFS-e de Omie y modifica la factura correspondiente |
| Omie-GetClientTodayFormatted | Consulta | 1 | Activa | Devuelve la fecha de hoy, que se usa para filtrar qué clientes se envían |
| Omie-GetBillingClient | Consulta | 1 | Activa | Resuelve los datos del cliente de facturación y de la empresa para un envío de clientes |
| Omie-GetBillById | Consulta | 4 | Activa | Resuelve los datos de una factura para su envío, o un estado de error `company`/`client` si no se puede resolver |
| Omie-getBillItemsById | Consulta | 2 | Activa | Resuelve las líneas de una factura para su envío |
| Omie-GetBillByOrdemServico | Consulta | 1 | Activa | Busca la factura de Skills Workflow correspondiente a un id de orden de servicio de Omie |
| Omie-UpdateEmailFactura | Consulta | 1 | Activa | La usa la actualización de clientes en bloque para actualizar el correo electrónico de facturación de un cliente |

Origen: `[Omie] [Integrations] Clients v2 (Automation) {Active}.json`, `[Omie] [Integrations] Omie-Clients-FirstLoad v1 (Automation) {Active}.json`, `[Omie] [Integrations] Omie-BulkClientUpdate v1 (Automation) {Active}.json`, `[Omie] [Integrations] Send Bills v6 (Automation) {Active}.json`, `[Omie] [Integrations] Recieve NFS-e v2 (Automation) {Active}.json`, y las seis consultas con nombre anteriores.

#### Cómo Funciona {#how-it-works}

1. **Clientes**: a diario, `Omie-Clients` ejecuta `Omie-GetClientTodayFormatted` para obtener la fecha de hoy y después, para cada cliente modificado o creado hoy: `POST https://app.omie.com.br/api/v1/geral/clientes/` para crear o actualizar el cliente en Omie, `Omie-GetBillingClient` para resolver el cliente de facturación correspondiente, `POST /api/v3/billing-clients` y una búsqueda de país (`.../geral/paises/` en Omie, emparejado con un país de Skills Workflow por código ISO) antes de escribir el resultado de vuelta mediante `PUT /api/v3/documentUserFieldValues`. `Omie-Clients-FirstLoad` y `Omie-BulkClientUpdate` reutilizan el mismo endpoint de clientes de Omie para una carga inicial o una actualización puntual fuera de la ejecución diaria.
2. **Envío de una factura**: `Omie-Send Bills`, disparada bajo demanda para una factura concreta, ejecuta `Omie-GetBillById`; un estado `company`/`client` la detiene con una notificación interna y no se envía nada. En caso contrario, obtiene las líneas de la factura (`Omie-getBillItemsById`), se asegura de que el cliente existe en Omie (`.../geral/clientes/`) y crea la orden de servicio (`POST .../servicos/os/`), escribiendo el resultado de vuelta mediante `PUT /api/v3/documentUserFieldValues`.
3. **Recepción de la factura**: Omie llama directamente a `Omie-Recieve_NFS-e` (sus datos usan el nombre de campo propio de Omie `event.id_os`, no la forma de un evento de Skills Workflow) cuando se emite una NFS-e para una orden de servicio. Busca la factura correspondiente mediante `Omie-GetBillByOrdemServico` y la modifica (`PATCH /api/bills/{id}`) con la referencia de la factura.

#### Puntos de Contacto con el Sistema Externo {#external-system-contact-points}

- API de Omie (`app.omie.com.br/api/v1/`): `POST /geral/clientes/` (crear o actualizar cliente), `POST /geral/paises/` (búsqueda de país), `POST /servicos/os/` (crear orden de servicio).
- Entrada: Omie llama directamente al endpoint `Omie-Recieve_NFS-e` de este tenant cuando se emite una NFS-e.
- API y analíticas propias de Skills Workflow: las consultas con nombre anteriores; `POST /api/v3/billing-clients`, `PUT /api/v3/documentUserFieldValues`, `PATCH /api/bills/{id}`.

#### Configuración {#configuration}

- Clave de configuración **`Omie`**: contiene las credenciales de la API de Omie que usa `Omie-Send Bills` (y presumiblemente las demás automatizaciones que llaman a Omie, aunque solo se inspeccionó a fondo la acción `ConfigurationKeys` de esta). Los valores no forman parte de la exportación.

#### Preguntas Abiertas {#open-questions}

- Lo que dispara `Omie-Send Bills` (un webhook, una acción manual, otra automatización) no forma parte de esta exportación; solo se sabe que espera el id de una factura en el cuerpo de una solicitud HTTP con la forma de un evento de Skills Workflow.
- La autenticación exacta que usa Omie para llamar de vuelta a `Omie-Recieve_NFS-e` no aparece en esta automatización.
