---
id: cloud-storage
title: Armazenamento em Nuvem
description: "O Skills Workflow se integra ao Box, ao Google Drive e ao Microsoft SharePoint para acessar, visualizar e anexar documentos dentro da plataforma."
sidebar_label: Armazenamento em Nuvem
---

O Skills Workflow oferece integrações com várias plataformas de armazenamento de arquivos em nuvem, permitindo que os usuários acessem, visualizem e anexem documentos diretamente na plataforma.

Essas integrações têm como objetivo simplificar os processos de gestão de documentos, permitindo o acesso em tempo real a arquivos armazenados externamente e mantendo as permissões e o controle de acesso gerenciados pelo seu provedor de identidade.

Os provedores atualmente suportados incluem:

- [Box](box)
- [Google Drive](google-drive)
- [Microsoft SharePoint](microsoft-sharepoint)

---
### Diretrizes Gerais de Configuração {#general-configuration-guidelines}

1. A integração precisa ser habilitada pela equipe de suporte do Skills Workflow para o seu tenant.
2. Pode ser necessário registrar um aplicativo (cliente) na respectiva plataforma (por exemplo, Box, Google Drive ou Microsoft SharePoint).
3. O sistema precisa receber as credenciais de acesso (client ID, client secret ou token), dependendo do provedor.
4. As permissões devem ser configuradas para permitir o acesso aos arquivos, somente leitura ou leitura e gravação, dependendo do uso pretendido.
5. Os usuários precisam estar autenticados no provedor de identidade que concede acesso ao armazenamento de arquivos externo.

<figure>

![img-box-shadow](/img/integrations/cloudstorage.png)
<figcaption>Seletor de arquivos externos incorporado no Skills Workflow</figcaption>
</figure>

:::info
O Skills Workflow não armazena arquivos externos. Todos os documentos permanecem armazenados e protegidos no seu provedor de nuvem e são apenas referenciados na plataforma.
:::

:::tip
Você pode controlar quais usuários têm acesso a cada provedor de armazenamento por meio de permissões baseadas em funções ou de regras personalizadas no seu provedor de identidade.
:::

---
### Requisitos {#requirements}

- Acesso à internet para os endpoints da API do provedor de armazenamento
- Credenciais válidas (OAuth ou baseadas em token)
- Mapeamento de usuários entre o Skills Workflow e o provedor (normalmente por e-mail ou UPN)

---
### Suporte {#support}

Se você precisar de ajuda com a configuração ou quiser habilitar alguma dessas integrações, entre em contato com a equipe de suporte do Skills Workflow ou com o seu gerente técnico de conta.
