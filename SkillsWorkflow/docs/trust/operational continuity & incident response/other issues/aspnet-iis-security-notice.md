---
id: aspnet-iis-security-notice
title: "ASP.NET and IIS Vulnerabilities"
description: "Impact of CVE-2026-142748 and CVE-2026-105519 on Skills Workflow."
sidebar_label: ASP.NET and IIS Vulnerabilities
---

No action is required from Skills Workflow customers for the ASP.NET and IIS vulnerabilities CVE-2026-142748 and CVE-2026-105519.

## Impact Summary

In December 2026, Microsoft published security updates for two critical vulnerabilities that are being actively exploited. CVE-2026-142748, published on 8 December 2026, affects ASP.NET applications that run on .NET Framework and may allow unauthorised remote code execution. CVE-2026-105519, published on 10 December 2026, affects Internet Information Services (IIS) and may allow an attacker to bypass authentication in applications that rely on ASP.NET Forms authentication or URL-based authorisation rules.

The Skills Workflow application is not affected by CVE-2026-142748. The application and its APIs run on modern .NET, and Microsoft has confirmed that the vulnerability exists only in .NET Framework.

The conditions required to exploit CVE-2026-105519 are not present in Skills Workflow. Our services do not use ASP.NET Forms authentication or URL-based authorisation rules.

Skills Workflow is hosted on managed Microsoft Azure services, where Microsoft maintains the operating system, the web server and .NET Framework. Microsoft applied both security updates to the platform. A small number of supporting services that still use .NET Framework received the fix through this platform update.

## Mitigation

No action is required from customers. We confirmed that the security updates are in place across all Skills Workflow environments and restarted our services so that they run on the updated components. We continue to monitor new threats and maintain security measures to protect our services and customer data.

We recommend that customers who run their own ASP.NET applications or IIS servers, including any that integrate with Skills Workflow, apply the security updates published by Microsoft.

For more information about these vulnerabilities, see [Microsoft's guidance](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/).
