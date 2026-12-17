---
id: personal-access-tokens
title: Tokens de acceso personal
description: "Cree, copie y revoque un token de acceso personal en su perfil de Skills Workflow y úselo para llamar a la API de Skills Workflow como usted mismo desde un script o una integración."
sidebar_label: Tokens de acceso personal
sidebar_position: 5
---

Un token de acceso personal permite que un script o una integración llame a la API de Skills Workflow como usted, sin su contraseña. Toda llamada hecha con el token se ejecuta como su usuario, con los roles que tenga en el momento de la llamada. Cuando un administrador añade o quita uno de sus roles, los tokens que ya creó reciben el cambio de inmediato.

Quien tenga el token puede actuar como usted. Guárdelo con el mismo cuidado que una contraseña.

Para una integración que se ejecuta sin intervención, cree un usuario dedicado, dele los roles que la integración necesita, inicie sesión como ese usuario y cree el token allí. Consulte [Autenticación de la API](/docs/build-and-extend/api/api-authentication).

## Crear un token

1. Abra el menú bajo su imagen, arriba a la derecha, y elija **Perfil**.

    <figure>

    ![img-box-shadow-sm](/img/administration/users/personal-access-tokens/profile-menu.png)
    <figcaption>Perfil en el menú bajo su imagen.</figcaption>

    </figure>

2. Abra la pestaña **Tokens de acceso personal**.
3. Haga clic en **Crear token**.
4. Escriba un **Nombre** que indique dónde se usará el token.
5. Elija cuándo caduca en **Caduca en**: **30 días**, **90 días**, **1 año** o **Fecha personalizada…**. El formulario se abre con **90 días** y muestra la fecha de caducidad bajo el campo.

    <figure>

    ![img-box-shadow-popup](/img/administration/users/personal-access-tokens/create-token.png)
    <figcaption>El nombre del token y su duración. La fecha bajo el campo es la fecha de caducidad, en UTC.</figcaption>

    </figure>

6. Haga clic en **Crear token**.

El token aparece una sola vez, ya copiado al portapapeles. Péguelo donde su script o integración guarda sus secretos antes de hacer clic en **Hecho**. Use **Copiar de nuevo** si el portapapeles se sobrescribió.

<figure>

![img-box-shadow-popup](/img/administration/users/personal-access-tokens/copy-token.png)
<figcaption>El token nuevo, que se muestra solo esta vez. Su valor está oculto en esta imagen.</figcaption>

</figure>

Cuando cierra la ventana, nadie puede volver a ver el token, usted incluido. Si se pierde, revóquelo y cree uno nuevo.

Cuando su usuario tiene una dirección de correo electrónico válida, Skills Workflow le envía un correo cada vez que se crea un token para su cuenta, y otra vez cuando a un token le faltan siete días para caducar.

## Usar el token

Envíe el token en el encabezado `Authorization` de cada solicitud, después de `Bearer `:

```http
Authorization: Bearer <your token>
```

El token empieza por `swp_`. Solo funciona en el encabezado `Authorization` y solo con el prefijo `Bearer `. Consulte [Introducción a la API de Skills Workflow](/docs/build-and-extend/api/api-getting-started) para una primera llamada.

## Ver sus tokens

La pestaña **Tokens de acceso personal** muestra todos los tokens que creó.

<figure>

![img-box-shadow](/img/administration/users/personal-access-tokens/token-list.png)
<figcaption>Sus tokens, del más reciente al más antiguo.</figcaption>

</figure>

| Columna | Muestra |
| --- | --- |
| **Nombre** | El nombre que dio al token. |
| **Token** | `swp_` y los últimos cuatro caracteres, suficientes para reconocerlo. |
| **Estado** | **Activo**, **Caducado** o **Revocado**. |
| **Creado** | El día en que lo creó. |
| **Caduca (UTC)** | El día en que deja de funcionar. |
| **Último uso** | Cuándo se usó por última vez, o **Nunca**. |

## Revocar un token

1. En la pestaña **Tokens de acceso personal**, haga clic en el icono de revocar al final de la fila del token.
2. Confirme con **Revocar**.

<figure>

![img-box-shadow-popup](/img/administration/users/personal-access-tokens/revoke-confirm.png)
<figcaption>Todo lo que use un token revocado deja de funcionar de inmediato.</figcaption>

</figure>

El token permanece en la lista con el estado **Revocado**. Una solicitud enviada con él recibe `401 Unauthorized`.

Revoque un token en cuanto crea que otra persona puede tenerlo, y cuando el script o la integración que lo usaba se retire.

## Reglas y límites

- Un token dura como máximo 365 días y como mínimo hasta mañana. Para mantener una integración en marcha, cree un token nuevo antes de que caduque el anterior y sustitúyalo donde se use.
- El nombre es obligatorio, tiene como máximo 100 caracteres y debe ser distinto de los nombres de sus otros tokens activos.
- Un usuario puede tener como máximo 50 tokens activos.
- Un token deja de funcionar cuando caduca, cuando se revoca y cuando se desactiva a su usuario.
- Los tokens se crean y se revocan solo en la aplicación web, con la sesión iniciada como usted mismo. Una solicitud hecha con un token no puede crear ni revocar tokens, y no puede gestionar tokens con la sesión iniciada mediante **Ingresa como delegado**.
- Una solicitud hecha con un token no puede cambiar el nombre de usuario, el correo electrónico ni los nombres de inicio de sesión de un usuario. Recibe `403` con *This operation is not available with a personal access token.*

## Cuando falta la pestaña

Los tokens de acceso personal dependen del entorno. Si su perfil no tiene la pestaña **Tokens de acceso personal**, o la pestaña muestra *Los tokens de acceso personal no están disponibles en este entorno.*, póngase en contacto con el soporte de Skills Workflow.

## Artículos relacionados

- [Introducción a la API de Skills Workflow](/docs/build-and-extend/api/api-getting-started)
- [Autenticación de la API](/docs/build-and-extend/api/api-authentication)
- [Segundo paso al iniciar sesión](/docs/administration/users/second-sign-in-step)
- [System Roles and Profiles](/docs/administration/system-roles-profiles)
