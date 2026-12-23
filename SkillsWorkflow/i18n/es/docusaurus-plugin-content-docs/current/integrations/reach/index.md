---
title: 'Reach'
description: "Integración con Reach (SAP SuccessFactors): alta de usuarios en Skills Workflow a partir de archivos CSV entregados por SFTP."
sidebar_label: Reach
sidebar_position: 1
---

### Descripción {#description}

Reach (SAP SuccessFactors) es el sistema de RR. HH. de la agencia. Esta integración se ocupa del alta de usuarios: las personas que existen en RR. HH. son las personas que existen en Skills Workflow, y se mantienen al día cuando se incorporan, cambian de puesto y se van, sin que RR. HH. ni IT mantengan una segunda lista.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

Los datos se mueven como **archivos CSV a través de un servidor SFTP**. El servidor lo configura la agencia, que proporciona las credenciales a Skills Workflow.

Los archivos se separan por finalidad:

- Los archivos que transportan datos van en el directorio **Data**.
- Los archivos que solicitan un proceso van en el directorio **Process**.

Cada nombre de archivo identifica quién lo originó y qué contiene, de modo que ambas partes distinguen de un vistazo si un archivo es de entrada, de salida, de datos, un comando de proceso o un resultado. El formato exacto está en la referencia técnica.

---

### Qué se Intercambia {#what-is-exchanged}

**User Accounts**: el registro de personas que da de alta y mantiene a los usuarios en Skills Workflow.

Los datos de Reach se capturan una vez al día, y el archivo se entrega al menos una vez al día, a veces más. Cada entrega contiene **solo los usuarios cuyos datos han cambiado**, lo que mantiene los archivos pequeños y el procesamiento rápido. Cada archivo nuevo sustituye la información de los anteriores.

---

### Qué Debe Proporcionar la Agencia {#what-the-agency-needs-to-provide}

- Un servidor SFTP con los directorios **Data** y **Process**, y credenciales para Skills Workflow.
- La exportación de usuarios de Reach entregada en el directorio Data, siguiendo la convención de nomenclatura de archivos acordada.
- Un acuerdo sobre qué identificador vincula a una persona entre los dos sistemas.

---

### Conviene Saber {#good-to-know}

- Reach es la fuente de verdad de los datos de personas que envía. Los cambios manuales hechos en Skills Workflow en esos campos serán sobrescritos por el siguiente archivo.
- Los archivos se consumen y se eliminan una vez procesados, sea cual sea el resultado.
- El sufijo del nombre del archivo es una marca de tiempo, que determina el orden de procesamiento cuando hay varios archivos en espera, de modo que una entrega retrasada se aplica igualmente en la secuencia correcta.
- Como solo se envían los usuarios modificados, una persona que falta en un archivo no ha sido eliminada; simplemente no ha cambiado.

---

Para las reglas de nomenclatura de archivos, las plantillas CSV y las descripciones campo a campo, consulte la **[Referencia Técnica](./reference)**.
