---
id: finding-who-has-overdue-hours
title: Encontrar Quem Está Bloqueado por Pendência de Time Sheet
description: "Veja como um gerente de projetos pergunta ao Assistente de IA quem da equipe está bloqueado por pendência de time sheet e quantas horas faltam para cada pessoa, quem será bloqueado nos próximos dias, quais projetos e Atividades são afetados e onde acompanhar isso toda semana."
sidebar_label: Encontrar Quem Tem Pendência de Time Sheet
sidebar_position: 10
---

import Walkthrough from '@site/src/components/UseCaseWalkthrough';

## Visão geral

Pergunte ao Assistente de IA, com suas próprias palavras, quem da sua equipe está bloqueado por pendência de time sheet. Peça as horas pendentes na mesma pergunta e ele responde com uma tabela. Em seguida, você pode perguntar quem será bloqueado nos próximos dias se não registrar o tempo, em quais projetos e Atividades as pessoas bloqueadas estavam planejadas, e onde acompanhar a situação toda semana.

A agência, as pessoas e as horas deste exemplo são ilustrativas. As pessoas que você vê dependem do seu acesso e dos dados que a sua agência disponibiliza ao assistente.

<Walkthrough
  subtitle="Exemplo de conversa entre um gerente de projetos e o Assistente de IA."
  sidebar={
    <>
      <Walkthrough.CapabilityCard title="Da pendência de time sheet à ação">
        O assistente mostra quem já está bloqueado por pendência de time sheet e quem está prestes a ficar, para que você possa cobrar as pessoas antes do fechamento do mês e antes que o trabalho pare.
      </Walkthrough.CapabilityCard>
      <Walkthrough.ChecklistCard
        items={[
          'Pergunte quem da sua equipe está bloqueado, com as horas pendentes de cada pessoa.',
          'Confira Como interpretei sua pergunta para ver quem foi incluído e qual período foi usado.',
          'Pergunte quem será bloqueado nos próximos dias e fale com essas pessoas.',
          'Pergunte em quais projetos e Atividades as pessoas bloqueadas estavam planejadas, com as horas planejadas e registradas.',
          'Use o workspace Missing Time Sheet and Approvals para acompanhar isso toda semana.',
        ]}
      />
      <Walkthrough.PhrasingCard
        items={[
          'Quem da minha equipe está bloqueado por pendência de time sheet? Mostre as horas pendentes em uma tabela.',
          'Quem será bloqueado nos próximos dias?',
          'Quais dos meus projetos e Atividades são afetados? Mostre as Atividades em que as pessoas bloqueadas estavam planejadas em novembro, com as horas planejadas e registradas.',
        ]}
      />
      <Walkthrough.NoteCard
        items={[
          'Uma pessoa bloqueada por pendência de time sheet não pode trabalhar na plataforma até regularizá-la.',
          'Os dias até o bloqueio são atualizados uma vez por dia.',
          'As horas pendentes são o total que falta para cada pessoa em todos os clientes, não só na conta sobre a qual você perguntou. Um bloqueio também pode vir de horas pendentes de meses anteriores.',
          'A pendência de time sheet não fica vinculada a nenhuma Atividade até as horas serem registradas. O assistente compara o tempo planejado com o registrado para mostrar quais Atividades provavelmente são afetadas.',
          'Até que a pendência de time sheet seja regularizada, essas Atividades mostram menos tempo do que foi trabalhado, e o burn do Contrato fica abaixo do real.',
          'Só são incluídas as pessoas obrigadas a preencher Time Sheets.',
        ]}
      />
    </>
  }
>
  <Walkthrough.Message sender="you" name="Você">
    <p>Estou fechando o mês da conta Northwind Coffee. Quem da minha equipe está bloqueado por causa de pendência de time sheet? Mostre as horas pendentes em uma tabela.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p><strong>Duas pessoas da sua equipe de planejamento que trabalham na Northwind Coffee estão bloqueadas no momento.</strong> As horas pendentes de <strong>1º a 30 de novembro de 2026</strong> são:</p>
    <Walkthrough.DataTable
      columns={['Usuários', 'Departamento', 'Grupo de tipologia', 'Horas esperadas', 'Horas registradas', 'Horas pendentes']}
      rows={[
        [<Walkthrough.User name="Anna Smith" avatar="/img/ai/avatars/anna-smith.svg" />, 'Account Management', 'Account Director', '168', '144', '24'],
        [<Walkthrough.User name="David Brown" avatar="/img/ai/avatars/david-brown.svg" />, 'Digital', 'Digital Producer', '168', '152', '16'],
      ]}
    />
    <p>Essa é a <strong>pendência total de time sheet</strong> de cada pessoa, contando as horas registradas em todas as contas, não só as horas da Northwind Coffee. Os bloqueios atuais também podem vir de tempo pendente de períodos anteriores.</p>
    <p>Você pode acompanhar as horas pendentes e os bloqueios, inclusive de períodos anteriores, no workspace abaixo.</p>
    <Walkthrough.Source label="Time sheets · 2 linhas" />
    <Walkthrough.WorkspaceCard title="Missing Time Sheet and Approvals" subtitle="Workspace · Menu" actionLabel="Abrir" />
    <p><strong>Como interpretei sua pergunta</strong></p>
    <ul>
      <li>Incluído: membros ativos e planejáveis da sua equipe de planejamento, associados à Northwind Coffee, obrigados a preencher Time Sheets e bloqueados em 2 de dezembro de 2026.</li>
      <li>Assumido: “fechar o mês” se refere a novembro de 2026. “Minha equipe” são as pessoas cujo planejamento é sua responsabilidade.</li>
      <li>Cálculo: as horas esperadas consideram os horários de trabalho, os feriados e as férias aprovadas. As horas registradas incluem todos os status de aprovação, de 1º a 30 de novembro.</li>
    </ul>
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>E quem será bloqueado nos próximos dias se não registrar o tempo?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p><strong>Faltam 3 dias para <Walkthrough.User name="Mark Evans" avatar="/img/ai/avatars/mark-evans.svg" /> ser bloqueado</strong> se o tempo pendente não for registrado. Mais ninguém na sua equipe de planejamento da Northwind Coffee tem uma contagem de três dias ou menos.</p>
    <Walkthrough.DataTable
      columns={['Usuários', 'Departamento', 'Grupo de tipologia', 'Status']}
      rows={[
        [<Walkthrough.User name="Mark Evans" avatar="/img/ai/avatars/mark-evans.svg" />, 'Account Management', 'Account Manager', 'Faltam 3 dias'],
      ]}
    />
    <Walkthrough.Source label="Users · 1 linha" />
    <p><strong>Como interpretei sua pergunta</strong></p>
    <ul>
      <li>Incluído: os mesmos membros ativos e planejáveis da sua equipe de planejamento da Northwind Coffee, obrigados a preencher Time Sheets e ainda não bloqueados.</li>
      <li>Assumido: “os próximos dias” significa uma contagem de três dias ou menos, incluindo quem já está no limite.</li>
      <li>Usei a contagem atual até o bloqueio de cada pessoa. Ela pode refletir tempo pendente de períodos anteriores, não só de novembro.</li>
    </ul>
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>Quais dos meus projetos e Atividades são afetados? Mostre as Atividades em que as pessoas bloqueadas estavam planejadas em novembro, com as horas planejadas e registradas.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Em novembro, <strong>um projeto da Northwind Coffee tem Atividades com horas planejadas para as pessoas bloqueadas</strong>: <Walkthrough.Doc type="project" name="NWC0012 Northwind Christmas 2026" />. <Walkthrough.User name="Anna Smith" avatar="/img/ai/avatars/anna-smith.svg" /> tinha <strong>24 horas planejadas e nenhuma registrada</strong> na Atividade Campaign Website.</p>
    <Walkthrough.DataTable
      columns={['Atividade', 'Pessoa bloqueada', 'Horas planejadas', 'Horas registradas']}
      rows={[
        [<Walkthrough.Doc type="job" name="NWC0012DIGI003 Campaign Website" />, <Walkthrough.User name="Anna Smith" avatar="/img/ai/avatars/anna-smith.svg" />, '24', '0'],
        [<Walkthrough.Doc type="job" name="NWC0012CRE005 Social Media Calendar" />, <Walkthrough.User name="David Brown" avatar="/img/ai/avatars/david-brown.svg" />, '20', '4'],
      ]}
    />
    <p>Isso identifica o trabalho exposto aos bloqueios. Não mostra que alguma das Atividades esteja atrasada.</p>
    <Walkthrough.Source label="Time sheets · 2 linhas" />
    <p><strong>Como interpretei sua pergunta</strong></p>
    <ul>
      <li>Incluído: as alocações em Atividades da Northwind Coffee de 1º a 30 de novembro de 2026 para Anna Smith e David Brown, as duas pessoas bloqueadas da sua equipe de planejamento.</li>
      <li>Comparado: as horas planejadas de cada pessoa com as horas que ela registrou nas mesmas Atividades e datas, em todos os status de aprovação. Sem registros correspondentes, as horas registradas são zero.</li>
      <li>Assumido: “meus projetos e Atividades” é o trabalho da Northwind Coffee alocado para essas pessoas bloqueadas, não só os documentos em que você tem um papel na equipe. Mark Evans ficou de fora por ainda não estar bloqueado.</li>
    </ul>
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>Onde posso acompanhar isso toda semana sem precisar perguntar?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Use o card do workspace abaixo para a verificação semanal das Time Sheets. Escolha o intervalo de datas da semana e a sua empresa ou divisão para ver:</p>
    <ul>
      <li>As horas e os dias pendentes por pessoa, considerando férias e feriados.</li>
      <li>Quem está bloqueado no momento e o histórico de bloqueios e desbloqueios.</li>
      <li>Os gestores e aprovadores para cobrar.</li>
    </ul>
    <p>Ele cobre a conformidade das Time Sheets em todas as contas, não a comparação Atividade a Atividade entre horas planejadas e registradas da Northwind Coffee.</p>
    <Walkthrough.WorkspaceCard title="Missing Time Sheet and Approvals" subtitle="Workspace · Menu" actionLabel="Abrir" />
    <p><strong>Como interpretei sua pergunta</strong></p>
    <ul>
      <li>Assumido: você quer uma visão semanal, para usar sempre, das horas pendentes e dos bloqueios desta conversa.</li>
      <li>Escolhi um workspace existente para a conformidade das Time Sheets. Ele não mostra a contagem até o bloqueio nem a comparação entre horas planejadas e registradas por cliente.</li>
    </ul>
  </Walkthrough.Message>
</Walkthrough>

## Artigos relacionados

- [Workspace Missing Time Hours and Approvals](/docs/product/dashboards-and-reporting/timesheet-approvals-dashboard)
- [Preencher Time Sheets](/docs/product/time/timesheets/filling-time-sheets)
- [Verificar Horas Contratadas e Capacidade da Equipe](/docs/ai/use-cases/resource-management/comparing-contracted-and-available-hours)
- [Assistente de IA](/docs/ai/ai-assistant)
