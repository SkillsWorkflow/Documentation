---
id: identifying-project-delays
title: Verificar os Projetos Atrasados que Precisam da Sua Atenção
description: "Veja como um gerente de projeto pergunta ao Assistente de IA quais dos seus projetos estão atrasados, encontra as tarefas vencidas ainda abertas e fecha uma que já tinha sido entregue."
sidebar_label: Verificar Projetos Atrasados
sidebar_position: 3
---

import Walkthrough from '@site/src/components/UseCaseWalkthrough';

## Visão geral

Pergunte ao Assistente de IA, com suas próprias palavras, quais dos seus projetos estão atrasados e o que ainda está pendente. Ele encontra os projetos atrasados em que você faz parte da equipe, lista as tarefas deles com quem está trabalhando em cada uma e avisa que nada foi alterado. Uma pergunta seguinte foca a resposta nas tarefas vencidas. Quando você diz ao assistente que o trabalho já foi entregue e pergunta se as tarefas podem ser fechadas, ele verifica as etapas para onde cada tarefa pode avançar, prepara a mudança que pode fazer e explica a que não pode. Nada avança sem a sua aprovação.

A agência, o cliente, o projeto, os números das tarefas, as pessoas e as etapas neste exemplo são ilustrativos. Os projetos e as tarefas que você vê dependem das equipes de que faz parte, e as etapas para onde uma tarefa pode avançar dependem do workflow dela.

<Walkthrough
  subtitle="Um exemplo de conversa entre um gerente de projeto e o Assistente de IA."
  sidebar={
    <>
      <Walkthrough.CapabilityCard title="Atrasos que precisam de você">
        O assistente encontra os projetos atrasados das suas equipes e as tarefas pendentes deles, refina os resultados a cada pergunta seguinte e move uma tarefa para outra etapa depois que você aprova.
      </Walkthrough.CapabilityCard>
      <Walkthrough.ChecklistCard
        items={[
          'Pergunte quais dos seus projetos estão atrasados e o que ainda está pendente.',
          'Consulte Como interpretei sua pergunta para ver o que foi incluído e o que foi presumido.',
          'Peça mais detalhes sobre as tarefas vencidas.',
          'Diga que o trabalho foi entregue e pergunte se as tarefas podem ser fechadas.',
          'Revise a mudança de etapa e selecione Aprovar.',
        ]}
      />
      <Walkthrough.PhrasingCard
        items={[
          'Quais dos meus projetos estão atrasados?',
          'Quais dessas tarefas estão vencidas?',
          'Quem é responsável pelas tarefas pendentes?',
          'Elas foram entregues há meses. Podemos fechá-las?',
        ]}
      />
      <Walkthrough.NoteCard
        items={[
          'As perguntas seguintes partem da resposta anterior.',
          'Consultar projetos e tarefas não os altera, e o assistente informa isso na resposta.',
          'Uma tarefa só pode avançar para as etapas que o workflow dela permite a partir da etapa atual. Quando uma tarefa não pode ser fechada diretamente, o assistente informa a próxima etapa disponível.',
          'O assistente pede a sua aprovação antes de mover uma tarefa para outra etapa. Selecione Descartar para deixar a tarefa como está.',
        ]}
      />
    </>
  }
>
  <Walkthrough.Message sender="you" name="Você">
    <p>Quais dos meus projetos estão atrasados? Preciso finalizar tudo o que está vencido e ver quais tarefas ainda estão pendentes.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Um dos seus projetos está atrasado: <strong>Summer Refresh</strong>, da Brisa Drinks. Ele tem <strong>2 tarefas abertas, ambas vencidas</strong>: uma está aguardando aprovação e a outra ainda está em andamento. As outras sete tarefas já estão em Done.</p>
    <p>Você é o executor das duas tarefas abertas, e o John trabalha com você na que está em andamento. Nenhuma das tarefas tem um responsável atribuído. Não concluí nem alterei nada.</p>
    <p><strong>Como interpretei sua pergunta</strong></p>
    <ul>
      <li>Incluídos: todos os projetos em que você faz parte da equipe e que estão marcados como atrasados, não só o projeto aberto na sua página.</li>
      <li>Presumido: “tarefas pendentes” significa atividades não concluídas nesses projetos atrasados; revisei todas as atividades e considerei Done como concluído.</li>
      <li>Exibidos: projetos e tarefas ordenados pela data de término mais próxima, incluindo as tarefas concluídas para contexto.</li>
    </ul>
    <Walkthrough.DataTable
      columns={['N.º da Atividade', 'Atividade', 'Etapa', 'Data de término', 'Executor']}
      rows={[
        ['2025 / 00001', 'Client Brief – Summer Refresh', 'To Approve', '04/07/2025', 'Você'],
        ['2025 / 00002', 'Audience Research – Summer Refresh', 'In Progress', '09/07/2025', 'Você, John'],
        ['2025 / 00003', 'Creative Concept – Summer Refresh', 'Done', '16/07/2025', 'Hannah'],
        ['2025 / 00004', 'Copywriting – Summer Refresh', 'Done', '22/07/2025', 'Alicia'],
        ['2025 / 00005', 'Key Visual – Summer Refresh', 'Done', '23/07/2025', 'Alicia'],
      ]}
    />
    <Walkthrough.Source label="Atividades · 9 linhas" />
    <Walkthrough.Choices
      options={['Quais dessas tarefas estão vencidas?', 'Quem é responsável pelas tarefas pendentes?']}
    />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>Me dê mais detalhes sobre as duas tarefas vencidas.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Estas são as duas tarefas vencidas do Summer Refresh:</p>
    <ul>
      <li><strong>2025 / 00001 – Client Brief – Summer Refresh</strong> está aguardando aprovação (To Approve) desde o prazo, em 4 de julho de 2025.</li>
      <li><strong>2025 / 00002 – Audience Research – Summer Refresh</strong> continua em andamento (In Progress); o prazo era 9 de julho de 2025.</li>
    </ul>
    <p>Não alterei nenhuma delas.</p>
    <p><strong>Como interpretei sua pergunta</strong></p>
    <ul>
      <li>Incluídas: as duas atividades não concluídas já identificadas como vencidas no seu projeto atrasado, Summer Refresh.</li>
      <li>Usei os resultados anteriores; não fiz nova consulta nem alterações.</li>
    </ul>
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>As duas foram entregues há meses. Podemos fechá-las?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>A <strong>Client Brief – Summer Refresh</strong> pode ir direto para <strong>Done</strong>, então preparei essa mudança para a sua aprovação.</p>
    <p>A <strong>Audience Research – Summer Refresh</strong> não pode ser fechada diretamente: a partir de In Progress, a única próxima etapa disponível é <strong>To Approve</strong>.</p>
    <Walkthrough.ApprovalCard
      title='Mover esta atividade para "Done"'
      subtitle="2025 / 00001 · Client Brief – Summer Refresh"
      rows={[['Etapa de destino', 'Done']]}
      actions={[{ label: 'Descartar' }, { label: 'Aprovar', primary: true }]}
    />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>Revisei a mudança de etapa e selecionei Aprovar.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <Walkthrough.CreatedJobCard
      label="Atividade atualizada"
      title="Client Brief – Summer Refresh"
      number="2025 / 00001"
      rows={[
        ['Etapa', 'Done'],
        ['Cliente', 'Brisa Drinks'],
        ['Projeto', 'Summer Refresh'],
        ['Departamento', 'Client Services'],
        ['Tipo de atividade', 'Client Brief'],
        ['Prioridade', 'Baixa'],
      ]}
      actions={['Adicionar pessoas', 'Atualizar o briefing']}
    />
    <p>A Client Brief – Summer Refresh agora está em Done.</p>
  </Walkthrough.Message>
</Walkthrough>

## Artigos relacionados

- [Ver as Atividades em que Você Está Trabalhando](/docs/ai/use-cases/projects-and-jobs/finding-pending-tasks-and-actions)
- [Assistente de IA](/docs/ai/ai-assistant)
