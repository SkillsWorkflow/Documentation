---
id: mms
title: 'MMS'
description: "O MMS guarda os dados mestres da agência: a lista oficial de clientes, produtos, fornecedores, serviços e pessoas."
sidebar_label: MMS
---

### Descrição {#description}

O MMS guarda os dados mestres da agência: a lista oficial de clientes, produtos, fornecedores, serviços e pessoas. Esta integração cuida de carregar esses dados mestres no Skills Workflow e de mantê-los alinhados, de modo que as equipes sempre planejam e registram o trabalho no mesmo catálogo de clientes, produtos e serviços que o restante do grupo utiliza.

É uma integração de mão única: o MMS é a fonte de verdade, e o Skills Workflow o acompanha.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

O MMS publica um arquivo de dados mestres em um servidor FTP. O Skills Workflow se conecta a esse servidor de forma agendada e procura arquivos cujo nome contenha `_SKILLS`, em formato JSON.

Os arquivos são processados em ordem, do mais antigo para o mais novo. Todo arquivo já importado é registrado, de modo que um arquivo nunca é processado duas vezes, mesmo que ainda esteja no servidor. Depois de tratado, um arquivo é movido para fora da pasta de trabalho.

Os dados da conexão FTP são obtidos da empresa padrão configurada para a integração; o conteúdo do arquivo é então distribuído por todas as empresas do tenant.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

Um arquivo de dados mestres pode conter os seguintes blocos:

| Bloco | O que contém |
| --- | --- |
| Companies | A lista de empresas referenciadas pelo restante do arquivo |
| Clients | O catálogo de clientes |
| Client Companies | Quais clientes pertencem a qual empresa |
| Products | O catálogo de produtos, com o cliente a que cada produto pertence |
| Suppliers | O catálogo de fornecedores |
| Supplier Companies | Quais fornecedores estão disponíveis para qual empresa |
| Services | O catálogo de serviços |
| Supplier Services | Quais serviços cada fornecedor presta |
| Users | O catálogo de pessoas |
| User Client Companies | Quais usuários estão atribuídos a qual cliente |

A partir desses blocos, o Skills Workflow cria e mantém:

- **Billing Clients** e **Commercial Clients**, junto com as empresas a que estão vinculados
- **Billing Products** e **Commercial Products**, junto com as empresas a que estão vinculados
- **Suppliers**
- **Services**, e os fornecedores que os prestam
- **Employees e Users**, com os seus perfis
- **Commercial Client Users**: a atribuição de pessoas a clientes

Os registros trazem uma data de inativação no arquivo. Quando essa data está preenchida, o registro correspondente é desativado no Skills Workflow em vez de excluído, de modo que o histórico e os relatórios são preservados. Os clientes comerciais desativados são movidos para a etapa configurada em **Commercial Client Cancel Stage**.

Os novos usuários são criados com o departamento, a tipologia e o perfil configurados como padrão para a empresa, e com um nome de usuário de SSO formado com o sufixo configurado em **SsoUserName Ends With**.

---

### Configurações que a Agência Controla {#settings-the-agency-controls}

A integração é configurada por empresa, na área de configurações de integração do Skills Workflow:

| Configuração | O que faz |
| --- | --- |
| Ftp Host Ip / Ftp Host Port | Endereço do servidor FTP |
| Ftp Username / Ftp Password | Credenciais com as quais a integração se conecta |
| Ftp Directory | Pasta monitorada em busca de novos arquivos |
| Commercial Client Cancel Stage | Etapa aplicada aos clientes comerciais que o MMS desativa |
| Default User Department | Departamento dado aos usuários criados pela integração |
| Default User Typology | Tipologia dada aos usuários criados pela integração |
| Default User Profile | Papéis dados aos usuários criados pela integração |
| SsoUserName Ends With | Sufixo de domínio usado para formar o nome de usuário de SSO |
| Administrator Mail | Endereço que recebe as notificações de erro desta empresa |
| Log Level Type | Quanto detalhe é gravado no log da integração |

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- Um servidor FTP, a pasta a monitorar e as credenciais dele.
- As exportações de dados mestres do MMS entregues nessa pasta, com `_SKILLS` no nome do arquivo e em formato JSON.
- O departamento, a tipologia e o perfil padrão a aplicar aos usuários importados, e o sufixo de domínio do SSO.
- Um endereço de e-mail de administrador para receber as notificações da integração.

---

### Monitoramento e Tratamento de Erros {#monitoring-and-error-handling}

Cada execução grava no log da integração dentro do Skills Workflow, no nível de detalhe escolhido em **Log Level Type**. O log é limpo no início de cada execução.

As falhas são informadas tanto no nível do arquivo quanto no nível do registro, e um e-mail de resumo é enviado para o endereço configurado em **Administrator Mail**. Um registro que falha não interrompe o arquivo: os demais registros continuam sendo processados e tudo o que falhou é informado no final.

---

### Bom Saber {#good-to-know}

- O MMS é a fonte de verdade dos catálogos que cobre. As alterações feitas manualmente no Skills Workflow em clientes, produtos, fornecedores ou serviços serão sobrescritas pelo próximo arquivo.
- Os arquivos são importados uma única vez. Para recarregar um arquivo, ele precisa ser entregue com um novo nome.
- Nada é excluído. Os registros removidos do MMS são desativados no Skills Workflow.
