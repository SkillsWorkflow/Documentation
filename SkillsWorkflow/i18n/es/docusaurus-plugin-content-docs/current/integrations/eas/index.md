---
title: 'EAS'
description: "EAS contiene los datos maestros de personas y comerciales de la agencia."
sidebar_label: EAS
sidebar_position: 1
---

### Descripción {#description}

EAS contiene los datos maestros de personas y comerciales de la agencia. Esta integración mantiene Skills Workflow alineado con él, de modo que la plataforma siempre refleja la organización tal como EAS la conoce (las personas correctas, en los departamentos correctos, trabajando en los clientes y productos correctos) sin que nadie mantenga dos listas.

Es la más amplia de las integraciones basadas en archivos: cubre tanto la parte de personas como la parte comercial, y devuelve resultados para que la agencia pueda ver qué ocurrió con cada entrega.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

Los datos se mueven como **archivos JSON a través de un servidor SFTP**. El servidor lo configura la agencia, que proporciona las credenciales a Skills Workflow.

Los archivos se separan por finalidad:

- Los archivos que transportan datos van en el directorio **Data**.
- Los archivos que solicitan un proceso van en el directorio **Process**.

Cada nombre de archivo identifica quién lo envió y qué contiene, de modo que ambas partes distinguen de un vistazo si un archivo es de entrada, de salida, de datos, un comando de proceso o un resultado. La convención de nomenclatura forma parte del contrato entre los dos sistemas; el formato exacto está en la referencia técnica.

---

### Qué se Intercambia {#what-is-exchanged}

| Área | Qué cubre |
| --- | --- |
| Usuarios | Las personas que necesitan acceso a Skills Workflow, con su empresa, departamento, responsable y horas de trabajo |
| Ausencias | Saldos de ausencias, para que la disponibilidad en Skills Workflow refleje el derecho de cada persona |
| Timesheets | Datos de tiempo intercambiados entre los dos sistemas |
| Grupos de clientes | La estructura de agrupación por encima de los clientes |
| Clientes | El catálogo de clientes |
| Productos | El catálogo de productos, bajo sus clientes |
| Job Jackets | La estructura de jobs |
| Data Results | El resultado de cada archivo procesado, devuelto para que la agencia pueda confirmar qué funcionó y qué no |

El feed **Data Results** es lo que hace auditable esta integración: la agencia no tiene que suponer que una entrega funcionó, porque recibe un archivo que indica el resultado.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- Un servidor SFTP con los directorios **Data** y **Process**, y credenciales para Skills Workflow.
- Las exportaciones de EAS entregadas en esos directorios, siguiendo la convención de nomenclatura de archivos acordada.
- Un acuerdo sobre qué identificadores vinculan a una persona, un cliente o un producto entre los dos sistemas.

---

### Conviene Saber {#good-to-know}

- Los archivos se consumen y se eliminan una vez procesados, sea cual sea el resultado: el resultado se comunica a través del feed Data Results y no dejando el archivo en su sitio.
- El sufijo del nombre del archivo es una marca de tiempo, que también determina el orden de procesamiento cuando hay varios archivos del mismo tipo en espera.
- EAS es la fuente de verdad de los datos que envía. Los cambios manuales hechos en Skills Workflow sobre esos registros serán sobrescritos por el siguiente archivo.

---

Para las reglas de nomenclatura de archivos, las plantillas JSON y las descripciones campo a campo, consulte la **[Referencia Técnica](./reference)**.
