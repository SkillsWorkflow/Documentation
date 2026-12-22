---
id: sign-in-as-a-delegate
title: Iniciar sesión como delegado
description: "Un delegado inicia sesión con su propio usuario y contraseña y después trabaja en Skills Workflow como el usuario al que representa."
sidebar_label: Iniciar sesión como delegado
---

Un delegado es un usuario autorizado a iniciar sesión en nombre de otro usuario. El delegado introduce su propio usuario y contraseña y después trabaja como ese usuario.

## Requisitos previos {#prerequisites}

- Usted es uno de los delegados del usuario al que representa. Añadir un delegado a un usuario requiere el rol `UserCreate`, y quitarlo requiere `UserWrite`.
- El usuario al que representa está activo.

## Cómo se usa {#how-to-use}

1. En la página de inicio de sesión, introduzca su propio **Nombre de Usuario** y su **Contraseña**.
2. Marque **Ingresa como delegado**. La opción aparece al salir del campo **Nombre de Usuario**.
3. En **Usuario Delegado**, introduzca el nombre de usuario del usuario al que representa.
4. Inicie sesión.

## Reglas y comportamiento {#rules-and-behaviour}

- **Ingresa como delegado** se ofrece a los usuarios que son delegados de al menos un usuario.
- Durante la sesión trabaja como el usuario al que representa, con los roles y permisos de ese usuario.
- Las hojas de tiempo cambiadas durante la sesión guardan un registro del delegado que las cambió.
- El inicio de sesión falla cuando el usuario indicado en **Usuario Delegado** no existe o está inactivo, o cuando usted no es uno de los delegados de ese usuario.
- Con **Ingresa como delegado** sin marcar, o **Usuario Delegado** vacío, inicia sesión como usted mismo.

## Artículos relacionados {#related-articles}

- [Segundo paso al iniciar sesión](/docs/administration/users/second-sign-in-step)
- [Recuperación de contraseña mediante la opción "Forgot your password"](/docs/administration/users/forgot-your-password)
