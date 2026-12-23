---
id: media360
title: 'Media360'
description: "O Media360 é o back office de mídia e financeiro da agência."
sidebar_label: Media360
---

### Descrição {#description}

O Media360 é o back office de mídia e financeiro da agência. Esta integração é a mais ampla das integrações financeiras: ela mantém a base de clientes e fornecedores alinhada nos dois sistemas e envia ao Media360 todo o ciclo comercial e de faturamento produzido no Skills Workflow (projetos, contratos, faturas, notas de crédito, faturas de fornecedor e notas de fornecedor), de modo que o financeiro nunca precisa digitar de novo um documento que já foi aprovado pelas equipes operacionais.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A integração se conecta diretamente ao banco de dados do Media360. Não há troca de arquivos nem aplicativo adicional a instalar do lado da agência; a conexão é configurada uma única vez, na implantação, pelo Skills Workflow.

A integração roda de forma agendada, empresa por empresa. Cada empresa configurada no tenant tem a sua própria identificação no Media360 e o seu próprio mapeamento de tipos de documento.

Todo documento exportado mantém o seu identificador do Media360 no Skills Workflow. Esse identificador é o que permite à integração distinguir um documento já exportado de um novo e enviar atualizações dos documentos que mudaram depois de terem sido exportados pela primeira vez.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

Os seguintes dados mestres são recebidos do Media360:

**Clientes**: criados e atualizados no Skills Workflow como Billing Clients e Commercial Clients, com os vínculos de empresa, a identificação, o endereço, a cidade e o país mantidos no Media360. Os clientes que o Media360 desativa são movidos para a etapa configurada em **Commercial Client Cancel Stage**.

**Fornecedores**: criados e atualizados no Skills Workflow como Suppliers.

---

### Troca de Dados (Do Skills Workflow) {#data-exchange-from-skills-workflow}

Os seguintes itens são enviados ao Media360:

| Documento | O que é enviado |
| --- | --- |
| Services | O catálogo de serviços mantido no Skills Workflow |
| Projects | Os projetos abertos no Skills Workflow, com o código formado a partir do **Code** e do **Code Letter** da empresa |
| Contracts | Os contratos associados a esses projetos |
| Bills | As faturas do tipo configurado em **Bill Document Type**, com os seus itens |
| Client Credit Notes | As notas de crédito do tipo configurado em **Client Credit Note Document Type**, com os seus itens |
| Supplier Invoices | As faturas de fornecedor do tipo configurado em **Supplier Invoice Document Type**, com os seus itens |
| Supplier Notes | As notas de fornecedor do tipo configurado em **Supplier Note Document Type**, com os seus itens |

Depois da primeira passagem de exportação, a integração executa uma segunda passagem sobre faturas, notas de crédito de cliente, faturas de fornecedor e notas de fornecedor para enviar as **alterações** feitas em documentos que já tinham sido exportados. Isso significa que um documento corrigido no Skills Workflow depois de enviado não precisa ser corrigido manualmente também no Media360.

O estado de workflow dos documentos exportados também é mantido alinhado, de modo que o status financeiro visível no Skills Workflow reflete o que aconteceu com o documento a jusante.

---

### Configurações que a Agência Controla {#settings-the-agency-controls}

A integração é configurada por empresa, na área de configurações de integração do Skills Workflow:

| Configuração | O que faz |
| --- | --- |
| Id | Identificador desta empresa no Media360 |
| Code | Código da empresa usado na formação dos códigos de documento |
| Code Letter | Letra usada junto com o código |
| Commercial Client Cancel Stage | Etapa aplicada aos clientes comerciais que o Media360 desativa |
| Bill Document Type | Qual tipo de documento do Skills Workflow é exportado como fatura |
| Client Credit Note Document Type | Qual tipo de documento é exportado como nota de crédito de cliente |
| Supplier Invoice Document Type | Qual tipo de documento é exportado como fatura de fornecedor |
| Supplier Note Document Type | Qual tipo de documento é exportado como nota de fornecedor |
| Administrator Mail | Endereço que recebe as notificações de erro desta empresa |
| Log Level Type | Quanto detalhe é gravado no log da integração |

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- Acesso ao banco de dados do Media360, com um usuário dedicado para o Skills Workflow.
- O identificador, o código e a letra do código do Media360 para cada empresa.
- A confirmação de quais tipos de documento do Skills Workflow correspondem a faturas, notas de crédito de cliente, faturas de fornecedor e notas de fornecedor.
- Um endereço de e-mail de administrador para receber as notificações da integração.

---

### Monitoramento e Tratamento de Erros {#monitoring-and-error-handling}

Cada execução grava no log da integração dentro do Skills Workflow, no nível de detalhe escolhido em **Log Level Type**. O log é limpo no início de cada execução e registra tanto os documentos processados quanto os que falharam.

Um e-mail de resumo é enviado para o endereço configurado em **Administrator Mail**. Um documento que falha não interrompe a execução; a integração continua com os demais documentos e informa tudo no final.

---

### Bom Saber {#good-to-know}

- Os documentos são associados pelo seu identificador do Media360. Ele é armazenado no documento do Skills Workflow e não deve ser editado manualmente.
- Apenas os documentos dos tipos configurados são exportados. Se um novo tipo de documento for introduzido, o mapeamento precisa ser atualizado para que ele seja coletado.
- Os dados mestres fluem apenas do Media360 para o Skills Workflow; os documentos fluem apenas do Skills Workflow para o Media360.
