---
id: media360
title: 'Media360'
description: "O Media360 é o back office de meios e financeiro da agência."
sidebar_label: Media360
---

### Descrição {#description}

O Media360 é o back office de meios e financeiro da agência. Esta integração é a mais ampla das integrações financeiras: mantém a base de clientes e fornecedores alinhada nos dois sistemas e envia para o Media360 todo o ciclo comercial e de faturação produzido no Skills Workflow (projetos, contratos, faturas, notas de crédito, faturas de fornecedor e notas de fornecedor), para que a área financeira nunca tenha de voltar a introduzir um documento que já foi aprovado pelas equipas operacionais.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A integração liga-se diretamente à base de dados do Media360. Não há troca de ficheiros nem nenhuma aplicação adicional a instalar do lado da agência; a ligação é configurada uma única vez, na implementação, pelo Skills Workflow.

A integração corre de forma agendada, empresa a empresa. Cada empresa configurada no tenant tem a sua própria identificação no Media360 e o seu próprio mapeamento de tipos de documento.

Cada documento exportado mantém o seu identificador do Media360 no Skills Workflow. É esse identificador que permite à integração distinguir um documento já exportado de um novo e enviar atualizações dos documentos que mudaram depois de terem sido exportados pela primeira vez.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

São recebidos do Media360 os seguintes dados mestre:

**Clientes**: criados e atualizados no Skills Workflow como Billing Clients e Commercial Clients, com as ligações a empresas, a identificação, a morada, a cidade e o país existentes no Media360. Os clientes que o Media360 desativa são movidos para a fase configurada em **Commercial Client Cancel Stage**.

**Fornecedores**: criados e atualizados no Skills Workflow como Suppliers.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

São enviados para o Media360:

| Documento | O que é enviado |
| --- | --- |
| Services | O catálogo de serviços mantido no Skills Workflow |
| Projects | Os projetos abertos no Skills Workflow, com o código construído a partir do **Code** e da **Code Letter** da empresa |
| Contracts | Os contratos associados a esses projetos |
| Bills | As faturas do tipo configurado em **Bill Document Type**, com os seus itens |
| Client Credit Notes | As notas de crédito do tipo configurado em **Client Credit Note Document Type**, com os seus itens |
| Supplier Invoices | As faturas de fornecedor do tipo configurado em **Supplier Invoice Document Type**, com os seus itens |
| Supplier Notes | As notas de fornecedor do tipo configurado em **Supplier Note Document Type**, com os seus itens |

Depois da primeira passagem de exportação, a integração faz uma segunda passagem pelas faturas, notas de crédito a clientes, faturas de fornecedor e notas de fornecedor para enviar as **alterações** feitas a documentos que já tinham sido exportados. Isto significa que um documento corrigido no Skills Workflow depois de enviado não tem de ser corrigido manualmente também no Media360.

O estado de workflow dos documentos exportados é igualmente mantido alinhado, pelo que o estado financeiro visível no Skills Workflow reflete o que aconteceu ao documento a jusante.

---

### Definições Controladas pela Agência {#settings-the-agency-controls}

A integração é configurada por empresa, na área de definições de integração do Skills Workflow:

| Definição | O que faz |
| --- | --- |
| Id | Identificador desta empresa no Media360 |
| Code | Código da empresa utilizado na construção dos códigos de documento |
| Code Letter | Letra utilizada em conjunto com o código |
| Commercial Client Cancel Stage | Fase aplicada aos clientes comerciais que o Media360 desativa |
| Bill Document Type | Que tipo de documento do Skills Workflow é exportado como fatura |
| Client Credit Note Document Type | Que tipo de documento é exportado como nota de crédito a cliente |
| Supplier Invoice Document Type | Que tipo de documento é exportado como fatura de fornecedor |
| Supplier Note Document Type | Que tipo de documento é exportado como nota de fornecedor |
| Administrator Mail | Endereço que recebe as notificações de erro desta empresa |
| Log Level Type | Quanto detalhe é escrito no registo da integração |

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- Acesso à base de dados do Media360, com um utilizador dedicado ao Skills Workflow.
- O identificador, o código e a letra de código do Media360 para cada empresa.
- Confirmação de que tipos de documento do Skills Workflow correspondem a faturas, notas de crédito a clientes, faturas de fornecedor e notas de fornecedor.
- Um endereço de e-mail de administrador para receber as notificações da integração.

---

### Monitorização e Tratamento de Erros {#monitoring-and-error-handling}

Cada execução escreve no registo da integração dentro do Skills Workflow, com o nível de detalhe escolhido em **Log Level Type**. O registo é limpo no início de cada execução e regista tanto os documentos processados como os que falharam.

É enviado um e-mail de resumo para o endereço configurado em **Administrator Mail**. Um documento que falha não interrompe a execução; a integração continua com os restantes documentos e comunica tudo no fim.

---

### Bom Saber {#good-to-know}

- Os documentos são associados pelo seu identificador do Media360. Este é guardado no documento do Skills Workflow e não deve ser editado manualmente.
- Só são exportados os documentos dos tipos configurados. Se for introduzido um novo tipo de documento, o mapeamento tem de ser atualizado para que este seja recolhido.
- Os dados mestre circulam apenas do Media360 para o Skills Workflow; os documentos circulam apenas do Skills Workflow para o Media360.
