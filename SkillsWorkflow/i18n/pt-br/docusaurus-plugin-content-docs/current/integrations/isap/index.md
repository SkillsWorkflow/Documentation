---
title: 'iSAP'
description: "O iSAP é o back office da agência baseado em SAP."
sidebar_label: iSAP
---

### Descrição {#description}

O iSAP é o back office da agência baseado em SAP. Esta integração mantém os dois sistemas trabalhando a partir do mesmo livro de registro: as pessoas, os clientes e os produtos que o financeiro e a administração mantêm no iSAP aparecem automaticamente no Skills Workflow, e os jobs que as equipes abrem no Skills Workflow fluem de volta para o iSAP para custeio e faturamento.

O fluxo de jobs funciona nos **dois sentidos**, e é isso que diferencia esta integração de um simples feed de dados mestres. Um job pode nascer em qualquer um dos sistemas e ainda assim ficar corretamente representado no outro, com os dois se mantendo alinhados durante toda a sua vida, inclusive quando ele é encerrado.

Para o detalhe do dia a dia de como os jobs se comportam depois que a integração está em funcionamento, consulte **[Job Maintenance](job-maintenance)**.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

Os dados trafegam como **arquivos de texto por FTP**, usando duas conexões separadas:

| Conexão | Direção | O que trafega nela |
| --- | --- | --- |
| Send | Skills Workflow → iSAP | Jobs |
| Receive | iSAP → Skills Workflow | Funcionários, Clientes e Produtos, Jobs |

Ter um servidor de envio e outro de recebimento distintos significa que a agência pode manter as trocas de entrada e de saída em infraestruturas diferentes, com credenciais diferentes, em vez de compartilhar uma única pasta para as duas.

Os arquivos seguem uma convenção de nomenclatura fixa, formada pelo código da empresa, um código de conteúdo de duas letras e um número de sequência:

| Arquivo | Conteúdo |
| --- | --- |
| `<CompanyCode>OE<sequence>.TXT` | Funcionários |
| `<CompanyCode>OC<sequence>.TXT` | Clientes e produtos |
| `<CompanyCode>OJ<sequence>.TXT` | Jobs |

O número de sequência determina a ordem de processamento, de modo que os arquivos são sempre aplicados na ordem em que o iSAP os produziu, mesmo que haja vários aguardando. Depois de tratado, um arquivo é movido para uma subpasta **Success** ou **Failure**, de modo que nunca é processado duas vezes e a agência consegue ver o que aconteceu com qualquer entrega.

A integração roda de forma agendada, empresa por empresa.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

**Funcionários**

Os registros de funcionários do iSAP são criados e mantidos como Users e Employees no Skills Workflow, levando o identificador do funcionário, as iniciais, o nome e o sobrenome, o departamento, o cargo, o elemento organizacional, o telefone, o e-mail, o status e a data de início de vigência.

O arquivo também sinaliza o papel de cada pessoa na estrutura comercial: **Account Manager**, **Account Executive** e **Buyer**. Esses sinalizadores importam além do registro do usuário: um job só pode ser exportado para o iSAP se o seu Project Owner e o seu Job Creator estiverem marcados como AM/AE, então é este feed que torna possível o fluxo de saída de jobs.

Os departamentos e as tipologias são criados quando ainda não existem.

**Clientes e Produtos**

O catálogo de clientes e produtos é importado do iSAP, com códigos, grupo de contas, nomes local e em inglês, endereços, país, códigos postais e zip codes, telefone, referência ao pai, formas de pagamento e condições de pagamento.

**Jobs**

Os jobs abertos no iSAP são importados para o Skills Workflow, criando o projeto e o job. Os jobs encerrados no iSAP são encerrados no Skills Workflow, e a data de término do job é definida como o dia em que ele foi encerrado.

---

### Troca de Dados (Do Skills Workflow) {#data-exchange-from-skills-workflow}

**Jobs**

Os jobs criados no Skills Workflow são gravados em um arquivo de jobs e enviados ao iSAP. Toda alteração posterior no job também é enviada, de modo que o iSAP sempre tem a versão atual.

A exportação é opcional e é ligada por empresa com a configuração **Export Job**. Ela também pode ser limitada aos jobs explicitamente marcados para integração, em vez de todos os jobs, usando **Send Only To Integrate**, o que é útil quando apenas parte do trabalho da agência deve chegar ao back office.

---

### Configurações que a Agência Controla {#settings-the-agency-controls}

A integração é configurada por empresa, na área de configurações de integração do Skills Workflow:

| Configuração | O que faz |
| --- | --- |
| Send FTP Host / Port / Username / Password / Directory | A conexão pela qual os jobs são enviados |
| Receive FTP Host / Port / Username / Password / Directory | A conexão da qual os arquivos são coletados |
| Export Job | Se os jobs são ou não enviados ao iSAP |
| Send Only To Integrate | Limita a exportação aos jobs marcados para integração |
| Job File Sequence | O número de sequência que o próximo arquivo de jobs de saída usará |
| Project Open Workflow State Name | A etapa em que um projeto é colocado quando aberto |
| Project Close Workflow State Name | A etapa que representa um projeto encerrado |
| Job Open Workflow State Name | A etapa em que um job é colocado quando aberto |
| Job Close Workflow State Name | A etapa, ou as etapas, separadas por `;`, que representam um job encerrado |
| Account Executive Id | O campo que identifica o Account Executive |
| Account Manager Id | O campo que identifica o Account Manager |
| Leave Responsibles | Usuários, separados por `;`, cuja atribuição de responsável a integração não deve alterar |
| End Date Days | Com quanta antecedência a data de término de um job pode ser definida |
| Continue On First Error | Se um registro com falha interrompe o arquivo ou se a execução continua |
| Administrator Mail | Endereço que recebe as notificações de erro desta empresa |
| Log Level Type | Quanto detalhe é gravado no log da integração |

As configurações de estado de workflow são o que permite a cada agência mapear os nomes das suas próprias etapas para os conceitos de aberto e encerrado que o iSAP espera, em vez de ser obrigada a usar nomes de etapa fixos.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- Dois endpoints FTP, um para envio e outro para coleta, com diretórios e credenciais para cada um.
- As exportações do iSAP entregues no diretório de recebimento, seguindo a convenção de nomenclatura de arquivos acima.
- O código da empresa usado no iSAP.
- A confirmação de quais etapas de workflow contam como aberto e encerrado para projetos e para jobs.
- A confirmação de quais campos de usuário contêm o Account Manager e o Account Executive.
- Um endereço de e-mail de administrador para receber as notificações da integração.

---

### Monitoramento e Tratamento de Erros {#monitoring-and-error-handling}

Cada execução grava no log da integração dentro do Skills Workflow, no nível de detalhe escolhido em **Log Level Type**. O log é limpo no início de cada execução.

Um e-mail de resumo é enviado para o endereço configurado em **Administrator Mail**. Se um registro com falha aborta ou não o restante do arquivo é uma escolha da agência, por meio de **Continue On First Error**: o processamento rigoroso serve para uma primeira implantação, em que um registro ruim deve parar tudo e ser investigado; o processamento permissivo serve para o regime normal, em que uma linha malformada não deve atrasar o trabalho do dia.

Um arquivo que não pôde ser importado por completo é movido para a pasta **Failure** e pode ser entregue novamente depois que o problema de origem for resolvido.

---

### Bom Saber {#good-to-know}

- Um job não será exportado se o seu Project Owner e o seu Job Creator não estiverem marcados como Account Manager / Account Executive no iSAP. Esta é a causa mais comum de erros de integração nesta interface.
- O iSAP é a fonte de verdade para funcionários, clientes e produtos. Alterações manuais nesses registros no Skills Workflow serão sobrescritas.
- Os jobs são compartilhados. Qualquer um dos sistemas pode abrir um, e encerrá-lo em um dos lados o encerra no outro.
- **Job File Sequence** faz parte do contrato com o iSAP. Alterá-lo manualmente fará com que os arquivos cheguem fora de ordem.
