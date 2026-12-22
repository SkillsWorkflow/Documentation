---
title: 'JAM'
description: "O JAM é o sistema de administração de jobs da agência."
sidebar_label: JAM
sidebar_position: 1
---

### Descrição {#description}

O JAM é o sistema de administração de jobs da agência. Esta integração faz do Skills Workflow o lugar onde a estrutura comercial é mantida, e do JAM o lugar onde fica o lado administrativo do job, com os dois mantidos alinhados automaticamente.

A consequência mais clara para a agência: **a manutenção de clientes e produtos é desligada no JAM depois que a integração é ativada**. Existe exatamente um lugar para criar um cliente, e é o Skills Workflow. Isso elimina a fonte mais comum de registros divergentes entre os dois sistemas.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca roda sobre **serviços REST**, usando a Integration API do Skills Workflow. As requisições são autenticadas com credenciais emitidas pela equipe do Skills Workflow.

As chamadas podem, opcionalmente, ser feitas *em nome de* um usuário específico, de modo que uma ação vinda do JAM é atribuída à pessoa certa no Skills Workflow e respeita as permissões dela, em vez de tudo parecer vir de uma conta de integração genérica.

---

### O Que Sai Para o JAM {#what-goes-out-to-jam}

| Enviado ao JAM | Conhecido no JAM como | Notas |
| --- | --- | --- |
| Clientes | *Anunciante* | Criados e atualizados automaticamente a partir do Skills Workflow |
| Produtos | *Produto* | Criados com o seu cliente, nome e código |
| Projetos | *Campanha* | Enviados automaticamente na criação |
| Jobs | — | Enviados quando o job muda de status no Skills Workflow |

**Como os jobs são disparados.** Os jobs não são enviados por temporizador. Eles são exportados quando um job passa de um status a outro no Skills Workflow e essa transição está configurada com a ação **SendToExternal**. Isso significa que a agência controla exatamente quais mudanças de etapa enviam um job ao JAM, configurando o workflow em vez de pedir uma alteração de código.

---

### O Que Entra no Skills Workflow {#what-comes-into-skills-workflow}

| Recebido do JAM | Notas |
| --- | --- |
| Mudanças de status do job | Uma mudança de status no JAM move o job no Skills Workflow e pode publicar um comentário nele |
| Atribuições de equipe | Pessoas podem ser adicionadas à equipe do job ou removidas dela |
| Arquivos | Enviados para o feed do job no Skills Workflow, de modo que a conversa e os ativos ficam juntos |
| Datas | A data solicitada pode ser atualizada |

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- Acesso de rede entre o JAM e o Skills Workflow.
- A confirmação de quais transições de workflow devem ter a ação **SendToExternal**.
- Um acordo sobre os códigos de status usados nos dois lados, para que uma mudança de status em um sistema corresponda à etapa certa no outro.

O Skills Workflow emite as credenciais da API.

---

### Bom Saber {#good-to-know}

- Clientes e produtos não podem ser editados no JAM enquanto a integração está ativada; esses módulos são desativados por projeto.
- Projetos e jobs são criados no Skills Workflow. O JAM altera o status e o conteúdo deles; não os cria.
- Como a exportação de jobs é conduzida pelas transições de workflow, adicionar uma nova etapa ao workflow não faz com que ela exporte automaticamente; a ação precisa ser configurada nessa transição.

---

Para as chamadas de API, os payloads e os mapeamentos de campos, consulte a **[Referência Técnica](./reference)**.
