---
id: omie
title: 'Omie'
description: "Integração com o Omie: os clientes e as faturas vão para o Omie, e a NFS-e emitida pelo Omie é escrita de volta na fatura no Skills Workflow."
sidebar_label: Omie
---

### Descrição {#description}

O Omie é o ERP brasileiro na cloud que muitas agências usam para a contabilidade e a conformidade fiscal, incluindo a emissão da *NFS-e*, a nota fiscal de serviço eletrónica que é um requisito legal para faturar serviços no Brasil. O Skills Workflow é onde é gerido o trabalho que está a ser faturado.

Esta integração fecha o ciclo de faturação de ponta a ponta, e a sua característica distintiva é funcionar **nos dois sentidos sobre o mesmo documento**:

- **Os clientes são enviados para o Omie** todos os dias, para que a contabilidade registe as faturas sobre os mesmos registos de cliente com que a agência trabalha.
- **Uma fatura é enviada para o Omie** como ordem de serviço (*Ordem de Serviço*) quando está pronta.
- **A fatura emitida regressa.** Quando o Omie emite a NFS-e dessa ordem de serviço, a referência da fatura é escrita automaticamente na fatura do Skills Workflow.

É este último passo que justifica tê-la. Sem ele, alguém tem de vigiar o Omie até a fatura ser emitida e depois voltar atrás para registar o número no job, que é exatamente o tipo de reconciliação manual que fica desatualizada. Com ele, a fatura no Skills Workflow mostra o seu próprio número de fatura fiscal, pelo que as operações e o financeiro estão a olhar para o mesmo facto.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita através da API web do Omie, usando credenciais configuradas pela agência. Não são necessários ficheiros nem nenhuma aplicação instalada localmente.

Acontecem três coisas a ritmos diferentes:

- **O envio de clientes corre diariamente**, enviando os clientes registados ou alterados nesse dia.
- **As faturas são enviadas à medida que ficam prontas**, não de forma agendada.
- **A NFS-e regressa quando o Omie a emite**: o Omie chama o Skills Workflow, pelo que o número da fatura chega assim que existe, em vez de esperar pela execução seguinte.

Está disponível um carregamento em bloco para o preenchimento inicial e uma atualização de clientes a pedido para correções pontuais.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

| Enviado para o Omie | Como |
| --- | --- |
| **Clientes** | Clientes do Omie, com os seus dados de faturação e o país resolvido face à lista de países do próprio Omie |
| **Faturas (Bills)** | Ordens de serviço (*Ordem de Serviço*), com as suas linhas |

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

| Recebido do Omie | Resultado |
| --- | --- |
| **NFS-e emitida** para uma ordem de serviço | A referência da fatura eletrónica é escrita na fatura correspondente |

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- **Uma conta Omie com acesso à API**, mais a chave e o segredo de aplicação para o Skills Workflow.
- **O Omie configurado para notificar o Skills Workflow** quando é emitida uma NFS-e, para que a referência possa ser devolvida automaticamente.
- **Clientes cuja empresa e configuração de faturação existam no Omie**; consulte *Bom Saber*.

---

### Monitorização e Tratamento de Erros {#monitoring-and-error-handling}

Se não for possível resolver uma fatura para uma empresa ou um cliente válido no Omie, a integração para nessa fatura e reporta-a, em vez de enviar um documento incompleto para um sistema de contabilidade. As restantes faturas não são afetadas.

---

### Bom Saber {#good-to-know}

- **O cliente tem de chegar ao Omie antes das suas faturas.** O envio diário de clientes é o que torna a faturação possível, pelo que um cliente novo faturado no próprio dia pode precisar de que o envio corra primeiro.
- **As faturas são associadas à sua ordem de serviço do Omie**, e a ordem de serviço à sua NFS-e, pelo que a cadeia do job à fatura fiscal é rastreável nos dois sentidos.
- **O número da fatura chega quando o Omie a emite**, o que pode ser algum tempo depois de a fatura ser enviada: uma fatura ainda sem número não falhou necessariamente.

---

### Referência Técnica {#technical-reference}

#### Componentes {#components}

| Nome | Tipo | Versão | Estado | Função |
| --- | --- | --- | --- | --- |
| Omie-Clients | Automação | 2 | Ativa | Diariamente: envia para o Omie os clientes novos/alterados de hoje |
| Omie-Clients-FirstLoad | Automação | 1 | Ativa | Variante a pedido do mesmo envio de clientes, sem o filtro de data "hoje"; para um carregamento inicial em bloco |
| Omie-BulkClientUpdate | Automação | 1 | Ativa | A pedido: envia uma atualização de cliente para o Omie e atualiza o seu e-mail de faturação |
| Omie-Send Bills | Automação | 6 | Ativa | Envia uma fatura e os seus itens para o Omie como ordem de serviço |
| Omie-Recieve_NFS-e | Automação | 2 | Ativa | Entrada: recebe a notificação de NFS-e do Omie e altera a fatura correspondente |
| Omie-GetClientTodayFormatted | Query | 1 | Ativa | Devolve a data de hoje, usada para filtrar que clientes enviar |
| Omie-GetBillingClient | Query | 1 | Ativa | Resolve os dados do cliente de faturação/empresa para um envio de cliente |
| Omie-GetBillById | Query | 4 | Ativa | Resolve os dados de uma fatura para envio, ou um estado de erro `company`/`client` se não for possível resolvê-la |
| Omie-getBillItemsById | Query | 2 | Ativa | Resolve as linhas de uma fatura para envio |
| Omie-GetBillByOrdemServico | Query | 1 | Ativa | Procura a fatura do Skills Workflow correspondente a um id de ordem de serviço do Omie |
| Omie-UpdateEmailFactura | Query | 1 | Ativa | Usada pela atualização de clientes em bloco para atualizar o e-mail de faturação de um cliente |

Origem: `[Omie] [Integrations] Clients v2 (Automation) {Active}.json`, `[Omie] [Integrations] Omie-Clients-FirstLoad v1 (Automation) {Active}.json`, `[Omie] [Integrations] Omie-BulkClientUpdate v1 (Automation) {Active}.json`, `[Omie] [Integrations] Send Bills v6 (Automation) {Active}.json`, `[Omie] [Integrations] Recieve NFS-e v2 (Automation) {Active}.json`, e as seis queries nomeadas acima.

#### Como Funciona {#how-it-works}

1. **Clientes**: diariamente, a `Omie-Clients` executa a `Omie-GetClientTodayFormatted` para obter a data de hoje e depois, para cada cliente alterado/criado hoje: `POST https://app.omie.com.br/api/v1/geral/clientes/` para criar ou atualizar o cliente no Omie, `Omie-GetBillingClient` para resolver o cliente de faturação correspondente, `POST /api/v3/billing-clients`, e uma pesquisa do país (`.../geral/paises/` no Omie, associado a um país do Skills Workflow pelo código ISO) antes de escrever o resultado de volta através de `PUT /api/v3/documentUserFieldValues`. A `Omie-Clients-FirstLoad` e a `Omie-BulkClientUpdate` reutilizam o mesmo endpoint de clientes do Omie para um carregamento inicial / atualização pontual fora da execução diária.
2. **Enviar uma fatura**: a `Omie-Send Bills`, disparada a pedido para uma fatura específica, executa a `Omie-GetBillById`; um estado `company`/`client` interrompe com uma notificação interna em vez de enviar. Caso contrário, obtém os itens da fatura (`Omie-getBillItemsById`), garante que o cliente existe no Omie (`.../geral/clientes/`) e cria a ordem de serviço (`POST .../servicos/os/`), escrevendo o resultado de volta através de `PUT /api/v3/documentUserFieldValues`.
3. **Receber a fatura**: a `Omie-Recieve_NFS-e` é chamada diretamente pelo Omie (o seu payload usa o nome de campo do próprio Omie `event.id_os`, não a forma de um evento do Skills Workflow) quando é emitida uma NFS-e para uma ordem de serviço. Procura a fatura correspondente através da `Omie-GetBillByOrdemServico` e altera-a (`PATCH /api/bills/{id}`) com a referência da fatura.

#### Pontos de Contacto com Sistemas Externos {#external-system-contact-points}

- API do Omie (`app.omie.com.br/api/v1/`): `POST /geral/clientes/` (criar/atualizar cliente), `POST /geral/paises/` (pesquisa de país), `POST /servicos/os/` (criar ordem de serviço).
- Entrada: o Omie chama diretamente o endpoint `Omie-Recieve_NFS-e` deste tenant quando é emitida uma NFS-e.
- API/analytics do próprio Skills Workflow: as queries nomeadas acima; `POST /api/v3/billing-clients`, `PUT /api/v3/documentUserFieldValues`, `PATCH /api/bills/{id}`.

#### Configuração {#configuration}

- Chave de configuração **`Omie`**: guarda as credenciais da API do Omie usadas pela `Omie-Send Bills` (e presumivelmente pelas outras automações que chamam o Omie, embora só a ação `ConfigurationKeys` desta tenha sido analisada em profundidade). Os valores não fazem parte da exportação.

#### Questões em Aberto {#open-questions}

- O que dispara a `Omie-Send Bills` (um webhook, uma ação manual, outra automação) não faz parte desta exportação; sabe-se apenas que espera um id de fatura num corpo de pedido HTTP com a forma de um evento do Skills Workflow.
- A autenticação exata que o Omie usa para chamar de volta a `Omie-Recieve_NFS-e` não é mostrada nesta automação.
