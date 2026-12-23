---
id:  google-drive
title: Google Drive
description: "A integração permite: --- Quando um arquivo é enviado ao Google Drive, ele fica automaticamente disponível no Skills Workflow."
sidebar_label: Google Drive
---

### Descrição {#description}

A integração permite:

- Criar automaticamente e organizar uma estrutura de arquivos no Google Drive
- Acessar as pastas e os arquivos disponíveis no Google Drive
- Dar à sua equipe acesso rápido e fácil aos arquivos
- Compartilhar o link direto para os arquivos

---

### Arquivos {#files}

Quando um arquivo é enviado ao Google Drive, ele fica automaticamente disponível no Skills Workflow.

- Você pode compartilhar o seu arquivo entrando no seu documento e selecionando o arquivo com facilidade
- Ele ficará disponível para ser adicionado à descrição do documento
- Ou para ser publicado no feed do documento

<figure>

![img-box-shadow](/img/integrations/box1.png)
<figcaption>Publicação do link do arquivo no feed do Projeto</figcaption>
</figure>

---

### Pastas {#folders}

Nem todas as pastas são sincronizadas entre os dois sistemas:
- Para abrir o Google Drive, clique no ícone de Nuvem

<figure>

![img-box-shadow](/img/integrations/box2.png)
<figcaption>Botão de nuvem para abrir o Google Drive</figcaption>
</figure>

- Há uma pasta raiz configurada no Skills Workflow e no Google Drive

<figure>

![img-box-shadow](/img/integrations/box3.png)
<figcaption>Pasta raiz no Google Drive</figcaption>
</figure>

- Os projetos precisam estar ativos e marcados como "Deliverable" na aba "Info"

<figure>

![img-box-shadow](/img/integrations/box4.png)
<figcaption>Marcar como Deliverable na opção disponível na aba "Info"</figcaption>
</figure>

- Os jobs precisam estar ativos e marcados como "Deliverable", assim como o seu pai
- Para criar automaticamente as Subpastas de Template, é necessário marcar as duas opções na aba Additional Information do Job

<figure>

![img-box-shadow](/img/integrations/google-drive-userfields.png)
<figcaption>Automatizar a criação da pasta do job no Google Drive</figcaption>
</figure>


Campo Google Drive Folder disponível na aba Additional Information de cada documento:
- Permite mapear para o nome de uma pasta existente
- Ou alterar o nome da respectiva pasta

Sempre que um documento é criado no Skills Workflow, uma pasta é criada dentro da pasta do seu documento pai. A estrutura das pastas no Skills Workflow é:

- Root
    - Client
    -   Project
        -   Jobs
        -   Sub-Jobs template
    -   Estimate
    -   Expense
-   User
    
<figure>

![img-box-shadow](/img/integrations/box7.png)
<figcaption>A estrutura de arquivos é criada automaticamente</figcaption>
</figure>

Quando uma pasta é criada no Skills Workflow, ela é criada automaticamente no Google Drive.

<figure>

![img-box-shadow](/img/integrations/google-drive-folder-structure.png)
<figcaption>Estrutura de pastas no Google Drive</figcaption>
</figure>

---

### Sincronização {#synching}
A sincronização é realizada por um processo em segundo plano. Sempre que um documento é criado ou o nome da sua pasta é alterado no Skills Workflow, o processo replica isso no Google Drive.

- O processo de sincronização é bidirecional
- O Skills Workflow tem uma referência do ID dos arquivos e das pastas no Google Drive
- Os usuários verão a mesma estrutura de arquivos (começando na raiz) nos dois sistemas
