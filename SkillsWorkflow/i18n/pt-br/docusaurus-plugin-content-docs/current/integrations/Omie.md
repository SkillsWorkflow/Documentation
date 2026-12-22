---
id: omie
title: 'Omie'
description: "Integração com o Omie: clientes e faturas saem para o Omie, e a NFS-e que o Omie emite é gravada de volta na fatura no Skills Workflow."
sidebar_label: Omie
---

### Descrição {#description}

O Omie é o ERP brasileiro em nuvem que muitas agências usam para a contabilidade e a conformidade fiscal, incluindo a emissão da *NFS-e*, a nota fiscal de serviço eletrônica que é uma exigência legal para faturar serviços no Brasil. O Skills Workflow é onde o trabalho que está sendo faturado é conduzido.

Esta integração fecha o ciclo de faturamento de ponta a ponta, e a sua característica distintiva é que ela vai **nos dois sentidos no mesmo documento**:

- **Os clientes são enviados ao Omie** todos os dias, de modo que a contabilidade registra as notas sobre os mesmos registros de cliente com que a agência trabalha.
- **Uma fatura é enviada ao Omie** como uma ordem de serviço (*Ordem de Serviço*) quando está pronta.
- **A nota emitida volta.** Quando o Omie emite a NFS-e dessa ordem de serviço, a referência da nota é gravada automaticamente na fatura no Skills Workflow.

Este último passo é o que faz a integração valer a pena. Sem ele, alguém precisa ficar de olho no Omie até a nota ser emitida e depois voltar para registrar o número no job, exatamente o tipo de reconciliação manual que fica desatualizada. Com ele, a fatura no Skills Workflow mostra o seu próprio número de nota fiscal, de modo que operações e financeiro olham para o mesmo fato.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita pela API web do Omie, usando credenciais configuradas pela agência. Não são necessários arquivos nem nenhum aplicativo instalado localmente.

Três coisas acontecem em ritmos diferentes:

- **O envio de clientes é executado diariamente**, enviando os clientes cadastrados ou alterados naquele dia.
- **As faturas são enviadas à medida que ficam prontas**, não de forma agendada.
- **A NFS-e volta quando o Omie a emite**: o Omie chama o Skills Workflow, de modo que o número da nota chega assim que existe, em vez de esperar a próxima execução.

Uma carga em massa está disponível para a população inicial, e uma atualização de clientes sob demanda, para correções pontuais.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

| Enviado ao Omie | Como |
| --- | --- |
| **Clientes** | Clientes do Omie, com os seus dados de faturamento e o país resolvido na lista de países do próprio Omie |
| **Faturas** | Ordens de serviço (*Ordem de Serviço*), com os seus itens de linha |

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

| Recebido do Omie | Resultado |
| --- | --- |
| **NFS-e emitida** para uma ordem de serviço | A referência da nota eletrônica é gravada na fatura correspondente |

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- **Uma conta Omie com acesso à API**, mais a chave e o segredo da aplicação para o Skills Workflow.
- **O Omie configurado para notificar o Skills Workflow** quando uma NFS-e é emitida, para que a referência possa ser retornada automaticamente.
- **Clientes cuja empresa e cuja configuração de faturamento existam no Omie**; veja *Bom Saber*.

---

### Monitoramento e Tratamento de Erros {#monitoring-and-error-handling}

Se uma fatura não puder ser resolvida para uma empresa ou um cliente válido no Omie, a integração para nessa fatura e a reporta, em vez de enviar um documento incompleto a um sistema contábil. As demais faturas não são afetadas.

---

### Bom Saber {#good-to-know}

- **O cliente precisa chegar ao Omie antes das suas faturas.** O envio diário de clientes é o que torna o faturamento possível, de modo que um cliente novo faturado no mesmo dia pode precisar que o envio seja executado antes.
- **As faturas são associadas à sua ordem de serviço do Omie**, e a ordem de serviço à sua NFS-e, de modo que a cadeia do job até a nota fiscal é rastreável nas duas direções.
- **O número da nota chega quando o Omie a emite**, o que pode ser algum tempo depois do envio da fatura; uma fatura ainda sem número não falhou necessariamente.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Status | Função |
| --- | --- | --- | --- | --- |
| Omie-Clients | Automação | 2 | Ativa | Diariamente: envia ao Omie os clientes novos/alterados de hoje |
| Omie-Clients-FirstLoad | Automação | 1 | Ativa | Variante sob demanda do mesmo envio de clientes, sem o filtro de data "hoje"; para uma carga inicial em massa |
| Omie-BulkClientUpdate | Automação | 1 | Ativa | Sob demanda: envia uma atualização de cliente ao Omie e atualiza o seu e-mail de faturamento |
| Omie-Send Bills | Automação | 6 | Ativa | Envia uma fatura e os seus itens ao Omie como uma ordem de serviço |
| Omie-Recieve_NFS-e | Automação | 2 | Ativa | Entrada: recebe a notificação de NFS-e do Omie e aplica um patch na fatura correspondente |
| Omie-GetClientTodayFormatted | Query | 1 | Ativa | Retorna a data de hoje, usada para filtrar quais clientes enviar |
| Omie-GetBillingClient | Query | 1 | Ativa | Resolve os dados do cliente de faturamento/empresa para um envio de cliente |
| Omie-GetBillById | Query | 4 | Ativa | Resolve os dados de uma fatura para envio, ou um status de erro `company`/`client` se não for possível resolver |
| Omie-getBillItemsById | Query | 2 | Ativa | Resolve os itens de linha de uma fatura para envio |
| Omie-GetBillByOrdemServico | Query | 1 | Ativa | Procura a fatura do Skills Workflow correspondente a um id de ordem de serviço do Omie |
| Omie-UpdateEmailFactura | Query | 1 | Ativa | Usada pela atualização de clientes em massa para atualizar o e-mail de faturamento de um cliente |

Origem: `[Omie] [Integrations] Clients v2 (Automation) {Active}.json`, `[Omie] [Integrations] Omie-Clients-FirstLoad v1 (Automation) {Active}.json`, `[Omie] [Integrations] Omie-BulkClientUpdate v1 (Automation) {Active}.json`, `[Omie] [Integrations] Send Bills v6 (Automation) {Active}.json`, `[Omie] [Integrations] Recieve NFS-e v2 (Automation) {Active}.json`, e as seis queries nomeadas acima.

#### Como Funciona {#how-it-works}

1. **Clientes**: diariamente, `Omie-Clients` executa `Omie-GetClientTodayFormatted` para obter a data de hoje e depois, para cada cliente alterado/criado hoje: `POST https://app.omie.com.br/api/v1/geral/clientes/` para inserir ou atualizar o cliente no Omie, `Omie-GetBillingClient` para resolver o cliente de faturamento correspondente, `POST /api/v3/billing-clients`, e uma busca de país (`.../geral/paises/` no Omie, associado a um país do Skills Workflow pelo código ISO) antes de gravar o resultado de volta via `PUT /api/v3/documentUserFieldValues`. `Omie-Clients-FirstLoad` e `Omie-BulkClientUpdate` reutilizam o mesmo endpoint de clientes do Omie para uma carga inicial / atualização pontual fora da execução diária.
2. **Envio de uma fatura**: `Omie-Send Bills`, disparada sob demanda para uma fatura específica, executa `Omie-GetBillById`; um status `company`/`client` interrompe com uma notificação interna em vez de enviar. Caso contrário, ela busca os itens da fatura (`Omie-getBillItemsById`), garante que o cliente existe no Omie (`.../geral/clientes/`) e cria a ordem de serviço (`POST .../servicos/os/`), gravando o resultado de volta via `PUT /api/v3/documentUserFieldValues`.
3. **Recebimento da nota**: `Omie-Recieve_NFS-e` é chamada diretamente pelo Omie (o seu payload usa o nome de campo do próprio Omie, `event.id_os`, e não um formato de evento do Skills Workflow) quando uma NFS-e é emitida para uma ordem de serviço. Ela procura a fatura correspondente via `Omie-GetBillByOrdemServico` e aplica um patch nela (`PATCH /api/bills/{id}`) com a referência da nota.

#### Pontos de Contato com Sistemas Externos {#external-system-contact-points}

- API do Omie (`app.omie.com.br/api/v1/`): `POST /geral/clientes/` (criar/atualizar cliente), `POST /geral/paises/` (busca de país), `POST /servicos/os/` (criar ordem de serviço).
- Entrada: o Omie chama diretamente o endpoint `Omie-Recieve_NFS-e` deste tenant quando uma NFS-e é emitida.
- API/analytics do próprio Skills Workflow: as queries nomeadas acima; `POST /api/v3/billing-clients`, `PUT /api/v3/documentUserFieldValues`, `PATCH /api/bills/{id}`.

#### Configuração {#configuration}

- Chave de configuração **`Omie`**: guarda as credenciais da API do Omie usadas por `Omie-Send Bills` (e presumivelmente pelas outras automações que chamam o Omie, embora apenas a ação `ConfigurationKeys` desta tenha sido inspecionada em profundidade). Os valores não fazem parte da exportação.

#### Questões em Aberto {#open-questions}

- O que dispara `Omie-Send Bills` (um webhook, uma ação manual, outra automação) não faz parte desta exportação; sabe-se apenas que ela espera um id de fatura em um corpo de requisição HTTP no formato de um evento do Skills Workflow.
- A autenticação exata que o Omie usa para chamar `Omie-Recieve_NFS-e` de volta não é mostrada nesta automação.
