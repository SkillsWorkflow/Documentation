---
id: adnet
title: 'AdnNet'
description: "O AdnNet é o back office administrativo e financeiro da agência."
sidebar_label: AdnNet
---

### Descrição {#description}

O AdnNet é o back office administrativo e financeiro da agência. A integração mantém os dois sistemas alinhados para que as equipes comerciais trabalhem no Skills Workflow e as equipes financeiras continuem trabalhando no AdnNet, sem que ninguém precise digitar duas vezes o mesmo cliente, fornecedor, job ou fatura.

Na prática, a integração cuida de duas tarefas:

- **Trazer os dados mestres**: os clientes e fornecedores que já existem no AdnNet são criados e mantidos atualizados no Skills Workflow.
- **Enviar a operação**: os jobs, as faturas e as faturas de fornecedor aprovados no Skills Workflow são enviados ao AdnNet para que o financeiro possa faturar e pagar a partir deles.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A troca é feita pela API web do AdnNet. O Skills Workflow se autentica com um login e uma chave de API configurados pela agência e depois chama o AdnNet diretamente. Não são necessários arquivos, servidores FTP nem nenhum aplicativo instalado localmente.

A integração é executada de forma agendada, empresa por empresa. Cada empresa configurada no tenant da agência é processada de forma independente, com as suas próprias credenciais do AdnNet e as suas próprias configurações.

Na primeira execução para uma empresa, a integração busca no AdnNet o último mês de dados de clientes e fornecedores. A partir de então, ela só captura o que mudou desde a execução bem-sucedida anterior.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

Os seguintes registros são recebidos do AdnNet:

**Clientes**

Os clientes cadastrados no AdnNet são criados e atualizados no Skills Workflow como:

- Billing Clients
- Commercial Clients, apenas quando a configuração **Create Commercial Client** está habilitada
- A ligação entre um Commercial Client e a empresa à qual ele pertence

Os registros de cliente incluem a razão social e o nome fantasia, a identificação fiscal, os endereços (tanto o endereço principal quanto o endereço de faturamento), a cidade, o estado, o código postal, o país, o e-mail e o status ativo/inativo mantido no AdnNet. As cidades e os países são associados aos já cadastrados no Skills Workflow.

**Fornecedores**

Os fornecedores cadastrados no AdnNet são criados e atualizados no Skills Workflow como Suppliers, com as mesmas informações de identificação e endereço.

Os registros já importados mantêm o seu identificador do AdnNet, de modo que as execuções seguintes atualizam o registro existente em vez de criar um duplicado.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

Os seguintes documentos são enviados ao AdnNet:

**Projects → Jobs**

Os projetos criados no Skills Workflow são abertos como jobs no AdnNet. O número do job retornado pelo AdnNet é gravado de volta no projeto no Skills Workflow, de modo que os dois sistemas compartilham a mesma referência.

**Bills → Pedidos de faturamento**

As faturas emitidas no Skills Workflow são enviadas ao AdnNet como pedidos de faturamento, no job criado no passo anterior. Apenas as faturas do tipo de documento configurado em **Bill Document Type** são exportadas.

**Supplier Invoices → Checkings**

As faturas de fornecedor registradas no Skills Workflow são enviadas ao AdnNet. Apenas as faturas de fornecedor do tipo de documento configurado em **Supplier Invoice Document Type** são exportadas.

Cada documento exportado com sucesso é marcado como sincronizado, de modo que não é enviado de novo na execução seguinte.

---

### Configurações que a Agência Controla {#settings-the-agency-controls}

A integração é configurada por empresa, na área de configurações de integração do Skills Workflow:

| Configuração | O que faz |
| --- | --- |
| Url | Endereço da API do AdnNet da agência |
| Login | Usuário com o qual a integração se autentica no AdnNet |
| Api Key | Chave usada junto com o login |
| Create Commercial Client | Se os clientes importados do AdnNet também devem ser criados como Commercial Clients |
| Bill Document Type | Qual tipo de documento do Skills Workflow é tratado como fatura para exportação |
| Supplier Invoice Document Type | Qual tipo de documento do Skills Workflow é tratado como fatura de fornecedor para exportação |
| Administrator Mail | Endereço que recebe as notificações de erro desta empresa |
| Log Level Type | Quanto detalhe é gravado no log da integração |

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- Um endereço acessível da API do AdnNet, mais um login e uma chave de API dedicados para o Skills Workflow.
- Confirmação de quais tipos de documento no Skills Workflow correspondem a faturas e a faturas de fornecedor.
- Um endereço de e-mail de administrador para receber as notificações da integração.

---

### Monitoramento e Tratamento de Erros {#monitoring-and-error-handling}

Toda execução grava no log da integração dentro do Skills Workflow, no nível de detalhe escolhido em **Log Level Type**. O log é limpo no início de cada execução, de modo que sempre reflete a execução mais recente.

Se algo falhar (um registro que não pôde ser criado, um documento que o AdnNet rejeitou ou um problema de conectividade), um e-mail de resumo é enviado ao endereço configurado em **Administrator Mail**. Uma falha em um registro não interrompe o restante da execução: a integração continua e reporta no fim tudo o que deu errado.

---

### Bom Saber {#good-to-know}

- Os registros são associados pelo seu identificador do AdnNet, que é armazenado no registro do Skills Workflow. Alterar esse identificador manualmente causará duplicados.
- Os documentos são exportados apenas uma vez. Se um documento precisar ser reenviado, a marca de sincronização precisa ser removida antes.
- Cada empresa é executada com as suas próprias credenciais e as suas próprias configurações, de modo que empresas diferentes no mesmo tenant podem apontar para ambientes diferentes do AdnNet.
