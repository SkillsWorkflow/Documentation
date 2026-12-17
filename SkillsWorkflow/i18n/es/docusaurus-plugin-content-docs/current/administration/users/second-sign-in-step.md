---
id: second-sign-in-step
title: Segundo paso al iniciar sesión
description: "Exigir a un usuario un código de 6 dígitos enviado por correo electrónico después de la contraseña, y lo que ese usuario ve al iniciar sesión en Skills Workflow."
sidebar_label: Segundo paso al iniciar sesión
---

Un usuario con el segundo paso del inicio de sesión activado introduce un código de 6 dígitos después de la contraseña. Skills Workflow envía el código a la dirección de correo electrónico del usuario. Un administrador activa el paso para cada usuario.

## Disponibilidad

- El paso se aplica a los inicios de sesión con nombre de usuario y contraseña. A quien inicia sesión mediante SSO no se le pide código.
- El usuario necesita una dirección de correo electrónico válida en **Mail**.
- No se puede activar para un usuario marcado como **Solo SSO**.
- El tenant necesita la versión 30 o posterior del workspace **Info**. Consulte [Instalar componentes del Marketplace](/docs/administration/system/install-from-marketplace).

## Exigir el segundo paso a un usuario

1. Abra **Mantenimiento** y entre en **Usuarios**.
2. Abra el usuario.
3. En **Info**, en la pestaña **Detalles**, active **Exigir segundo paso al iniciar sesión**.
4. Guarde.

<figure>

![img-box-shadow-popup](/img/administration/users/second-sign-in-step-switch.png)
<figcaption>Exigir segundo paso al iniciar sesión, en el Info del usuario</figcaption>
</figure>

El código se pide al usuario en el siguiente inicio de sesión con contraseña.

El guardado se rechaza en dos casos:

- El usuario no tiene una dirección de correo electrónico válida: "El segundo paso del inicio de sesión requiere una dirección de correo electrónico válida." Rellene primero **Mail**.
- El usuario es **Solo SSO**: "El segundo paso del inicio de sesión no puede ser obligatorio para un usuario que inicia sesión solo con SSO."

Mientras el paso esté activado, **Mail** no puede quedar vacío. Los usuarios no pueden desactivar el paso para sí mismos.

## Iniciar sesión con el código

Después del nombre de usuario y la contraseña, la página de inicio de sesión muestra **Revisa tu correo electrónico** y la dirección a la que se envió el código, parcialmente oculta.

<figure>

![img-box-shadow](/img/administration/users/second-sign-in-step-code.png)
<figcaption>Revisa tu correo electrónico, con las seis casillas para el código</figcaption>
</figure>

1. Abra el correo con el asunto "Su código de inicio de sesión".
2. Escriba o pegue los 6 dígitos.
3. Seleccione **Verificar**.

La página de inicio de sesión de la aplicación web y la del portal piden el código.

### Reglas del código

- Un código es válido durante 10 minutos y funciona una vez.
- Después de 5 códigos incorrectos, la página muestra "Demasiados códigos incorrectos. Vuelva a iniciar sesión con su contraseña."
- **Enviar un código nuevo** queda disponible 60 segundos después del envío del último código. El código anterior deja de funcionar.
- El código debe introducirse en los 30 minutos siguientes a la contraseña. Pasado ese tiempo, la página muestra "Este inicio de sesión ha caducado. Vuelva a iniciar sesión con su contraseña."
- Un usuario puede fallar 10 códigos y recibir 10 correos con código en una hora. Superado uno de los límites, la página muestra "Demasiados intentos. Inténtelo de nuevo más tarde." durante una hora.

## Recordar este navegador

Cuando el tenant lo permite, la página del código ofrece **Recordar este navegador durante N días**. Con la casilla marcada, a ese navegador no se le vuelve a pedir código durante ese número de días.

- Un usuario puede tener 10 navegadores recordados. El undécimo sustituye al más antiguo.
- Todos los navegadores recordados de un usuario se olvidan cuando cambia la contraseña, cuando un administrador restablece la contraseña y cuando se desactiva **Exigir segundo paso al iniciar sesión**.
- Borrar los datos del sitio en el navegador también hace que ese navegador se olvide.

## Reglas y comportamiento

- Con **Ingresa como delegado**, el paso sigue a la persona que inicia sesión. A un delegado sin el paso no se le pide código, aunque actúe por un usuario que lo tiene.
- Restablecer la contraseña no quita el paso. El código se pide al usuario en el siguiente inicio de sesión.
- A una aplicación que inicia sesión con nombre de usuario y contraseña también se le pide el código. Use un [token de acceso personal](/docs/administration/users/personal-access-tokens) en las integraciones que se ejecutan sin intervención.

## Configuración

El número de días que un navegador queda recordado se define para todo el tenant.

1. Abra el workspace **Configuración** desde su perfil.
2. En la pestaña **Seguridad**, defina **Recordar el navegador para el segundo paso (días, 0 = preguntar siempre)**.
3. Guarde.

Se aceptan valores de 0 a 90. Con 0, **Recordar este navegador** no se ofrece y todos los inicios de sesión con contraseña piden código.

## Artículos relacionados

- [Política de contraseñas](/docs/administration/users/password-policy)
- [Recuperación de la contraseña con la opción "Forgot your password"](/docs/administration/users/forgot-your-password)
- [Tokens de acceso personal](/docs/administration/users/personal-access-tokens)
- [Crear usuario](/docs/administration/users/create-user)
- [Instalar componentes del Marketplace](/docs/administration/system/install-from-marketplace)
