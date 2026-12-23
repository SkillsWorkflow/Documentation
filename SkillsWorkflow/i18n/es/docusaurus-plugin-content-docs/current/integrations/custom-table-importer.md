---
id: custom-table-importer
title: 'Custom Table Importer'
description: "El Custom Table Importer vigila una carpeta y convierte cada archivo Excel depositado en ella en una tabla personalizada de Skills Workflow."
sidebar_label: Custom Table Importer
---

### Descripción {#description}

Las agencias necesitan con frecuencia tener en Skills Workflow datos que no proceden de ningún sistema conectado: una tarifa, un plan de medios, un desglose de presupuesto, una lista de un cliente, un informe exportado desde otra herramienta. Crear una integración dedicada para cada uno de ellos rara vez compensa, pero volver a teclearlos es peor.

El Custom Table Importer resuelve eso. Vigila una carpeta, y cada archivo Excel depositado en ella se convierte en una [tabla personalizada](../administration/custom-tables) dentro de Skills Workflow, disponible para vistas, informes y dashboards como cualquier otro dato de la plataforma. Sin proyecto de integración y sin desarrollo: la agencia exporta una hoja de cálculo y la deposita en una carpeta.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

El importador se ejecuta automáticamente, **una vez por hora**, sobre una carpeta acordada con la agencia.

En cada ejecución:

1. Busca en la carpeta los archivos que coinciden con la extensión y el filtro de nombre de archivo configurados.
2. Lee la primera hoja de cada archivo y usa la fila de encabezado configurada para dar nombre a las columnas.
3. Crea la tabla personalizada en Skills Workflow (el nombre de la tabla procede del nombre del archivo, hasta el primer dígito) y carga las filas en ella.
4. Mueve el archivo procesado a una subcarpeta **Success** o **Failure**.
5. Envía un resumen de la ejecución por correo electrónico.

Las filas se cargan por lotes, por lo que las hojas de cálculo grandes se procesan sin agotar el tiempo de espera.

---

### Cómo Llegan los Datos a Skills Workflow {#how-the-data-lands-in-skills-workflow}

**El nombre del archivo decide el nombre de la tabla.** Todo lo que hay hasta el primer dígito del nombre del archivo pasa a ser el nombre de la tabla personalizada. Esto permite a la agencia entregar la misma tabla repetidamente, por ejemplo una exportación con fecha, y que siempre llegue al mismo sitio.

**La fila de encabezado decide las columnas.** La fila configurada como encabezado aporta los nombres de las columnas; las filas situadas debajo pasan a ser las filas de la tabla.

**Cada carga sustituye a la anterior.** La tabla personalizada se vuelve a crear en cada importación, por lo que la tabla siempre refleja el último archivo y no acumula versiones anteriores. Esto también significa que el archivo tiene que estar completo: es una sustitución total, no una actualización de filas individuales.

**El texto tiene un límite.** Los valores de más de 100 caracteres se truncan al almacenarse.

---

### Ajustes que Controla la Agencia {#settings-the-agency-controls}

| Ajuste | Qué hace |
| --- | --- |
| Directory Path | La carpeta que se vigila |
| File Extension | Qué archivos se recogen |
| Filename Contains | Filtro opcional, para importar solo los archivos que coinciden |
| File Row Header | Qué fila de la hoja contiene los nombres de las columnas |
| Chunk Size | Cuántas filas se envían por lote |
| Administrator Mail | Dirección que recibe el resumen de la ejecución |

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- La carpeta donde se depositarán los archivos, accesible para el importador.
- Un acuerdo sobre la nomenclatura de los archivos, para que cada archivo llegue a la tabla personalizada prevista.
- La fila que contiene los encabezados de columna, si no es la primera.
- Una dirección de correo electrónico para recibir los resúmenes de ejecución.

---

### Supervisión y Gestión de Errores {#monitoring-and-error-handling}

Cada ejecución envía un correo electrónico de resumen con el número de filas cargadas, los avisos, los errores y el tiempo total de ejecución.

Un archivo que no se ha podido importar por completo se mueve a la subcarpeta **Failure** y se puede corregir y depositar de nuevo. Un archivo importado correctamente se mueve a **Success**, lo que mantiene limpia la carpeta de trabajo y deja a la agencia un registro de lo que se ha procesado.

---

### Conviene Saber {#good-to-know}

- Solo se lee la **primera hoja** de cada archivo. Las hojas adicionales se ignoran.
- La importación es una sustitución total de la tabla. Todo lo que se elimina del archivo desaparece de la tabla personalizada en la siguiente ejecución.
- Como la estructura de la tabla se deriva del archivo, cambiar las columnas de la hoja de cálculo cambia las columnas en Skills Workflow, lo que afectará a cualquier vista o informe construido sobre ella.
- El importador se ejecuta cada hora, por lo que un archivo depositado justo después de una ejecución se recogerá en la siguiente.
