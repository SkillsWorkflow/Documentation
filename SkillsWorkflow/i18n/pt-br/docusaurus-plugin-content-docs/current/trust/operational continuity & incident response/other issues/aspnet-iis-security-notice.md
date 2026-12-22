---
id: aspnet-iis-security-notice
title: "Vulnerabilidades no ASP.NET e no IIS"
description: "Impacto das vulnerabilidades CVE-2026-142748 e CVE-2026-105519 no Skills Workflow."
sidebar_label: Vulnerabilidades no ASP.NET e no IIS
---

Não é necessária nenhuma ação por parte dos clientes do Skills Workflow em relação às vulnerabilidades no ASP.NET e no IIS CVE-2026-142748 e CVE-2026-105519.

## Resumo do impacto

Em dezembro de 2026, a Microsoft publicou atualizações de segurança para duas vulnerabilidades críticas que estão sendo exploradas ativamente. A CVE-2026-142748, publicada em 8 de dezembro de 2026, afeta aplicações ASP.NET executadas no .NET Framework e pode permitir a execução remota de código não autorizado. A CVE-2026-105519, publicada em 10 de dezembro de 2026, afeta o Internet Information Services (IIS) e pode permitir que um invasor contorne a autenticação em aplicações que dependem da autenticação por formulários do ASP.NET ou de regras de autorização baseadas em URL.

A aplicação Skills Workflow não é afetada pela CVE-2026-142748. A aplicação e as suas APIs são executadas no .NET moderno, e a Microsoft confirmou que a vulnerabilidade existe apenas no .NET Framework.

As condições necessárias para explorar a CVE-2026-105519 não estão presentes no Skills Workflow. Os nossos serviços não utilizam a autenticação por formulários do ASP.NET nem regras de autorização baseadas em URL.

O Skills Workflow está hospedado em serviços gerenciados do Microsoft Azure, nos quais a Microsoft mantém o sistema operacional, o servidor web e o .NET Framework. A Microsoft aplicou ambas as atualizações de segurança à plataforma. Um pequeno número de serviços de suporte que ainda utilizam o .NET Framework recebeu a correção por meio desta atualização da plataforma.

## Mitigação

Não é necessária nenhuma ação por parte dos clientes. Confirmamos que as atualizações de segurança estão aplicadas em todos os ambientes do Skills Workflow e reiniciamos os nossos serviços para que sejam executados com os componentes atualizados. Continuamos monitorando novas ameaças e mantendo medidas de segurança para proteger os nossos serviços e os dados dos clientes.

Recomendamos que os clientes que gerenciam as suas próprias aplicações ASP.NET ou servidores IIS, incluindo os que se integram com o Skills Workflow, apliquem as atualizações de segurança publicadas pela Microsoft.

Para mais informações sobre estas vulnerabilidades, consulte as [orientações da Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/).
