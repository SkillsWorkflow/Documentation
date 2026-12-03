---
id: duplicating-estimates-for-the-next-years-of-a-fee
title: Copiar el Fee de un Cliente al Año Siguiente
description: "Mira cómo un account manager renueva el retainer de un cliente pidiendo al AI Assistant que copie el Fee de este año, con su estimate, al año siguiente."
sidebar_label: Copiar un Fee al Año Siguiente
sidebar_position: 5
---

import Walkthrough from '@site/src/components/UseCaseWalkthrough';

## Visión general

Cuando un cliente renueva su retainer, no hace falta rehacer el Fee y su estimate desde cero. Pide al AI Assistant el Fee de este año y su estimate, y después pídele que copie ambos en un nuevo Fee para el año siguiente. El asistente te pregunta qué debe incluir la copia y muestra el nombre, las fechas y los estimates del nuevo Fee en una tarjeta. No se crea nada hasta que seleccionas Copiar.

## Qué ocurre

- El nuevo Fee y su estimate se crean como **borradores**, con fechas del nuevo año, y el estimate recibe el nuevo año en su nombre.
- El estimate copiado **todavía no tiene número**. Su valor es el mismo que el de este año.
- El Fee y el estimate de este año no cambian.
- El asistente te indica lo que no se ha copiado y te da un botón para abrir el nuevo retainer.

La agencia, el cliente, los Fees, los estimates, los números, los valores y las etapas de este ejemplo son ilustrativos. Los documentos que ves dependen de tus accesos.

<Walkthrough
  subtitle="Ejemplo de conversación entre un account manager y el AI Assistant."
  sidebar={
    <>
      <Walkthrough.CapabilityCard title="Del Fee de este año al del próximo">
        El asistente copia el Fee y su estimate al nuevo año en un solo paso, después de que revises la copia en una tarjeta.
      </Walkthrough.CapabilityCard>
      <Walkthrough.ChecklistCard
        items={[
          'Pide el Fee del cliente de este año y comprueba su estimate.',
          'Pide al asistente que copie el Fee y su estimate en un nuevo Fee para el próximo año.',
          'Comprueba las fechas y el nuevo nombre en la respuesta del asistente.',
          'Elige qué incluye la copia: Descripción, Equipo o Campos personalizados, y selecciona Continuar.',
          'En la tarjeta Copiar contrato, comprueba el nombre, las fechas, la inflación y los estimates. Selecciona Editar detalles para cambiarlos.',
          'Selecciona Copiar y abre el nuevo retainer.',
        ]}
      />
      <Walkthrough.PhrasingCard
        items={[
          'Muéstrame el fee que tenemos con Orvella Tea este año y su estimate.',
          'Copia el fee Orvella Tea Retainer 2026 y su estimate en un nuevo fee de 2027.',
          'Copia el fee a enero–diciembre de 2027 y deja el fee de 2026 como está.',
        ]}
      />
      <Walkthrough.NoteCard
        items={[
          'El nuevo Fee y sus estimates se crean como borradores. Los estimates todavía no tienen número.',
          'Cada estimate se desplaza el mismo periodo que el Fee, con sus líneas, y recibe el nuevo año en su nombre.',
          'El estimate mantiene su tasa de inflación actual. Si cambias la Inflación (%) en la tarjeta, se recalculan los valores de venta y se sustituyen los precios de venta escritos a mano.',
          'No se copian los archivos, el feed, el historial de workflow y de aprobaciones, los repartos mensuales de las líneas ni las condiciones de facturación.',
          'Si el Fee tiene más de un estimate, el asistente pregunta cuáles copiar.',
          'Si ya existe un contrato con el nuevo nombre, el asistente pregunta si quieres usarlo o elegir otro nombre.',
          'Si la copia falla, no se crea nada y el asistente te explica por qué.',
          'No se crea nada hasta que seleccionas Copiar. Selecciona Descartar para parar.',
        ]}
      />
    </>
  }
>
  <Walkthrough.Message sender="you" name="Tú">
    <p>Orvella Tea acaba de renovar su retainer para 2027. Muéstrame el fee que tenemos con ellos este año y su estimate.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>El retainer de 2026 de Orvella Tea, aprobado, tiene un fee de contrato de <strong>96.000 €</strong> sin impuestos, del 1 de enero al 31 de diciembre de 2026. Tiene un estimate asociado, <strong>Orvella Tea Retainer 2026</strong>, que está <strong>Approved</strong>.</p>
    <Walkthrough.DataTable
      columns={['Número de estimate', 'Estimate', 'Moneda', 'Valor sin impuestos', 'Fecha de inicio', 'Fecha de fin', 'Etapa']}
      rows={[
        ['2026 - 00118', 'Orvella Tea Retainer 2026', 'EUR', '96.000,00', '01/Ene/2026', '31/Dic/2026', 'Approved'],
      ]}
    />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Tú">
    <p>Copia el fee Orvella Tea Retainer 2026 y su estimate en un nuevo fee de 2027 (1 de enero–31 de diciembre de 2027). Deja el fee de 2026 como está.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Voy a crear un borrador aparte, <strong>Orvella Tea Retainer 2027</strong>, del 1 de enero al 31 de diciembre de 2027, con el estimate desplazado al mismo periodo. El estimate mantiene su tasa de inflación actual, y el fee y el estimate de 2026 no cambiarán.</p>
    <Walkthrough.Choices
      label="¿Qué debe incluir la copia? Elige las que quieras"
      options={['Descripción', 'Equipo', 'Campos personalizados']}
    />
    <Walkthrough.Actions items={[{ label: 'Continuar', primary: true }]} />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Tú">
    <p>He seleccionado Descripción, Equipo y Campos personalizados, y después Continuar.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <Walkthrough.ApprovalCard
      title="Copiar contrato"
      rows={[
        ['Contrato', 'Orvella Tea Retainer 2026'],
        ['Nombre', 'Orvella Tea Retainer 2027'],
        ['Fecha de inicio', '01/Ene/2027'],
        ['Fecha de fin', '31/Dic/2027'],
        ['Inflación (%)', 'La tasa actual del estimate. Cambiarla recalcula los valores de venta; se sustituyen los precios de venta escritos a mano.'],
        ['Presupuestos', 'Orvella Tea Retainer 2026 → Orvella Tea Retainer 2027. Cada uno se desplaza el mismo periodo que el contrato, con sus líneas.'],
        ['Se copia', 'Cada presupuesto con sus líneas y detalles'],
        ['Incluye', 'Descripción, Equipo, Campos personalizados'],
      ]}
      actions={[{ label: 'Editar detalles' }, { label: 'Descartar' }, { label: 'Copiar', primary: true }]}
    />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Tú">
    <p>He revisado los detalles y he seleccionado Copiar.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>He creado el borrador <strong>Orvella Tea Retainer 2027</strong>, del 1 de enero al 31 de diciembre de 2027. El contrato de 2026 no cambia.</p>
    <p>El estimate copiado también es un borrador, todavía sin número: <strong>Orvella Tea Retainer 2027</strong>: 96.000 €, igual que en 2026.</p>
    <p>No se han copiado los archivos, el feed ni el historial de workflow y de aprobaciones; tampoco las condiciones de facturación del estimate ni los repartos mensuales de las líneas.</p>
    <Walkthrough.ApprovalCard
      title="Orvella Tea Retainer 2027"
      subtitle="Contrato · Orvella Tea · Borrador"
      rows={[
        ['Fecha de inicio', '01/Ene/2027'],
        ['Fecha de fin', '31/Dic/2027'],
        ['Total', '96.000,00 €'],
      ]}
      actions={[]}
    />
    <Walkthrough.ApprovalCard
      title="Orvella Tea Retainer 2027"
      subtitle="Estimate · Orvella Tea · Borrador"
      rows={[
        ['Contrato', 'Orvella Tea Retainer 2027'],
        ['Fecha de inicio', '01/Ene/2027'],
        ['Fecha de fin', '31/Dic/2027'],
        ['Total', '96.000,00 €'],
      ]}
      actions={[]}
    />
    <Walkthrough.Actions items={[{ label: 'Abrir el retainer de 2027' }]} />
  </Walkthrough.Message>
</Walkthrough>

## Artículos relacionados

- [Fees](/docs/product/commercial/fees)
- [Create Estimate](/docs/product/commercial/estimates/create-estimate)
- [Document Agent](/docs/ai/agents/document-agent)
