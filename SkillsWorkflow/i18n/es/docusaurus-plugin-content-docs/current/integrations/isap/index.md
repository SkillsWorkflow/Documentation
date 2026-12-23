---
title: 'iSAP'
description: "iSAP es el back office de la agencia, basado en SAP."
sidebar_label: iSAP
---

### Descripción {#description}

iSAP es el back office de la agencia, basado en SAP. Esta integración mantiene los dos sistemas trabajando sobre el mismo libro de registro: las personas, los clientes y los productos que finanzas y administración mantienen en iSAP aparecen automáticamente en Skills Workflow, y los jobs que los equipos abren en Skills Workflow vuelven a iSAP para el cálculo de costes y la facturación.

El flujo de jobs funciona en **ambos sentidos**, que es lo que diferencia esta integración de un simple feed de datos maestros. Un job puede nacer en cualquiera de los dos sistemas y aun así quedar correctamente representado en el otro, y los dos se mantienen al día durante toda su vida, incluido el momento del cierre.

Para el detalle del día a día de cómo se comportan los jobs una vez que la integración está en marcha, consulte **[Job Maintenance](job-maintenance)**.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

Los datos se mueven como **archivos de texto por FTP**, usando dos conexiones distintas:

| Conexión | Dirección | Qué viaja por ella |
| --- | --- | --- |
| Envío | Skills Workflow → iSAP | Jobs |
| Recepción | iSAP → Skills Workflow | Empleados, clientes y productos, jobs |

Tener un servidor de envío y otro de recepción significa que la agencia puede mantener los intercambios de entrada y de salida en infraestructuras distintas, con credenciales distintas, sin compartir una carpeta para ambos.

Los archivos siguen una convención de nomenclatura fija, construida a partir del código de la empresa, un código de contenido de dos letras y un número de secuencia:

| Archivo | Contenido |
| --- | --- |
| `<CompanyCode>OE<sequence>.TXT` | Empleados |
| `<CompanyCode>OC<sequence>.TXT` | Clientes y productos |
| `<CompanyCode>OJ<sequence>.TXT` | Jobs |

El número de secuencia determina el orden de procesamiento, de modo que los archivos siempre se aplican en el orden en que iSAP los generó, aunque haya varios en espera. Una vez tratado, un archivo se mueve a una subcarpeta **Success** o **Failure**, por lo que nunca se procesa dos veces y la agencia puede ver qué ocurrió con cada entrega.

La integración se ejecuta de forma programada, empresa por empresa.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

**Empleados**

Los registros de empleados de iSAP se crean y se mantienen como Users y Employees en Skills Workflow, con su identificador de empleado, iniciales, nombre y apellidos, departamento, cargo, elemento organizativo, teléfono, correo electrónico, estado y fecha de inicio efectiva.

El archivo también marca el papel de cada persona en la estructura comercial: **Account Manager**, **Account Executive** y **Buyer**. Esas marcas importan más allá del registro de usuario: un job solo se puede exportar a iSAP si su Project Owner y su Job Creator están marcados como AM/AE, de modo que este feed es lo que hace posible el flujo de jobs de salida.

Los departamentos y las tipologías se crean cuando todavía no existen.

**Clientes y Productos**

El catálogo de clientes y productos se importa desde iSAP, con códigos, grupo de cuentas, nombres local y en inglés, direcciones, país, códigos postales, teléfono, referencia al padre, formas de pago y condiciones de pago.

**Jobs**

Los jobs abiertos en iSAP se importan a Skills Workflow, creando el proyecto y el job. Los jobs cerrados en iSAP se cierran en Skills Workflow, y la fecha de fin del job se fija en el día en que se cerró.

---

### Intercambio de Datos (Desde Skills Workflow) {#data-exchange-from-skills-workflow}

**Jobs**

Los jobs creados en Skills Workflow se escriben en un archivo de jobs y se envían a iSAP. Cada cambio posterior en el job también se envía, de modo que iSAP siempre tiene la versión actual.

La exportación es opcional y se activa por empresa con el ajuste **Export Job**. También se puede limitar a los jobs marcados explícitamente para integración, y no a todos los jobs, con **Send Only To Integrate**; es útil cuando solo una parte del trabajo de la agencia debe llegar al back office.

---

### Ajustes que Controla la Agencia {#settings-the-agency-controls}

La integración se configura por empresa, desde el área de ajustes de integración de Skills Workflow:

| Ajuste | Qué hace |
| --- | --- |
| Send FTP Host / Port / Username / Password / Directory | La conexión por la que se envían los jobs |
| Receive FTP Host / Port / Username / Password / Directory | La conexión de la que se recogen los archivos |
| Export Job | Si los jobs se envían o no a iSAP |
| Send Only To Integrate | Limita la exportación a los jobs marcados para integración |
| Job File Sequence | El número de secuencia que usará el siguiente archivo de jobs de salida |
| Project Open Workflow State Name | La etapa en la que se coloca un proyecto al abrirse |
| Project Close Workflow State Name | La etapa que representa un proyecto cerrado |
| Job Open Workflow State Name | La etapa en la que se coloca un job al abrirse |
| Job Close Workflow State Name | La etapa, o las etapas separadas por `;`, que representan un job cerrado |
| Account Executive Id | El campo que identifica al Account Executive |
| Account Manager Id | El campo que identifica al Account Manager |
| Leave Responsibles | Usuarios, separados por `;`, cuya asignación de responsable no debe cambiar la integración |
| End Date Days | Con cuánta antelación puede fijarse la fecha de fin de un job |
| Continue On First Error | Si un registro con error detiene el archivo o la ejecución continúa |
| Administrator Mail | Dirección que recibe las notificaciones de error de esta empresa |
| Log Level Type | Cuánto detalle se escribe en el registro de la integración |

Los ajustes de estado del workflow son los que permiten a cada agencia asignar sus propios nombres de etapa a los conceptos de abierto y cerrado que espera iSAP, sin verse obligada a usar nombres de etapa fijos.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- Dos endpoints FTP, uno al que enviar y otro del que recoger, con directorios y credenciales para cada uno.
- Las exportaciones de iSAP entregadas en el directorio de recepción, siguiendo la convención de nomenclatura de archivos anterior.
- El código de empresa usado en iSAP.
- Confirmación de qué etapas del workflow cuentan como abierto y cerrado para los proyectos y para los jobs.
- Confirmación de qué campos de usuario contienen el Account Manager y el Account Executive.
- Una dirección de correo electrónico de administrador para recibir las notificaciones de la integración.

---

### Supervisión y Gestión de Errores {#monitoring-and-error-handling}

Cada ejecución escribe en el registro de la integración dentro de Skills Workflow, con el nivel de detalle elegido en **Log Level Type**. El registro se vacía al inicio de cada ejecución.

Se envía un correo electrónico de resumen a la dirección configurada en **Administrator Mail**. Que un registro con error aborte o no el resto del archivo es decisión de la agencia, mediante **Continue On First Error**: el procesamiento estricto es adecuado para un primer despliegue, donde un registro incorrecto debe detenerlo todo e investigarse; el procesamiento permisivo es adecuado para el régimen estable, donde una fila mal formada no debe retrasar el trabajo del día.

Un archivo que no se ha podido importar por completo se mueve a la carpeta **Failure** y se puede volver a entregar una vez resuelto el problema de fondo.

---

### Conviene Saber {#good-to-know}

- Un job no se exportará si su Project Owner y su Job Creator no están marcados como Account Manager / Account Executive en iSAP. Es la causa más habitual de errores de integración en esta interfaz.
- iSAP es la fuente de verdad de empleados, clientes y productos. Los cambios manuales en esos registros en Skills Workflow serán sobrescritos.
- Los jobs son compartidos. Cualquiera de los dos sistemas puede abrir uno, y cerrarlo en un lado lo cierra en el otro.
- **Job File Sequence** forma parte del contrato con iSAP. Cambiarlo manualmente hará que los archivos lleguen desordenados.
