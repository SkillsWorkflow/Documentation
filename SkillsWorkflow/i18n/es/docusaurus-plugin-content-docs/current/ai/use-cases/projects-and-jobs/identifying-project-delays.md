---
id: identifying-project-delays
title: Revisar los Proyectos Retrasados que Necesitan tu Atención
description: "Mira cómo un gestor de proyectos pregunta al AI Assistant cuáles de sus proyectos van con retraso, encuentra las tareas atrasadas que siguen abiertas y cierra una que ya se había entregado."
sidebar_label: Revisar Proyectos Retrasados
sidebar_position: 3
---

import Walkthrough from '@site/src/components/UseCaseWalkthrough';

## Visión general

Pregunta al AI Assistant, con tus propias palabras, cuáles de tus proyectos van con retraso y qué sigue pendiente. El asistente encuentra los proyectos retrasados en los que estás en el equipo, enumera sus tareas con quién trabaja en cada una y te indica que no se ha cambiado nada. Una pregunta siguiente centra la respuesta en las tareas atrasadas. Cuando le dices al asistente que el trabajo ya se entregó y preguntas si las tareas se pueden cerrar, comprueba a qué etapas puede pasar cada tarea, prepara el cambio que puede hacer y explica el que no. Nada avanza sin tu aprobación.

La agencia, el cliente, el proyecto, los números de tarea, las personas y las etapas de este ejemplo son ilustrativos. Los proyectos y tareas que ves dependen de los equipos de los que formas parte, y las etapas a las que puede avanzar una tarea dependen de su workflow.

<Walkthrough
  subtitle="Ejemplo de conversación entre un gestor de proyectos y el AI Assistant."
  sidebar={
    <>
      <Walkthrough.CapabilityCard title="Retrasos que te necesitan">
        El asistente encuentra los proyectos retrasados de tus equipos y sus tareas pendientes, los acota con cada pregunta siguiente y mueve una tarea a otra etapa cuando lo apruebas.
      </Walkthrough.CapabilityCard>
      <Walkthrough.ChecklistCard
        items={[
          'Pregunta cuáles de tus proyectos van con retraso y qué sigue pendiente.',
          'Consulta Cómo he interpretado tu pregunta para ver qué se ha incluido y asumido.',
          'Pide más detalle sobre las tareas atrasadas.',
          'Indica que el trabajo se entregó y pregunta si las tareas se pueden cerrar.',
          'Revisa el cambio de etapa y selecciona Aprobar.',
        ]}
      />
      <Walkthrough.PhrasingCard
        items={[
          '¿Cuáles de mis proyectos van con retraso?',
          '¿Cuáles de estas tareas están atrasadas?',
          '¿Quién es responsable de las tareas pendientes?',
          'Se entregaron hace meses. ¿Podemos cerrarlas?',
        ]}
      />
      <Walkthrough.NoteCard
        items={[
          'Cada pregunta siguiente parte de la respuesta anterior.',
          'Consultar proyectos y tareas no los modifica, y el asistente lo indica en su respuesta.',
          'Una tarea solo puede avanzar a las etapas que su workflow permite desde la etapa actual. Cuando una tarea no se puede cerrar directamente, el asistente te indica su siguiente etapa disponible.',
          'El asistente pide tu aprobación antes de mover una tarea a otra etapa. Selecciona Descartar para dejar la tarea sin cambios.',
        ]}
      />
    </>
  }
>
  <Walkthrough.Message sender="you" name="Tú">
    <p>¿Cuáles de mis proyectos van con retraso? Necesito cerrar todo lo que ya está fuera de plazo y ver qué tareas siguen pendientes.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Uno de tus proyectos va con retraso: <strong>Summer Refresh</strong>, de Brisa Drinks. Tiene <strong>2 tareas abiertas, ambas atrasadas</strong>: una está pendiente de aprobación y la otra sigue en curso. Las otras siete tareas ya están en Done.</p>
    <p>Eres el ejecutor de las dos tareas abiertas, y John trabaja contigo en la que está en curso. Ninguna de las tareas tiene un responsable asignado. No he completado ni cambiado nada.</p>
    <p><strong>Cómo he interpretado tu pregunta</strong></p>
    <ul>
      <li>Incluido: todos los proyectos en los que estás en el equipo y que están marcados como retrasados, no solo el proyecto abierto en tu página.</li>
      <li>Asumido: “tareas pendientes” significa jobs sin terminar en esos proyectos retrasados; he revisado todos los jobs y he considerado Done como completado.</li>
      <li>Mostrado: proyectos y tareas ordenados por la fecha de fin más próxima, incluidas las tareas completadas como contexto.</li>
    </ul>
    <Walkthrough.DataTable
      columns={['N.º de Job', 'Job', 'Etapa', 'Fecha de fin', 'Ejecutor']}
      rows={[
        ['2025 / 00001', 'Client Brief – Summer Refresh', 'To Approve', '04/07/2025', 'Tú'],
        ['2025 / 00002', 'Audience Research – Summer Refresh', 'In Progress', '09/07/2025', 'Tú, John'],
        ['2025 / 00003', 'Creative Concept – Summer Refresh', 'Done', '16/07/2025', 'Hannah'],
        ['2025 / 00004', 'Copywriting – Summer Refresh', 'Done', '22/07/2025', 'Alicia'],
        ['2025 / 00005', 'Key Visual – Summer Refresh', 'Done', '23/07/2025', 'Alicia'],
      ]}
    />
    <Walkthrough.Source label="Jobs · 9 filas" />
    <Walkthrough.Choices
      options={['¿Cuáles de estas tareas están atrasadas?', '¿Quién es responsable de las tareas pendientes?']}
    />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Tú">
    <p>Dame más detalle sobre las dos tareas atrasadas.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Estas son las dos tareas atrasadas de Summer Refresh:</p>
    <ul>
      <li><strong>2025 / 00001 – Client Brief – Summer Refresh</strong> está pendiente de aprobación (To Approve) desde que venció, el 4 de julio de 2025.</li>
      <li><strong>2025 / 00002 – Audience Research – Summer Refresh</strong> sigue en curso (In Progress); vencía el 9 de julio de 2025.</li>
    </ul>
    <p>No he cambiado ninguna de las dos.</p>
    <p><strong>Cómo he interpretado tu pregunta</strong></p>
    <ul>
      <li>Incluido: los dos jobs sin terminar ya identificados como atrasados en tu proyecto retrasado, Summer Refresh.</li>
      <li>He usado los resultados anteriores; no he hecho ninguna consulta nueva ni cambios.</li>
    </ul>
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Tú">
    <p>Las dos se entregaron hace meses. ¿Podemos cerrarlas?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p><strong>Client Brief – Summer Refresh</strong> puede pasar directamente a <strong>Done</strong>, así que he preparado ese cambio para que lo apruebes.</p>
    <p><strong>Audience Research – Summer Refresh</strong> no se puede cerrar directamente: desde In Progress, su única etapa siguiente disponible es <strong>To Approve</strong>.</p>
    <Walkthrough.ApprovalCard
      title='Mover este job a "Done"'
      subtitle="2025 / 00001 · Client Brief – Summer Refresh"
      rows={[['Etapa de destino', 'Done']]}
      actions={[{ label: 'Descartar' }, { label: 'Aprobar', primary: true }]}
    />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Tú">
    <p>He revisado el cambio de etapa y he seleccionado Aprobar.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <Walkthrough.CreatedJobCard
      label="Job actualizado"
      title="Client Brief – Summer Refresh"
      number="2025 / 00001"
      rows={[
        ['Etapa', 'Done'],
        ['Cliente', 'Brisa Drinks'],
        ['Proyecto', 'Summer Refresh'],
        ['Departamento', 'Client Services'],
        ['Tipo de job', 'Client Brief'],
        ['Prioridad', 'Baja'],
      ]}
      actions={['Añadir personas', 'Actualizar el briefing']}
    />
    <p>Client Brief – Summer Refresh ya está en Done.</p>
  </Walkthrough.Message>
</Walkthrough>

## Artículos relacionados

- [Ver los Jobs en los que Trabajas](/docs/ai/use-cases/projects-and-jobs/finding-pending-tasks-and-actions)
- [AI Assistant](/docs/ai/ai-assistant)
