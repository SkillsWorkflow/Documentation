---
id: microsoft-teams
title: Microsoft Teams
description: "Publique una tarjeta en un canal de Microsoft Teams cada vez que ocurra en Skills Workflow el evento que elija."
sidebar_label: Microsoft Teams
---

## 1. Visión general {#1-overview}

Publique una tarjeta en un canal de Microsoft Teams cada vez que ocurra en Skills Workflow el evento que elija. La integración se construye con cinco piezas:

- **Webhook**: dispara la automatización con el evento que usted configure.
- **System Parameters**: almacenan la URL o las URL del webhook del canal de Teams en el que se publica.
- **Template**: el JSON de la Adaptive Card, rellenado con los datos de la consulta.
- **Named Query**: obtiene los datos que rellenan el Template.
- **Automation Workflow**: lo une todo.

Flujo:

1. El **Webhook** se dispara con el evento configurado y lanza el **Automation Workflow**.
2. La automatización ejecuta la **Named Query**.
3. La automatización rellena el **Template** con los resultados de la consulta.
4. La automatización publica la tarjeta en la URL o las URL almacenadas en **System Parameters**.

Nada de esto está ligado a un único escenario:

- El evento del webhook puede ser cualquier [evento de webhook de Skills Workflow](../build-and-extend/api/webhooks#event); `StageUpdated` sobre `Deliverable` (publicar cada vez que un job cambia de etapa) es solo un ejemplo.
- La Named Query y el Template se pueden cambiar o editar para mostrar otros datos, con independencia del webhook.
- Los System Parameters pueden contener más de una URL de destino, de modo que la misma automatización puede publicar en varios canales de Teams, por ejemplo uno por proyecto o por cliente.

<!-- image: overview diagram showing Webhook -> Automation -> Query -> Teams channel -->

---

## 2. Contenido del paquete {#2-package-contents}

Para activar esta integración, importe los cinco elementos:

| Elemento (nombre en el Marketplace) | Descripción |
|---|---|
| Webhook | Dispara la automatización con el evento que usted configure; consulte [Webhooks](../build-and-extend/api/webhooks) |
| System Parameters | Almacena la URL o las URL del webhook del canal de Teams, una por canal si necesita publicar en más de uno |
| Template | El JSON de la Adaptive Card que se publica en Teams |
| Named Query | Obtiene los datos que rellenan el JSON del Template |
| Automation Workflow | Ejecuta la consulta, rellena el Template y publica el resultado en Teams |

La columna **Elemento** indica el nombre exacto de cada componente en el Marketplace, que es el mismo en todos los tenants, por lo que sirve para buscar en su propio tenant o en el de un cliente.

Los Templates y las Named Queries son objetos generales de Skills Workflow, no exclusivos de esta integración: reutilice uno existente o cree uno nuevo según haga falta.

---

## 3. El Template de la tarjeta {#3-the-card-template}

El **Template** es el JSON de la Adaptive Card que se publica en Teams. Uno básico necesita esta envoltura:

```json
{
  "type": "message",
  "attachments": [
    {
      "contentType": "application/vnd.microsoft.card.adaptive",
      "content": {
        "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
        "type": "AdaptiveCard",
        "version": "1.5",
        "body": [
          {
            "type": "TextBlock",
            "text": "{{['NamedQuery'].data[0].Title}}",
            "weight": "Bolder",
            "size": "Medium",
            "wrap": true
          },
          {
            "type": "FactSet",
            "facts": [
              { "title": "Number", "value": "{{['NamedQuery'].data[0].Number}}" },
              { "title": "Status", "value": "{{['NamedQuery'].data[0].Status}}" },
              { "title": "Updated by", "value": "{{['NamedQuery'].data[0].UpdatedBy}}" },
              { "title": "Updated on", "value": "{{['NamedQuery'].data[0].UpdatedOn}}" }
            ]
          },
          {
            "type": "TextBlock",
            "text": "{{['NamedQuery'].data[0].Description}}",
            "wrap": true
          }
        ],
        "actions": [
          {
            "type": "Action.OpenUrl",
            "title": "Open in Skills Workflow",
            "url": "{{['NamedQuery'].data[0].Link}}"
          }
        ]
      }
    }
  ]
}
```

Sustituya `NamedQuery` por el alias dado al paso de la Named Query en el Automation Workflow, y los nombres de campo por los que la consulta devuelva realmente.

Se usan dos tipos de marcador:

| Tipo de dato | Cómo insertarlo |
|---|---|
| Texto plano o número | Entre comillas: `"{{['NamedQuery'].data[0].Field}}"` |
| Array JSON (p. ej., datos de un gráfico) | Sin comillas: `"data": {{['NamedQuery'].data[0].ArrayField}}` |

:::note
La tarjeta se publica como una **Adaptive Card**, a través del webhook entrante creado con la aplicación Workflows (consulte la [Sección 8](#8-configuring-the-incoming-webhook-in-microsoft-teams)).
:::

---

## 4. Ejemplo: cambio de etapa de un Deliverable {#4-example-deliverable-stage-change}

Una petición habitual: publicar en Teams cada vez que un Deliverable pasa a una etapa concreta del workflow. Con las cinco piezas de la [Sección 2](#2-package-contents):

- **Webhook**: Event `StageUpdated`, Document `Deliverable`, filtrado por `ToWorkflowStageName` con la etapa que debe dispararlo.
- **Template**: la tarjeta por defecto de la [Sección 3](#3-the-card-template) ya encaja: título, número, estado, quién lo disparó, cuándo, una descripción y un enlace de vuelta al Deliverable.
- **Named Query**: devuelve una fila con el número del Deliverable, el título, la etapa, el usuario que disparó el evento, la marca de tiempo del evento, su último brief o descripción y un enlace a él en Skills Workflow.
- **Automation Workflow**: recibe el payload del webhook, ejecuta la consulta, rellena el Template y publica el resultado en la URL de Teams almacenada en [System Parameters](#6-configuration).

Si un paquete del Marketplace ya preparado coincide con este escenario, impórtelo (consulte la [Sección 5](#5-installation)) y no construya cada pieza a mano.

:::note Ejemplo exportado: `GetDeliverableById`
Una Named Query desplegada para este patrón, `GetDeliverableById` (v1, Active; `[Microsoft Teams] [Integrations] GetDeliverableById v1 (Query) {Active}.json`), busca un job por id:

```sql
with brief as (
    select top 1 db.Text
    from DocumentBrief db
    where db.DocumentOid = @Oid
    order by db.CreatedOn desc
)
select d.Number, d.Project, d.Name as Title, d.CreatedOnUtc as CreatedOn, b.Text as Description
from JobLookup d, brief b
where d.Id = @Oid
```

Devuelve `Number`, `Project`, `Title`, `CreatedOn` y `Description`, un conjunto más reducido que los campos Status/UpdatedBy/UpdatedOn/Link de la tarjeta de ejemplo anterior, por lo que el Template y el diseño de tarjeta emparejados con esta consulta concreta solo podrían mostrar estos cinco campos. El Automation Workflow, el Webhook, el Template y los System Parameters que usan esta consulta no se incluyeron en la exportación, por lo que no es posible determinar el resto de la configuración de esta instancia.
:::

---

## 5. Instalación {#5-installation}

Busque en el Marketplace un paquete que coincida con su escenario e impórtelo; p. ej., **Microsoft Teams Deliverable Notifications** para el ejemplo de cambio de etapa de la [Sección 4](#4-example-deliverable-stage-change). ¿No hay ninguno? Construya usted los cinco elementos (consulte la [Sección 2](#2-package-contents)).

Elementos que hay que importar:

1. Configuration Keys o System Parameters
2. Named Query
3. Template
4. Automation Workflow
5. Webhook

<!-- image: marketplace package installation -->

---

## 6. Configuración {#6-configuration}

Configure los **System Parameters** que la automatización lee en tiempo de ejecución:

- La URL o las URL del webhook del canal de Teams, una por canal si se publica en más de uno
- La URL base de Skills Workflow usada en el enlace de la tarjeta
- Los valores de filtro que necesite el webhook (p. ej., nombre de la etapa del workflow, ID del proyecto)

Esto sigue requiriendo importar la consulta, el template, la automatización y el webhook: las Configuration Keys solo aportan valores a esos elementos, no los sustituyen.

<!-- image: configuration keys for the Teams package -->

---

## 7. Requisitos previos {#7-prerequisites}

Antes de configurar la integración, asegúrese de tener:

- Acceso al **Marketplace**
- Un canal de Microsoft Teams que deba recibir la tarjeta
- Una URL válida de webhook entrante de Microsoft Teams para ese canal (consulte la [Sección 8](#8-configuring-the-incoming-webhook-in-microsoft-teams) para crear una)
- Un **Webhook** de Skills Workflow configurado para el evento que debe disparar la automatización (consulte la [referencia de Webhooks](../build-and-extend/api/webhooks))
- Un **Template** con la definición de la Adaptive Card
- Los valores requeridos por las **Configuration Keys** o los **System Parameters**

<!-- image: Teams channel connector or incoming webhook configuration -->

---

## 8. Configurar el webhook entrante en Microsoft Teams {#8-configuring-the-incoming-webhook-in-microsoft-teams}

:::note
Microsoft está retirando los Office 365 Connectors clásicos (el tipo de conector «Incoming Webhook» original). Ahora Teams genera las URL de webhook a través de la aplicación **Workflows**, que funciona con Power Automate. Los pasos siguientes reflejan este enfoque actual. Consulte la [documentación oficial de Microsoft](https://learn.microsoft.com/en-us/microsoftteams/platform/webhooks-and-connectors/how-to/add-incoming-webhook) para ver las instrucciones más actualizadas.
:::

Para generar la URL del webhook que requieren las Configuration Keys o los System Parameters del paquete (consulte la [Sección 6](#6-configuration)):

1. En **Microsoft Teams**, vaya al equipo y al canal que deben recibir las tarjetas.
2. Seleccione **More options (...)** junto al nombre del canal.
3. Seleccione **Workflows**.
4. En el cuadro de búsqueda, escriba `Send webhook alerts to a channel` y selecciónelo en la lista **Templates**.

   <figure>

   ![img-box-shadow](/img/integrations/microsoft-teams/workflow-template-select.png)
   <figcaption>Selección de la plantilla Send webhook alerts to a channel</figcaption>
   </figure>

5. En **Parameters**, confirme el **Team the channel is in** y el **Channel**, y después seleccione **Save**.

   <figure>

   ![img-box-shadow](/img/integrations/microsoft-teams/workflow-parameters.png)
   <figcaption>Definición del equipo y del canal del workflow</figcaption>
   </figure>

   El workflow recibe un nombre automáticamente, por ejemplo `Send webhook alerts to Announcements`, basado en el canal. Puede cambiarle el nombre más tarde con el icono del lápiz situado junto al título.

6. El workflow se abre y aparece como **Active**. Seleccione **Copy webhook link** para copiar la URL de webhook generada.

   <figure>

   ![img-box-shadow](/img/integrations/microsoft-teams/workflow-copy-link.png)
   <figcaption>Copia del enlace del webhook desde el workflow creado</figcaption>
   </figure>

7. Pegue esta URL en el valor de las **Configuration Keys** o de los **System Parameters** de Skills Workflow correspondiente al webhook entrante de Microsoft Teams.

### Permisos {#permissions}

- Crear un workflow requiere acceso a la aplicación **Workflows** en Teams y, según las licencias y las políticas de Power Automate del tenant, puede requerir la aprobación de un administrador.
- Los propietarios del equipo pueden controlar quién puede crear, actualizar o eliminar conectores y workflows de un canal en **Team settings > Member permissions > Allow members to create, update, and remove connectors**.

### Gestionar el webhook más adelante {#managing-the-webhook-later}

Para desactivar o eliminar la integración en el lado de Teams, abra el propio workflow (como se muestra en la captura de pantalla anterior) y seleccione **Turn off** para pausarlo o **Delete** para eliminarlo definitivamente. También puede llegar al mismo workflow desde la aplicación **Workflows**, en **Your workflows**, seleccionando **More actions (...)** junto a él.

Desactivar o eliminar el workflow impide que se publiquen nuevas tarjetas en Teams, pero no cambia la configuración de Skills Workflow. Si crea un workflow de sustitución, actualice en consecuencia la URL de webhook almacenada en las Configuration Keys o en los System Parameters.

---

## 9. Resumen {#9-summary}

- Importe o construya los cinco elementos: Webhook, System Parameters, Template, Named Query, Automation Workflow
- Configure las Configuration Keys o los System Parameters necesarios
- Pruebe el evento disparador
- Confirme que la tarjeta llega a Microsoft Teams

No hace falta crear manualmente la consulta, el template, el automation workflow, el webhook ni las entradas de configuración si importa un paquete existente.
