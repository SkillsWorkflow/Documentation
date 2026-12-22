---
id: aspnet-iis-security-notice
title: "Vulnerabilidades en ASP.NET e IIS"
description: "Impacto de las vulnerabilidades CVE-2026-142748 y CVE-2026-105519 en Skills Workflow."
sidebar_label: Vulnerabilidades en ASP.NET e IIS
---

Los clientes de Skills Workflow no tienen que realizar ninguna acción ante las vulnerabilidades de ASP.NET e IIS CVE-2026-142748 y CVE-2026-105519.

## Resumen del impacto

En diciembre de 2026, Microsoft publicó actualizaciones de seguridad para dos vulnerabilidades críticas que se están explotando activamente. CVE-2026-142748, publicada el 8 de diciembre de 2026, afecta a las aplicaciones ASP.NET que se ejecutan en .NET Framework y puede permitir la ejecución remota de código no autorizado. CVE-2026-105519, publicada el 10 de diciembre de 2026, afecta a Internet Information Services (IIS) y puede permitir a un atacante eludir la autenticación en aplicaciones que dependen de la autenticación por formularios de ASP.NET o de reglas de autorización basadas en URL.

La aplicación Skills Workflow no se ve afectada por CVE-2026-142748. La aplicación y sus API se ejecutan en .NET moderno, y Microsoft ha confirmado que la vulnerabilidad existe únicamente en .NET Framework.

Las condiciones necesarias para explotar CVE-2026-105519 no se dan en Skills Workflow. Nuestros servicios no utilizan la autenticación por formularios de ASP.NET ni reglas de autorización basadas en URL.

Skills Workflow está alojado en servicios administrados de Microsoft Azure, en los que Microsoft mantiene el sistema operativo, el servidor web y .NET Framework. Microsoft aplicó ambas actualizaciones de seguridad a la plataforma. Un pequeño número de servicios de soporte que todavía utilizan .NET Framework recibió la corrección mediante esta actualización de la plataforma.

## Mitigación

No se requiere ninguna acción por parte de los clientes. Hemos confirmado que las actualizaciones de seguridad están aplicadas en todos los entornos de Skills Workflow y hemos reiniciado nuestros servicios para que se ejecuten con los componentes actualizados. Seguimos supervisando nuevas amenazas y manteniendo medidas de seguridad para proteger nuestros servicios y los datos de los clientes.

Recomendamos a los clientes que gestionan sus propias aplicaciones ASP.NET o servidores IIS, incluidos los que se integran con Skills Workflow, que apliquen las actualizaciones de seguridad publicadas por Microsoft.

Para obtener más información sobre estas vulnerabilidades, consulte la [guía de Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/).
