---
id: microsoft-sharepoint
title: Microsoft Sharepoint
description: "O Skills Workflow se integra ao Sharepoint."
sidebar_label: Microsoft Sharepoint
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

O Skills Workflow se integra ao Sharepoint.

A integração permite:

- Criar automaticamente e organizar uma estrutura de arquivos no SharePoint
- Acessar as pastas e os arquivos disponíveis no SharePoint
- Dar à sua equipe acesso rápido e fácil aos arquivos no Sharepoint
- Compartilhar nos comentários o link direto para os arquivos no Sharepoint

<Tabs
groupId="actions"
defaultValue="process"
values={[
{label: 'Processo', value: 'process'},
{label: 'Configuração', value: 'configuration'},
]
}>

<TabItem value="process">

<h4>Arquivos</h4>

Quando um arquivo é enviado ao SharePoint, ele fica automaticamente disponível no Skills Workflow.

- Você pode compartilhar o seu arquivo entrando no seu documento e selecionando o arquivo com facilidade
- Ele ficará disponível para ser adicionado à descrição do documento
- Ou para ser publicado no feed do documento
  Quando um arquivo é enviado em um comentário a partir do Disco Rígido:

- O arquivo é enviado ao SharePoint
- Um link é criado e publicado no comentário
- Uma miniatura também ficará disponível no comentário

---

<h4>Mapeamentos</h4>

A integração com o Sharepoint exige mapeamentos entre:

- Client e Sharepoint Site
- Project e Sharepoint Sub-Site
- Tag e Category do arquivo

<figure>

![img-box-shadow](/img/integrations/microsoftsharepoint1.png)

<figcaption>Mapeamento do cliente para o Sharepoint Site</figcaption>
</figure>

<figure>

![img-box-shadow](/img/integrations/microsoftsharepoint2.png)

<figcaption>Mapeamento do Project para o Sharepoint Sub-Site</figcaption>
</figure>

---

<h4>Arquivos</h4>

Quando um arquivo é enviado no Skills Workflow, ele fica disponível no Sharepoint Sub-Site correspondente.

<figure>

![img-box-shadow](/img/integrations/microsoftsharepoint3.png)

<figcaption>Publicação do link do arquivo no feed do Projeto</figcaption>
</figure>

<figure>

![img-box-shadow](/img/integrations/microsoftsharepoint4.png)

<figcaption>Imagem enviada ao Sharepoint Sub-Site</figcaption>
</figure>

Sempre que um documento é criado no Skills Workflow, uma pasta é criada dentro da pasta do seu documento pai. A estrutura das pastas no Skills Workflow é:

- Root
  - Client (Sharepoint Site)
  - Project (Sharepoint Sub-Site)

<figure>

![img-box-shadow](/img/integrations/microsoftsharepoint5.png)

<figcaption>A estrutura de arquivos é criada automaticamente</figcaption>
</figure>

<figure>

![img-box-shadow](/img/integrations/microsoftsharepoint6.png)

<figcaption>Acesso ao Sharepoint/One Drive</figcaption>
</figure>

---

<h4>Sincronização</h4>

A sincronização é realizada por um processo em segundo plano. Sempre que um documento é criado ou o nome da sua pasta é alterado no Skills Workflow, o processo replica isso no Sharepoint.

- O processo de sincronização é do Skills Workflow para o Sharepoint
- O Skills Workflow tem uma referência do ID dos arquivos e das pastas no SharePoint
- Os usuários verão a mesma estrutura de arquivos (começando na raiz) nos dois sistemas

</TabItem>

<TabItem value="configuration">

<h4>Autenticação</h4>

A integração com o SharePoint exige:

- Um registro de aplicativo no Azure Active Directory
  - Application (client) ID
  - Directory (tenant) ID
  - Client secret
- Permissão de API para o Sharepoint
  Veja abaixo, passo a passo, como configurar um App:

1. Acesse o Azure AD e crie um novo App com os seguintes detalhes

<figure>

![img-box-shadow](/img/integrations/msharepoint1.jpg)

<figcaption> Registrar o App SharePoint Skills Workflow</figcaption>
</figure>

2. Crie o client secret

<figure>

![img-box-shadow](/img/integrations/msharepoint2.png)

<figcaption>Criação do Client secret do App SharePoint Skills Workflow</figcaption>
</figure>

3. Adicione ao App a permissão de API para gerenciar o seu SharePoint

<figure>

![img-box-shadow](/img/integrations/msharepoint3.jpg)

<figcaption>Adicionar a permissão de API para o SharePoint</figcaption>
</figure>

<figure>

![img-box-shadow](/img/integrations/msharepoint4.png)

<figcaption>Selecione as permissões que o App terá ao gerenciar dados</figcaption>
</figure>
</TabItem>
</Tabs>
