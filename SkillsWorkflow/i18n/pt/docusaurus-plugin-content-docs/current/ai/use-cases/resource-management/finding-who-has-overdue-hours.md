---
id: finding-who-has-overdue-hours
title: Encontrar Quem Está Bloqueado por Horas em Falta
description: "Veja como um gestor de projetos pergunta ao AI Assistant quem na equipa está bloqueado por horas em falta e quantas horas faltam a cada pessoa, quem vai ficar bloqueado nos próximos dias, que projetos e jobs são afetados e onde acompanhar a situação todas as semanas."
sidebar_label: Encontrar Quem Tem Horas em Atraso
sidebar_position: 10
---

import Walkthrough from '@site/src/components/UseCaseWalkthrough';

## Visão geral

Pergunte ao AI Assistant, por palavras suas, quem na sua equipa está bloqueado por horas em falta. Peça as horas em falta na mesma pergunta e o assistente responde com uma tabela. Depois pode perguntar quem vai ficar bloqueado nos próximos dias se não registar o tempo, em que projetos e jobs as pessoas bloqueadas estavam planeadas, e onde acompanhar a situação todas as semanas.

A agência, as pessoas e as horas neste exemplo são ilustrativas. As pessoas que vê dependem dos seus acessos e dos dados que a sua agência disponibiliza ao assistente.

<Walkthrough
  subtitle="Exemplo de conversa entre um gestor de projetos e o AI Assistant."
  sidebar={
    <>
      <Walkthrough.CapabilityCard title="Das horas em falta à ação">
        O assistente mostra quem já está bloqueado por horas em falta e quem está prestes a ficar, para que possa agir antes do fecho do mês e antes de o trabalho parar.
      </Walkthrough.CapabilityCard>
      <Walkthrough.ChecklistCard
        items={[
          'Pergunte quem na sua equipa está bloqueado, com as horas em falta de cada pessoa.',
          'Consulte Como interpretei a tua pergunta para ver quem foi incluído e que período foi usado.',
          'Pergunte quem vai ficar bloqueado nos próximos dias e fale com essas pessoas.',
          'Pergunte em que projetos e jobs as pessoas bloqueadas estavam planeadas, com as horas planeadas e registadas.',
          'Use o workspace Missing Time Sheet and Approvals para acompanhar todas as semanas.',
        ]}
      />
      <Walkthrough.PhrasingCard
        items={[
          'Quem na minha equipa está bloqueado por horas em falta? Mostra-me as horas em falta numa tabela.',
          'Quem vai ficar bloqueado nos próximos dias?',
          'Que projetos e jobs meus são afetados? Mostra os jobs em que as pessoas bloqueadas estavam planeadas em novembro, com as horas planeadas e registadas.',
        ]}
      />
      <Walkthrough.NoteCard
        items={[
          'Uma pessoa bloqueada por horas em falta não pode trabalhar na plataforma até registar as horas em falta.',
          'Os dias até ao bloqueio são atualizados uma vez por dia.',
          'As horas em falta são o total em falta de cada pessoa em todos os clientes, não só na conta sobre a qual perguntou. Um bloqueio também pode vir de horas em falta de meses anteriores.',
          'As horas em falta não estão associadas a nenhum job até serem registadas. O assistente compara o tempo planeado com o registado para mostrar que jobs são provavelmente afetados.',
          'Enquanto as horas em falta não forem registadas, esses jobs mostram menos tempo do que o trabalhado e o burn do contrato fica abaixo do real.',
          'Só são incluídas as pessoas obrigadas a preencher time sheets.',
        ]}
      />
    </>
  }
>
  <Walkthrough.Message sender="you" name="Você">
    <p>Estou a fechar o mês na conta da Northwind Coffee. Quem na minha equipa está bloqueado por horas em falta? Mostra-me as horas em falta numa tabela.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p><strong>Duas pessoas da sua equipa de planeamento que trabalham na Northwind Coffee estão neste momento bloqueadas.</strong> As horas em falta de <strong>1 a 30 de novembro de 2026</strong> são:</p>
    <Walkthrough.DataTable
      columns={['Utilizadores', 'Departamento', 'Grupo de tipologia', 'Horas esperadas', 'Horas registadas', 'Horas em falta']}
      rows={[
        [<Walkthrough.User name="Anna Smith" avatar="/img/ai/avatars/anna-smith.svg" />, 'Account Management', 'Account Director', '168', '144', '24'],
        [<Walkthrough.User name="David Brown" avatar="/img/ai/avatars/david-brown.svg" />, 'Digital', 'Digital Producer', '168', '152', '16'],
      ]}
    />
    <p>São as <strong>horas em falta no total da time sheet</strong>, contando as horas registadas em todas as contas, não só as horas da Northwind Coffee. Os bloqueios atuais também podem vir de tempo em falta de períodos anteriores.</p>
    <p>Pode acompanhar as horas em falta e os bloqueios, incluindo os de períodos anteriores, no workspace abaixo.</p>
    <Walkthrough.Source label="Time sheets · 2 linhas" />
    <Walkthrough.WorkspaceCard title="Missing Time Sheet and Approvals" subtitle="Workspace · Menu" actionLabel="Abrir" />
    <p><strong>Como interpretei a tua pergunta</strong></p>
    <ul>
      <li>Incluído: membros ativos e planeáveis da sua equipa de planeamento, associados à Northwind Coffee, obrigados a preencher time sheets e bloqueados a 2 de dezembro de 2026.</li>
      <li>Assumido: “fechar o mês” refere-se a novembro de 2026. “A minha equipa” são as pessoas de cujo planeamento é responsável.</li>
      <li>Cálculo: as horas esperadas têm em conta os horários de trabalho, os feriados e as férias aprovadas. As horas registadas incluem todos os estados de aprovação, de 1 a 30 de novembro.</li>
    </ul>
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>E quem vai ficar bloqueado nos próximos dias se não registar o tempo?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p><strong>Faltam 3 dias para <Walkthrough.User name="Mark Evans" avatar="/img/ai/avatars/mark-evans.svg" /> ficar bloqueado</strong> se o tempo em falta não for registado. Mais ninguém na sua equipa de planeamento da Northwind Coffee tem uma contagem de três dias ou menos.</p>
    <Walkthrough.DataTable
      columns={['Utilizadores', 'Departamento', 'Grupo de tipologia', 'Estado']}
      rows={[
        [<Walkthrough.User name="Mark Evans" avatar="/img/ai/avatars/mark-evans.svg" />, 'Account Management', 'Account Manager', 'Faltam 3 dias'],
      ]}
    />
    <Walkthrough.Source label="Users · 1 linha" />
    <p><strong>Como interpretei a tua pergunta</strong></p>
    <ul>
      <li>Incluído: os mesmos membros ativos e planeáveis da sua equipa de planeamento da Northwind Coffee, obrigados a preencher time sheets e ainda não bloqueados.</li>
      <li>Assumido: “os próximos dias” significa uma contagem de três dias ou menos, incluindo quem já está no limite.</li>
      <li>Usei a contagem atual até ao bloqueio de cada pessoa. Pode refletir tempo em falta de períodos anteriores, não só de novembro.</li>
    </ul>
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>Que projetos e jobs meus são afetados? Mostra os jobs em que as pessoas bloqueadas estavam planeadas em novembro, com as horas planeadas e registadas.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Em novembro, <strong>um projeto da Northwind Coffee tem jobs com horas planeadas para as pessoas bloqueadas</strong>: <Walkthrough.Doc type="project" name="NWC0012 Northwind Christmas 2026" />. A <Walkthrough.User name="Anna Smith" avatar="/img/ai/avatars/anna-smith.svg" /> tinha <strong>24 horas planeadas e nenhuma registada</strong> no job Campaign Website.</p>
    <Walkthrough.DataTable
      columns={['Job', 'Pessoa bloqueada', 'Horas planeadas', 'Horas registadas']}
      rows={[
        [<Walkthrough.Doc type="job" name="NWC0012DIGI003 Campaign Website" />, <Walkthrough.User name="Anna Smith" avatar="/img/ai/avatars/anna-smith.svg" />, '24', '0'],
        [<Walkthrough.Doc type="job" name="NWC0012CRE005 Social Media Calendar" />, <Walkthrough.User name="David Brown" avatar="/img/ai/avatars/david-brown.svg" />, '20', '4'],
      ]}
    />
    <p>Isto identifica o trabalho exposto aos bloqueios. Não mostra que algum dos jobs esteja atrasado.</p>
    <Walkthrough.Source label="Time sheets · 2 linhas" />
    <p><strong>Como interpretei a tua pergunta</strong></p>
    <ul>
      <li>Incluído: as marcações em jobs da Northwind Coffee de 1 a 30 de novembro de 2026 para a Anna Smith e o David Brown, as duas pessoas bloqueadas da sua equipa de planeamento.</li>
      <li>Comparado: as horas planeadas de cada pessoa com as horas que registou nos mesmos jobs e datas, em todos os estados de aprovação. Sem registos correspondentes, as horas registadas são zero.</li>
      <li>Assumido: “os meus projetos e jobs” é o trabalho da Northwind Coffee marcado para essas pessoas bloqueadas, não só os documentos em que tem um papel na equipa. Mark Evans ficou de fora por ainda não estar bloqueado.</li>
    </ul>
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>Onde posso acompanhar isto todas as semanas sem ter de perguntar?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Use o cartão do workspace abaixo para a verificação semanal das time sheets. Escolha o intervalo de datas da semana e a sua empresa ou divisão para ver:</p>
    <ul>
      <li>As horas e os dias em falta por pessoa, tendo em conta as férias e os feriados.</li>
      <li>Quem está bloqueado neste momento e o histórico de bloqueios e desbloqueios.</li>
      <li>Os gestores e aprovadores a contactar.</li>
    </ul>
    <p>Cobre o cumprimento das time sheets em todas as contas, não a comparação job a job entre horas planeadas e registadas da Northwind Coffee.</p>
    <Walkthrough.WorkspaceCard title="Missing Time Sheet and Approvals" subtitle="Workspace · Menu" actionLabel="Abrir" />
    <p><strong>Como interpretei a tua pergunta</strong></p>
    <ul>
      <li>Assumido: quer uma vista semanal, para usar sempre, das horas em falta e dos bloqueios desta conversa.</li>
      <li>Escolhi um workspace existente para o cumprimento das time sheets. Não mostra a contagem até ao bloqueio nem a comparação entre horas planeadas e registadas por cliente.</li>
    </ul>
  </Walkthrough.Message>
</Walkthrough>

## Artigos relacionados

- [Workspace de aprovações e horas do quadro de horários ausentes](/docs/product/dashboards-and-reporting/timesheet-approvals-dashboard)
- [Preencher Time Sheets](/docs/product/time/timesheets/filling-time-sheets)
- [Consultar Horas Contratadas e Capacidade da Equipa](/docs/ai/use-cases/resource-management/comparing-contracted-and-available-hours)
- [AI Assistant](/docs/ai/ai-assistant)
