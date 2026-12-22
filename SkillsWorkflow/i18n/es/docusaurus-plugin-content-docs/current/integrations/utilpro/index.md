---
title: 'UtilPro'
description: "UtilPro es el sistema de RR. HH. y nóminas de la agencia."
sidebar_label: UtilPro
sidebar_position: 1
---

### Descripción {#description}

UtilPro es el sistema de RR. HH. y nóminas de la agencia. Esta integración se ocupa del alta de usuarios: las personas que existen en RR. HH. son las personas que existen en Skills Workflow, con el departamento, la tipología y la línea jerárquica que RR. HH. ya mantiene, de modo que nadie tiene que mantener al día una segunda lista.

También transporta las reglas de tiempo de trabajo (horas diarias y semanales requeridas, horas máximas, umbrales de horas extra), que es lo que permite medir los timesheets, la capacidad y el resourcing en Skills Workflow con respecto al contrato real de cada persona y no a un estándar supuesto.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

Los datos se mueven como **archivos CSV a través de un servidor SFTP**. El servidor lo configura la agencia, que proporciona las credenciales a Skills Workflow.

Los archivos se separan por finalidad:

- Los archivos que transportan datos van en el directorio **Data**.
- Los archivos que solicitan un proceso van en el directorio **Process**.

Una vez tratado, un archivo se mueve a una carpeta **Success** o **Failure**, por lo que nunca se procesa dos veces y la agencia siempre puede ver qué ocurrió con una entrega determinada.

---

### Qué se Intercambia {#what-is-exchanged}

**Users**: se entregan al menos una vez al día, a partir de los datos de UtilPro. Cada archivo sustituye la información de los anteriores.

El registro contiene tres tipos de información:

| Grupo | Qué cubre |
| --- | --- |
| Identidad y acceso | Nombre de usuario, correo electrónico, cuenta SSO, identificadores externos, estado activo |
| Organización | Empresa, departamento, división, tipología y grupo de tipología, tipo de usuario y el responsable de la persona |
| Tiempo de trabajo | Horas máximas, horas diarias y semanales requeridas, umbral de horas extra y marca de horas extra pagadas, fecha de contratación, fecha de inicio y fecha de expiración |

La **fecha de inicio** es distinta de la fecha de contratación: es la fecha a partir de la cual se espera que la persona rellene timesheets en Skills Workflow, que a menudo es posterior al día en que se incorporó.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- Un servidor SFTP con los directorios **Data** y **Process**, y credenciales para Skills Workflow.
- La exportación de usuarios de UtilPro entregada en el directorio Data, siguiendo la convención de nomenclatura de archivos acordada.
- Un acuerdo sobre qué identificadores vinculan a una persona, un departamento y una tipología entre los dos sistemas.

---

### Conviene Saber {#good-to-know}

- UtilPro es la fuente de verdad de los datos de personas que envía. Los cambios manuales hechos en Skills Workflow en esos campos serán sobrescritos por el siguiente archivo.
- El sufijo del nombre del archivo es una marca de tiempo, que determina el orden de procesamiento cuando hay varios archivos en espera.
- Un archivo que falla se mueve a la carpeta **Failure** y se puede corregir y volver a entregar.

---

Para las reglas de nomenclatura de archivos, la plantilla CSV y las descripciones campo a campo, consulte la **[Referencia Técnica](./reference)**.
