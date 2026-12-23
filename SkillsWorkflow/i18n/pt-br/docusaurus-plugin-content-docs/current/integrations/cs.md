---
id: cs
title: 'CS (Career Settings)'
description: "O Career Settings é o sistema oficial de RH."
sidebar_label: CS
---

### Descrição {#description}

O CS (Career Settings) é o sistema oficial de RH. Esta integração cuida do lado das pessoas na plataforma: ela garante que todo funcionário que existe no RH também exista no Skills Workflow, com a empresa, o departamento, a tipologia de cargo, o gestor e o perfil certos, e que todos os que deixam a organização sejam desativados no prazo, sem que o RH ou a TI precisem mexer no Skills Workflow.

Ela cobre dois fluxos distintos:

- **O arquivo de pessoas**: a exportação regular dos funcionários ativos.
- **O arquivo de desligamentos**: a exportação de quem saiu, usada para desativar usuários.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

O Career Settings deposita arquivos CSV em um servidor SFTP. O Skills Workflow se conecta a esse servidor de forma agendada, usando autenticação por chave, e processa os novos arquivos que encontrar.

Os arquivos são identificados pelo que o seu nome contém:

| Feed | O nome do arquivo contém | Formato |
| --- | --- | --- |
| Pessoas | `PDRNon-Confidential-Skills` | `.CSV` |
| Desligamentos | `TerminationDetailsReport` | `.CSV` |

Os arquivos são processados em ordem, do mais antigo para o mais novo. Depois que um arquivo é tratado, ele é movido da pasta de trabalho para uma subpasta **Success** ou **Failure**, de modo que nunca é processado duas vezes e a agência sempre pode ver o que aconteceu com uma determinada entrega.

O feed de desligamentos só é processado para as empresas em que a configuração **Import Termination Files** está habilitada.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

**Informações de funcionário recebidas**

O arquivo de pessoas traz as seguintes informações de cada funcionário:

- Career Settings ID
- Preferred Name
- Business Title
- Employee Class
- Legal Entity e Legal Entity ID
- BU Name e Business Unit ID
- Department e Department ID
- LOB1 e LOB2
- Most Recent Hire Date
- Email Address
- HFM Code
- Supervisor e Supervisor Career Settings ID
- LLID

**O que a integração cria e mantém**

A partir desse arquivo, o Skills Workflow mantém atualizado o seguinte:

- **Employees e Users**: os recém-admitidos são criados automaticamente; as pessoas existentes são atualizadas.
- **Typologies e Typology Groups**: criados quando ainda não existem e ligados às empresas e aos departamentos certos.
- **Responsible (gestor)**: definido a partir do supervisor do funcionário, de modo que a cadeia de aprovação reflete a hierarquia do RH.
- **Perfis**: as funções listadas em **Default User Profile** são atribuídas a todo novo usuário.
- **Direitos de licença**: os tipos de licença configurados para a empresa são associados a cada novo usuário.
- **Delegado**: quando um nome de usuário delegado está configurado, os novos usuários recebem esse delegado automaticamente.
- **Obrigatoriedade de timesheet**: os usuários cujo tipo aparece em **User Types With Required Timesheets** são marcados como obrigados a preencher timesheets.

**Desligados**

O arquivo de desligamentos inativa usuários. A data de desligamento registrada no Skills Workflow é o dia anterior à data informada pelo RH. Os desligamentos com data futura são intencionalmente deixados como estão e serão aplicados em uma execução posterior, depois que a data tiver passado, de modo que alguém que sai no mês que vem continua trabalhando normalmente até sair de fato. Quando um usuário é inativado, um post é criado para que a alteração fique visível na plataforma.

---

### Configurações que a Agência Controla {#settings-the-agency-controls}

A integração é configurada por empresa, na área de configurações de integração do Skills Workflow:

| Configuração | O que faz |
| --- | --- |
| Ftp Host Ip / Ftp Host Port | Endereço do servidor SFTP |
| Ftp Username | Usuário com o qual a integração se conecta |
| Ftp Directory | Pasta monitorada em busca de novos arquivos |
| Ftp Key File Content | Chave privada usada para autenticar |
| Default User Profile | Funções atribuídas a todo novo usuário, separadas por `;` |
| User Updatable | Se os usuários existentes são atualizados a partir de arquivos posteriores ou apenas criados uma vez |
| Disable Responsible Update | Impede que o gestor seja sobrescrito pelo feed do RH |
| Link Company Codes | Códigos de empresa, separados por `;`, que devem ser ligados entre si |
| Delegate UserName | Usuário definido automaticamente como delegado dos novos usuários |
| Timesheets ToApprove Block Enabled | Se o bloqueio de aprovação de timesheets se aplica aos usuários importados |
| User Types With Required Timesheets | Tipos de usuário para os quais os timesheets são obrigatórios |
| Import Termination Files | Habilita o feed de desligamentos para esta empresa |
| Administrator Mail | Endereço que recebe as notificações de erro desta empresa |
| Log Level Type | Quanto detalhe é gravado no log da integração |

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- Um servidor SFTP, a pasta a monitorar, um usuário dedicado e a chave privada desse usuário.
- As exportações regulares do Career Settings entregues nessa pasta, com os nomes de arquivo esperados.
- As decisões de perfil padrão, delegado e tipologia listadas acima.
- Um endereço de e-mail de administrador para receber as notificações da integração.

---

### Monitoramento e Tratamento de Erros {#monitoring-and-error-handling}

Toda execução grava no log da integração dentro do Skills Workflow, no nível de detalhe escolhido em **Log Level Type**. O log é limpo no início de cada execução.

Os problemas são reportados tanto no nível do arquivo quanto no nível do registro, de modo que é possível ver que um arquivo falhou e também quais linhas específicas causaram a falha. Um e-mail de resumo é enviado ao endereço configurado em **Administrator Mail**.

Um arquivo que não pôde ser totalmente importado é movido para a pasta **Failure** e pode ser entregue de novo depois que o problema de origem for resolvido.

---

### Bom Saber {#good-to-know}

- Os funcionários são associados pelo seu Career Settings ID. Esse identificador é o que liga o registro do RH ao usuário do Skills Workflow.
- **User Updatable** controla se o feed do RH prevalece depois da criação. Com ele desabilitado, os arquivos posteriores não sobrescrevem as alterações manuais feitas no Skills Workflow.
- **Disable Responsible Update** é útil quando a linha hierárquica no Skills Workflow é intencionalmente diferente da hierarquia do RH.
- Nada é excluído. Os desligados são inativados e mantêm o seu histórico.
