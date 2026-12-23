---
id: ziflow
title: 'ZiFlow'
description: "O ZiFlow é a ferramenta de aprovação online em que o trabalho criativo é revisado e aprovado."
sidebar_label: ZiFlow
---

### Descrição {#description}

O ZiFlow é a ferramenta de aprovação online em que o trabalho criativo é revisado e aprovado. Esta integração fecha o ciclo entre a revisão e o job: quando uma prova avança no ZiFlow, o entregável correspondente avança no Skills Workflow, automaticamente.

Sem ela, alguém precisa ficar de olho no ZiFlow e arrastar manualmente os jobs pelas suas etapas, que é exatamente o tipo de controle duplicado que torna o status dos jobs pouco confiável. Com ela, a etapa em que um job está reflete o que os revisores realmente fizeram.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A integração é entregue como uma **automação do Marketplace**, não como um job agendado. Ela é orientada a eventos:

1. Um revisor age sobre uma prova no ZiFlow.
2. O ZiFlow dispara um webhook para o Skills Workflow.
3. A automação lê a prova de volta na API do ZiFlow para confirmar o que aconteceu.
4. O entregável correspondente é transicionado para a etapa correspondente.

Por ser orientada a eventos, a atualização é praticamente imediata; não há espera por uma execução noturna.

---

### O Que Dispara uma Mudança de Etapa {#what-triggers-a-stage-change}

| Evento no ZiFlow | Etapa aplicada no Skills Workflow |
| --- | --- |
| A prova termina de ser processada e está pronta para revisão | **Proofing** |
| Um revisor devolve uma decisão de *changes required* | **Changes Required** |

Qualquer outro evento de prova é ignorado, de modo que a atividade não relacionada no ZiFlow não cria ruído no histórico do job.

A automação também verifica a etapa atual do entregável antes de agir. Se o job já estiver na etapa de destino, nada acontece; assim, uma prova que gera vários eventos não produz uma sequência de transições duplicadas.

---

### Como as Provas e os Entregáveis São Ligados {#how-proofs-and-deliverables-are-linked}

A ligação fica do lado do ZiFlow. Cada prova tem um **grupo de propriedades personalizadas chamado "Skills Workflow"** que contém uma propriedade **DeliverableId**, com o identificador do entregável no Skills Workflow.

Essa propriedade é o que a automação usa para encontrar o job certo. Uma prova criada sem ela não pode ser associada, e o evento é ignorado.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- Uma conta ZiFlow com acesso à API e um token de API. O token é armazenado no Skills Workflow como uma chave de configuração e nunca fica na própria automação.
- Um webhook configurado no ZiFlow apontando para a automação do Skills Workflow.
- A propriedade personalizada **Skills Workflow → DeliverableId** configurada nas provas, para que as provas possam ser associadas aos jobs.
- A confirmação de quais etapas do workflow da agência correspondem a *Proofing* e *Changes Required*.

---

### Conteúdo do Pacote {#package-contents}

O pacote do Marketplace é maior do que uma única automação. Ele inclui:

| Nome | Tipo | Função |
| --- | --- | --- |
| Ziflow - Enqueue - Update proof status | Automação (v3) | O destino real do webhook que o ZiFlow chama; enfileira a atualização de status como trabalho em segundo plano |
| Ziflow - Execute - Update proof status | Automação (v1) | Executa a lógica de sincronização de etapas descrita acima |
| Ziflow - Create Proof | Automação (v3) | Cria a hierarquia de pastas de cliente/job no ZiFlow (se necessário) e a própria prova |
| Ziflow - Delete Proof | Automação (v1) | Exclui uma prova |
| Ziflow - Add Reviewer to Stage / Delete Reviewer from Stage / Update Reviewer by Id | Automação (v1) | Gerenciam os revisores de uma etapa da prova |
| Ziflow - Get One Time Url | Automação (v2) | Gera um link de revisão de uso único para um revisor e o adiciona à etapa de revisão interna/externa |
| Ziflow - Get Proof by Proof Id / Get Proofs by document id | Automação (v2 / v1) | Procuram prova(s) para exibição no Skills Workflow |
| Ziflow - Get workflow templates | Automação (v1) | Lista os workflow templates do ZiFlow, para o painel Create Proof |
| Ziflow - Job team mappings | Automação (v1) | Resolve qual equipe do Skills Workflow deve revisar uma determinada prova |
| GetClientJobZiflowFolder | Query (v2) | Resolve os ids das pastas existentes do cliente/job no ZiFlow para `Create Proof` |
| Create Proof | Workspace (v15) | Painel no Job para iniciar uma nova prova (escolher workflow template, revisores) |
| Edit Proof | Workspace (v4) | Painel para editar os detalhes de uma prova existente |
| My Pending Proofs | Workspace (v2) | Painel que lista as provas que aguardam o usuário atual |
| Proofing Viewer | Workspace (v2) | Incorpora o visualizador de provas do ZiFlow diretamente no Skills Workflow |
| Proofing | Workspace (v1 job / v12 job / v5 project) | Painel de lista de provas, exibido nos registros de Job e Project |
| Ziflow | System Parameter | Contém o `token` e a `url` da API do ZiFlow e o `expirationDays` da URL de uso único |

---

### Monitoramento e Tratamento de Erros {#monitoring-and-error-handling}

A automação registra cada execução, incluindo a última vez em que rodou e se teve sucesso. As falhas ficam visíveis no log da automação dentro do Skills Workflow.

Como o fluxo é disparado pelo ZiFlow, um evento que chega enquanto o Skills Workflow está indisponível não é tentado novamente pela plataforma; aplica-se a política de novas tentativas de webhook do próprio ZiFlow.

---

### Criar e Gerenciar Provas a partir do Skills Workflow {#creating-and-managing-proofs-from-skills-workflow}

Além da sincronização de etapas de entrada, este pacote permite que as pessoas iniciem e gerenciem provas do ZiFlow sem sair do Skills Workflow:

- **Criar uma prova** (`Ziflow - Create Proof`): resolve a pasta do job (e, se necessário, a do seu cliente) no ZiFlow via `GetClientJobZiflowFolder`, criando primeiro qualquer uma das pastas no ZiFlow se ela ainda não existir (`POST https://api.ziflow.io/v1/folders`, com o id da pasta gravado de volta via `PUT /api/v3/documentUserFieldValues`), e depois cria a própria prova nessa pasta usando o token do ZiFlow da chave de configuração `Ziflow`.
- **Revisores**: `Ziflow - Add Reviewer to Stage`, `Ziflow - Delete Reviewer from Stage` e `Ziflow - Update Reviewer by Id` são wrappers finos sobre os endpoints `/v1/proofs/{id}/stages/{id}/reviewers` do próprio ZiFlow. `Ziflow - Get One Time Url` adicionalmente adiciona um revisor às etapas de revisão interna e externa e retorna um link de revisão de uso único, que expira depois do número de dias configurado.
- **Visualizar provas**: `Ziflow - Get Proof by Proof Id` e `Ziflow - Get Proofs by document id` dão suporte aos painéis `My Pending Proofs`, `Proofing` e `Proofing Viewer` exibidos nos registros de Job/Project.
- **Workflow templates e mapeamento de equipes**: `Ziflow - Get workflow templates` lista os templates disponíveis ao iniciar uma prova; `Ziflow - Job team mappings` resolve qual equipe do Skills Workflow deve ser atribuída para revisá-la.

**Referência cruzada:** a integração [Box](cloud-storage/box) inclui `Box - Ziflow - Create temporary shared link`, que cria links compartilhados temporários do Box para arquivos, usados para alimentar pré-visualizações de arquivos nestas provas do ZiFlow.

---

### Bom Saber {#good-to-know}

- Os nomes das etapas são configuráveis. Se a agência renomear as etapas *Proofing* ou *Changes Required*, a automação precisa ser atualizada de acordo.
- A integração é de mão única: o ZiFlow conduz o Skills Workflow. Mover um job manualmente no Skills Workflow não altera a prova no ZiFlow.
- Apenas os dois eventos acima são tratados hoje. Outras decisões de prova (aprovada, aprovada com alterações) podem ser adicionadas estendendo a automação.
