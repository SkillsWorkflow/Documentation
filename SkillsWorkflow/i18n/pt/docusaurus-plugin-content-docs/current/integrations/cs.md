---
id: cs
title: 'CS (Career Settings)'
description: "O Career Settings é o sistema de registo de RH."
sidebar_label: CS
---

### Descrição {#description}

O CS (Career Settings) é o sistema de registo de RH. Esta integração trata do lado das pessoas na plataforma: garante que cada colaborador que existe nos RH também existe no Skills Workflow, com a empresa, o departamento, a tipologia de função, o responsável e o perfil certos, e que todos os que saem da organização são desativados a tempo, sem os RH nem o IT terem de tocar no Skills Workflow.

Cobre dois fluxos distintos:

- **O ficheiro de pessoas**: a exportação regular dos colaboradores ativos.
- **O ficheiro de cessações**: a exportação de quem sai, usada para desativar utilizadores.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

O Career Settings coloca ficheiros CSV num servidor SFTP. O Skills Workflow liga-se a esse servidor de forma agendada, usando autenticação por chave, e processa os ficheiros novos que encontrar.

Os ficheiros são identificados pelo que o seu nome contém:

| Feed | O nome do ficheiro contém | Formato |
| --- | --- | --- |
| Pessoas | `PDRNon-Confidential-Skills` | `.CSV` |
| Cessações | `TerminationDetailsReport` | `.CSV` |

Os ficheiros são processados por ordem, do mais antigo para o mais recente. Depois de tratado, um ficheiro é movido da pasta de trabalho para uma subpasta **Success** ou **Failure**, pelo que nunca é processado duas vezes e a agência pode sempre ver o que aconteceu a uma determinada entrega.

O feed de cessações só é processado para as empresas em que a definição **Import Termination Files** está ativada.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

**Informação de colaboradores recebida**

O ficheiro de pessoas traz a seguinte informação para cada colaborador:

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

A partir desse ficheiro, o Skills Workflow mantém atualizado o seguinte:

- **Employees e Users**: quem entra é criado automaticamente; as pessoas existentes são atualizadas.
- **Typologies e Typology Groups**: criados quando ainda não existem e ligados às empresas e aos departamentos certos.
- **Responsible (responsável)**: definido a partir do supervisor do colaborador, pelo que a cadeia de aprovação reflete a hierarquia dos RH.
- **Perfis**: os perfis indicados em **Default User Profile** são atribuídos a todos os novos utilizadores.
- **Direitos de ausência**: os tipos de ausência configurados para a empresa são associados a cada novo utilizador.
- **Delegado**: quando está configurado um nome de utilizador de delegado, os novos utilizadores recebem esse delegado automaticamente.
- **Obrigatoriedade de timesheets**: os utilizadores cujo tipo consta de **User Types With Required Timesheets** são assinalados como tendo de preencher timesheets.

**Saídas**

O ficheiro de cessações inativa utilizadores. A data de cessação registada no Skills Workflow é o dia anterior à data fornecida pelos RH. As cessações com data futura são intencionalmente deixadas como estão e são aplicadas numa execução posterior, depois de a data ter passado, pelo que alguém que sai no próximo mês continua a trabalhar normalmente até sair de facto. Quando um utilizador é inativado, é criado um post para que a alteração fique visível na plataforma.

---

### Definições Controladas pela Agência {#settings-the-agency-controls}

A integração é configurada por empresa, na área de definições de integração do Skills Workflow:

| Definição | O que faz |
| --- | --- |
| Ftp Host Ip / Ftp Host Port | Endereço do servidor SFTP |
| Ftp Username | Utilizador com que a integração se liga |
| Ftp Directory | Pasta que é vigiada à procura de ficheiros novos |
| Ftp Key File Content | Chave privada usada para autenticar |
| Default User Profile | Perfis atribuídos a todos os novos utilizadores, separados por `;` |
| User Updatable | Se os utilizadores existentes são atualizados a partir de ficheiros posteriores ou apenas criados uma vez |
| Disable Responsible Update | Impede que o responsável seja substituído pelo feed dos RH |
| Link Company Codes | Códigos de empresa, separados por `;`, que devem ser ligados entre si |
| Delegate UserName | Utilizador definido automaticamente como delegado dos novos utilizadores |
| Timesheets ToApprove Block Enabled | Se o bloqueio por timesheets por aprovar se aplica aos utilizadores importados |
| User Types With Required Timesheets | Tipos de utilizador para os quais os timesheets são obrigatórios |
| Import Termination Files | Ativa o feed de cessações para esta empresa |
| Administrator Mail | Endereço que recebe as notificações de erro desta empresa |
| Log Level Type | Quanto detalhe é escrito no log de integração |

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- Um servidor SFTP, a pasta a vigiar, um utilizador dedicado e a chave privada desse utilizador.
- As exportações regulares do Career Settings entregues nessa pasta, com os nomes de ficheiro esperados.
- As decisões sobre o perfil por defeito, o delegado e as tipologias indicadas acima.
- Um endereço de e-mail de administrador para receber as notificações da integração.

---

### Monitorização e Tratamento de Erros {#monitoring-and-error-handling}

Cada execução escreve no log de integração dentro do Skills Workflow, com o nível de detalhe escolhido em **Log Level Type**. O log é limpo no início de cada execução.

Os problemas são reportados ao nível do ficheiro e também ao nível do registo, pelo que é possível ver tanto que um ficheiro falhou como que linhas específicas o causaram. É enviado um e-mail de resumo para o endereço configurado em **Administrator Mail**.

Um ficheiro que não foi possível importar por completo é movido para a pasta **Failure** e pode ser entregue de novo depois de resolvido o problema de origem.

---

### Bom Saber {#good-to-know}

- Os colaboradores são associados pelo seu Career Settings ID. É esse identificador que liga o registo dos RH ao utilizador do Skills Workflow.
- **User Updatable** controla se o feed dos RH prevalece depois da criação. Com a definição desativada, os ficheiros posteriores não substituem as alterações manuais feitas no Skills Workflow.
- **Disable Responsible Update** é útil quando a linha de reporte no Skills Workflow é intencionalmente diferente da hierarquia dos RH.
- Nada é eliminado. Quem sai é inativado e mantém o seu histórico.
