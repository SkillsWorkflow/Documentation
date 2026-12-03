---
id: duplicating-estimates-for-the-next-years-of-a-fee
title: Copiar o Fee de um Cliente para o Ano Seguinte
description: "Veja como um account manager renova o retainer de um cliente pedindo ao AI Assistant para copiar o Fee deste ano, com o seu estimate, para o próximo ano."
sidebar_label: Copiar um Fee para o Ano Seguinte
sidebar_position: 5
---

import Walkthrough from '@site/src/components/UseCaseWalkthrough';

## Visão geral

Quando um cliente renova o retainer, não precisa de refazer o Fee e o seu estimate do zero. Peça ao AI Assistant o Fee deste ano e o seu estimate, e depois peça-lhe para copiar ambos para um novo Fee do próximo ano. O assistente pergunta o que a cópia deve incluir e mostra o nome, as datas e os estimates do novo Fee num cartão. Nada é criado até selecionar Copiar.

## O que acontece

- O novo Fee e o seu estimate são criados como **rascunhos**, com datas do novo ano, e o estimate recebe o novo ano no nome.
- O estimate copiado ainda **não tem número**. O valor mantém-se igual ao deste ano.
- O Fee e o estimate deste ano não são alterados.
- O assistente indica o que não foi copiado e dá-lhe um botão para abrir o novo retainer.

A agência, o cliente, os Fees, os estimates, os números, os valores e as etapas neste exemplo são ilustrativos. Os documentos que vê dependem dos seus acessos.

<Walkthrough
  subtitle="Exemplo de conversa entre um account manager e o AI Assistant."
  sidebar={
    <>
      <Walkthrough.CapabilityCard title="Do Fee deste ano ao do próximo">
        O assistente copia o Fee e o seu estimate para o novo ano num só passo, depois de rever a cópia num cartão.
      </Walkthrough.CapabilityCard>
      <Walkthrough.ChecklistCard
        items={[
          'Peça o Fee do cliente para este ano e confirme o seu estimate.',
          'Peça ao assistente para copiar o Fee e o seu estimate para um novo Fee do próximo ano.',
          'Confirme as datas e o novo nome na resposta do assistente.',
          'Escolha o que a cópia inclui: Descrição, Equipa ou Campos personalizados, e selecione Continuar.',
          'No cartão Copiar contrato, confirme o nome, as datas, a inflação e os estimates. Selecione Editar detalhes para os alterar.',
          'Selecione Copiar e abra o novo retainer.',
        ]}
      />
      <Walkthrough.PhrasingCard
        items={[
          'Mostra-me o fee que temos com a Orvella Tea este ano e o seu estimate.',
          'Copia o fee Orvella Tea Retainer 2026 e o seu estimate para um novo fee de 2027.',
          'Copia o fee para janeiro–dezembro de 2027 e mantém o fee de 2026 como está.',
        ]}
      />
      <Walkthrough.NoteCard
        items={[
          'O novo Fee e os seus estimates são criados como rascunhos. Os estimates ainda não têm número.',
          'Cada estimate avança o mesmo período que o Fee, com as suas linhas, e recebe o novo ano no nome.',
          'O estimate mantém a taxa de inflação atual. Se alterar a Inflação (%) no cartão, os valores de venda são recalculados e os preços de venda escritos à mão são substituídos.',
          'Os ficheiros, o feed, o histórico de workflow e de aprovações, as divisões mensais das linhas e as condições de faturação não são copiados.',
          'Se o Fee tiver mais de um estimate, o assistente pergunta quais copiar.',
          'Se já existir um contrato com o novo nome, o assistente pergunta se o quer usar ou escolher outro nome.',
          'Se a cópia falhar, nada é criado e o assistente explica porquê.',
          'Nada é criado até selecionar Copiar. Selecione Descartar para parar.',
        ]}
      />
    </>
  }
>
  <Walkthrough.Message sender="you" name="Você">
    <p>A Orvella Tea acabou de renovar o retainer para 2027. Mostra-me o fee que temos com eles este ano e o seu estimate.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>O retainer de 2026 da Orvella Tea, aprovado, tem um fee de contrato de <strong>96.000 €</strong> sem impostos, de 1 de janeiro a 31 de dezembro de 2026. Tem um estimate associado, <strong>Orvella Tea Retainer 2026</strong>, que está <strong>Approved</strong>.</p>
    <Walkthrough.DataTable
      columns={['Número do estimate', 'Estimate', 'Moeda', 'Valor sem impostos', 'Data de início', 'Data de fim', 'Etapa']}
      rows={[
        ['2026 - 00118', 'Orvella Tea Retainer 2026', 'EUR', '96.000,00', '01/Jan/2026', '31/Dez/2026', 'Approved'],
      ]}
    />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>Copia o fee Orvella Tea Retainer 2026 e o seu estimate para um novo fee de 2027 (1 de janeiro–31 de dezembro de 2027). Mantém o fee de 2026 como está.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Vou criar um rascunho separado, <strong>Orvella Tea Retainer 2027</strong>, de 1 de janeiro a 31 de dezembro de 2027, com o estimate movido para o mesmo período. O estimate mantém a taxa de inflação atual, e o fee e o estimate de 2026 ficam inalterados.</p>
    <Walkthrough.Choices
      label="O que deve a cópia incluir? Escolhe as que quiseres"
      options={['Descrição', 'Equipa', 'Campos personalizados']}
    />
    <Walkthrough.Actions items={[{ label: 'Continuar', primary: true }]} />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>Selecionei Descrição, Equipa e Campos personalizados, e depois Continuar.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <Walkthrough.ApprovalCard
      title="Copiar contrato"
      rows={[
        ['Contrato', 'Orvella Tea Retainer 2026'],
        ['Nome', 'Orvella Tea Retainer 2027'],
        ['Data de início', '01/Jan/2027'],
        ['Data de fim', '31/Dez/2027'],
        ['Inflação (%)', 'A taxa atual do estimate. Alterá-la recalcula os valores de venda; os preços de venda escritos à mão são substituídos.'],
        ['Orçamentos', 'Orvella Tea Retainer 2026 → Orvella Tea Retainer 2027. Cada um avança o mesmo período que o contrato, com as linhas.'],
        ['É copiado', 'Cada orçamento com as suas linhas e detalhes'],
        ['Inclui', 'Descrição, Equipa, Campos personalizados'],
      ]}
      actions={[{ label: 'Editar detalhes' }, { label: 'Descartar' }, { label: 'Copiar', primary: true }]}
    />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>Revi os detalhes e selecionei Copiar.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Criei o rascunho <strong>Orvella Tea Retainer 2027</strong>, de 1 de janeiro a 31 de dezembro de 2027. O contrato de 2026 fica inalterado.</p>
    <p>O estimate copiado também é um rascunho, ainda sem número: <strong>Orvella Tea Retainer 2027</strong>: 96.000 €, igual a 2026.</p>
    <p>Os ficheiros, o feed e o histórico de workflow e de aprovações não foram copiados; as condições de faturação do estimate e as divisões mensais das linhas também não.</p>
    <Walkthrough.ApprovalCard
      title="Orvella Tea Retainer 2027"
      subtitle="Contrato · Orvella Tea · Rascunho"
      rows={[
        ['Data de início', '01/Jan/2027'],
        ['Data de fim', '31/Dez/2027'],
        ['Total', '96.000,00 €'],
      ]}
      actions={[]}
    />
    <Walkthrough.ApprovalCard
      title="Orvella Tea Retainer 2027"
      subtitle="Estimate · Orvella Tea · Rascunho"
      rows={[
        ['Contrato', 'Orvella Tea Retainer 2027'],
        ['Data de início', '01/Jan/2027'],
        ['Data de fim', '31/Dez/2027'],
        ['Total', '96.000,00 €'],
      ]}
      actions={[]}
    />
    <Walkthrough.Actions items={[{ label: 'Abrir o retainer de 2027' }]} />
  </Walkthrough.Message>
</Walkthrough>

## Artigos relacionados

- [Fees](/docs/product/commercial/fees)
- [Create Estimate](/docs/product/commercial/estimates/create-estimate)
- [Document Agent](/docs/ai/agents/document-agent)
