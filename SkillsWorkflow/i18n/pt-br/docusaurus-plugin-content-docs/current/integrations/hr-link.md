---
id: hr-link
title: 'HR-Link'
description: "Integração HR-Link: os funcionários do sistema de RH são criados e mantidos atualizados no Skills Workflow. O HR-Link é a fonte de verdade."
sidebar_label: HR-Link
---

### Descrição {#description}

O HR-Link é o sistema de registro de RH. Esta integração cuida do lado das pessoas na plataforma: todo funcionário que existe no RH também existe no Skills Workflow, na empresa, no departamento e na tipologia certos, reportando ao gestor certo, sem que o RH ou a TI precisem manter uma segunda lista.

Ela é de mão única. O HR-Link é a fonte de verdade, e o Skills Workflow o acompanha.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A integração chama diretamente os web services do HR-Link. O Skills Workflow se autentica primeiro no serviço de token do HR-Link usando uma chave e um segredo fornecidos pela agência e, em seguida, lê dois feeds separados com o token que recebe de volta:

| Feed | O que transporta |
| --- | --- |
| Dados pessoais | Quem a pessoa é: nomes, dados de contato, endereços |
| Dados de cargo | O que a pessoa faz: empresa, unidade de negócio, departamento, código do cargo, classe do funcionário, localização e supervisor |

Os dois feeds são combinados em uma visão única de cada funcionário antes que qualquer coisa seja gravada no Skills Workflow. A integração roda de forma agendada, empresa por empresa, e coleta o que mudou desde a execução bem-sucedida anterior.

Não são necessários arquivos, servidor FTP nem aplicativo instalado localmente.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

**O que é criado e mantido**

- **Users e Employees**: os novos funcionários são criados automaticamente; as pessoas existentes são atualizadas.
- **Typologies e Typology Groups**: criados quando ainda não existem, de modo que a agência não precisa montar a estrutura previamente.
- **Departments**: associados pelo identificador externo aos departamentos já cadastrados no Skills Workflow.
- **Responsible (gestor)**: definido a partir do supervisor no feed de dados de cargo, de modo que a cadeia de aprovação reflete a hierarquia do RH.

**Campos do funcionário preenchidos**

Name, UserName, Company, Company Code, Department, Typology, E-mail, Phone, Hire Date, IsActive e SSO Username.

**Tratamento do status**

O status de atividade vindo do HR-Link é gravado no campo **User Active Status**, de modo que é possível distinguir alguém de licença de alguém ativo. Os funcionários desligados são inativados automaticamente; nada é excluído, então o histórico e os relatórios são preservados.

Depois da criação, os campos que continuam a ser atualizados a partir do HR-Link são **IsActive** e **Termination Date**. Todo o resto pode ser ajustado no Skills Workflow sem que a execução seguinte o sobrescreva.

**Sobrepor a estrutura do RH**

Se **Department External Id** e **Typology External Id** estiverem preenchidos, todo funcionário importado recebe esse departamento e essa tipologia, independentemente do que o HR-Link enviar. Esta é a configuração a usar quando a agência não quer a estrutura completa do RH reproduzida no Skills Workflow.

---

### Configurações que a Agência Controla {#settings-the-agency-controls}

A integração é configurada por empresa, na área de configurações de integração do Skills Workflow:

| Configuração | O que faz |
| --- | --- |
| Token Url | Serviço do HR-Link que emite o token de acesso |
| Api Key / Api Secret | Credenciais usadas para obter esse token |
| Personal Data Url | Feed que fornece os dados pessoais |
| Job With Compensation Url | Feed que fornece os dados de cargo |
| Code | Código da empresa no HR-Link |
| Department External Id | Força um único departamento para todos os funcionários importados |
| Typology External Id | Força uma única tipologia para todos os funcionários importados |
| User Active Status | Mapeia os valores de status do HR-Link para o status de atividade do Skills Workflow |
| Administrator Mail | Endereço que recebe as notificações de erro desta empresa |
| Log Level Type | Quanto detalhe é gravado no log da integração |
| Log Retention Days | Por quanto tempo o log da integração é mantido |

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- Os endereços dos serviços de token, de dados pessoais e de dados de cargo do HR-Link.
- Uma chave de API e um segredo dedicados para o Skills Workflow.
- O código da empresa no HR-Link e os valores de status que devem contar como ativo.
- Um endereço de e-mail de administrador para receber as notificações da integração.

---

### Monitoramento e Tratamento de Erros {#monitoring-and-error-handling}

Cada execução grava no log da integração dentro do Skills Workflow, no nível de detalhe escolhido em **Log Level Type**, e o log é mantido pelo número de dias definido em **Log Retention Days**.

Um e-mail de resumo é enviado para o endereço configurado em **Administrator Mail**. Uma falha em um funcionário não interrompe a execução; os demais funcionários continuam sendo processados e tudo o que falhou é informado no final.

---

### Bom Saber {#good-to-know}

- Os funcionários são associados pelo seu identificador do HR-Link. Esse identificador é o que liga o registro de RH ao usuário do Skills Workflow e não deve ser editado manualmente.
- Como o HR-Link é a fonte de verdade, uma pessoa removida do feed de RH será inativada no Skills Workflow na execução seguinte.
- Os departamentos são associados, não criados. Um departamento que existe no HR-Link mas não no Skills Workflow precisa ser criado primeiro, ou então devem ser usadas as configurações de sobreposição.
