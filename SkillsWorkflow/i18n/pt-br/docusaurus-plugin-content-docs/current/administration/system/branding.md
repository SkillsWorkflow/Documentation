---
id: branding
title: Branding
description: "Dê ao Skills Workflow a identidade visual da sua agência no workspace Ambiente: um tema de cores, logotipos, uma imagem de fundo, um favicon e seus próprios textos, salvos por domínio."
sidebar_label: Branding
---

O branding dá ao Skills Workflow a identidade visual da sua agência. No workspace **Ambiente** você escolhe um tema de cores, adiciona seus logotipos, um fundo para o login e um favicon, e muda textos do aplicativo. A página de login e todas as telas do aplicativo abertas nesse domínio mostram o resultado.

<figure>

![img-box-shadow](/img/administration/branding/login-page-branded.png)
<figcaption>A página de login com o tema Forest.</figcaption>

</figure>

## Pré-requisitos

- Para abrir o workspace **Ambiente**, seu perfil precisa dos roles **MaintenanceNavigate** e **EnvironmentNavigate**.
- Para ver o branding salvo você precisa de **BrandingRead**. Para salvar o primeiro branding de um domínio você precisa de **BrandingCreate** e, para alterá-lo ou apagá-lo, de **BrandingWrite**.

Veja [Roles and Profiles](/docs/administration/system-roles-profiles) para adicionar roles a um perfil.

## Como o branding funciona

O branding é salvo por domínio. O campo **Domínio**, no topo do workspace, lista os endereços do seu tenant e abre no que você está usando. Tudo o que você alterar vale só para o domínio selecionado.

A página de login mostra o novo branding na próxima vez que abrir. Os usuários que já estão logados o veem depois de recarregar o aplicativo.

Um tenant ainda pode ter um branding salvo antes de existir branding por domínio. Os domínios sem branding próprio mostram esse, e o workspace **Ambiente** o abre para o domínio principal.

## Abrir o workspace Ambiente

1. Clique no seu avatar, no canto superior direito, e selecione **Manutenção**. A Manutenção abre em uma nova aba.
2. Digite **Environment** em **Search all Maintenance entries**, ou selecione **System & integrations** em **Browse by area**.
3. Selecione **Environment**.

<figure>

![img-box-shadow](/img/administration/branding/maintenance-search-environment.png)
<figcaption>Environment encontrado com Search all Maintenance entries.</figcaption>

</figure>

O workspace tem o campo **Domínio** e dois painéis: **Branding**, com as abas **Cores**, **Imagens** e **Dispositivos móveis**, e **Traduções**. O ícone **Salvar** e o menu **⋮** ficam à direita do campo **Domínio**.

<figure>

![img-box-shadow](/img/administration/branding/environment-workspace.png)
<figcaption>O workspace Ambiente para o domínio demo-agency.skillsworkflow.com, ainda com o tema Skills Workflow.</figcaption>

</figure>

## Escolher um tema

1. Confira o **Domínio**.
2. Na aba **Cores**, selecione um tema em **Tema**. O tema define as cores da página de login e da área de trabalho, o menu e o fundo ao redor do seu trabalho.
3. Para usar a cor do tema também em botões, abas e destaques, selecione **Also apply to the main color**.
4. Confira o resultado em **Preview**, que mostra a página de login e a área de trabalho lado a lado.
5. Selecione o ícone **Salvar**.

Há 13 temas: Cherry, Coral, Amber, Sand, Olive, Forest, Teal, Skills Workflow, Indigo, Lavender, Raspberry, Graphite e Midnight. Skills Workflow é a aparência padrão.

Para partir da cor da sua marca, selecione **Personalizado** e escolha a cor. O tema é construído a partir dela. A cor principal é escurecida quando necessário para continuar legível sobre branco.

<figure>

![img-box-shadow](/img/administration/branding/theme-gallery.png)
<figcaption>O tema Forest selecionado, aplicado também à cor principal, com a pré-visualização abaixo.</figcaption>

</figure>

## Dar cores próprias à página de login ou à área de trabalho

Abaixo da pré-visualização, **Página de login**, **Área de trabalho** e **Cor principal** mostram o que cada parte usa, por exemplo **Same as theme: Forest**. Selecione uma para abri-la.

- Em **Página de login** e **Área de trabalho**, selecione outro tema só para essa parte. O tema escolhido na galeria tem a marca **Main theme**, para voltar a ele.
- Abra **Cores avançadas** para definir cores uma a uma. Na página de login são **Fundo**, **Cor principal da caixa**, **Fundo da caixa** e **Caixa com efeito fosco**. Na área de trabalho, **Fundo**, **Texto**, **Fundo ao passar o mouse** e **Texto ao passar o mouse**.
- **Cor principal** define a cor dos botões, abas e destaques em todo o aplicativo. Mostra **Automatic** enquanto segue o padrão.

As cores vazias são definidas automaticamente. Deixe uma cor vazia, a menos que precise de um valor exato.

<figure>

![img-box-shadow](/img/administration/branding/login-page-colors.png)
<figcaption>Página de login aberta, com seus temas e as Cores avançadas.</figcaption>

</figure>

Um consultor pode ativar o parâmetro de workspace **ShowAllColors** para acrescentar às **Cores avançadas** as cores pouco usadas: o texto do login, os botões e links, a barra superior da configuração e a barra de confirmação dos popups.

## Adicionar logotipos, uma imagem de fundo e um favicon

A aba **Imagens** tem quatro imagens. Cada uma mostra uma pré-visualização e o tamanho recomendado.

| Imagem | Onde aparece | Tamanho recomendado |
|---|---|---|
| **Logotipo · Página de login** | Na caixa de login | 800 × 200 |
| **Imagem de fundo · Página de login** | Atrás da caixa de login, sobre a cor de fundo do tema | 1500 × 800 |
| **Logotipo · Área de trabalho** | Canto superior esquerdo do aplicativo | 100 × 100 |
| **Favicon** | Aba do navegador | PNG, ICO ou SVG quadrado |

Para cada imagem:

1. Cole um link em **URL da imagem**, ou selecione **Subir** e escolha um arquivo de até 1 MB.
2. Confira a pré-visualização.
3. Para mudar o tamanho ou a posição, abra **Advanced style** e escreva CSS para a imagem.

Sem logotipo, aparece o logotipo do Skills Workflow na cor do tema.

**Subir** está disponível quando o tenant usa o sistema de arquivos v3. Caso contrário fica somente leitura e você cola um link.

<figure>

![img-box-shadow](/img/administration/branding/images-tab.png)
<figcaption>A aba Imagens. Sem logotipo, as pré-visualizações mostram o logotipo do Skills Workflow na cor Forest.</figcaption>

</figure>

A aba **Dispositivos móveis** tem o logotipo e a imagem de fundo da página de login do aplicativo móvel, com os mesmos campos **URL da imagem**, **Subir** e **Advanced style**.

<figure>

![img-box-shadow](/img/administration/branding/mobile-tab.png)
<figcaption>A aba Dispositivos móveis.</figcaption>

</figure>

## Mudar textos com Traduções

O painel **Traduções** substitui um texto do aplicativo pelas suas palavras, por idioma.

1. Selecione **+** em **Traduções**.
2. Em **Língua**, escolha English, Español, Português (Brasil) ou Português (Portugal).
3. Em **Originais**, escreva o texto como o aplicativo o conhece. Para a maioria dos textos é a redação em inglês, como aparece na versão em inglês do aplicativo.
4. Em **Tradução**, escreva o texto a mostrar.
5. Selecione **OK** e depois o ícone **Salvar**.

Os usuários veem o novo texto no idioma que você escolheu. Acrescente uma linha por idioma.

<figure>

![img-box-shadow](/img/administration/branding/translations-add.png)
<figcaption>Uma tradução que muda Maintenance para Administration em inglês.</figcaption>

</figure>

<figure>

![img-box-shadow](/img/administration/branding/user-menu-translation.png)
<figcaption>Depois de salvar e recarregar, o menu do usuário mostra Administration.</figcaption>

</figure>

## Salvar, exportar, importar e apagar um branding

Selecione o ícone **Salvar** para salvar cores, imagens e traduções de uma vez. Se não houver domínio selecionado, você é solicitado a selecionar um primeiro.

<figure>

![img-box-shadow](/img/administration/branding/more-menu.png)
<figcaption>O menu ⋮ ao lado do ícone Salvar.</figcaption>

</figure>

O menu **⋮** tem três opções:

- **Exportar** baixa o branding que está no formulário, em um arquivo chamado `<domínio> - Branding Configuration.json`.
- **Importar** preenche o formulário a partir de um arquivo exportado. Confira-o e selecione o ícone **Salvar** para mantê-lo. Um arquivo que não seja um branding é recusado com **Arquivo de branding inválido.**
- **Apagar** remove o branding do domínio selecionado, depois de você confirmar. O domínio volta à aparência padrão, ou ao branding antigo quando o tenant tem um.

Exportar e importar copiam um branding de um domínio para outro, ou de um tenant para outro.

## O resultado

Depois de salvar, a página de login e o aplicativo ficam com o tema, as imagens e os textos do domínio.

<figure>

![img-box-shadow](/img/administration/branding/desktop-branded.png)
<figcaption>A área de trabalho com o tema Forest e a cor principal aplicada.</figcaption>

</figure>

## Layout clássico

Nos tenants com o layout clássico, o painel **Branding** não tem galeria de temas nem favicon. Mostra as **Cores avançadas** nas abas **Página de login**, **Barra superior**, **Barra lateral** e **Outros**, e as **Imagens** nas abas **Web** e **Dispositivos móveis**. Cada cor é definida uma a uma. Salvar, traduções, exportar e importar funcionam como descrito acima.

## Artigos relacionados

- [Maintenance](/docs/administration/maintenance)
- [Roles and Profiles](/docs/administration/system-roles-profiles)
- [Estilo personalizado](/docs/administration/system/customstyle), para a cor e o ícone de um tipo de documento
- [SDK Branding](/docs/build-and-extend/sdk/branding), para ler ou definir o branding a partir de código
