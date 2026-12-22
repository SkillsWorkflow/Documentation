---
id: aspnet-iis-security-notice
title: "Vulnerabilidades no ASP.NET e no IIS"
description: "Impacto das vulnerabilidades CVE-2026-142748 e CVE-2026-105519 no Skills Workflow."
sidebar_label: Vulnerabilidades no ASP.NET e no IIS
---

Não é necessária qualquer ação por parte dos clientes do Skills Workflow relativamente às vulnerabilidades no ASP.NET e no IIS CVE-2026-142748 e CVE-2026-105519.

## Resumo do impacto

Em dezembro de 2026, a Microsoft publicou atualizações de segurança para duas vulnerabilidades críticas que estão a ser exploradas ativamente. A CVE-2026-142748, publicada a 8 de dezembro de 2026, afeta aplicações ASP.NET que correm em .NET Framework e pode permitir a execução remota de código não autorizado. A CVE-2026-105519, publicada a 10 de dezembro de 2026, afeta o Internet Information Services (IIS) e pode permitir a um atacante contornar a autenticação em aplicações que dependem da autenticação por formulários do ASP.NET ou de regras de autorização baseadas em URL.

A aplicação Skills Workflow não é afetada pela CVE-2026-142748. A aplicação e as suas APIs correm em .NET moderno, e a Microsoft confirmou que a vulnerabilidade existe apenas no .NET Framework.

As condições necessárias para explorar a CVE-2026-105519 não estão presentes no Skills Workflow. Os nossos serviços não utilizam a autenticação por formulários do ASP.NET nem regras de autorização baseadas em URL.

O Skills Workflow está alojado em serviços geridos do Microsoft Azure, nos quais a Microsoft mantém o sistema operativo, o servidor web e o .NET Framework. A Microsoft aplicou ambas as atualizações de segurança à plataforma. Um pequeno número de serviços de suporte que ainda utilizam .NET Framework recebeu a correção através desta atualização da plataforma.

## Mitigação

Não é necessária qualquer ação por parte dos clientes. Confirmámos que as atualizações de segurança estão aplicadas em todos os ambientes do Skills Workflow e reiniciámos os nossos serviços para que corram com os componentes atualizados. Continuamos a monitorizar novas ameaças e a manter medidas de segurança para proteger os nossos serviços e os dados dos clientes.

Recomendamos que os clientes que gerem as suas próprias aplicações ASP.NET ou servidores IIS, incluindo os que se integram com o Skills Workflow, apliquem as atualizações de segurança publicadas pela Microsoft.

Para mais informações sobre estas vulnerabilidades, consulte as [orientações da Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/).
