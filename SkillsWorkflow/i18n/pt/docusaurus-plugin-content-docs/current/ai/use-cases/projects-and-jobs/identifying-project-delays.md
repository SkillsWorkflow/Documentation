---
id: identifying-project-delays
title: Ver os Projetos Atrasados que Precisam da Sua Atenção
description: "Veja como um gestor de projeto pergunta ao AI Assistant quais dos seus projetos estão atrasados, encontra as tarefas em atraso ainda em aberto e fecha uma que já tinha sido entregue."
sidebar_label: Ver Projetos Atrasados
sidebar_position: 3
---

import Walkthrough from '@site/src/components/UseCaseWalkthrough';

## Visão geral

Pergunte ao AI Assistant, por palavras suas, quais dos seus projetos estão atrasados e o que ainda está pendente. O assistente encontra os projetos atrasados em que está na equipa, lista as respetivas tarefas com quem está a trabalhar nelas e indica que nada foi alterado. Uma pergunta seguinte foca a resposta nas tarefas em atraso. Quando diz ao assistente que o trabalho já foi entregue e pergunta se as tarefas podem ser fechadas, ele verifica as etapas para onde cada tarefa pode avançar, prepara a mudança que pode fazer e explica a que não pode. Nada avança sem a sua aprovação.

A agência, o cliente, o projeto, os números das tarefas, as pessoas e as etapas neste exemplo são ilustrativos. Os projetos e tarefas que vê dependem das equipas de que faz parte, e as etapas para onde uma tarefa pode avançar dependem do seu workflow.

<Walkthrough
  subtitle="Exemplo de conversa entre um gestor de projeto e o AI Assistant."
  sidebar={
    <>
      <Walkthrough.CapabilityCard title="Atrasos que precisam de si">
        O assistente encontra os projetos atrasados das suas equipas e as respetivas tarefas pendentes, refina-as a cada pergunta seguinte e move uma tarefa para outra etapa depois de a aprovar.
      </Walkthrough.CapabilityCard>
      <Walkthrough.ChecklistCard
        items={[
          'Pergunte quais dos seus projetos estão atrasados e o que ainda está pendente.',
          'Consulte Como interpretei a tua pergunta para ver o que foi incluído e assumido.',
          'Peça mais detalhe sobre as tarefas em atraso.',
          'Diga que o trabalho foi entregue e pergunte se as tarefas podem ser fechadas.',
          'Reveja a mudança de etapa e selecione Aprovar.',
        ]}
      />
      <Walkthrough.PhrasingCard
        items={[
          'Quais dos meus projetos estão atrasados?',
          'Quais destas tarefas estão em atraso?',
          'Quem é responsável pelas tarefas pendentes?',
          'Foram entregues há meses. Podemos fechá-las?',
        ]}
      />
      <Walkthrough.NoteCard
        items={[
          'Cada pergunta seguinte parte da resposta anterior.',
          'Consultar projetos e tarefas não os altera, e o assistente indica-o na resposta.',
          'Uma tarefa só pode avançar para as etapas que o seu workflow permite a partir da etapa atual. Quando uma tarefa não pode ser fechada diretamente, o assistente indica a próxima etapa disponível.',
          'O assistente pede a sua aprovação antes de mover uma tarefa para outra etapa. Selecione Descartar para deixar a tarefa inalterada.',
        ]}
      />
    </>
  }
>
  <Walkthrough.Message sender="you" name="Você">
    <p>Quais dos meus projetos estão atrasados? Preciso de fechar tudo o que já passou do prazo e perceber que tarefas ainda estão pendentes.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Um dos teus projetos está atrasado: <strong>Summer Refresh</strong>, da Brisa Drinks. Tem <strong>2 tarefas em aberto, ambas em atraso</strong>: uma está a aguardar aprovação e a outra ainda está em curso. As restantes sete tarefas já estão em Done.</p>
    <p>És o executor das duas tarefas em aberto, e o John trabalha contigo na que está em curso. Nenhuma das tarefas tem um responsável atribuído. Não concluí nem alterei nada.</p>
    <p><strong>Como interpretei a tua pergunta</strong></p>
    <ul>
      <li>Incluído: todos os projetos em que estás na equipa e que estão marcados como atrasados, não só o projeto aberto na tua página.</li>
      <li>Assumido: “tarefas pendentes” significa jobs por concluir nesses projetos atrasados; revi todos os jobs e considerei Done como concluído.</li>
      <li>Mostrado: projetos e tarefas ordenados pela data de fim mais próxima, incluindo as tarefas concluídas para contexto.</li>
    </ul>
    <Walkthrough.DataTable
      columns={['N.º do Job', 'Job', 'Etapa', 'Data de fim', 'Executor']}
      rows={[
        ['2025 / 00001', 'Client Brief – Summer Refresh', 'To Approve', '04/07/2025', 'Você'],
        ['2025 / 00002', 'Audience Research – Summer Refresh', 'In Progress', '09/07/2025', 'Você, John'],
        ['2025 / 00003', 'Creative Concept – Summer Refresh', 'Done', '16/07/2025', 'Hannah'],
        ['2025 / 00004', 'Copywriting – Summer Refresh', 'Done', '22/07/2025', 'Alicia'],
        ['2025 / 00005', 'Key Visual – Summer Refresh', 'Done', '23/07/2025', 'Alicia'],
      ]}
    />
    <Walkthrough.Source label="Jobs · 9 linhas" />
    <Walkthrough.Choices
      options={['Quais destas tarefas estão em atraso?', 'Quem é responsável pelas tarefas pendentes?']}
    />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>Dá-me mais detalhe sobre as duas tarefas em atraso.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Estas são as duas tarefas em atraso do Summer Refresh:</p>
    <ul>
      <li><strong>2025 / 00001 – Client Brief – Summer Refresh</strong> está a aguardar aprovação (To Approve) desde o prazo, a 4 de julho de 2025.</li>
      <li><strong>2025 / 00002 – Audience Research – Summer Refresh</strong> continua em curso (In Progress); o prazo era 9 de julho de 2025.</li>
    </ul>
    <p>Não alterei nenhuma delas.</p>
    <p><strong>Como interpretei a tua pergunta</strong></p>
    <ul>
      <li>Incluído: os dois jobs por concluir já identificados como em atraso no teu projeto atrasado, Summer Refresh.</li>
      <li>Usei os resultados anteriores; não fiz nova pesquisa nem alterações.</li>
    </ul>
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>As duas foram entregues há meses. Podemos fechá-las?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>A <strong>Client Brief – Summer Refresh</strong> pode passar diretamente para <strong>Done</strong>, por isso preparei essa mudança para a tua aprovação.</p>
    <p>A <strong>Audience Research – Summer Refresh</strong> não pode ser fechada diretamente: a partir de In Progress, a única etapa seguinte disponível é <strong>To Approve</strong>.</p>
    <Walkthrough.ApprovalCard
      title='Mover este job para "Done"'
      subtitle="2025 / 00001 · Client Brief – Summer Refresh"
      rows={[['Etapa de destino', 'Done']]}
      actions={[{ label: 'Descartar' }, { label: 'Aprovar', primary: true }]}
    />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>Revi a mudança de etapa e selecionei Aprovar.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <Walkthrough.CreatedJobCard
      label="Job atualizado"
      title="Client Brief – Summer Refresh"
      number="2025 / 00001"
      rows={[
        ['Etapa', 'Done'],
        ['Cliente', 'Brisa Drinks'],
        ['Projeto', 'Summer Refresh'],
        ['Departamento', 'Client Services'],
        ['Tipo de job', 'Client Brief'],
        ['Prioridade', 'Baixa'],
      ]}
      actions={['Adicionar pessoas', 'Atualizar o briefing']}
    />
    <p>A Client Brief – Summer Refresh está agora em Done.</p>
  </Walkthrough.Message>
</Walkthrough>

## Artigos relacionados

- [Ver os Jobs em que Está a Trabalhar](/docs/ai/use-cases/projects-and-jobs/finding-pending-tasks-and-actions)
- [AI Assistant](/docs/ai/ai-assistant)
