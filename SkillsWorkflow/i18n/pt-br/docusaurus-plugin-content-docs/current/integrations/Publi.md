---
id: publi
title: 'Publi'
description: "O Publi é o sistema de compra de mídia da agência, onde os orçamentos de mídia são registrados e usados nas compras."
sidebar_label: Publi
---

### Descrição {#description}

O Publi é o sistema de compra de mídia da agência, onde os orçamentos de mídia são registrados e usados nas compras. O Skills Workflow é onde a proposta por trás desse orçamento é construída e aprovada com o cliente.

Esta integração entrega a proposta no momento em que ela é aprovada. Uma proposta no Skills Workflow pode ser um documento substancial (cliente, contrato, moeda, fornecedor e um conjunto de linhas faturadas), e redigitá-la em um sistema de mídia é lento e é o tipo de tarefa em que um número trocado sai caro. Aqui tudo é montado e enviado em um único passo, e a referência que o Publi atribui é gravada de volta na proposta, de modo que os dois sistemas apontam para o mesmo orçamento.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita pelo web service do Publi. O Skills Workflow faz login com um usuário dedicado e depois envia a proposta. Não são necessários arquivos nem nenhum aplicativo instalado localmente.

Ela é **orientada a eventos**: é disparada quando a proposta chega à etapa que significa que ela está aprovada para mídia. Nada é enviado antes disso.

O login é feito **por empresa**: a divisão à qual a proposta pertence determina em qual empresa do Publi a proposta é registrada, de modo que um grupo com várias empresas de mídia lança os orçamentos de cada uma no lugar certo.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

**Propostas → Orçamentos (orçamentos)**

Quando uma proposta chega à etapa **Integrado**, ela é enviada ao Publi como um orçamento, com o seu cliente, contrato, moeda, fornecedor e linhas faturadas.

O identificador que o Publi retorna é armazenado na proposta e é o sinal visível de que o envio deu certo.

Uma proposta que já foi enviada **não é enviada de novo** se mudar de etapa uma segunda vez, de modo que disparar novamente não cria um orçamento duplicado no sistema de mídia.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Um endereço do web service do Publi**, mais um login e uma senha dedicados para o Skills Workflow.
- **Registros de divisão com o seu código de empresa do Publi**, já que a divisão é o que seleciona a empresa do Publi em que o login é feito.
- **Uma etapa *Integrado*** no tipo de documento Estimate, já que chegar a ela é o que dispara o envio.

---

### Bom Saber {#good-to-know}

- **Nada é enviado até que a proposta seja aprovada.** Mover uma proposta entre outras etapas nunca registra um orçamento por acidente.
- **Uma proposta é enviada apenas uma vez.** A integração verifica antes de enviar, de modo que não é criado um orçamento duplicado.
- **A divisão decide a empresa do Publi.** Se uma divisão estiver sem o seu código do Publi, o login para essa proposta não pode ser feito.
- A integração é unidirecional: alterar o orçamento no Publi não atualiza a proposta no Skills Workflow.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| Publi-EstimateWithBills-Integrate | Automação | 1 | Ativa | Faz login no Publi e envia os dados da proposta/faturas |
| Publi-Estimate-StageUpdated | Webhook | 1 | Ativo | Dispara a automação quando um Estimate passa para "Integrado" |
| Publi-EstimateById | Query | 2 | Ativa | Monta o payload completo de proposta+faturas ("orçamento") enviado ao Publi |
| Publi-EstimateDivisionExternalId | Query | 1 | Ativa | Procura o id externo da divisão, usado para fazer login no Publi como a "empresa" certa |

Origem: `[Publi] [Integrations] Publi-EstimateWithBills-Integrate v1 (Automation) {Active}.json`, `[Publi] [Integrations] Publi-Estimate-StageUpdated v1 (Webhook) {Active}.json`, `[Publi] [Integrations] Publi-EstimateById v2 (Query) {Active}.json`, `[Publi] [Integrations] Publi-EstimateDivisionExternalId v1 (Query) {Active}.json`.

#### Como Funciona {#how-it-works}

1. O webhook escuta `StageUpdated` em `Skill.Module.BusinessObjects.Estimate` em que `toWorkflowStageName` é igual a "Integrado" e dispara `Publi-EstimateWithBills-Integrate` (id de automação correspondente `ff2184c4-f71b-4640-82ff-e13a0654885e`).
2. A automação lê a chave de configuração `publi-integration` (host e credenciais do Publi) e depois executa `Publi-EstimateDivisionExternalId` para obter o id externo da divisão.
3. Ela faz login no Publi (`GET {host}/publiweb/Services/IntegracaoService.svc/Login?usuario=&senha=&empresa=`), um web service no estilo SOAP, usando essa divisão como a "empresa".
4. Ela executa `Publi-EstimateById`, passando o id da proposta e o token de login; esta query reúne a proposta completa (incluindo dados de faturas, itens de fatura, fornecedor, cliente, contrato e moeda) em um único payload `json` que representa um "orçamento" com um flag `operation`.
5. Se `operation` for `INCLUSAO` (inserção, ou seja, ainda não enviada), ela envia o payload por `POST` ao Publi (`.../IntegracaoService.svc/SaveOrcamento`) e grava a descrição retornada de volta no Estimate como o seu `ExternalId` (`PATCH /api/estimates/{id}`). Se a proposta já estava integrada, ela sai sem reenviar.

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- Web service do Publi (host da chave de configuração `publi-integration`): `GET .../publiweb/Services/IntegracaoService.svc/Login`, `POST .../publiweb/Services/IntegracaoService.svc/SaveOrcamento`.
- Analytics/API do próprio Skills Workflow: queries nomeadas `Publi-EstimateDivisionExternalId`, `Publi-EstimateById`; `PATCH /api/estimates/{id}`.

#### Configuração {#configuration}

- Chave de configuração **`publi-integration`**: guarda o host do Publi (`host`), o login (`usuario`) e a senha (`senha`). Os valores não fazem parte da exportação.

#### Questões em Aberto {#open-questions}

- O formato exato e o mapeamento de campos do JSON de "orçamento" montado por `Publi-EstimateById` (além das tabelas que ela une: faturas, itens de fatura, fornecedor, cliente, contrato, moeda) não podem ser totalmente determinados sem o texto SQL completo da query.
- Não é possível determinar pela exportação o que "já integrada" (`operation` diferente de `INCLUSAO`) significa para uma mudança de etapa disparada novamente, nem se as atualizações chegam a ser reenviadas.
