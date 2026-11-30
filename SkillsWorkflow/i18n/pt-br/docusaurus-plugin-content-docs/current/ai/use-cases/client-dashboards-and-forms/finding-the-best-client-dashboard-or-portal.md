---
id: finding-the-best-client-dashboard-or-portal
title: Encontrar o Melhor Workspace para Mostrar a um Cliente
description: "Veja como um gerente de contas pergunta ao Assistente de IA qual workspace usar com um cliente para mostrar o burn do contrato, verificar o tempo da equipe e revisar o status das atividades."
sidebar_label: Encontrar o Melhor Workspace de Cliente
sidebar_position: 3
---

import Walkthrough from '@site/src/components/UseCaseWalkthrough';

## Visão geral

Diga ao Assistente de IA o que um cliente quer acompanhar, como o andamento dos projetos ou quanto do contrato já foi consumido. O assistente associa o pedido aos workspaces da sua agência, explica o que cada um mostra e oferece um cartão para abri-lo. Ele também avisa quando um workspace mostra informações que você talvez não queira que o cliente veja, como custos e receitas.

A agência, o cliente e os workspaces neste exemplo são ilustrativos. O assistente recomenda a partir dos workspaces disponíveis na sua agência, com base nos nomes e nas descrições deles, então os workspaces que você vê serão diferentes.

<Walkthrough
  subtitle="Um exemplo de conversa entre um gerente de contas e o Assistente de IA."
  sidebar={
    <>
      <Walkthrough.CapabilityCard title="Da pergunta do cliente ao workspace certo">
        O assistente indica o workspace que responde ao que o cliente quer saber e avisa sobre os que devem ficar internos.
      </Walkthrough.CapabilityCard>
      <Walkthrough.ChecklistCard
        items={[
          'Diga o que o cliente quer acompanhar.',
          'Leia qual workspace o assistente recomenda e o que ele mostra.',
          'Pergunte se é seguro compartilhá-lo com o cliente.',
          'Peça o workspace adequado para cada parte da preparação da reunião.',
          'Abra um workspace pelo cartão dele.',
        ]}
      />
      <Walkthrough.PhrasingCard
        items={[
          'Qual workspace devo usar para mostrar à Orvella Tea o burn do contrato?',
          'É seguro compartilhar este workspace com o cliente?',
          'Onde vejo quanto do tempo da equipe vai para os projetos deles?',
          'Qual workspace posso usar para revisar as atividades com eles?',
        ]}
      />
      <Walkthrough.NoteCard
        items={[
          'O assistente recomenda a partir dos workspaces da sua agência e do que as descrições deles dizem. Descrições claras geram recomendações melhores.',
          'Os workspaces abrem dentro do Skills Workflow. Confira o que um workspace mostra antes de apresentá-lo a um cliente.',
          'Visões com custos, receitas ou margens são para uso da agência. O assistente avisa quando um workspace as inclui.',
          'Quando nenhum workspace mostra só o que você precisa, o assistente informa isso em vez de sugerir um que não serve.',
        ]}
      />
    </>
  }
>
  <Walkthrough.Message sender="you" name="Você">
    <p>A Orvella Tea quer ver como estão os projetos dela e quanto do contrato já foi consumido. Qual workspace devo usar para mostrar isso a eles?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Use o <strong>Client Resourcing</strong> para mostrar à Orvella Tea o andamento dos projetos em relação ao tempo, custo e receita contratados, incluindo quanto foi planejado e registrado e a porcentagem de burn. Você pode abri-lo pelo cartão abaixo.</p>
    <Walkthrough.WorkspaceCard title="Client Resourcing" subtitle="Workspace · Menu" actionLabel="Abrir" />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>Ele também mostra custos e receitas. É seguro compartilhar com o cliente, ou existe algum workspace que mostre só o burn de tempo?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Eu não compartilharia o <strong>Client Resourcing</strong> do jeito que está: ele pode mostrar custos e receitas além do burn do contrato. Não encontrei nenhum workspace descrito como mostrando só o burn de tempo. O workspace <strong>Team Allocation</strong> também inclui custos e receitas.</p>
    <p>Para uma apresentação ao cliente, prepare à parte um resumo só com tempo, ou confira quais campos estão visíveis e quem tem acesso ao workspace antes de compartilhá-lo.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>Certo. Antes da reunião, quero ver quanto do tempo da equipe está indo para os projetos deles. Qual workspace devo usar?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>O <strong>Team Allocation</strong> é uma boa opção para revisar como o tempo da equipe está distribuído entre os projetos: ele compara o tempo contratado, planejado e real, com detalhamento por departamento, grupo de funções e pessoa. Você pode abri-lo pelo cartão abaixo.</p>
    <p><strong>Workspaces sugeridos</strong></p>
    <Walkthrough.WorkspaceCard title="Team Allocation" subtitle="Workspace · Menu" actionLabel="Abrir" />
    <Walkthrough.WorkspaceCard title="Monthly Client Burn" subtitle="Workspace · Menu" actionLabel="Abrir" />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>E na própria reunião, qual workspace posso usar para revisar com eles o status das atividades?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Use o workspace <strong>Kanban</strong> para revisar com eles as atividades ativas por etapa do workflow, com o quadro filtrado pela Orvella Tea. Observe que ele oculta as atividades em rascunho, canceladas e concluídas. O cartão abaixo abre o workspace.</p>
    <p><strong>Workspaces sugeridos</strong></p>
    <Walkthrough.WorkspaceCard title="Kanban" subtitle="Workspace · Menu" actionLabel="Abrir" />
    <Walkthrough.WorkspaceCard title="Global Planning" subtitle="Workspace · Menu" actionLabel="Abrir" />
  </Walkthrough.Message>
</Walkthrough>

## Artigos relacionados

- [Workspace de Cliente](/docs/product/dashboards-and-reporting/client-dashboard)
- [Oferecer a um Cliente um Portal Online com o Status do Projeto](/docs/ai/use-cases/client-dashboards-and-forms/providing-clients-with-an-online-project-status-portal)
- [Assistente de IA](/docs/ai/ai-assistant)
