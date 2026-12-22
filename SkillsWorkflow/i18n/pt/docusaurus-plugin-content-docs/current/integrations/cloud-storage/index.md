---
id: cloud-storage
title: Armazenamento na Cloud
description: "O Skills Workflow integra-se com o Box, o Google Drive e o Microsoft SharePoint para aceder, pré-visualizar e anexar documentos dentro da plataforma."
sidebar_label: Armazenamento na Cloud
---

O Skills Workflow suporta integrações com várias plataformas de armazenamento de ficheiros na cloud, permitindo aos utilizadores aceder, pré-visualizar e anexar documentos diretamente na plataforma.

Estas integrações visam simplificar os processos de gestão documental, permitindo o acesso em tempo real a ficheiros armazenados externamente, mantendo as permissões e o controlo de acessos geridos pelo seu fornecedor de identidade.

Os fornecedores atualmente suportados incluem:

- [Box](box)
- [Google Drive](google-drive)
- [Microsoft SharePoint](microsoft-sharepoint)

---
### Orientações Gerais de Configuração {#general-configuration-guidelines}

1. A integração tem de ser ativada pela equipa de suporte do Skills Workflow para o seu tenant.
2. Pode ser necessário registar uma aplicação (cliente) na respetiva plataforma (por exemplo, Box, Google Drive ou Microsoft SharePoint).
3. Têm de ser fornecidas ao sistema as credenciais de acesso (client ID, client secret ou token), consoante o fornecedor.
4. As permissões devem ser configuradas para permitir o acesso aos ficheiros, só de leitura ou de leitura e escrita, consoante a utilização pretendida.
5. Os utilizadores têm de estar autenticados no fornecedor de identidade que concede acesso ao armazenamento de ficheiros externo.

<figure>

![img-box-shadow](/img/integrations/cloudstorage.png)
<figcaption>Seletor de ficheiros externo incorporado no Skills Workflow</figcaption>
</figure>

:::info
O Skills Workflow não armazena ficheiros externos. Todos os documentos permanecem armazenados e protegidos no seu fornecedor de cloud e são apenas referenciados na plataforma.
:::

:::tip
Pode controlar que utilizadores têm acesso a cada fornecedor de armazenamento através de permissões baseadas em perfis ou de regras personalizadas no seu fornecedor de identidade.
:::

---
### Requisitos {#requirements}

- Acesso à Internet para os endpoints da API do fornecedor de armazenamento
- Credenciais válidas (OAuth ou baseadas em token)
- Mapeamento de utilizadores entre o Skills Workflow e o fornecedor (normalmente por e-mail ou UPN)

---
### Suporte {#support}

Se precisar de ajuda com a configuração ou quiser ativar alguma destas integrações, contacte a equipa de suporte do Skills Workflow ou o seu technical account manager.
