---
id: microsoft-sharepoint
title: Microsoft Sharepoint
description: "O Skills Workflow integra-se com o Sharepoint."
sidebar_label: Microsoft Sharepoint
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

O Skills Workflow integra-se com o Sharepoint.

A integração permite:

- Criar automaticamente e organizar uma estrutura de ficheiros no SharePoint
- Aceder às pastas e aos ficheiros disponíveis no SharePoint
- Dar à sua equipa acesso rápido e fácil aos ficheiros no Sharepoint
- Partilhar nos comentários a ligação direta para os ficheiros no Sharepoint

<Tabs
groupId="actions"
defaultValue="process"
values={[
{label: 'Processo', value: 'process'},
{label: 'Configuração', value: 'configuration'},
]
}>

<TabItem value="process">

<h4>Ficheiros</h4>

Quando um ficheiro é carregado para o SharePoint, fica automaticamente disponível no Skills Workflow.

- Pode partilhar o seu ficheiro indo ao seu documento e selecionando facilmente o ficheiro
- Fica disponível para ser adicionado à descrição do documento
- Ou para ser publicado no feed do documento
  Quando um ficheiro é carregado num comentário a partir do disco rígido:

- O ficheiro é carregado para o SharePoint
- É criada uma ligação, que é publicada no comentário
- Fica também disponível uma miniatura no comentário

---

<h4>Mapeamentos</h4>

A integração com o Sharepoint requer mapeamentos entre:

- Cliente e Site do Sharepoint
- Projeto e Sub-Site do Sharepoint
- Tag do ficheiro e Categoria

<figure>

![img-box-shadow](/img/integrations/microsoftsharepoint1.png)

<figcaption>Mapear o cliente para o Site do Sharepoint</figcaption>
</figure>

<figure>

![img-box-shadow](/img/integrations/microsoftsharepoint2.png)

<figcaption>Mapear o Projeto para o Sub-Site do Sharepoint</figcaption>
</figure>

---

<h4>Ficheiros</h4>

Quando um ficheiro é carregado no Skills Workflow, fica disponível no Sub-Site do Sharepoint correspondente.

<figure>

![img-box-shadow](/img/integrations/microsoftsharepoint3.png)

<figcaption>Publicar a ligação do ficheiro no feed do Projeto</figcaption>
</figure>

<figure>

![img-box-shadow](/img/integrations/microsoftsharepoint4.png)

<figcaption>Imagem carregada para o Sub-Site do Sharepoint</figcaption>
</figure>

Sempre que um documento é criado no Skills Workflow, é criada uma pasta dentro da pasta do seu documento-pai. A estrutura das pastas no Skills Workflow é:

- Root
  - Client (Sharepoint Site)
  - Project (Sharepoint Sub-Site)

<figure>

![img-box-shadow](/img/integrations/microsoftsharepoint5.png)

<figcaption>A estrutura de ficheiros é criada automaticamente</figcaption>
</figure>

<figure>

![img-box-shadow](/img/integrations/microsoftsharepoint6.png)

<figcaption>Acesso ao Sharepoint/One Drive</figcaption>
</figure>

---

<h4>Sincronização</h4>

A sincronização é feita por um processo em segundo plano. Sempre que um documento é criado ou o nome da sua pasta é alterado no Skills Workflow, o processo replica-o no Sharepoint.

- O processo de sincronização é do Skills Workflow para o Sharepoint
- O Skills Workflow tem uma referência do ID dos ficheiros e das pastas no SharePoint
- Os utilizadores veem a mesma estrutura de ficheiros (a partir da raiz) nos dois sistemas

</TabItem>

<TabItem value="configuration">

<h4>Autenticação</h4>

A integração com o SharePoint requer:

- Um registo de aplicação no Azure Active Directory
  - Application (client) ID
  - Directory (tenant) ID
  - Client secret
- Permissão de API para o Sharepoint
  Veja abaixo, passo a passo, como configurar uma App:

1. Aceda ao Azure AD e crie uma nova App com os seguintes dados

<figure>

![img-box-shadow](/img/integrations/msharepoint1.jpg)

<figcaption> Registar a App SharePoint Skills Workflow</figcaption>
</figure>

2. Crie o client secret

<figure>

![img-box-shadow](/img/integrations/msharepoint2.png)

<figcaption>Criar o Client secret da App SharePoint Skills Workflow</figcaption>
</figure>

3. Adicione à App a permissão de API para gerir o seu SharePoint

<figure>

![img-box-shadow](/img/integrations/msharepoint3.jpg)

<figcaption>Adicionar a permissão de API para o SharePoint</figcaption>
</figure>

<figure>

![img-box-shadow](/img/integrations/msharepoint4.png)

<figcaption>Selecionar as permissões que a App terá ao gerir dados</figcaption>
</figure>
</TabItem>
</Tabs>
