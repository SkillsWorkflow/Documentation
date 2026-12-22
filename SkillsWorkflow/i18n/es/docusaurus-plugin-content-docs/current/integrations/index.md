---
title: Integraciones
description: "Todas las integraciones disponibles de Skills Workflow, qué cubre cada una y en qué sentido fluyen los datos."
sidebar_label: Visión general
---

Skills Workflow se conecta a los sistemas que una agencia ya utiliza (el ERP en el que trabaja finanzas, el sistema de RR. HH. dueño de las personas, la herramienta de revisión en la que los creativos revisan, el almacenamiento donde viven los archivos) para que cada dato se mantenga en un solo lugar y se comparta allí donde se necesita.

Esta página lista todas las integraciones disponibles, qué cubre cada una y en qué sentido fluyen los datos.

---

### Cómo Leer la Columna Dirección {#how-to-read-the-direction-column}

| Dirección | Significado |
| --- | --- |
| **In** | El otro sistema es la fuente de verdad; Skills Workflow lo sigue |
| **Out** | Skills Workflow es la fuente de verdad; el otro sistema recibe los datos |
| **Both** | Cada sistema es dueño de una parte del intercambio; la página explica cuál |

---

### ERP, Finanzas y Datos Maestros {#erp-finance--master-data}

| Integración | Qué cubre | Dirección |
| --- | --- | --- |
| [AdnNet](adnet) | Clientes y proveedores de entrada; jobs, facturas y facturas de proveedor de salida | Both |
| [AdSolutions](./adsolutions) | Clientes, productos, proveedores y servicios de entrada desde AdIntegra; jobs y proyectos de salida cuando dejan de ser borrador | Both |
| [Banco Central do Brasil](/docs/integrations/banco-central-brazil) | Tipos de cambio diarios (compra y venta, frente al BRL) de cada moneda registrada, a partir del boletín de cierre del BCB | In |
| [Granatum](./granatum) | Clientes, proveedores y productos de entrada; facturas aprobadas y órdenes de compra enviadas como asientos financieros | Both |
| [Jasmin](./jasmin) | Clientes, proveedores y datos de referencia de entrada desde el ERP Jasmin de Primavera; facturas, órdenes de compra y facturas de proveedor de salida (las notas de crédito de cliente están construidas pero actualmente desactivadas) | Both |
| [Kamul](./kamul) | Marcas, clientes, productos y proveedores de entrada; facturas y órdenes de compra de salida, con el estado consultado de vuelta | Both |
| [Media360](media360) | Clientes y proveedores de entrada; servicios, proyectos, contratos, facturas, notas de crédito, facturas de proveedor y notas de salida | Both |
| [MMS](mms) | Carga de datos maestros: clientes, productos, proveedores, servicios y usuarios | In |
| [Omie](./omie) | Clientes de salida hacia Omie a diario; facturas de salida como órdenes de servicio, con lectura de la factura NFS-e emitida | Both |
| [Primavera](./primavera) | Datos maestros financieros de entrada; facturas, notas de crédito, gastos, órdenes de compra, facturas de proveedor y notas de salida | Both |
| [Publi](./publi) | Un presupuesto de medios aprobado enviado a Publi como «orçamento» | Out |
| [Sage](./sage) | Datos maestros financieros de entrada; facturas, notas de crédito, gastos, órdenes de compra, facturas de proveedor y notas de salida | Both |
| [TOConline](toconline) | Facturas aprobadas, notas de crédito de cliente y facturas de proveedor emitidas en TOConline, con el número de documento escrito de vuelta; clientes, proveedores, servicios e impuestos sincronizados | Both |
| [VBD](vbd) | Skills Workflow consulta periódicamente un feed externo de VBD y crea clientes/proyectos a partir de él | In |
| [VBS](vbs) | Ciclo comercial y financiero completo, con cada flujo activable por empresa | Both |
| [WK Radar](./wk-radar) | Clientes, proveedores y servicios de entrada; facturas y facturas de proveedor de salida (el envío de facturas está actualmente desactivado) | Both |
| [iSAP](./isap) | Empleados, clientes y productos de entrada; jobs en ambos sentidos, incluido el cierre | Both |

---

### Gestión de Jobs y Producción {#job--production-management}

| Integración | Qué cubre | Dirección |
| --- | --- | --- |
| [7Log](./7log) | Jobs de 7Log creados o actualizados como proyectos, con un sondeo cada 15 minutos | In |
| [Active Collab](./active-collab) | Tareas de ActiveCollab reflejadas como jobs: creación, actualizaciones, etapa, comentarios y adjuntos | In |
| [Automations: Generic Create Project](./automations) | Un endpoint de entrada genérico, protegido por credenciales, al que cualquier sistema puede llamar para crear un proyecto | In |
| [Azure DevOps](./azure-devops) | Crea un work item de Azure DevOps para un entregable y mantiene su estado sincronizado con la etapa del job | Out |
| [CETA](./ceta) | Clientes, productos y timesheets aprobados de salida; proyectos y jobs de entrada | Both |
| [Client and Agencies](./client-and-agencies) | Sincronización de jobs, proyectos y comentarios entre el tenant de Skills Workflow de una agencia y el de su cliente, ambas mitades | Both |
| [HubSpot](./hubspot) | Los deals de HubSpot ganados o actualizados (un pipeline) se convierten en proyectos y se mantienen sincronizados | In |
| [JAM](./jam) | Clientes, productos, proyectos y jobs de salida; cambios de estado, asignaciones y archivos de entrada | Both |
| [Visto](./visto) | Sincronización de etapas de producción impresa con Visto: actualizaciones de etapa de entrada; la parte de salida se entrega a través de [Zappier](./zappier) | Both |
| [WMS](./wms) | Sincronización bidireccional de jobs, proyectos, briefs, comentarios, asignaciones y productos con un Work Management System externo | Both |
| [Zappier](./zappier) | Entrega los payloads de job y de cambio de etapa de Visto a través de un webhook de Zapier: la mitad de salida de [Visto](./visto) | Out |

---

### RR. HH. y Personas {#hr--people}

| Integración | Qué cubre | Dirección |
| --- | --- | --- |
| [ADP](adp) | Alta de empleados a partir de archivos de nómina de ADP | In |
| [CS](cs) | Alta y baja de empleados desde Career Settings | In |
| [EAS](./eas) | Usuarios, ausencias, timesheets, clientes, productos y job jackets | Both |
| [HR-Link](hr-link) | Alta de empleados a partir de los datos personales y del puesto de HR-Link | In |
| [Reach](./reach) | Alta de usuarios desde SAP SuccessFactors | In |
| [UtilPro](./utilpro) | Alta de empleados, incluidas las reglas de tiempo de trabajo | In |
| [Workday Informatica](./workday-informatica) | Ausencias y periodos de ausencia desde Workday, sincronizados a diario / cada 6 horas | In |

---

### Tiempo y Timesheets {#time--timesheets}

| Integración | Qué cubre | Dirección |
| --- | --- | --- |
| [VBS Timesheet](vbs-timesheet) | Tiempo y ausencias de salida hacia VBS, con lectura del estado; incluye también una vista de exportación de centros de coste específica de un cliente | Both |
| [GSP Timesheet Importer](gsp-dynamic-timesheet-importer) | Informe de timesheets de Dynamics cargado para reporting | In |
| [Timely](./timely) | Clientes, proyectos, asignaciones y tipos de trabajo sincronizados con Timely; las horas registradas en Timely se convierten en timesheets (existen dos mecanismos de sincronización en paralelo; consulte la página) | Both |

---

### Creatividad y Colaboración {#creative--collaboration}

| Integración | Qué cubre | Dirección |
| --- | --- | --- |
| [ZiFlow](ziflow) | Las decisiones sobre las pruebas mueven la etapa del entregable; las pruebas también se pueden crear, ver y gestionar desde Skills Workflow | Both |
| [Microsoft Teams](microsoft-teams) | Publica una tarjeta en un canal de Teams ante cualquier evento configurado | Out |
| [Cloud Storage](cloud-storage/box) | Box, Google Drive y SharePoint: carpetas, cargas y vistas previas (la creación automática de carpetas de cliente está actualmente desactivada) | Both |
| [Sitecore](./sitecore) | Panel de envío de briefs de pedido más un panel de biblioteca de assets estrechamente relacionado con [Swivle](./swivle) | Both |
| [Swivle](./swivle) | Panel de búsqueda, exploración y carrito de la biblioteca de assets integrado en una Request | In |
| [Siphon](./siphon) | Reenvía los datos de un brief aprobado a un webhook externo, probablemente para crear un enlace compartido de Swivle | Out |

---

### Identidad y Acceso {#identity--access}

| Integración | Qué cubre | Dirección |
| --- | --- | --- |
| [Single Sign-On](./single-sign-on-sso) | Autenticación SAML 2.0 mediante Google Suite, Microsoft Entra u Okta | — |
| [Azure AD Blocker](azure-ad-blocker) | Bloquea las cuentas de Azure AD de los usuarios con timesheets atrasados y las desbloquea a petición | Out |

---

### Reporting y Datos {#reporting--data}

| Integración | Qué cubre | Dirección |
| --- | --- | --- |
| [Power BI](powerbi) | Exportaciones programadas de consultas como orígenes de datos de Power BI | Out |
| [Google Data Studio](google-data-studio) | Consultas de extracción de datos cargadas en Google BigQuery para crear informes en Google Data Studio (Looker Studio) | Out |
| [Custom Table Importer](custom-table-importer) | Archivos Excel cargados en tablas personalizadas | In |
| [API](api) | La Integration API y la Client API de Skills Workflow | Both |

---

### Referencias Cruzadas {#cross-references}

Algunos componentes y conexiones abarcan más de una página de integración de esta lista:

| Componentes | Dónde se documenta | Qué los vincula |
| --- | --- | --- |
| Módulo `Client and Agencies (Agency)` ↔ módulo `Client and Agencies (Client)` | [Client and Agencies](./client-and-agencies) | Dos tenants de Skills Workflow (el de una agencia y el de su cliente) que llaman cada uno a los endpoints de integration-workflow del otro para mantener sincronizados jobs, proyectos y comentarios. Se distribuye como dos paquetes del Marketplace y se documenta como una sola integración. |
| Módulo `WMS (Server)` ↔ módulo `WMS (Client)` | [WMS](./wms) | Dos mitades de un mismo puente hacia un Work Management System, que comparten la misma credencial de webhook `x-shared-secret`. Se distribuye como dos paquetes del Marketplace y se documenta como una sola integración. |
| Módulo `Visto` ↔ módulo `Zappier` | [Visto](./visto), [Zappier](./zappier) | Los componentes del paquete `Zappier` del Marketplace se llaman internamente `Visto-StageChanged` / `Visto-JobStageUpdate-Get` / `Visto-JobById-Get`: a pesar del nombre del paquete, es la mitad de salida de la integración con Visto, que entrega los datos de job y de etapa a Visto a través de un catch-hook de Zapier. |
| Módulo `Sitecore` ↔ módulo `Swivle` | [Sitecore](./sitecore), [Swivle](./swivle) | Los Workspaces `Content Library` de ambos módulos llaman a las mismas automatizaciones de integration-workflow subyacentes (búsqueda de assets, filtros) para lo que parece ser el mismo DAM. |
| Módulo `Box` ↔ módulo `Ziflow` | [Cloud Storage: Box](cloud-storage/box), [ZiFlow](ziflow) | `Box - Ziflow - Create temporary shared link` crea enlaces temporales a archivos de Box que se usan para llevar vistas previas a las pruebas de ZiFlow. |
| Módulo `SQL Server` | [VBD](vbd) | Todos los componentes del módulo `SQL Server` de la exportación del Marketplace se llaman internamente `VBD - ...`; está documentado en la página de VBD existente, cuya dirección se ha corregido de «Skills Workflow publica» a «Skills Workflow consulta periódicamente un feed externo de VBD» a partir de la exportación. |
| `AdSolutions` frente a `AdnNet` | [AdSolutions](./adsolutions), [AdnNet](adnet) | **No son la misma integración**, a pesar del nombre parecido: `AdSolutions` se conecta a «AdIntegra» (un sistema externo distinto); se indica aquí solo para evitar que se confundan. |

---

### Páginas de Producto y Referencias Técnicas {#product-pages-and-technical-references}

Cada integración tiene una **página de producto**: es a lo que enlazan las tablas anteriores. Explica de qué se ocupa la integración, qué tiene que proporcionar la agencia y qué se puede configurar.

La mayoría de las páginas incluyen también una sección de **Referencia Técnica** (o, en unos pocos casos, una página de Referencia Técnica aparte): la especificación de interfaz, con componentes, flujo de datos, endpoints externos y configuración. Está dirigida al equipo que implementa o diagnostica el intercambio, y no hace falta para entender o configurar la integración.
