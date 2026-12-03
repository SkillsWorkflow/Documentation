---
id: duplicating-estimates-for-the-next-years-of-a-fee
title: Copiar o Contrato de um Cliente para o Ano Seguinte
description: "Veja como um gerente de contas renova o retainer de um cliente pedindo ao Assistente de IA que copie o Contrato deste ano, com a sua proposta, para o próximo ano."
sidebar_label: Copiar um Contrato para o Ano Seguinte
sidebar_position: 5
---

import Walkthrough from '@site/src/components/UseCaseWalkthrough';

## Visão geral

Quando um cliente renova o retainer, você não precisa refazer o Contrato e a sua proposta do zero. Peça ao Assistente de IA o Contrato deste ano e a sua proposta, e depois peça que ele copie os dois para um novo Contrato do próximo ano. O assistente pergunta o que a cópia deve incluir e mostra o nome, as datas e as propostas do novo Contrato em um cartão. Nada é criado até você selecionar Copiar.

## O que acontece

- O novo Contrato e a sua proposta são criados como **rascunhos**, com datas do novo ano, e a proposta recebe o novo ano no nome.
- A proposta copiada ainda **não tem número**. O valor continua igual ao deste ano.
- O Contrato e a proposta deste ano não são alterados.
- O assistente informa o que não foi copiado e oferece um botão para abrir o novo retainer.

A agência, o cliente, os Contratos, as propostas, os números, os valores e as etapas deste exemplo são ilustrativos. Os documentos que você vê dependem dos seus acessos.

<Walkthrough
  subtitle="Exemplo de conversa entre um gerente de contas e o Assistente de IA."
  sidebar={
    <>
      <Walkthrough.CapabilityCard title="Do Contrato deste ano ao do próximo">
        O assistente copia o Contrato e a sua proposta para o novo ano de uma só vez, depois que você revisa a cópia em um cartão.
      </Walkthrough.CapabilityCard>
      <Walkthrough.ChecklistCard
        items={[
          'Peça o Contrato do cliente para este ano e confira a sua proposta.',
          'Peça ao assistente que copie o Contrato e a sua proposta para um novo Contrato do próximo ano.',
          'Confira as datas e o novo nome na resposta do assistente.',
          'Escolha o que a cópia inclui: Descrição, Equipe ou Campos personalizados, e selecione Continuar.',
          'No cartão Copiar contrato, confira o nome, as datas, a inflação e as propostas. Selecione Editar detalhes para alterá-los.',
          'Selecione Copiar e abra o novo retainer.',
        ]}
      />
      <Walkthrough.PhrasingCard
        items={[
          'Mostre o contrato que temos com a Orvella Tea este ano e a sua proposta.',
          'Copie o contrato Orvella Tea Retainer 2026 e a sua proposta para um novo contrato de 2027.',
          'Copie o contrato para janeiro–dezembro de 2027 e mantenha o contrato de 2026 como está.',
        ]}
      />
      <Walkthrough.NoteCard
        items={[
          'O novo Contrato e as suas propostas são criados como rascunhos. As propostas ainda não têm número.',
          'Cada proposta avança o mesmo período que o Contrato, com as suas linhas, e recebe o novo ano no nome.',
          'A proposta mantém a taxa de inflação atual. Se você alterar a Inflação (%) no cartão, os valores de venda são recalculados e os preços de venda digitados à mão são substituídos.',
          'Os arquivos, o feed, o histórico de workflow e de aprovações, as divisões mensais das linhas e as condições de faturamento não são copiados.',
          'Se o Contrato tiver mais de uma proposta, o assistente pergunta quais copiar.',
          'Se já existir um contrato com o novo nome, o assistente pergunta se você quer usá-lo ou escolher outro nome.',
          'Se a cópia falhar, nada é criado e o assistente explica o motivo.',
          'Nada é criado até você selecionar Copiar. Selecione Descartar para parar.',
        ]}
      />
    </>
  }
>
  <Walkthrough.Message sender="you" name="Você">
    <p>A Orvella Tea acabou de renovar o retainer para 2027. Mostre o contrato que temos com eles este ano e a sua proposta.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>O retainer de 2026 da Orvella Tea, aprovado, tem um valor de contrato de <strong>€ 96.000</strong> sem impostos, de 1º de janeiro a 31 de dezembro de 2026. Ele tem uma proposta associada, <strong>Orvella Tea Retainer 2026</strong>, que está <strong>Approved</strong>.</p>
    <Walkthrough.DataTable
      columns={['Número da proposta', 'Proposta', 'Moeda', 'Valor sem impostos', 'Data de início', 'Data de fim', 'Etapa']}
      rows={[
        ['2026 - 00118', 'Orvella Tea Retainer 2026', 'EUR', '96.000,00', '01/Jan/2026', '31/Dez/2026', 'Approved'],
      ]}
    />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>Copie o contrato Orvella Tea Retainer 2026 e a sua proposta para um novo contrato de 2027 (1º de janeiro–31 de dezembro de 2027). Mantenha o contrato de 2026 como está.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Vou criar um rascunho separado, <strong>Orvella Tea Retainer 2027</strong>, de 1º de janeiro a 31 de dezembro de 2027, com a proposta movida para o mesmo período. A proposta mantém a taxa de inflação atual, e o contrato e a proposta de 2026 continuam inalterados.</p>
    <Walkthrough.Choices
      label="O que a cópia deve incluir? Escolha quantas quiser"
      options={['Descrição', 'Equipe', 'Campos personalizados']}
    />
    <Walkthrough.Actions items={[{ label: 'Continuar', primary: true }]} />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>Selecionei Descrição, Equipe e Campos personalizados, e depois Continuar.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <Walkthrough.ApprovalCard
      title="Copiar contrato"
      rows={[
        ['Contrato', 'Orvella Tea Retainer 2026'],
        ['Nome', 'Orvella Tea Retainer 2027'],
        ['Data de início', '01/Jan/2027'],
        ['Data de fim', '31/Dez/2027'],
        ['Inflação (%)', 'A taxa atual da proposta. Alterá-la recalcula os valores de venda; os preços de venda digitados à mão são substituídos.'],
        ['Propostas', 'Orvella Tea Retainer 2026 → Orvella Tea Retainer 2027. Cada uma avança o mesmo período que o contrato, com as linhas.'],
        ['É copiado', 'Cada proposta com suas linhas e detalhes'],
        ['Inclui', 'Descrição, Equipe, Campos personalizados'],
      ]}
      actions={[{ label: 'Editar detalhes' }, { label: 'Descartar' }, { label: 'Copiar', primary: true }]}
    />
  </Walkthrough.Message>

  <Walkthrough.Message sender="you" name="Você">
    <p>Revisei os detalhes e selecionei Copiar.</p>
  </Walkthrough.Message>

  <Walkthrough.Message sender="assistant" name="Skilio">
    <p>Criei o rascunho <strong>Orvella Tea Retainer 2027</strong>, de 1º de janeiro a 31 de dezembro de 2027. O contrato de 2026 continua inalterado.</p>
    <p>A proposta copiada também é um rascunho, ainda sem número: <strong>Orvella Tea Retainer 2027</strong>: € 96.000, igual a 2026.</p>
    <p>Os arquivos, o feed e o histórico de workflow e de aprovações não foram copiados; as condições de faturamento da proposta e as divisões mensais das linhas também não.</p>
    <Walkthrough.ApprovalCard
      title="Orvella Tea Retainer 2027"
      subtitle="Contrato · Orvella Tea · Rascunho"
      rows={[
        ['Data de início', '01/Jan/2027'],
        ['Data de fim', '31/Dez/2027'],
        ['Total', '€ 96.000,00'],
      ]}
      actions={[]}
    />
    <Walkthrough.ApprovalCard
      title="Orvella Tea Retainer 2027"
      subtitle="Proposta · Orvella Tea · Rascunho"
      rows={[
        ['Contrato', 'Orvella Tea Retainer 2027'],
        ['Data de início', '01/Jan/2027'],
        ['Data de fim', '31/Dez/2027'],
        ['Total', '€ 96.000,00'],
      ]}
      actions={[]}
    />
    <Walkthrough.Actions items={[{ label: 'Abrir o retainer de 2027' }]} />
  </Walkthrough.Message>
</Walkthrough>

## Artigos relacionados

- [Contratos](/docs/product/commercial/fees)
- [Criar Proposta](/docs/product/commercial/estimates/create-estimate)
- [Agente de Documentos](/docs/ai/agents/document-agent)
