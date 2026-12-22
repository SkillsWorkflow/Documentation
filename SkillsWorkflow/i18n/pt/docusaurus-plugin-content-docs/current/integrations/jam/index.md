---
title: 'JAM'
description: "O JAM é o sistema de administração de jobs da agência."
sidebar_label: JAM
sidebar_position: 1
---

### Descrição {#description}

O JAM é o sistema de administração de jobs da agência. Esta integração faz do Skills Workflow o local onde a estrutura comercial é mantida e do JAM o local onde vive o lado administrativo do job, com os dois mantidos alinhados automaticamente.

A consequência mais clara para a agência: **a manutenção de clientes e produtos é desligada no JAM assim que a integração é ativada**. Existe exatamente um sítio para criar um cliente, e é o Skills Workflow. Isso elimina a origem mais comum de registos desalinhados entre os dois sistemas.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita através de **serviços REST**, utilizando a Integration API do Skills Workflow. Os pedidos são autenticados com credenciais emitidas pela equipa do Skills Workflow.

As chamadas podem, opcionalmente, ser feitas *em nome de* um utilizador específico, para que uma ação que chega do JAM seja atribuída à pessoa certa no Skills Workflow e respeite as suas permissões, em vez de tudo parecer vir de uma conta de integração genérica.

---

### O Que Sai Para o JAM {#what-goes-out-to-jam}

| Enviado para o JAM | Conhecido no JAM como | Notas |
| --- | --- | --- |
| Clientes | *Anunciante* | Criados e atualizados automaticamente a partir do Skills Workflow |
| Produtos | *Produto* | Criados com o seu cliente, nome e código |
| Projetos | *Campanha* | Enviados automaticamente na criação |
| Jobs | — | Enviados quando o job muda de estado no Skills Workflow |

**Como os jobs são desencadeados.** Os jobs não são enviados por temporizador. São exportados quando um job passa de um estado para outro no Skills Workflow e essa transição está configurada com a ação **SendToExternal**. Isto significa que a agência controla exatamente que mudanças de fase enviam um job para o JAM, configurando o workflow em vez de pedir uma alteração de código.

---

### O Que Entra no Skills Workflow {#what-comes-into-skills-workflow}

| Recebido do JAM | Notas |
| --- | --- |
| Alterações de estado do job | Uma alteração de estado no JAM move o job no Skills Workflow e pode publicar um comentário nele |
| Atribuições de equipa | Podem ser adicionadas pessoas à equipa do job ou removidas dela |
| Ficheiros | Carregados para o feed do job no Skills Workflow, para que a conversa e os assets fiquem juntos |
| Datas | A data pedida pode ser atualizada |

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- Acesso de rede entre o JAM e o Skills Workflow.
- Confirmação de que transições de workflow devem ter a ação **SendToExternal**.
- Acordo sobre os códigos de estado utilizados em ambos os lados, para que uma alteração de estado num sistema corresponda à fase certa no outro.

O Skills Workflow emite as credenciais da API.

---

### Bom Saber {#good-to-know}

- Os clientes e os produtos não podem ser editados no JAM enquanto a integração estiver ativada; esses módulos estão desativados por conceção.
- Os projetos e os jobs são criados no Skills Workflow. O JAM altera o seu estado e conteúdo; não os cria.
- Como a exportação de jobs é conduzida pelas transições de workflow, adicionar uma nova fase ao workflow não faz com que haja exportação automática a partir dela; a ação tem de ser configurada nessa transição.

---

Para as chamadas à API, os payloads e os mapeamentos de campos, consulte a **[Referência Técnica](./reference)**.
