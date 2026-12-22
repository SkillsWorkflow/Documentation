---
id: adnet
title: 'AdnNet'
description: "O AdnNet é o back office administrativo e financeiro da agência."
sidebar_label: AdnNet
---

### Descrição {#description}

O AdnNet é o back office administrativo e financeiro da agência. A integração mantém os dois sistemas alinhados, para que as equipas comerciais trabalhem no Skills Workflow e as equipas financeiras continuem a trabalhar no AdnNet, sem ninguém ter de voltar a escrever o mesmo cliente, fornecedor, job ou fatura.

Na prática, a integração trata de duas tarefas:

- **Trazer os dados mestre**: os clientes e fornecedores que já existem no AdnNet são criados e mantidos atualizados no Skills Workflow.
- **Enviar a operação**: os jobs, as faturas e as faturas de fornecedor aprovados no Skills Workflow são enviados para o AdnNet, para que o financeiro possa faturar e pagar a partir deles.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita através da API web do AdnNet. O Skills Workflow autentica-se com um login e uma chave de API configurados pela agência e depois chama o AdnNet diretamente. Não são necessários ficheiros, servidores FTP nem nenhuma aplicação instalada localmente.

A integração corre de forma agendada, empresa a empresa. Cada empresa configurada no tenant da agência é processada de forma independente, com as suas próprias credenciais do AdnNet e as suas próprias definições.

Na primeira execução de uma empresa, a integração recolhe do AdnNet o último mês de dados de clientes e fornecedores. A partir daí, só apanha o que mudou desde a execução bem-sucedida anterior.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

São recebidos do AdnNet os seguintes registos:

**Clientes**

Os clientes registados no AdnNet são criados e atualizados no Skills Workflow como:

- Billing Clients
- Commercial Clients, apenas quando a definição **Create Commercial Client** está ativada
- A ligação entre um Commercial Client e a empresa a que pertence

Os registos de cliente incluem a denominação social e o nome comercial, a identificação fiscal, as moradas (a morada principal e a morada de faturação), a cidade, o estado, o código postal, o país, o e-mail e o estado ativo/inativo registado no AdnNet. As cidades e os países são associados aos que já estão registados no Skills Workflow.

**Fornecedores**

Os fornecedores registados no AdnNet são criados e atualizados no Skills Workflow como Suppliers, com a mesma informação de identificação e morada.

Os registos já importados mantêm o seu identificador do AdnNet, pelo que as execuções seguintes atualizam o registo existente em vez de criarem um duplicado.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

São enviados para o AdnNet os seguintes documentos:

**Projetos → Jobs**

Os projetos criados no Skills Workflow são abertos como jobs no AdnNet. O número do job devolvido pelo AdnNet é escrito de volta no projeto no Skills Workflow, pelo que os dois sistemas partilham a mesma referência.

**Bills → Ordens de faturação**

As faturas emitidas no Skills Workflow são enviadas para o AdnNet como ordens de faturação, associadas ao job criado no passo anterior. Só são exportadas as faturas do tipo de documento configurado em **Bill Document Type**.

**Supplier Invoices → Checkings**

As faturas de fornecedor registadas no Skills Workflow são enviadas para o AdnNet. Só são exportadas as faturas de fornecedor do tipo de documento configurado em **Supplier Invoice Document Type**.

Cada documento exportado com sucesso é marcado como sincronizado, pelo que não volta a ser enviado na execução seguinte.

---

### Definições Controladas pela Agência {#settings-the-agency-controls}

A integração é configurada por empresa, na área de definições de integração do Skills Workflow:

| Definição | O que faz |
| --- | --- |
| Url | Endereço da API do AdnNet da agência |
| Login | Utilizador com que a integração se autentica no AdnNet |
| Api Key | Chave usada em conjunto com o login |
| Create Commercial Client | Se os clientes importados do AdnNet devem também ser criados como Commercial Clients |
| Bill Document Type | Que tipo de documento do Skills Workflow é tratado como fatura para exportação |
| Supplier Invoice Document Type | Que tipo de documento do Skills Workflow é tratado como fatura de fornecedor para exportação |
| Administrator Mail | Endereço que recebe as notificações de erro desta empresa |
| Log Level Type | Quanto detalhe é escrito no log de integração |

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- Um endereço da API do AdnNet acessível, mais um login e uma chave de API dedicados para o Skills Workflow.
- Confirmação de que tipos de documento do Skills Workflow correspondem a faturas e a faturas de fornecedor.
- Um endereço de e-mail de administrador para receber as notificações da integração.

---

### Monitorização e Tratamento de Erros {#monitoring-and-error-handling}

Cada execução escreve no log de integração dentro do Skills Workflow, com o nível de detalhe escolhido em **Log Level Type**. O log é limpo no início de cada execução, pelo que reflete sempre a execução mais recente.

Se algo falhar (um registo que não foi possível criar, um documento rejeitado pelo AdnNet ou um problema de conectividade), é enviado um e-mail de resumo para o endereço configurado em **Administrator Mail**. Uma falha num registo não interrompe o resto da execução: a integração continua e reporta no fim tudo o que correu mal.

---

### Bom Saber {#good-to-know}

- Os registos são associados pelo seu identificador do AdnNet, que é guardado no registo do Skills Workflow. Alterar manualmente esse identificador provoca duplicados.
- Os documentos só são exportados uma vez. Se um documento tiver de ser reenviado, a marca de sincronização tem de ser limpa primeiro.
- Cada empresa corre com as suas próprias credenciais e as suas próprias definições, pelo que empresas diferentes no mesmo tenant podem apontar para ambientes AdnNet diferentes.
