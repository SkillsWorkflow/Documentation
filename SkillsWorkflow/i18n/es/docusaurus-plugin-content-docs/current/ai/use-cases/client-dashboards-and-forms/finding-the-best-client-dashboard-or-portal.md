---
id: finding-the-best-client-dashboard-or-portal
title: Encontrar el Mejor Workspace para Mostrar a un Cliente
description: "Mira cómo un account manager pregunta al AI Assistant qué workspace usar con un cliente para mostrar el burn del contrato, revisar el tiempo del equipo y repasar el estado de sus jobs."
sidebar_label: Encontrar el Mejor Workspace de Cliente
sidebar_position: 3
---

import Walkthrough from '@site/src/components/UseCaseWalkthrough';

## Descripción general

Dile al AI Assistant qué quiere seguir un cliente, como la marcha de sus proyectos o cuánto del contrato ha consumido. El asistente relaciona la petición con los workspaces de tu agencia, explica qué muestra cada uno y te da una tarjeta para abrirlo. También te avisa cuando un workspace muestra información que quizá no quieras que vea el cliente, como costes e ingresos.

La agencia, el cliente y los workspaces de este ejemplo son ilustrativos. El asistente recomienda a partir de los workspaces disponibles en tu agencia, según sus nombres y descripciones, así que los workspaces que veas serán distintos.

<Walkthrough
  subtitle="Ejemplo de conversación entre un account manager y el AI Assistant."
  sidebar={
    <>
      <Walkthrough.CapabilityCard title="De la pregunta del cliente al workspace adecuado">
        El asistente te indica el workspace que responde a lo que quiere saber el cliente y te avisa de los que deben quedarse internos.
      </Walkthrough.CapabilityCard>
      <Walkthrough.ChecklistCard
        items={[
          'Di qué quiere seguir el cliente.',
          'Lee qué workspace recomienda el asistente y qué muestra.',
          'Pregunta si es seguro compartirlo con el cliente.',
          'Pide el workspace adecuado para cada parte de la preparación de la reunión.',
          'Abre un workspace desde su tarjeta.',
        ]}
      />
      <Walkthrough.PhrasingCard
        items={[
          '¿Qué workspace debo usar para mostrar a Orvella Tea el burn de su contrato?',
          '¿Es seguro compartir este workspace con el cliente?',
          '¿Dónde veo cuánto tiempo del equipo se dedica a sus proyectos?',
          '¿Qué workspace puedo usar para repasar sus jobs con ellos?',
        ]}
      />
      <Walkthrough.NoteCard
        items={[
          'El asistente recomienda a partir de los workspaces de tu agencia y de lo que dicen sus descripciones. Unas descripciones claras dan mejores recomendaciones.',
          'Los workspaces se abren dentro de Skills Workflow. Comprueba qué muestra un workspace antes de presentarlo a un cliente.',
          'Las vistas con costes, ingresos o márgenes son para uso de la agencia. El asistente te avisa cuando un workspace los incluye.',
          'Cuando ningún workspace muestra solo lo que necesitas, el asistente te lo dice en lugar de sugerir uno que no encaja.',
        ]}
      />
    </>
  }
>
  <Walkthrough.Message sender="you" name="Tú">
    <p>Orvella Tea quiere ver cómo van sus proyectos y cuánto del contrato ha consumido. ¿Qué workspace debo usar para mostrárselo?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Usa <strong>Client Resourcing</strong> para mostrar a Orvella Tea cómo avanzan sus proyectos frente al tiempo, el coste y los ingresos contratados, incluido cuánto se ha planificado y registrado y el porcentaje de burn. Puedes abrirlo desde la tarjeta de abajo.</p>
    <Walkthrough.WorkspaceCard title="Client Resourcing" subtitle="Workspace · Menu" actionLabel="Abrir" />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Tú">
    <p>También muestra costes e ingresos. ¿Es seguro compartirlo con el cliente, o hay algún workspace que muestre solo el burn de tiempo?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>No compartiría <strong>Client Resourcing</strong> tal como está: puede mostrar costes e ingresos además del burn del contrato. No he encontrado ningún workspace descrito como que muestre solo el burn de tiempo. El workspace <strong>Team Allocation</strong> también incluye costes e ingresos.</p>
    <p>Para una presentación al cliente, prepara aparte un resumen solo con tiempo, o comprueba qué campos son visibles y quién tiene acceso al workspace antes de compartirlo.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Tú">
    <p>De acuerdo. Antes de la reunión, quiero ver cuánto tiempo del equipo se está dedicando a sus proyectos. ¿Qué workspace debo usar?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p><strong>Team Allocation</strong> es una buena opción para revisar cómo se reparte el tiempo del equipo entre los proyectos: compara el tiempo contratado, planificado y real, con desglose por departamento, grupo de roles y persona. Puedes abrirlo desde la tarjeta de abajo.</p>
    <p><strong>Workspaces sugeridos</strong></p>
    <Walkthrough.WorkspaceCard title="Team Allocation" subtitle="Workspace · Menu" actionLabel="Abrir" />
    <Walkthrough.WorkspaceCard title="Monthly Client Burn" subtitle="Workspace · Menu" actionLabel="Abrir" />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Tú">
    <p>¿Y en la propia reunión, qué workspace puedo usar para repasar con ellos el estado de sus jobs?</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Usa el workspace <strong>Kanban</strong> para repasar con ellos sus jobs activos por etapa del workflow, con el tablero filtrado por Orvella Tea. Ten en cuenta que oculta los jobs en borrador, cancelados y completados. La tarjeta de abajo lo abre.</p>
    <p><strong>Workspaces sugeridos</strong></p>
    <Walkthrough.WorkspaceCard title="Kanban" subtitle="Workspace · Menu" actionLabel="Abrir" />
    <Walkthrough.WorkspaceCard title="Global Planning" subtitle="Workspace · Menu" actionLabel="Abrir" />
  </Walkthrough.Message>
</Walkthrough>

## Artículos relacionados

- [Workspace de Cliente](/docs/product/dashboards-and-reporting/client-dashboard)
- [Dar a un Cliente un Portal Online de Estado del Proyecto](/docs/ai/use-cases/client-dashboards-and-forms/providing-clients-with-an-online-project-status-portal)
- [AI Assistant](/docs/ai/ai-assistant)
