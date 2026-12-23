---
id: hr-link
title: 'HR-Link'
description: "Integração HR-Link: os colaboradores do sistema de RH são criados e mantidos atualizados no Skills Workflow. O HR-Link é a fonte de verdade."
sidebar_label: HR-Link
---

### Descrição {#description}

O HR-Link é o sistema de registo dos RH. Esta integração trata do lado das pessoas da plataforma: cada colaborador que existe nos RH existe também no Skills Workflow, na empresa, no departamento e na tipologia certos, a reportar ao responsável certo, sem que os RH ou o IT tenham de manter uma segunda lista.

É unidirecional. O HR-Link é a fonte de verdade, e o Skills Workflow segue-o.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A integração chama diretamente os web services do HR-Link. O Skills Workflow autentica-se primeiro no serviço de tokens do HR-Link, com uma chave e um segredo fornecidos pela agência, e depois lê dois feeds separados com o token que recebe:

| Feed | O que transporta |
| --- | --- |
| Dados pessoais | Quem a pessoa é: nomes, contactos, moradas |
| Dados de função | O que a pessoa faz: empresa, unidade de negócio, departamento, código de função, classe de colaborador, localização e supervisor |

Os dois feeds são combinados numa vista única de cada colaborador antes de qualquer coisa ser escrita no Skills Workflow. A integração corre de forma agendada, empresa a empresa, e recolhe o que mudou desde a execução bem-sucedida anterior.

Não são necessários ficheiros, servidor FTP nem nenhuma aplicação instalada localmente.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

**O que é criado e mantido**

- **Users e Employees**: os novos colaboradores são criados automaticamente; as pessoas existentes são atualizadas.
- **Typologies e Typology Groups**: criados quando ainda não existem, para que a agência não tenha de construir previamente a estrutura.
- **Departments**: associados pelo seu identificador externo aos departamentos já registados no Skills Workflow.
- **Responsible (responsável)**: definido a partir do supervisor no feed de dados de função, para que a cadeia de aprovação reflita a hierarquia dos RH.

**Campos de colaborador preenchidos**

Name, UserName, Company, Company Code, Department, Typology, E-mail, Phone, Hire Date, IsActive e SSO Username.

**Tratamento do estado**

O estado ativo que vem do HR-Link é escrito no campo **User Active Status**, para que se possa distinguir alguém de licença de alguém ativo. Os colaboradores que cessaram funções são inativados automaticamente; nada é eliminado, pelo que o histórico e o reporting são preservados.

Depois da criação, os campos que continuam a ser atualizados a partir do HR-Link são **IsActive** e **Termination Date**. Tudo o resto pode ser ajustado no Skills Workflow sem que a execução seguinte o substitua.

**Substituir a estrutura dos RH**

Se **Department External Id** e **Typology External Id** estiverem preenchidos, todos os colaboradores importados recebem esse departamento e essa tipologia, independentemente do que o HR-Link enviar. Esta é a definição a utilizar quando a agência não quer a estrutura completa dos RH reproduzida no Skills Workflow.

---

### Definições Controladas pela Agência {#settings-the-agency-controls}

A integração é configurada por empresa, na área de definições de integração do Skills Workflow:

| Definição | O que faz |
| --- | --- |
| Token Url | Serviço do HR-Link que emite o token de acesso |
| Api Key / Api Secret | Credenciais utilizadas para obter esse token |
| Personal Data Url | Feed que fornece os dados pessoais |
| Job With Compensation Url | Feed que fornece os dados de função |
| Code | Código da empresa no HR-Link |
| Department External Id | Força um único departamento em todos os colaboradores importados |
| Typology External Id | Força uma única tipologia em todos os colaboradores importados |
| User Active Status | Mapeia os valores de estado do HR-Link para o estado ativo do Skills Workflow |
| Administrator Mail | Endereço que recebe as notificações de erro desta empresa |
| Log Level Type | Quanto detalhe é escrito no registo da integração |
| Log Retention Days | Durante quanto tempo o registo da integração é mantido |

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- Os endereços dos serviços de token, de dados pessoais e de dados de função do HR-Link.
- Uma chave de API e um segredo dedicados ao Skills Workflow.
- O código da empresa no HR-Link e os valores de estado que devem contar como ativos.
- Um endereço de e-mail de administrador para receber as notificações da integração.

---

### Monitorização e Tratamento de Erros {#monitoring-and-error-handling}

Cada execução escreve no registo da integração dentro do Skills Workflow, com o nível de detalhe escolhido em **Log Level Type**, e o registo é mantido durante o número de dias definido em **Log Retention Days**.

É enviado um e-mail de resumo para o endereço configurado em **Administrator Mail**. Uma falha num colaborador não interrompe a execução; os restantes colaboradores são processados na mesma e tudo o que falhou é comunicado no fim.

---

### Bom Saber {#good-to-know}

- Os colaboradores são associados pelo seu identificador do HR-Link. É esse identificador que liga o registo dos RH ao utilizador do Skills Workflow e não deve ser editado manualmente.
- Como o HR-Link é a fonte de verdade, uma pessoa removida do feed dos RH será inativada no Skills Workflow na execução seguinte.
- Os departamentos são associados, não criados. Um departamento que exista no HR-Link mas não no Skills Workflow tem de ser criado primeiro, ou então devem ser utilizadas as definições de substituição.
