---
id: multi-currency
title: Multimoeda
description: "Registe moedas com as taxas de compra e venda e defina a moeda e o câmbio em orçamentos, notas de encomenda, faturas e despesas."
sidebar_label: Multimoeda
sidebar_position: 3
---

Os documentos comerciais e financeiros têm uma moeda e um câmbio. Registe as moedas com que cada empresa trabalha e depois escolha a moeda no documento. O câmbio é preenchido a partir da moeda e pode ser alterado no documento.

## Pré-requisitos {#prerequisites}

Gerir moedas requer as permissões **CurrencyNavigate**, **CurrencyRead**, **CurrencyCreate** e **CurrencyWrite**.

## Registar uma moeda {#register-a-currency}

1. Vá a **Manutenção → Moedas**.
2. Crie uma moeda e preencha o formulário.
3. Grave.

| Campo | Uso |
|---|---|
| **Nome** | Obrigatório. O nome mostrado no campo **Moeda** dos documentos. |
| **Empresa** | Obrigatório. A empresa a que a moeda pertence. |
| **Símbolo** | Símbolo da moeda. |
| **Id Externo** | Identificador da moeda num sistema externo. |
| **Ativo** | Ativado numa moeda nova. |
| **Predefinido** | Desativado numa moeda nova. |
| **Comprar** | Câmbio aplicado às compras. Começa em 1. |
| **Venda** | Câmbio aplicado às vendas. Começa em 1. |
| **Código Iso** | Código ISO da moeda. |
| **Arredondamento do Preço**, **Arredondamento do Valor**, **Arredondamento do IVA** | Arredondamento de preços, valores e IVA. Cada um começa em 2. |

<figure>

![img-box-shadow](/img/billing-and-costs/multi-currency-currency-form-placeholder.svg)
<figcaption>Manutenção → Moedas: formulário de uma moeda com Comprar, Venda e os campos de arredondamento</figcaption>
</figure>

Uma empresa também tem o seu próprio campo **Moeda**, no formulário da empresa em **Manutenção → Empresas**.

## Definir a moeda num documento {#set-the-currency-on-a-document}

| Documento | Campos | Câmbio preenchido ao escolher a moeda |
|---|---|---|
| Orçamento | **Moeda**, **Câmbio** | Taxa **Venda** da moeda, ou 1 quando a moeda não tem nenhuma |
| Orçamento, linhas de **Terceiros** | **Moeda**, **Câmbio** | Taxa **Comprar** da moeda |
| Nota de encomenda | **Moeda**, **Câmbio** | Taxa **Comprar** da moeda |
| Fatura, nota de crédito, fatura de fornecedor, nota de fornecedor | **Moeda**, **Câmbio** | |
| Folha de despesas | **Moeda**, **Imposto Conversão** | |

Na grelha **Terceiros** de um orçamento, **Moeda** e **Câmbio** são colunas ocultas. Adicione-as com o seletor de colunas.

## Regras e comportamento {#rules-and-behaviour}

- A lista de moedas de um documento limita-se às moedas da sua empresa.
- Escolher um fornecedor numa linha de terceiros traz para a linha a moeda e o câmbio do fornecedor.
- A margem de uma linha de terceiros divide a receita pelo **Câmbio** do orçamento e o custo pelo **Câmbio** da linha.
- **Câmbio** num orçamento, e **Moeda** e **Imposto Conversão** numa folha de despesas, aparecem apenas quando a configuração do documento os torna visíveis. Só podem ser editados quando os torna editáveis.
- A integração [Banco Central do Brasil](/docs/integrations/banco-central-brazil) atualiza **Comprar** e **Venda** uma vez por dia.

## Artigos relacionados {#related-articles}

- [Criar um Orçamento](/docs/product/commercial/estimates/create-estimate)
- [Notas de Encomenda](/docs/product/billing-and-costs/billing/purchase-orders)
- [Faturas](/docs/product/billing-and-costs/billing/bills)
- [Folhas de Despesas](/docs/product/billing-and-costs/expenses/expense-sheets)
- [Maintenance](/docs/administration/maintenance)
- [Banco Central do Brasil](/docs/integrations/banco-central-brazil)
