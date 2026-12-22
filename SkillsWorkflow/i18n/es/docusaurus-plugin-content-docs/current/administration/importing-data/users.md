---
id: users
title: Usuarios
description: "Importa usuarios desde un archivo. La importación crea cada usuario y lo asocia a la empresa, división, departamento y tipología."
sidebar_label: Usuarios
sidebar_position: 8
---

import ReactPlayer from 'react-player';

El proceso de importación de usuarios incluirá:

- Crear un usuario
- Asociar al usuario con la empresa, división, departamento y tipología.

<ReactPlayer controls url='https://youtu.be/iYVZw8EZpLc' />

:::caution
Para importar los datos con éxito, asegúrate de que no haya entradas duplicadas en el sistema.

La siguiente combinación debe ser única:

- Username | Name | IsActive | Company | Division | Department | DepartmentType| Typology
  :::

Preparando tu archivo de datos:

- Formatea correctamente tu archivo de datos de usuarios para una importación sin problemas.
- Asegúrate de que los datos estén organizados y estructurados en un formato compatible.
- Verifica que todos los campos obligatorios estén incluidos y completados correctamente.
- Considera cualquier guía específica de formato de datos o restricciones mencionadas en la documentación del sistema.
- Revisa cuidadosamente la existencia de inconsistencias o errores en los datos para evitar problemas durante el proceso de importación.

### FAQ

#### ¿Cómo puedo verificar entradas duplicadas?

Para verificar usuarios duplicados, siga los pasos a continuación:

1. Accede a la lista de usuarios.
2. Exporta todos los datos a un archivo .xls.
3. Abre el archivo .xls y busca entradas duplicadas.
4. Haz una nota de las entradas duplicadas que deben ser eliminadas.
5. Regresa a la lista de usuarios
6. Elimina las entradas duplicadas.
