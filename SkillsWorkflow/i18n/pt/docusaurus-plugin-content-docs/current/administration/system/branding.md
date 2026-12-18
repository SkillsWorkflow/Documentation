---
id: branding
title: Branding
description: "Dê ao Skills Workflow a imagem da sua agência no workspace Ambiente: um tema de cores, logótipos, uma imagem de fundo, um favicon e os seus próprios textos, guardados por domínio."
sidebar_label: Branding
---

O branding dá ao Skills Workflow a imagem da sua agência. No workspace **Ambiente** escolhe um tema de cores, adiciona os seus logótipos, um fundo para o início de sessão e um favicon, e muda textos da aplicação. A página de início de sessão e todos os ecrãs da aplicação abertos nesse domínio mostram o resultado.

<figure>

![img-box-shadow](/img/administration/branding/login-page-branded.png)
<figcaption>A página de início de sessão com o tema Forest.</figcaption>

</figure>

## Pré-requisitos

- Para abrir o workspace **Ambiente**, o seu perfil precisa dos roles **MaintenanceNavigate** e **EnvironmentNavigate**.
- Para ver o branding guardado precisa de **BrandingRead**. Para guardar o primeiro branding de um domínio precisa de **BrandingCreate** e, para o alterar ou apagar, de **BrandingWrite**.

Consulte [Roles and Profiles](/docs/administration/system-roles-profiles) para adicionar roles a um perfil.

## Como funciona o branding

O branding é guardado por domínio. O campo **Domínio**, no topo do workspace, lista os endereços do seu tenant e abre no que está a usar. Tudo o que alterar aplica-se só ao domínio selecionado.

A página de início de sessão mostra o novo branding da próxima vez que abrir. Os utilizadores que já têm sessão iniciada veem-no depois de recarregarem a aplicação.

Um tenant pode ter ainda um branding guardado antes de existir branding por domínio. Os domínios sem branding próprio mostram esse, e o workspace **Ambiente** abre-o para o domínio principal.

## Abrir o workspace Ambiente

1. Clique no seu avatar, no canto superior direito, e selecione **Manutenção**. A Manutenção abre num novo separador.
2. Escreva **Environment** em **Search all Maintenance entries**, ou selecione **System & integrations** em **Browse by area**.
3. Selecione **Environment**.

<figure>

![img-box-shadow](/img/administration/branding/maintenance-search-environment.png)
<figcaption>Environment encontrado com Search all Maintenance entries.</figcaption>

</figure>

O workspace tem o campo **Domínio** e dois painéis: **Branding**, com os separadores **Cores**, **Imagens** e **Dispositivos móveis**, e **Traduções**. O ícone **Gravar** e o menu **⋮** estão à direita do campo **Domínio**.

<figure>

![img-box-shadow](/img/administration/branding/environment-workspace.png)
<figcaption>O workspace Ambiente para o domínio demo-agency.skillsworkflow.com, ainda com o tema Skills Workflow.</figcaption>

</figure>

## Escolher um tema

1. Confirme o **Domínio**.
2. No separador **Cores**, selecione um tema em **Tema**. O tema define as cores da página de início de sessão e da área de trabalho, o menu e o fundo à volta do seu trabalho.
3. Para usar a cor do tema também em botões, separadores e destaques, selecione **Also apply to the main color**.
4. Confirme o resultado em **Preview**, que mostra a página de início de sessão e a área de trabalho lado a lado.
5. Selecione o ícone **Gravar**.

Há 13 temas: Cherry, Coral, Amber, Sand, Olive, Forest, Teal, Skills Workflow, Indigo, Lavender, Raspberry, Graphite e Midnight. Skills Workflow é o aspeto predefinido.

Para partir da cor da sua marca, selecione **Personalizado** e escolha a cor. O tema é construído a partir dela. A cor principal é escurecida quando é preciso para continuar legível sobre branco.

<figure>

![img-box-shadow](/img/administration/branding/theme-gallery.png)
<figcaption>O tema Forest selecionado, aplicado também à cor principal, com a pré-visualização por baixo.</figcaption>

</figure>

## Dar cores próprias à página de início de sessão ou à área de trabalho

Por baixo da pré-visualização, **Página de início de sessão**, **Área de trabalho** e **Cor principal** mostram o que cada parte usa, por exemplo **Same as theme: Forest**. Selecione uma para a abrir.

- Em **Página de início de sessão** e **Área de trabalho**, selecione outro tema só para essa parte. O tema escolhido na galeria tem a marca **Main theme**, para voltar a ele.
- Abra **Cores avançadas** para definir cores uma a uma. Na página de início de sessão são **Fundo**, **Cor principal da caixa**, **Fundo da caixa** e **Caixa com efeito fosco**. Na área de trabalho, **Fundo**, **Texto**, **Fundo ao passar o rato** e **Texto ao passar o rato**.
- **Cor principal** define a cor dos botões, separadores e destaques em toda a aplicação. Mostra **Automatic** enquanto segue a predefinição.

As cores vazias são definidas automaticamente. Deixe uma cor vazia, a não ser que precise de um valor exato.

<figure>

![img-box-shadow](/img/administration/branding/login-page-colors.png)
<figcaption>Página de início de sessão aberta, com os seus temas e as Cores avançadas.</figcaption>

</figure>

Um consultor pode ligar o parâmetro de workspace **ShowAllColors** para acrescentar às **Cores avançadas** as cores raramente usadas: o texto do início de sessão, os botões e ligações, a barra de topo da configuração e a barra de confirmação dos popups.

## Adicionar logótipos, uma imagem de fundo e um favicon

O separador **Imagens** tem quatro imagens. Cada uma mostra uma pré-visualização e o tamanho recomendado.

| Imagem | Onde aparece | Tamanho recomendado |
|---|---|---|
| **Logótipo · Página de início de sessão** | Na caixa de início de sessão | 800 × 200 |
| **Imagem de fundo · Página de início de sessão** | Atrás da caixa de início de sessão, sobre a cor de fundo do tema | 1500 × 800 |
| **Logótipo · Área de trabalho** | Canto superior esquerdo da aplicação | 100 × 100 |
| **Favicon** | Separador do browser | PNG, ICO ou SVG quadrado |

Para cada imagem:

1. Cole uma ligação em **URL da imagem**, ou selecione **Upload** e escolha um ficheiro até 1 MB.
2. Confirme a pré-visualização.
3. Para mudar o tamanho ou a posição, abra **Advanced style** e escreva CSS para a imagem.

Sem logótipo, aparece o logótipo do Skills Workflow na cor do tema.

O **Upload** está disponível quando o tenant usa o sistema de ficheiros v3. Caso contrário fica só de leitura e cola uma ligação.

<figure>

![img-box-shadow](/img/administration/branding/images-tab.png)
<figcaption>O separador Imagens. Sem logótipo, as pré-visualizações mostram o logótipo do Skills Workflow na cor Forest.</figcaption>

</figure>

O separador **Dispositivos móveis** tem o logótipo e a imagem de fundo da página de início de sessão da aplicação móvel, com os mesmos campos **URL da imagem**, **Upload** e **Advanced style**.

<figure>

![img-box-shadow](/img/administration/branding/mobile-tab.png)
<figcaption>O separador Dispositivos móveis.</figcaption>

</figure>

## Mudar textos com Traduções

O painel **Traduções** substitui um texto da aplicação pelas suas palavras, por língua.

1. Selecione **+** em **Traduções**.
2. Em **Língua**, escolha English, Español, Português (Brasil) ou Português (Portugal).
3. Em **Originais**, escreva o texto como a aplicação o conhece. Para a maioria dos textos é a redação em inglês, tal como aparece na versão inglesa da aplicação.
4. Em **Tradução**, escreva o texto a mostrar.
5. Selecione **OK** e depois o ícone **Gravar**.

Os utilizadores veem o novo texto na língua que escolheu. Acrescente uma linha por língua.

<figure>

![img-box-shadow](/img/administration/branding/translations-add.png)
<figcaption>Uma tradução que muda Maintenance para Administration em inglês.</figcaption>

</figure>

<figure>

![img-box-shadow](/img/administration/branding/user-menu-translation.png)
<figcaption>Depois de gravar e recarregar, o menu do utilizador mostra Administration.</figcaption>

</figure>

## Gravar, exportar, importar e apagar um branding

Selecione o ícone **Gravar** para guardar cores, imagens e traduções de uma vez. Se não houver domínio selecionado, é-lhe pedido que selecione um primeiro.

<figure>

![img-box-shadow](/img/administration/branding/more-menu.png)
<figcaption>O menu ⋮ ao lado do ícone Gravar.</figcaption>

</figure>

O menu **⋮** tem três opções:

- **Exportar** descarrega o branding que está no formulário, num ficheiro com o nome `<domínio> - Branding Configuration.json`.
- **Importar** preenche o formulário a partir de um ficheiro exportado. Confirme-o e selecione o ícone **Gravar** para o guardar. Um ficheiro que não seja um branding é recusado com **Ficheiro de branding inválido.**
- **Apagar** remove o branding do domínio selecionado, depois de confirmar. O domínio volta ao aspeto predefinido, ou ao branding antigo quando o tenant tem um.

Exportar e importar copiam um branding de um domínio para outro, ou de um tenant para outro.

## O resultado

Depois de gravar, a página de início de sessão e a aplicação ficam com o tema, as imagens e os textos do domínio.

<figure>

![img-box-shadow](/img/administration/branding/desktop-branded.png)
<figcaption>A área de trabalho com o tema Forest e a cor principal aplicada.</figcaption>

</figure>

## Layout clássico

Nos tenants com o layout clássico, o painel **Branding** não tem galeria de temas nem favicon. Mostra as **Cores avançadas** nos separadores **Página de início de sessão**, **Barra superior**, **Barra lateral** e **Outros**, e as **Imagens** nos separadores **Web** e **Dispositivos móveis**. Cada cor é definida uma a uma. Gravar, traduções, exportar e importar funcionam como descrito acima.

## Artigos relacionados

- [Maintenance](/docs/administration/maintenance)
- [Roles and Profiles](/docs/administration/system-roles-profiles)
- [Estilo personalizado](/docs/administration/system/customstyle), para a cor e o ícone de um tipo de documento
- [SDK Branding](/docs/build-and-extend/sdk/branding), para ler ou definir o branding a partir de código
