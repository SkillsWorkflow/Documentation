---
id: ai-portals
title: Portais de Cliente
description: "Um portal de cliente é uma página própria gerada com IA, servida pelo Skills Workflow na sessão dos usuários, que lê dados ao vivo com as permissões deles."
sidebar_label: Como funciona
sidebar_position: 7
---

Um portal de cliente é uma página web própria, servida pelo Skills Workflow em `/portal/{client}/{portal}/`. Seu próprio layout, seus próprios gráficos, suas próprias palavras. Não é um workspace nem um dashboard: a interface da plataforma não é carregada em volta dele, e a página pode ter qualquer aparência.

Ele também fica **dentro da sua sessão**. Quem abre um portal entra como si mesmo, e a página lê dados ao vivo do Skills Workflow com as permissões dessa pessoa. Nada é exportado, copiado ou mantido em sincronia.

Os portais são escritos com IA. Você descreve a página que quer, e a plataforma fornece uma skill que diz ao agente tudo o que ele precisa saber sobre o ambiente: quais dados ele alcança, como chamá-los e o que a sandbox proíbe.

:::note
Os portais são novos e ainda estão em construção. Leia [O que ainda não existe](#what-is-not-there-yet) antes de planejar uma implantação para usuários de clientes.
:::

## Para que serve um portal {#what-a-portal-is-for}

- Uma visão para um cliente que não cabe em nenhum workspace: a página de relatórios dele, nas palavras dele
- Uma tela moldada em torno de um job, em um layout que os componentes da plataforma não produzem
- Uma página que você entrega a alguém como um link, sem precisar ensinar a plataforma

## Como funciona {#how-it-works}

Cada portal vive em uma pasta, e a estrutura de pastas *é* o registro. Publicar um portal é colocar seus arquivos em algum lugar; removê-lo é excluí-los. Não há lista para manter atualizada.

O endereço tem exatamente dois segmentos: o cliente e depois o portal. Ambos podem conter apenas letras minúsculas, números e hifens, e devem começar com uma letra ou um número.

```
/portal/{client}/{portal}/
```

Os portais são armazenados no sistema de arquivos do seu próprio tenant, em uma pasta `Portals`, como `{client}/{portal}/index.html` mais o que a página precisar. As permissões do próprio sistema de arquivos se aplicam: quem não pode ler a pasta não recebe o portal.

### Entrar {#signing-in}

Uma solicitação de portal sem sessão é enviada para uma tela de login e devolvida ao portal em seguida. A partir daí, a página é servida nessa sessão.

A página em si nunca recebe um token de acesso. Quando ela chama a API, a chamada vai para o endereço do próprio Skills Workflow e o servidor anexa as credenciais. O portal lê os dados como o usuário conectado e não pode ler nada que ele não pudesse.

### O que a página alcança {#what-the-page-can-reach}

Um portal recebe um SDK pequeno. Por meio dele, a página pode:

- Chamar a API v2 e v3 do Skills Workflow como o usuário conectado
- Ler o perfil do usuário conectado, disponível já na primeira renderização, sem nenhuma chamada
- Executar suas **named queries de extração de dados**, as mesmas que estão por trás dos seus relatórios, que é o que preenche uma tabela ou um gráfico
- Desenhar os avatares da própria plataforma para um usuário, cliente, grupo de clientes ou empresa
- Encerrar a sessão

As named queries são filtradas, ordenadas e paginadas no banco de dados antes de uma linha ser devolvida e são somente leitura. Cada uma tem verificação de role: um usuário a quem um relatório não foi concedido também o tem recusado em um portal.

### A sandbox {#the-sandbox}

Um portal roda sob uma content security policy propositalmente restrita:

- Nenhum script de outro lugar. Tudo o que a página precisa está dentro da pasta do portal.
- Nenhuma chamada para outro lugar que não o Skills Workflow.
- As imagens devem vir do Skills Workflow ou estar incorporadas na página.
- O Google Fonts é a única fonte externa permitida, para suas folhas de estilo e arquivos de fonte.

Por isso, os gráficos são desenhados na própria página.

## Como ter um portal construído {#getting-a-portal-built}

1. **Diga para que serve a página e quem a abre.** Um cliente, um público, uma pergunta que a página responde.
2. **Informe os dados.** Qual relatório, quais números, quais registros. Um portal lê o que suas queries de extração de dados publicam; uma pergunta que nenhuma query responde precisa primeiro da query.
3. **O portal é gerado.** A skill `client-portal` dá ao agente o contrato inteiro: o SDK, a sandbox, a gramática das queries e a regra de que nenhum endpoint ou coluna pode ser inventado. Quando um fato não pode ser estabelecido, o agente avisa.
4. **Revise-o em relação aos estados, não só ao caminho feliz.** Um portal deve renderizar uma resposta vazia, uma recusada e um serviço inacessível como três coisas diferentes. Abra-o como um usuário a quem o relatório *não* foi concedido e confira o que ele vê.
5. **Publique.** Com o [connector do Skills Workflow na sua ferramenta de IA](/docs/ai/connector/ai-connector-setup), sua ferramenta de IA publica o portal na pasta `Portals` do sistema de arquivos do seu tenant, em `{client}/{portal}/`, e informa o endereço.

## Regras e comportamento {#rules-and-behaviour}

- Toda solicitação é autorizada. Não existe portal anônimo.
- Um portal que pertence a outro tenant é indistinguível de um que nunca existiu. Portais e clientes não podem ser enumerados entre tenants.
- Sair exclui o cookie de sessão. Como no restante da plataforma, isso não invalida o token em si.
- Republicar um arquivo que já existe deve substituí-lo como uma nova versão. Enviá-lo de novo cria um segundo arquivo com o mesmo nome, e o portal pode continuar servindo o antigo.
- Um portal é servido como somente leitura. Ele não tem armazenamento próprio; tudo o que ele salva passa pela API.

## O que ainda não existe {#what-is-not-there-yet}

Estes pontos são conhecidos e merecem uma decisão antes de os portais chegarem aos usuários de clientes:

- **O connector publica um arquivo por portal.** Um portal publicado pelo connector é um único `index.html`, com seus estilos, scripts e imagens dentro dele. Um portal feito de vários arquivos é publicado criando suas pastas e enviando seus arquivos.
- **Um portal não fica restrito ao seu cliente.** O acesso hoje é "tem uma sessão, e a pasta existe". O segmento do cliente na URL não restringe quem pode abri-lo; qualquer usuário conectado pode abrir o portal de qualquer cliente se souber o endereço. Restringir as pastas dos portais por role é o mecanismo a usar enquanto isso.
- **Quem pode gravar na pasta `Portals` é uma fronteira de segurança.** Um portal executa script no navegador de todos que o abrem. Trate o acesso de escrita a essa pasta como você trataria a implantação de código.
- **Um build que emite caminhos absolutos não vai funcionar.** Um portal é servido em seu próprio caminho; uma página cujos assets são endereçados a partir da raiz do site perde todos eles. Gere caminhos relativos ou configure o caminho base no momento do build.

## Artigos relacionados {#related-articles}

- [Skills Workflow na sua ferramenta de IA](/docs/ai/connector)
- [Conectar o Claude, o Codex ou o GitHub Copilot ao Skills Workflow](/docs/ai/connector/ai-connector-setup)
- [Adicionar suas próprias skills, agentes e ferramentas](/docs/ai/ai-extend)
- [Data Extraction API](/docs/build-and-extend/api/data-extraction-api)
- [Assistente de IA](/docs/ai/ai-assistant)
