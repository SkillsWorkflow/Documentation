---
id: publi
title: 'Publi'
description: "O Publi é o sistema de compra de meios da agência, onde os orçamentos de meios são registados e sobre os quais se compra."
sidebar_label: Publi
---

### Descrição {#description}

O Publi é o sistema de compra de meios da agência, onde os orçamentos de meios são registados e sobre os quais se compra. O Skills Workflow é onde o orçamento (Estimate) que está na base desse orçamento de meios é construído e aprovado com o cliente.

Esta integração entrega o orçamento no momento em que é aprovado. Um orçamento no Skills Workflow pode ser um documento substancial (cliente, contrato, moeda, fornecedor e um conjunto de linhas faturadas), e voltar a digitá-lo num sistema de meios é lento e é o tipo de tarefa em que um valor trocado sai caro. Aqui, tudo é montado e enviado num só passo, e a referência atribuída pelo Publi é escrita de volta no orçamento, para que os dois sistemas apontem para o mesmo orçamento.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita através do serviço web do Publi. O Skills Workflow inicia sessão com um utilizador dedicado e depois submete o orçamento. Não são necessários ficheiros nem nenhuma aplicação instalada localmente.

É **orientada a eventos**: dispara quando o orçamento chega à etapa que significa que está aprovado para meios. Nada é enviado antes disso.

O início de sessão é feito **por empresa**: a divisão a que o orçamento pertence determina em que empresa do Publi o orçamento é registado, pelo que um grupo com várias empresas de meios lança os orçamentos de cada uma no local certo.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

**Estimates → Orçamentos**

Quando um orçamento chega à etapa **Integrado**, é enviado para o Publi como orçamento, com o seu cliente, contrato, moeda, fornecedor e linhas faturadas.

O identificador devolvido pelo Publi é guardado no orçamento e é o sinal visível de que a passagem foi bem-sucedida.

Um orçamento que já foi enviado **não é enviado novamente** se mudar de etapa uma segunda vez, pelo que voltar a disparar não cria um orçamento duplicado no sistema de meios.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **Um endereço do serviço web do Publi**, mais um login e uma password dedicados para o Skills Workflow.
- **Registos de divisão com o respetivo código de empresa do Publi**, uma vez que é a divisão que seleciona a empresa do Publi em que se inicia sessão.
- **Uma etapa *Integrado*** no tipo de documento Estimate, uma vez que é a chegada a essa etapa que dispara a passagem.

---

### Bom Saber {#good-to-know}

- **Nada é enviado até o orçamento ser aprovado.** Mover um orçamento entre outras etapas nunca regista um orçamento por engano.
- **Um orçamento é enviado uma única vez.** A integração verifica antes de enviar, pelo que não é criado um orçamento duplicado.
- **A divisão decide a empresa do Publi.** Se faltar a uma divisão o seu código do Publi, não é possível iniciar sessão para esse orçamento.
- A integração é unidirecional: alterar o orçamento no Publi não atualiza o orçamento no Skills Workflow.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| Publi-EstimateWithBills-Integrate | Automação | 1 | Ativa | Inicia sessão no Publi e submete os dados do orçamento/faturas |
| Publi-Estimate-StageUpdated | Webhook | 1 | Ativo | Dispara a automação quando um Estimate passa para "Integrado" |
| Publi-EstimateById | Query | 2 | Ativa | Constrói o payload completo de orçamento+faturas ("orçamento") enviado para o Publi |
| Publi-EstimateDivisionExternalId | Query | 1 | Ativa | Procura o id externo da divisão, usado para iniciar sessão no Publi como a "empresa" certa |

Origem: `[Publi] [Integrations] Publi-EstimateWithBills-Integrate v1 (Automation) {Active}.json`, `[Publi] [Integrations] Publi-Estimate-StageUpdated v1 (Webhook) {Active}.json`, `[Publi] [Integrations] Publi-EstimateById v2 (Query) {Active}.json`, `[Publi] [Integrations] Publi-EstimateDivisionExternalId v1 (Query) {Active}.json`.

#### Como Funciona {#how-it-works}

1. O webhook escuta `StageUpdated` em `Skill.Module.BusinessObjects.Estimate` em que `toWorkflowStageName` é igual a "Integrado", e dispara a `Publi-EstimateWithBills-Integrate` (id de automação correspondente `ff2184c4-f71b-4640-82ff-e13a0654885e`).
2. A automação lê a chave de configuração `publi-integration` (host e credenciais do Publi) e depois executa a `Publi-EstimateDivisionExternalId` para obter o id externo da divisão.
3. Inicia sessão no Publi (`GET {host}/publiweb/Services/IntegracaoService.svc/Login?usuario=&senha=&empresa=`), um serviço web ao estilo SOAP, usando essa divisão como "empresa".
4. Executa a `Publi-EstimateById`, passando o id do orçamento e o token de sessão; esta query monta o orçamento completo (incluindo faturas, itens de fatura, fornecedor, cliente, contrato e dados de moeda) num único payload `json` que representa um "orçamento" com uma flag `operation`.
5. Se `operation` for `INCLUSAO` (inserção, ou seja, ainda não enviado), faz `POST` do payload para o Publi (`.../IntegracaoService.svc/SaveOrcamento`) e escreve a descrição devolvida de volta no Estimate como o seu `ExternalId` (`PATCH /api/estimates/{id}`). Se o orçamento já tiver sido integrado, termina sem reenviar.

#### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- Serviço web do Publi (host da chave de configuração `publi-integration`): `GET .../publiweb/Services/IntegracaoService.svc/Login`, `POST .../publiweb/Services/IntegracaoService.svc/SaveOrcamento`.
- Analytics/API do próprio Skills Workflow: queries nomeadas `Publi-EstimateDivisionExternalId`, `Publi-EstimateById`; `PATCH /api/estimates/{id}`.

#### Configuração {#configuration}

- Chave de configuração **`publi-integration`**: guarda o host do Publi (`host`), o login (`usuario`) e a password (`senha`). Os valores não fazem parte da exportação.

#### Questões em Aberto {#open-questions}

- Não é possível determinar por completo a forma exata e o mapeamento de campos do JSON do "orçamento" construído pela `Publi-EstimateById` (para além das tabelas que junta: faturas, itens de fatura, fornecedor, cliente, contrato, moeda) sem o texto SQL completo da query.
- Não é possível determinar a partir da exportação o que significa "já integrado" (`operation` diferente de `INCLUSAO`) para uma mudança de etapa disparada de novo, nem se as atualizações são alguma vez reenviadas.
