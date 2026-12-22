---
id: vbs
title: 'VBS'
description: "A integração entre o VBS e o Skills Workflow: o que ela cobre e como é configurada."
sidebar_label: VBS
---

### Descrição {#description}

O VBS é o ERP da agência. Esta é a integração mais ampla da plataforma: cobre todo o ciclo comercial e financeiro nos dois sentidos, de modo que as equipes operacionais trabalham no Skills Workflow e o financeiro continua trabalhando no VBS, sem que nenhum dos lados digite de novo os dados do outro.

A integração é modular: cada fluxo pode ser ligado ou desligado por empresa, de modo que uma agência pode começar apenas com clientes e jobs e adicionar os documentos financeiros depois.

Para a integração separada que envia o **tempo** ao VBS, consulte [VBS Timesheet](vbs-timesheet).

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A integração chama diretamente a API do VBS, usando o endereço e os cabeçalhos de autenticação configurados pela agência. Não são necessários arquivos, servidores FTP nem aplicativo instalado localmente.

Ela roda de forma agendada, empresa por empresa, e apenas dentro da janela de trabalho que a agência define: cada empresa escolhe se ela roda no **sábado** e no **domingo**, e entre qual hora de trabalho **inicial** e **final**. Fora dessa janela a empresa é ignorada, o que mantém a carga sobre o VBS dentro das horas que a agência quer.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

| O que é recebido | Notas |
| --- | --- |
| Clients | Criados e atualizados como Billing Clients e Commercial Clients. Os clientes desativados no VBS são movidos para a etapa definida em **Commercial Client Cancel Stage**. Os clientes de rappel podem ser excluídos. |
| Products | Importados na sua própria cadência, controlada por **Product Import Run Times**. Podem ficar inativos na chegada para que alguém os revise primeiro. |
| Projects | Opcional. Importados com a natureza e o status configurados para a empresa. |
| Suppliers | Opcional. Limitados ao tipo de fornecedor configurado para a empresa. |
| Users | Opcional. Os novos funcionários no VBS se tornam Users e Employees no Skills Workflow, com os papéis listados em **Default User Profile**. |

**Campos de funcionário recebidos**

Quando a importação de usuários está ativada, os seguintes campos são preenchidos: Name, UserName, Company, Company Code, Department, Typology, E-mail, Phone, Hire Date, IsActive e SSO Username.

O status de atividade vindo do VBS é gravado no campo **User Active Status**, de modo que é possível distinguir uma pessoa de licença de uma ativa. Os funcionários desligados são inativados automaticamente. O SSO Username é preenchido com o e-mail vindo do VBS, e o External ID é definido a partir do e-mail apenas na criação.

Se **Department External Id** e **Typology External Id** estiverem preenchidos, todo funcionário importado recebe esse departamento e essa tipologia, independentemente do que a origem informar, o que é útil quando a agência não quer a estrutura do VBS reproduzida no Skills Workflow.

---

### Troca de Dados (Do Skills Workflow) {#data-exchange-from-skills-workflow}

| O que é enviado | Notas |
| --- | --- |
| Products | Opcional, controlado por **Product Export** |
| Projects | O nome enviado pode ser apenas o nome do projeto, ou um nome composto, dependendo de **Project Name Type** |
| Jobs | Enviados no projeto exportado |
| Contracts | Podem levar um centro de custo |
| Estimates | Podem levar um centro de custo |
| Bills | Opcional, controlado por **Bill Send**. As faturas já exportadas podem ser reenviadas quando mudam, se **Update Exported Bills** estiver ativado. Uma fatura pode ser encaminhada no contrato do seu projeto ou no seu orçamento. |
| Client Credit Notes | Enviadas com as mesmas regras das faturas |
| Supplier Invoices | Enviadas como ordens de compra |

Os centros de custo são opcionais e podem ser ativados de forma independente para projetos, jobs, contratos e orçamentos.

---

### Configurações que a Agência Controla {#settings-the-agency-controls}

A integração é configurada por empresa, na área de configurações de integração do Skills Workflow. As configurações se dividem em cinco grupos:

**Conexão**: Api Link, Authorization Header, Id External System Header, System Code, User Login, Code, Id

**Quais fluxos estão ativos**: Product Export, Project Import, Import Users, Import Suppliers, Bill Send

**Como os registros são montados**: Project Name Type, Send Only Project Name, Project Nature, Project Status, Supplier Type, Default User Profile, Commercial Client Cancel Stage, Activate Product Manually, Exclude Rappel Clients, On Client Import Reload Product, On Project Apply Client Division

**Centros de custo e encaminhamento**: Send Project Cost Center, Send Job Cost Center, Send Contract Cost Center, Send Estimate Cost Center, Bill Project Contract Forward, Bill Estimate Forward, Update Exported Bills

**Quando ela roda**: Run On Saturday, Run On Sunday, Start Work Hour, Final Work Hour, Product Import Run Times

Além de **Administrator Mail** e **Log Level Type**, que controlam as notificações e o log.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- O endereço da API do VBS, mais o token de autorização, o identificador de sistema externo e o usuário com o qual a integração deve operar.
- O código e o identificador da empresa no VBS.
- Uma decisão sobre quais fluxos ativar e a janela de trabalho que a integração deve respeitar.
- Um endereço de e-mail de administrador para receber as notificações da integração.

---

### Monitoramento e Tratamento de Erros {#monitoring-and-error-handling}

Cada execução grava no log da integração dentro do Skills Workflow, no nível de detalhe escolhido em **Log Level Type**. O log é limpo no início de cada execução.

Um registro que o VBS rejeita é registrado no log com o motivo dado pelo VBS, e um e-mail de resumo é enviado para o endereço configurado em **Administrator Mail**. Uma falha em um registro não interrompe a execução: os demais registros continuam sendo processados e tudo o que falhou é informado no final.

---

### Bom Saber {#good-to-know}

- Os registros são associados pelo seu identificador do VBS, armazenado no registro do Skills Workflow. Ele não deve ser editado manualmente.
- Como os fluxos são independentes, ligar um deles mais tarde não preenche o histórico retroativamente; ele começa a partir do momento em que é ativado.
- Os documentos são exportados uma única vez. **Update Exported Bills** é a exceção: ele reenvia deliberadamente as faturas que mudaram depois da exportação.
