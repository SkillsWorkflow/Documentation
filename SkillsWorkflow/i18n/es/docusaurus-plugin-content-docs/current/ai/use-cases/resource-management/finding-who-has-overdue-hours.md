---
id: finding-who-has-overdue-hours
title: Encontrar Quién Está Bloqueado por Horas Pendientes
description: "Mira cómo un gestor de proyectos pregunta al AI Assistant quién del equipo está bloqueado por horas pendientes y cuántas horas le faltan a cada persona, quién quedará bloqueado en los próximos días, qué proyectos y jobs se ven afectados y dónde seguir la situación cada semana."
sidebar_label: Encontrar Quién Tiene Horas Atrasadas
sidebar_position: 10
---

import Walkthrough from '@site/src/components/UseCaseWalkthrough';

## Descripción general

Pregunta al AI Assistant, con tus propias palabras, quién de tu equipo está bloqueado por horas pendientes. Pide las horas pendientes en la misma pregunta y el asistente responde con una tabla. Después puedes preguntar quién quedará bloqueado en los próximos días si no registra su tiempo, en qué proyectos y jobs estaban planificadas las personas bloqueadas, y dónde seguir la situación cada semana.

La agencia, las personas y las horas de este ejemplo son ilustrativas. Las personas que ves dependen de tus accesos y de los datos que tu agencia pone a disposición del asistente.

<Walkthrough
  subtitle="Ejemplo de conversación entre un gestor de proyectos y el AI Assistant."
  sidebar={
    <>
      <Walkthrough.CapabilityCard title="De las horas pendientes a la acción">
        El asistente muestra quién ya está bloqueado por horas pendientes y quién está a punto de estarlo, para que puedas actuar antes del cierre del mes y antes de que el trabajo se detenga.
      </Walkthrough.CapabilityCard>
      <Walkthrough.ChecklistCard
        items={[
          'Pregunta quién de tu equipo está bloqueado, con las horas pendientes de cada persona.',
          'Consulta Cómo he interpretado tu pregunta para ver a quién se incluyó y qué periodo se usó.',
          'Pregunta quién quedará bloqueado en los próximos días y habla con esas personas.',
          'Pregunta en qué proyectos y jobs estaban planificadas las personas bloqueadas, con las horas planificadas y registradas.',
          'Usa el workspace Missing Time Sheet and Approvals para seguirlo cada semana.',
        ]}
      />
      <Walkthrough.PhrasingCard
        items={[
          '¿Quién de mi equipo está bloqueado por horas pendientes? Muéstrame sus horas pendientes en una tabla.',
          '¿Quién quedará bloqueado en los próximos días?',
          '¿Qué proyectos y jobs míos se ven afectados? Muestra los jobs en los que estaban planificadas las personas bloqueadas en noviembre, con las horas planificadas y registradas.',
        ]}
      />
      <Walkthrough.NoteCard
        items={[
          'Una persona bloqueada por horas pendientes no puede trabajar en la plataforma hasta que registre las horas que le faltan.',
          'Los días hasta el bloqueo se actualizan una vez al día.',
          'Las horas pendientes son el total que le falta a cada persona en todos los clientes, no solo en la cuenta por la que preguntaste. Un bloqueo también puede venir de horas pendientes de meses anteriores.',
          'Las horas pendientes no están vinculadas a ningún job hasta que se registran. El asistente compara el tiempo planificado con el registrado para mostrar qué jobs se ven probablemente afectados.',
          'Mientras no se registren las horas pendientes, esos jobs muestran menos tiempo del trabajado y el burn del contrato queda por debajo del real.',
          'Solo se incluyen las personas obligadas a rellenar hojas de tiempo.',
        ]}
      />
    </>
  }
>
  <Walkthrough.Message sender="you" name="Tú">
    <p>Estoy cerrando el mes en la cuenta de Northwind Coffee. ¿Quién de mi equipo está bloqueado por horas pendientes? Muéstrame sus horas pendientes en una tabla.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p><strong>Dos personas de tu equipo de planificación que trabajan en Northwind Coffee están bloqueadas ahora mismo.</strong> Sus horas pendientes del <strong>1 al 30 de noviembre de 2026</strong> son:</p>
    <Walkthrough.DataTable
      columns={['Usuarios', 'Departamento', 'Grupo de tipología', 'Horas esperadas', 'Horas registradas', 'Horas pendientes']}
      rows={[
        [<Walkthrough.User name="Anna Smith" avatar="/img/ai/avatars/anna-smith.svg" />, 'Account Management', 'Account Director', '168', '144', '24'],
        [<Walkthrough.User name="David Brown" avatar="/img/ai/avatars/david-brown.svg" />, 'Digital', 'Digital Producer', '168', '152', '16'],
      ]}
    />
    <p>Son sus <strong>horas pendientes totales en la hoja de tiempo</strong>, contando las horas registradas en todas las cuentas, no solo las horas de Northwind Coffee. Los bloqueos actuales también pueden venir de tiempo pendiente de periodos anteriores.</p>
    <p>Puedes seguir las horas pendientes y los bloqueos, incluidos los de periodos anteriores, en el workspace de abajo.</p>
    <Walkthrough.Source label="Time sheets · 2 filas" />
    <Walkthrough.WorkspaceCard title="Missing Time Sheet and Approvals" subtitle="Workspace · Menu" actionLabel="Abrir" />
    <p><strong>Cómo he interpretado tu pregunta</strong></p>
    <ul>
      <li>Incluido: miembros activos y planificables de tu equipo de planificación, asociados a Northwind Coffee, obligados a rellenar hojas de tiempo y bloqueados a 2 de diciembre de 2026.</li>
      <li>Asumido: “cerrar el mes” se refiere a noviembre de 2026. “Mi equipo” son las personas de cuya planificación eres responsable.</li>
      <li>Cálculo: las horas esperadas tienen en cuenta los horarios de trabajo, los festivos y las vacaciones aprobadas. Las horas registradas incluyen todos los estados de aprobación, del 1 al 30 de noviembre.</li>
    </ul>
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Tú">
    <p>¿Y quién quedará bloqueado en los próximos días si no registra su tiempo?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p><strong>A <Walkthrough.User name="Mark Evans" avatar="/img/ai/avatars/mark-evans.svg" /> le quedan 3 días antes del bloqueo</strong> si no se registra el tiempo pendiente. Nadie más de tu equipo de planificación de Northwind Coffee tiene un recuento de tres días o menos.</p>
    <Walkthrough.DataTable
      columns={['Usuarios', 'Departamento', 'Grupo de tipología', 'Estado']}
      rows={[
        [<Walkthrough.User name="Mark Evans" avatar="/img/ai/avatars/mark-evans.svg" />, 'Account Management', 'Account Manager', 'Quedan 3 días'],
      ]}
    />
    <Walkthrough.Source label="Users · 1 fila" />
    <p><strong>Cómo he interpretado tu pregunta</strong></p>
    <ul>
      <li>Incluido: los mismos miembros activos y planificables de tu equipo de planificación de Northwind Coffee, obligados a rellenar hojas de tiempo y aún no bloqueados.</li>
      <li>Asumido: “los próximos días” significa un recuento de tres días o menos, incluido quien ya está en el límite.</li>
      <li>He usado el recuento actual hasta el bloqueo de cada persona. Puede reflejar tiempo pendiente de periodos anteriores, no solo de noviembre.</li>
    </ul>
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Tú">
    <p>¿Qué proyectos y jobs míos se ven afectados? Muestra los jobs en los que estaban planificadas las personas bloqueadas en noviembre, con las horas planificadas y registradas.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>En noviembre, <strong>un proyecto de Northwind Coffee tiene jobs con horas planificadas para las personas bloqueadas</strong>: <Walkthrough.Doc type="project" name="NWC0012 Northwind Christmas 2026" />. <Walkthrough.User name="Anna Smith" avatar="/img/ai/avatars/anna-smith.svg" /> tenía <strong>24 horas planificadas y ninguna registrada</strong> en el job Campaign Website.</p>
    <Walkthrough.DataTable
      columns={['Job', 'Persona bloqueada', 'Horas planificadas', 'Horas registradas']}
      rows={[
        [<Walkthrough.Doc type="job" name="NWC0012DIGI003 Campaign Website" />, <Walkthrough.User name="Anna Smith" avatar="/img/ai/avatars/anna-smith.svg" />, '24', '0'],
        [<Walkthrough.Doc type="job" name="NWC0012CRE005 Social Media Calendar" />, <Walkthrough.User name="David Brown" avatar="/img/ai/avatars/david-brown.svg" />, '20', '4'],
      ]}
    />
    <p>Esto identifica el trabajo expuesto a los bloqueos. No demuestra que ninguno de los jobs esté retrasado.</p>
    <Walkthrough.Source label="Time sheets · 2 filas" />
    <p><strong>Cómo he interpretado tu pregunta</strong></p>
    <ul>
      <li>Incluido: las reservas en jobs de Northwind Coffee del 1 al 30 de noviembre de 2026 para Anna Smith y David Brown, las dos personas bloqueadas de tu equipo de planificación.</li>
      <li>Comparado: las horas planificadas de cada persona con las horas que registró en los mismos jobs y fechas, en todos los estados de aprobación. Sin registros coincidentes, las horas registradas son cero.</li>
      <li>Asumido: “mis proyectos y jobs” es el trabajo de Northwind Coffee reservado a esas personas bloqueadas, no solo los documentos en los que tienes un papel en el equipo. Mark Evans quedó fuera porque aún no está bloqueado.</li>
    </ul>
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Tú">
    <p>¿Dónde puedo seguir esto cada semana sin tener que preguntar?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Usa la tarjeta del workspace de abajo para tu revisión semanal de las hojas de tiempo. Elige el rango de fechas de la semana y tu empresa o división para ver:</p>
    <ul>
      <li>Las horas y los días pendientes por persona, teniendo en cuenta las vacaciones y los festivos.</li>
      <li>Quién está bloqueado ahora mismo y el historial de bloqueos y desbloqueos.</li>
      <li>Los responsables y aprobadores a los que hacer seguimiento.</li>
    </ul>
    <p>Cubre el cumplimiento de las hojas de tiempo en todas las cuentas, no la comparación job a job entre horas planificadas y registradas de Northwind Coffee.</p>
    <Walkthrough.WorkspaceCard title="Missing Time Sheet and Approvals" subtitle="Workspace · Menu" actionLabel="Abrir" />
    <p><strong>Cómo he interpretado tu pregunta</strong></p>
    <ul>
      <li>Asumido: quieres una vista semanal, para usar siempre, de las horas pendientes y los bloqueos de esta conversación.</li>
      <li>He elegido un workspace existente para el cumplimiento de las hojas de tiempo. No muestra el recuento hasta el bloqueo ni la comparación entre horas planificadas y registradas por cliente.</li>
    </ul>
  </Walkthrough.Message>
</Walkthrough>

## Artículos relacionados

- [Horas de Tiempo en Falta y Aprobaciones Workspace](/docs/product/dashboards-and-reporting/timesheet-approvals-dashboard)
- [Llenar Hojas de Tiempo](/docs/product/time/timesheets/filling-time-sheets)
- [Consultar Horas Contratadas y Capacidad del Equipo](/docs/ai/use-cases/resource-management/comparing-contracted-and-available-hours)
- [AI Assistant](/docs/ai/ai-assistant)
