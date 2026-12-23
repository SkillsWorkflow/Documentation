---
id: mms
title: 'MMS'
description: "O MMS guarda os dados mestre da agência: a lista oficial de clientes, produtos, fornecedores, serviços e pessoas."
sidebar_label: MMS
---

### Descrição {#description}

O MMS guarda os dados mestre da agência: a lista oficial de clientes, produtos, fornecedores, serviços e pessoas. Esta integração trata de carregar esses dados mestre no Skills Workflow e de os manter alinhados, para que as equipas planeiem e registem sempre o trabalho com base no mesmo catálogo de clientes, produtos e serviços que o resto do grupo utiliza.

É uma integração unidirecional: o MMS é a fonte de verdade, e o Skills Workflow segue-o.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

O MMS publica um ficheiro de dados mestre num servidor FTP. O Skills Workflow liga-se a esse servidor de forma agendada e procura ficheiros cujo nome contenha `_SKILLS`, em formato JSON.

Os ficheiros são processados por ordem, do mais antigo para o mais recente. Cada ficheiro que já foi importado fica registado, pelo que um ficheiro nunca é processado duas vezes, mesmo que continue no servidor. Depois de um ficheiro ser tratado, é movido para fora da pasta de trabalho.

Os dados da ligação FTP são obtidos da empresa por defeito configurada para a integração; o conteúdo do ficheiro é depois distribuído por todas as empresas do tenant.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

Um ficheiro de dados mestre pode conter os seguintes blocos:

| Bloco | O que contém |
| --- | --- |
| Companies | A lista de empresas referenciadas pelo resto do ficheiro |
| Clients | O catálogo de clientes |
| Client Companies | Que clientes pertencem a que empresa |
| Products | O catálogo de produtos, com o cliente a que cada produto pertence |
| Suppliers | O catálogo de fornecedores |
| Supplier Companies | Que fornecedores estão disponíveis para que empresa |
| Services | O catálogo de serviços |
| Supplier Services | Que serviços cada fornecedor presta |
| Users | O catálogo de pessoas |
| User Client Companies | Que utilizadores estão atribuídos a que cliente |

A partir destes blocos, o Skills Workflow cria e mantém:

- **Billing Clients** e **Commercial Clients**, juntamente com as empresas a que estão ligados
- **Billing Products** e **Commercial Products**, juntamente com as empresas a que estão ligados
- **Suppliers**
- **Services**, e os fornecedores que os prestam
- **Employees e Users**, com os seus perfis
- **Commercial Client Users**: a atribuição de pessoas a clientes

Os registos trazem no ficheiro uma data de inativação. Quando essa data está preenchida, o registo correspondente é desativado no Skills Workflow em vez de ser eliminado, pelo que o histórico e o reporting são preservados. Os clientes comerciais desativados são movidos para a fase configurada em **Commercial Client Cancel Stage**.

Os novos utilizadores são criados com o departamento, a tipologia e o perfil configurados como valores por defeito para a empresa, e com um nome de utilizador SSO construído com o sufixo configurado em **SsoUserName Ends With**.

---

### Definições Controladas pela Agência {#settings-the-agency-controls}

A integração é configurada por empresa, na área de definições de integração do Skills Workflow:

| Definição | O que faz |
| --- | --- |
| Ftp Host Ip / Ftp Host Port | Endereço do servidor FTP |
| Ftp Username / Ftp Password | Credenciais com que a integração se liga |
| Ftp Directory | Pasta que é vigiada à procura de novos ficheiros |
| Commercial Client Cancel Stage | Fase aplicada aos clientes comerciais que o MMS desativa |
| Default User Department | Departamento atribuído aos utilizadores criados pela integração |
| Default User Typology | Tipologia atribuída aos utilizadores criados pela integração |
| Default User Profile | Roles atribuídas aos utilizadores criados pela integração |
| SsoUserName Ends With | Sufixo de domínio utilizado para construir o nome de utilizador SSO |
| Administrator Mail | Endereço que recebe as notificações de erro desta empresa |
| Log Level Type | Quanto detalhe é escrito no registo da integração |

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- Um servidor FTP, a pasta a vigiar e as respetivas credenciais.
- As exportações de dados mestre do MMS entregues nessa pasta, com `_SKILLS` no nome do ficheiro e em formato JSON.
- O departamento, a tipologia e o perfil por defeito a aplicar aos utilizadores importados, e o sufixo de domínio SSO.
- Um endereço de e-mail de administrador para receber as notificações da integração.

---

### Monitorização e Tratamento de Erros {#monitoring-and-error-handling}

Cada execução escreve no registo da integração dentro do Skills Workflow, com o nível de detalhe escolhido em **Log Level Type**. O registo é limpo no início de cada execução.

As falhas são comunicadas tanto ao nível do ficheiro como ao nível do registo, e é enviado um e-mail de resumo para o endereço configurado em **Administrator Mail**. Um registo que falha não interrompe o ficheiro: os restantes registos são processados na mesma e tudo o que falhou é comunicado no fim.

---

### Bom Saber {#good-to-know}

- O MMS é a fonte de verdade dos catálogos que abrange. As alterações feitas manualmente no Skills Workflow a clientes, produtos, fornecedores ou serviços serão substituídas pelo ficheiro seguinte.
- Os ficheiros são importados uma vez e só uma vez. Para recarregar um ficheiro, este tem de ser entregue com um novo nome.
- Nada é eliminado. Os registos removidos do MMS são desativados no Skills Workflow.
