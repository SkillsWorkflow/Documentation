---
id: gsp-dynamic-timesheet-importer
title: 'GSP Dynamics Timesheet Importer'
description: "El GSP Dynamics Timesheet Importer carga el informe de timesheets de Dynamics en una tabla personalizada de Skills Workflow para vistas, informes y dashboards."
sidebar_label: GSP Timesheet Importer
---

### Descripción {#description}

Cuando los timesheets se registran en Dynamics y no en Skills Workflow, la agencia sigue necesitando ver ese tiempo dentro de la plataforma, junto a los proyectos, los clientes y los datos financieros, para informar sobre utilización, facturabilidad y horas entregadas.

Este importador se encarga de ello. Recoge el informe de timesheets de Dynamics y lo carga en una [tabla personalizada](../administration/custom-tables) de Skills Workflow, donde lo pueden usar vistas, informes y dashboards como cualquier otro dato de la plataforma.

Es un feed de reporting. No crea timesheets en Skills Workflow y no afecta a las aprobaciones ni a la facturación.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El importador se ejecuta automáticamente, **una vez al día**.

En cada ejecución:

1. Se conecta al servidor SFTP donde se publica el informe de Dynamics y busca el archivo del informe de timesheets.
2. Lee el año en el nombre del archivo.
3. Vacía la tabla personalizada correspondiente y carga el archivo en ella.
4. Mueve el archivo procesado a una carpeta **Success** o **Failure**.
5. Envía un resumen de la ejecución por correo electrónico.

Las filas se cargan por lotes, por lo que un año completo de datos de timesheets se carga sin agotar el tiempo de espera.

---

### Cómo Llegan los Datos a Skills Workflow {#how-the-data-lands-in-skills-workflow}

**Una tabla por año.** El año se toma del nombre del archivo y se añade al nombre de la tabla, de modo que cada año de datos de timesheets vive en su propia tabla personalizada. Esto mantiene las tablas en un tamaño manejable y permite recargar un solo año sin tocar los demás.

**Cada carga sustituye el año.** La tabla de ese año se vacía antes de cargar el archivo, por lo que siempre refleja el último informe y no acumula duplicados. Por tanto, el informe tiene que estar completo para el año que cubre.

**Qué contiene cada fila:**

| Grupo | Campos |
| --- | --- |
| Empleado | Employee Name, Employee ID, Reach ID, Title, Employee Division, Department, Division Code |
| Cliente y trabajo | Client, Company, Product, Project Code, Project Name, Project Group Name |
| Periodo | Transaction Month/Year, Week Number, Period Type, Time Sheet Date, Posting Date, Timesheet Status |
| Categoría | Category Code, Category Name, Line Property, Transaction Text |
| Horas y valor | Hours, Client Hours, Non Client Hours, Billing Rate, Billable Amount, Actuals |
| Totales | Total Hours, Total Hours Client, Total Hours Non Client, Total Billable Amount, Total Billing Value |

---

### Ajustes que Controla la Agencia {#settings-the-agency-controls}

| Ajuste | Qué hace |
| --- | --- |
| Host / Port | Dirección del servidor SFTP donde se publica el informe |
| Username / Password | Credenciales con las que se conecta el importador |
| Path | Carpeta que contiene el informe |
| Filename Contains | Identifica el informe de timesheets entre los archivos de esa carpeta |
| File Extension | Qué archivos se recogen |
| Custom Table Name | Nombre base de la tabla personalizada; el año se añade a él |
| Administrator Mail | Dirección que recibe el resumen de la ejecución |

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- El servidor SFTP, la carpeta y las credenciales donde se publica el informe de Dynamics.
- Una exportación diaria del informe entregada en esa carpeta, con el año en el nombre del archivo.
- Una dirección de correo electrónico para recibir los resúmenes de ejecución.

---

### Supervisión y Gestión de Errores {#monitoring-and-error-handling}

Cada ejecución envía un correo electrónico de resumen con cuántas filas se eliminaron, cuántas se cargaron, los avisos o errores y el tiempo total de ejecución.

Un archivo que no se ha podido importar por completo se mueve a la carpeta **Failure** y se puede corregir y volver a entregar. Un archivo importado correctamente se mueve a **Success**, lo que mantiene limpia la carpeta de trabajo y deja a la agencia un registro de lo que se ha procesado.

---

### Conviene Saber {#good-to-know}

- Es un feed de reporting de solo lectura. A partir de él no se crea, aprueba ni factura nada en Skills Workflow.
- El año del nombre del archivo determina qué tabla se sustituye. Un archivo con el año equivocado en su nombre sobrescribirá el año de datos equivocado.
- El informe debe estar completo para su año, porque la tabla se vacía antes de cada carga.
- El importador se ejecuta una vez al día, por lo que los datos de Skills Workflow son tan recientes como el último informe entregado.
