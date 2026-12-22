---
id:  google-drive
title: Google Drive
description: "A integração permite: --- Quando um ficheiro é carregado para o Google Drive, fica automaticamente disponível no Skills Workflow."
sidebar_label: Google Drive
---

### Descrição {#description}

A integração permite:

- Criar automaticamente e organizar uma estrutura de ficheiros no Google Drive
- Aceder às pastas e aos ficheiros disponíveis no Google Drive
- Dar à sua equipa acesso rápido e fácil aos ficheiros
- Partilhar a ligação direta para os ficheiros

---

### Ficheiros {#files}

Quando um ficheiro é carregado para o Google Drive, fica automaticamente disponível no Skills Workflow.

- Pode partilhar o seu ficheiro indo ao seu documento e selecionando facilmente o ficheiro
- Fica disponível para ser adicionado à descrição do documento
- Ou para ser publicado no feed do documento

<figure>

![img-box-shadow](/img/integrations/box1.png)
<figcaption>Publicar a ligação do ficheiro no feed do Projeto</figcaption>
</figure>

---

### Pastas {#folders}

Nem todas as pastas são sincronizadas entre os dois sistemas:
- Para abrir o Google Drive, clique no ícone da Cloud

<figure>

![img-box-shadow](/img/integrations/box2.png)
<figcaption>Botão Cloud para abrir o Google Drive</figcaption>
</figure>

- Existe uma pasta raiz configurada no Skills Workflow e no Google Drive

<figure>

![img-box-shadow](/img/integrations/box3.png)
<figcaption>Pasta raiz no Google Drive</figcaption>
</figure>

- Os projetos têm de estar ativos e marcados como "Deliverable" no separador "Info"

<figure>

![img-box-shadow](/img/integrations/box4.png)
<figcaption>Marcar como Deliverable na opção disponível no separador "Info"</figcaption>
</figure>

- Os jobs têm de estar ativos e marcados como "Deliverable", tal como o seu pai
- Para criar automaticamente as subpastas do modelo, é necessário marcar as duas opções no separador Additional Information do Job

<figure>

![img-box-shadow](/img/integrations/google-drive-userfields.png)
<figcaption>Automatizar a criação da pasta do job no Google Drive</figcaption>
</figure>


Campo Google Drive Folder disponível no separador Additional Information de cada documento:
- Permite mapear para o nome de uma pasta existente
- Ou alterar o nome da respetiva pasta

Sempre que um documento é criado no Skills Workflow, é criada uma pasta dentro da pasta do seu documento-pai. A estrutura das pastas no Skills Workflow é:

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
<figcaption>A estrutura de ficheiros é criada automaticamente</figcaption>
</figure>

Quando uma pasta é criada no Skills Workflow, é criada automaticamente no Google Drive.

<figure>

![img-box-shadow](/img/integrations/google-drive-folder-structure.png)
<figcaption>Estrutura de pastas no Google Drive</figcaption>
</figure>

---

### Sincronização {#synching}
A sincronização é feita por um processo em segundo plano. Sempre que um documento é criado ou o nome da sua pasta é alterado no Skills Workflow, o processo replica-o no Google Drive.

- O processo de sincronização é bidirecional
- O Skills Workflow tem uma referência do ID dos ficheiros e das pastas no Google Drive
- Os utilizadores veem a mesma estrutura de ficheiros (a partir da raiz) nos dois sistemas
