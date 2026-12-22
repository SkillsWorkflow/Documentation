---
id: ziflow
title: 'ZiFlow'
description: "O ZiFlow é a ferramenta de proofing online onde o trabalho criativo é revisto e aprovado."
sidebar_label: ZiFlow
---

:::caution Âmbito corrigido face à exportação do Marketplace
Esta página descrevia apenas o webhook de entrada "a decisão do proof move a fase do job". O pacote exportado (Module `Ziflow`, 21 componentes depois de eliminados os anexos repetidos) é consideravelmente maior: inclui também um **workspace Create/Edit Proof** completo incorporado no registo do Job, um painel **My Pending Proofs** / **Proofing** para rever proofs a partir do Skills Workflow e um conjunto de automações que encapsulam chamadas REST para criar proofs, gerir revisores e obter ligações de revisão de utilização única. A descrição da sincronização de fases abaixo está correta e inalterada; a secção "Conteúdo do Pacote" e uma nova secção abaixo refletem agora a exportação completa.
:::

### Descrição {#description}

O ZiFlow é a ferramenta de proofing online onde o trabalho criativo é revisto e aprovado. Esta integração fecha o ciclo entre a revisão e o job: quando um proof avança no ZiFlow, o deliverable correspondente avança no Skills Workflow, automaticamente.

Sem ela, alguém tem de vigiar o ZiFlow e arrastar manualmente os jobs pelas suas fases, que é exatamente o tipo de duplo registo que torna o estado dos jobs pouco fiável. Com ela, a fase em que um job está reflete o que os revisores efetivamente fizeram.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A integração é entregue como uma **automação do Marketplace**, não como um job agendado. É orientada por eventos:

1. Um revisor atua sobre um proof no ZiFlow.
2. O ZiFlow dispara um webhook para o Skills Workflow.
3. A automação lê o proof de volta a partir da API do ZiFlow para confirmar o que aconteceu.
4. O deliverable correspondente transita para a fase correspondente.

Por ser orientada por eventos, a atualização é praticamente imediata; não há que esperar por uma execução noturna.

---

### O Que Desencadeia uma Mudança de Fase {#what-triggers-a-stage-change}

| Evento no ZiFlow | Fase aplicada no Skills Workflow |
| --- | --- |
| O proof termina o processamento e está pronto para revisão | **Proofing** |
| Um revisor devolve uma decisão de *changes required* | **Changes Required** |

Qualquer outro evento de proof é ignorado, pelo que a atividade não relacionada no ZiFlow não cria ruído no histórico do job.

A automação também verifica a fase atual do deliverable antes de atuar. Se o job já estiver na fase de destino, nada acontece, pelo que um proof que gere vários eventos não produz uma sequência de transições duplicadas.

---

### Como os Proofs e os Deliverables Estão Ligados {#how-proofs-and-deliverables-are-linked}

A ligação vive do lado do ZiFlow. Cada proof tem um **grupo de propriedades personalizadas com o nome "Skills Workflow"** que contém uma propriedade **DeliverableId**, a qual guarda o identificador do deliverable no Skills Workflow.

É essa propriedade que a automação utiliza para encontrar o job certo. Um proof criado sem ela não pode ser associado, e o evento é ignorado.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- Uma conta ZiFlow com acesso à API e um token de API. O token é guardado no Skills Workflow como chave de configuração e nunca fica na própria automação.
- Um webhook configurado no ZiFlow a apontar para a automação do Skills Workflow.
- A propriedade personalizada **Skills Workflow → DeliverableId** configurada nos proofs, para que os proofs possam ser associados aos jobs.
- Confirmação de que fases do workflow da agência correspondem a *Proofing* e a *Changes Required*.

---

### Conteúdo do Pacote {#package-contents}

O pacote do Marketplace é maior do que uma única automação. Tal como exportado, inclui:

| Nome | Tipo | Função |
| --- | --- | --- |
| Ziflow - Enqueue - Update proof status | Automação (v3) | O destino efetivo do webhook que o ZiFlow chama; coloca em fila a atualização de estado como trabalho em segundo plano |
| Ziflow - Execute - Update proof status | Automação (v1) | Executa a lógica de sincronização de fases descrita acima |
| Ziflow - Create Proof | Automação (v3) | Cria a hierarquia de pastas de cliente/job no ZiFlow (se necessário) e o próprio proof |
| Ziflow - Delete Proof | Automação (v1) | Elimina um proof |
| Ziflow - Add Reviewer to Stage / Delete Reviewer from Stage / Update Reviewer by Id | Automação (v1) | Gerem os revisores de uma fase do proof |
| Ziflow - Get One Time Url | Automação (v2) | Gera uma ligação de revisão de utilização única para um revisor e adiciona-o à fase de revisão interna/externa |
| Ziflow - Get Proof by Proof Id / Get Proofs by document id | Automação (v2 / v1) | Procuram o(s) proof(s) para apresentação no Skills Workflow |
| Ziflow - Get workflow templates | Automação (v1) | Lista os templates de workflow do ZiFlow, para o painel Create Proof |
| Ziflow - Job team mappings | Automação (v1) | Resolve que equipa do Skills Workflow deve rever um dado proof |
| GetClientJobZiflowFolder | Query (v2) | Resolve os ids das pastas ZiFlow existentes do cliente/job para a `Create Proof` |
| Create Proof | Workspace (v15) | Painel no Job para iniciar um novo proof (escolher o template de workflow, os revisores) |
| Edit Proof | Workspace (v4) | Painel para editar os detalhes de um proof existente |
| My Pending Proofs | Workspace (v2) | Painel que lista os proofs à espera do utilizador atual |
| Proofing Viewer | Workspace (v2) | Incorpora o visualizador de proofs do ZiFlow diretamente no Skills Workflow |
| Proofing | Workspace (v1 job / v12 job / v5 project) | Painel de lista de proofs, mostrado nos registos de Job e de Project |
| Ziflow | System Parameter | Contém o `token` e o `url` da API do ZiFlow e os `expirationDays` do URL de utilização única |

Origem: ficheiros em `[Ziflow] [Integrations] ...` na exportação do Marketplace, listados na Referência Técnica abaixo.

---

### Monitorização e Tratamento de Erros {#monitoring-and-error-handling}

A automação regista cada execução, incluindo a última vez que correu e se teve sucesso. As falhas são visíveis no registo da automação dentro do Skills Workflow.

Como o fluxo é desencadeado pelo ZiFlow, um evento que chegue enquanto o Skills Workflow está indisponível não é repetido pela plataforma; aplica-se a política de repetição de webhooks do próprio ZiFlow.

---

### Criar e Gerir Proofs a partir do Skills Workflow {#creating-and-managing-proofs-from-skills-workflow}

Para além da sincronização de fases de entrada, este pacote permite iniciar e gerir proofs do ZiFlow sem sair do Skills Workflow:

- **Criar um proof** (`Ziflow - Create Proof`): resolve a pasta ZiFlow do job (e, se necessário, a do seu cliente) através da `GetClientJobZiflowFolder`, criando primeiro qualquer uma das pastas no ZiFlow se ainda não existir (`POST https://api.ziflow.io/v1/folders`, com o id da pasta escrito de volta através de `PUT /api/v3/documentUserFieldValues`), e depois cria o próprio proof nessa pasta, utilizando o token do ZiFlow da chave de configuração `Ziflow`.
- **Revisores**: a `Ziflow - Add Reviewer to Stage`, a `Ziflow - Delete Reviewer from Stage` e a `Ziflow - Update Reviewer by Id` são invólucros finos sobre os endpoints `/v1/proofs/{id}/stages/{id}/reviewers` do próprio ZiFlow. A `Ziflow - Get One Time Url` adiciona ainda um revisor às fases de revisão interna e externa e devolve uma ligação de revisão de utilização única, que expira ao fim do número de dias configurado.
- **Ver proofs**: a `Ziflow - Get Proof by Proof Id` e a `Ziflow - Get Proofs by document id` suportam os painéis `My Pending Proofs`, `Proofing` e `Proofing Viewer` mostrados nos registos de Job/Project.
- **Templates de workflow e mapeamento de equipas**: a `Ziflow - Get workflow templates` lista os templates disponíveis ao iniciar um proof; a `Ziflow - Job team mappings` resolve que equipa do Skills Workflow deve ser atribuída para o rever.

**Referência cruzada:** a integração [Box](cloud-storage/box) inclui a `Box - Ziflow - Create temporary shared link`, que cria ligações partilhadas temporárias do Box para ficheiros, utilizadas para alimentar pré-visualizações de ficheiros nestes proofs do ZiFlow.

Origem: `[Ziflow] [Integrations] Ziflow - Enqueue - Update proof status v3 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Execute - Update proof status v1 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Create Proof v3 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Delete Proof v1 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Add Reviewer to Stage v1 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Delete Reviewer from Stage v1 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Update Reviewer by Id v1 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Get One Time Url v2 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Get Proof by Proof Id v2 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Get Proofs by document id v1 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Get workflow templates v1 (Automation) {Active}.json`, `[Ziflow] [Integrations] Ziflow - Job team mappings v1 (Automation) {Active} - Automation.json`, `[Ziflow] [Integrations] GetClientJobZiflowFolder v2 (Query) {Active}.json`, `[Ziflow] [Integrations] Create Proof v15 (Workspace) {Active}.json`, `[Ziflow] [Integrations] Edit Proof v4 (Workspace) {Active} - Workspace.json`, `[Ziflow] [Integrations] My Pending Proofs v2 (Workspace) {Active}.json`, `[Ziflow] [Integrations] Proofing Viewer v2 (Workspace) {Active}.json`, `[Ziflow] [Integrations] Proofing v1 (Workspace) {Active} - Workspace.json`, `[Ziflow] [Integrations] Proofing v12 (Workspace) {Active}.json`, `[Ziflow] [Integrations] Proofing v5 (Workspace) {Active}.json`, `[Ziflow] [Integrations] Ziflow v1 (System Parameter) {Active}.json`.

#### Questões em Aberto {#open-questions}

- Duas exportações quase duplicadas da `Ziflow - Job team mappings` diferem apenas numa `/` em falta no template do URL do ZiFlow (`{{url}}{{proofId}}` vs `{{url}}/{{proofId}}`); não é possível determinar a partir da exportação qual está efetivamente em uso.

---

### Bom Saber {#good-to-know}

- Os nomes das fases são configuráveis. Se a agência mudar o nome das fases *Proofing* ou *Changes Required*, a automação tem de ser atualizada em conformidade.
- A integração é unidirecional: o ZiFlow conduz o Skills Workflow. Mover um job à mão no Skills Workflow não altera o proof no ZiFlow.
- Atualmente, só são tratados os dois eventos acima. Outras decisões de proof (aprovado, aprovado com alterações) podem ser acrescentadas estendendo a automação.
