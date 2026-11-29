---
id: finding-the-best-client-dashboard-or-portal
title: Encontrar o Melhor Workspace para Mostrar a um Cliente
description: "Veja como um account manager pergunta ao AI Assistant que workspace usar com um cliente para mostrar o burn do contrato, verificar o tempo da equipa e rever o estado das suas entregas."
sidebar_label: Encontrar o Melhor Workspace de Cliente
sidebar_position: 3
---

import Walkthrough from '@site/src/components/UseCaseWalkthrough';

## Visão geral

Diga ao AI Assistant o que um cliente quer acompanhar, como o andamento dos seus projetos ou quanto do contrato já foi consumido. O assistente associa o pedido aos workspaces da sua agência, explica o que cada um mostra e dá-lhe um cartão para o abrir. Também o avisa quando um workspace mostra informação que talvez não queira que o cliente veja, como custos e receitas.

A agência, o cliente e os workspaces neste exemplo são ilustrativos. O assistente recomenda a partir dos workspaces disponíveis na sua agência, com base nos respetivos nomes e descrições, por isso os workspaces que vê serão diferentes.

<Walkthrough
  subtitle="Exemplo de conversa entre um account manager e o AI Assistant."
  sidebar={
    <>
      <Walkthrough.CapabilityCard title="Da pergunta do cliente ao workspace certo">
        O assistente indica o workspace que responde ao que o cliente quer saber e avisa-o sobre os que devem ficar internos.
      </Walkthrough.CapabilityCard>
      <Walkthrough.ChecklistCard
        items={[
          'Diga o que o cliente quer acompanhar.',
          'Leia que workspace o assistente recomenda e o que mostra.',
          'Pergunte se é seguro partilhá-lo com o cliente.',
          'Peça o workspace adequado a cada parte da preparação da reunião.',
          'Abra um workspace a partir do seu cartão.',
        ]}
      />
      <Walkthrough.PhrasingCard
        items={[
          'Que workspace devo usar para mostrar à Orvella Tea o burn do contrato?',
          'É seguro partilhar este workspace com o cliente?',
          'Onde vejo quanto do tempo da equipa vai para os projetos deles?',
          'Que workspace posso usar para rever as entregas com eles?',
        ]}
      />
      <Walkthrough.NoteCard
        items={[
          'O assistente recomenda a partir dos workspaces da sua agência e do que as descrições deles dizem. Descrições claras dão melhores recomendações.',
          'Os workspaces abrem dentro do Skills Workflow. Confirme o que um workspace mostra antes de o apresentar a um cliente.',
          'Vistas com custos, receitas ou margens são para uso da agência. O assistente avisa quando um workspace as inclui.',
          'Quando nenhum workspace mostra só o que precisa, o assistente diz-lho em vez de sugerir um que não serve.',
        ]}
      />
    </>
  }
>
  <Walkthrough.Message sender="you" name="Você">
    <p>A Orvella Tea quer ver como estão os projetos dela e quanto do contrato já foi consumido. Que workspace devo usar para lhes mostrar isso?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Usa o <strong>Client Resourcing</strong> para mostrar à Orvella Tea o andamento dos projetos face ao tempo, custo e receita contratados, incluindo quanto foi planeado e registado e a percentagem de burn. Podes abri-lo a partir do cartão abaixo.</p>
    <Walkthrough.WorkspaceCard title="Client Resourcing" subtitle="Workspace · Menu" actionLabel="Abrir" />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>Também mostra custos e receitas. É seguro partilhá-lo com o cliente, ou há algum workspace que mostre só o burn de tempo?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Não partilharia o <strong>Client Resourcing</strong> tal como está: pode mostrar custos e receitas além do burn do contrato. Não encontrei nenhum workspace descrito como mostrando só o burn de tempo. O workspace <strong>Team Allocation</strong> também inclui custos e receitas.</p>
    <p>Para uma apresentação ao cliente, prepara à parte um resumo só com tempo, ou confirma que campos estão visíveis e quem tem acesso ao workspace antes de o partilhares.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>Está bem. Antes da reunião, quero ver quanto do tempo da equipa está a ir para os projetos deles. Que workspace devo usar?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>O <strong>Team Allocation</strong> é uma boa escolha para rever como o tempo da equipa se distribui pelos projetos: compara o tempo contratado, planeado e real, com detalhe por departamento, grupo de funções e pessoa. Podes abri-lo a partir do cartão abaixo.</p>
    <p><strong>Workspaces sugeridos</strong></p>
    <Walkthrough.WorkspaceCard title="Team Allocation" subtitle="Workspace · Menu" actionLabel="Abrir" />
    <Walkthrough.WorkspaceCard title="Monthly Client Burn" subtitle="Workspace · Menu" actionLabel="Abrir" />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>E na própria reunião, que workspace posso usar para rever com eles o estado das entregas?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Usa o workspace <strong>Kanban</strong> para rever com eles as entregas ativas por etapa do workflow, com o quadro filtrado pela Orvella Tea. Repara que esconde as entregas em rascunho, canceladas e concluídas. O cartão abaixo abre-o.</p>
    <p><strong>Workspaces sugeridos</strong></p>
    <Walkthrough.WorkspaceCard title="Kanban" subtitle="Workspace · Menu" actionLabel="Abrir" />
    <Walkthrough.WorkspaceCard title="Global Planning" subtitle="Workspace · Menu" actionLabel="Abrir" />
  </Walkthrough.Message>
</Walkthrough>

## Artigos relacionados

- [Workspaces de Clientes](/docs/product/dashboards-and-reporting/client-dashboard)
- [Dar a um Cliente um Portal Online com o Estado do Projeto](/docs/ai/use-cases/client-dashboards-and-forms/providing-clients-with-an-online-project-status-portal)
- [AI Assistant](/docs/ai/ai-assistant)
