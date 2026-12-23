---
id: vbs
title: 'VBS'
description: "A integração entre o VBS e o Skills Workflow: o que abrange e como é configurada."
sidebar_label: VBS
---

### Descrição {#description}

O VBS é o ERP da agência. Esta é a integração mais ampla da plataforma: cobre todo o ciclo comercial e financeiro nos dois sentidos, para que as equipas operacionais trabalhem no Skills Workflow e a área financeira continue a trabalhar no VBS, sem que nenhum dos lados volte a escrever os dados do outro.

A integração é modular: cada fluxo pode ser ligado ou desligado por empresa, pelo que uma agência pode começar apenas com clientes e jobs e acrescentar os documentos financeiros mais tarde.

Para a integração separada que envia o **tempo** para o VBS, consulte [VBS Timesheet](vbs-timesheet).

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A integração chama diretamente a API do VBS, utilizando o endereço e os cabeçalhos de autenticação configurados pela agência. Não são necessários ficheiros, servidores FTP nem nenhuma aplicação instalada localmente.

Corre de forma agendada, empresa a empresa, e apenas dentro da janela de trabalho que a agência define: cada empresa escolhe se corre ao **sábado** e ao **domingo**, e entre que hora de trabalho **inicial** e **final**. Fora dessa janela, a empresa é ignorada, o que mantém a carga sobre o VBS dentro das horas que a agência pretende.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

| O que é recebido | Notas |
| --- | --- |
| Clients | Criados e atualizados como Billing Clients e Commercial Clients. Os clientes desativados no VBS são movidos para a fase definida em **Commercial Client Cancel Stage**. Os clientes de rappel podem ser excluídos. |
| Products | Importados com a sua própria cadência, controlada por **Product Import Run Times**. Podem ficar inativos à chegada, para que alguém os reveja primeiro. |
| Projects | Opcional. Importados com a natureza e o estado configurados para a empresa. |
| Suppliers | Opcional. Limitados ao tipo de fornecedor configurado para a empresa. |
| Users | Opcional. Os novos colaboradores no VBS tornam-se Users e Employees no Skills Workflow, com as roles indicadas em **Default User Profile**. |

**Campos de colaborador recebidos**

Quando a importação de utilizadores está ativada, são preenchidos os seguintes campos: Name, UserName, Company, Company Code, Department, Typology, E-mail, Phone, Hire Date, IsActive e SSO Username.

O estado ativo que vem do VBS é escrito no campo **User Active Status**, para que se possa distinguir uma pessoa de licença de uma ativa. Os colaboradores que cessaram funções são inativados automaticamente. O SSO Username é preenchido com o e-mail que vem do VBS, e o External ID é definido a partir do e-mail apenas na criação.

Se **Department External Id** e **Typology External Id** estiverem preenchidos, todos os colaboradores importados recebem esse departamento e essa tipologia, independentemente do que a origem indicar, o que é útil quando a agência não quer a estrutura do VBS reproduzida no Skills Workflow.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

| O que é enviado | Notas |
| --- | --- |
| Products | Opcional, controlado por **Product Export** |
| Projects | O nome enviado pode ser apenas o nome do projeto ou um nome composto, consoante **Project Name Type** |
| Jobs | Enviados no projeto exportado |
| Contracts | Podem ter um centro de custo |
| Estimates | Podem ter um centro de custo |
| Bills | Opcional, controlado por **Bill Send**. As faturas já exportadas podem ser enviadas de novo quando mudam, se **Update Exported Bills** estiver ativado. Uma fatura pode ser encaminhada face ao contrato do seu projeto ou face ao seu orçamento. |
| Client Credit Notes | Enviadas com as mesmas regras das faturas |
| Supplier Invoices | Enviadas como ordens de compra |

Os centros de custo são opcionais e podem ser ativados de forma independente para projetos, jobs, contratos e orçamentos.

---

### Definições Controladas pela Agência {#settings-the-agency-controls}

A integração é configurada por empresa, na área de definições de integração do Skills Workflow. As definições dividem-se em cinco grupos:

**Ligação**: Api Link, Authorization Header, Id External System Header, System Code, User Login, Code, Id

**Que fluxos estão ativos**: Product Export, Project Import, Import Users, Import Suppliers, Bill Send

**Como os registos são construídos**: Project Name Type, Send Only Project Name, Project Nature, Project Status, Supplier Type, Default User Profile, Commercial Client Cancel Stage, Activate Product Manually, Exclude Rappel Clients, On Client Import Reload Product, On Project Apply Client Division

**Centros de custo e encaminhamento**: Send Project Cost Center, Send Job Cost Center, Send Contract Cost Center, Send Estimate Cost Center, Bill Project Contract Forward, Bill Estimate Forward, Update Exported Bills

**Quando corre**: Run On Saturday, Run On Sunday, Start Work Hour, Final Work Hour, Product Import Run Times

A estes juntam-se **Administrator Mail** e **Log Level Type**, que controlam as notificações e o registo.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- O endereço da API do VBS, mais o token de autorização, o identificador de sistema externo e o utilizador com que a integração deve operar.
- O código e o identificador da empresa no VBS.
- Uma decisão sobre que fluxos ativar e a janela de trabalho que a integração deve respeitar.
- Um endereço de e-mail de administrador para receber as notificações da integração.

---

### Monitorização e Tratamento de Erros {#monitoring-and-error-handling}

Cada execução escreve no registo da integração dentro do Skills Workflow, com o nível de detalhe escolhido em **Log Level Type**. O registo é limpo no início de cada execução.

Um registo que o VBS rejeite fica registado com o motivo indicado pelo VBS, e é enviado um e-mail de resumo para o endereço configurado em **Administrator Mail**. Uma falha num registo não interrompe a execução: os restantes registos são processados na mesma e tudo o que falhou é comunicado no fim.

---

### Bom Saber {#good-to-know}

- Os registos são associados pelo seu identificador do VBS, guardado no registo do Skills Workflow. Não deve ser editado manualmente.
- Como os fluxos são independentes, ligar um mais tarde não recupera o histórico; começa a partir do momento em que é ativado.
- Os documentos são exportados uma única vez. **Update Exported Bills** é a exceção: reenvia deliberadamente as faturas que mudaram depois da exportação.
