---
title: 'iSAP'
description: "O iSAP é o back office da agência, baseado em SAP."
sidebar_label: iSAP
---

### Descrição {#description}

O iSAP é o back office da agência, baseado em SAP. Esta integração mantém os dois sistemas a trabalhar a partir do mesmo registo oficial: as pessoas, os clientes e os produtos que a área financeira e a administração mantêm no iSAP aparecem automaticamente no Skills Workflow, e os jobs que as equipas abrem no Skills Workflow regressam ao iSAP para custeio e faturação.

O fluxo de jobs funciona **nos dois sentidos**, e é isso que distingue esta integração de um simples feed de dados mestre. Um job pode nascer em qualquer um dos sistemas e acabar corretamente representado no outro, com os dois a manterem-se alinhados durante toda a sua vida, incluindo quando é fechado.

Para o detalhe do dia a dia sobre como os jobs se comportam depois de a integração estar em funcionamento, consulte **[Job Maintenance](job-maintenance)**.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

Os dados circulam como **ficheiros de texto por FTP**, utilizando duas ligações separadas:

| Ligação | Direção | O que nela circula |
| --- | --- | --- |
| Envio | Skills Workflow → iSAP | Jobs |
| Receção | iSAP → Skills Workflow | Colaboradores, Clientes e Produtos, Jobs |

Ter um servidor de envio e um de receção distintos significa que a agência pode manter as trocas de entrada e de saída em infraestruturas diferentes, com credenciais diferentes, em vez de partilhar uma única pasta para ambas.

Os ficheiros seguem uma convenção de nomenclatura fixa, construída a partir do código da empresa, de um código de conteúdo de duas letras e de um número de sequência:

| Ficheiro | Conteúdo |
| --- | --- |
| `<CompanyCode>OE<sequence>.TXT` | Colaboradores |
| `<CompanyCode>OC<sequence>.TXT` | Clientes e produtos |
| `<CompanyCode>OJ<sequence>.TXT` | Jobs |

O número de sequência determina a ordem de processamento, pelo que os ficheiros são sempre aplicados pela ordem em que o iSAP os produziu, mesmo que haja vários à espera. Depois de um ficheiro ser tratado, é movido para uma subpasta **Success** ou **Failure**, pelo que nunca é processado duas vezes e a agência pode ver o que aconteceu a qualquer entrega.

A integração corre de forma agendada, empresa a empresa.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

**Colaboradores**

Os registos de colaboradores do iSAP são criados e mantidos como Users e Employees no Skills Workflow, com o seu identificador de colaborador, iniciais, nome próprio e apelido, departamento, cargo, elemento organizacional, telefone, e-mail, estado e data de início efetiva.

O ficheiro também assinala o papel de cada pessoa na estrutura comercial: **Account Manager**, **Account Executive** e **Buyer**. Estes indicadores são importantes para além do registo de utilizador: um job só pode ser exportado para o iSAP se o seu Project Owner e o seu Job Creator estiverem marcados como AM/AE, pelo que é este feed que torna possível o fluxo de saída de jobs.

Os departamentos e as tipologias são criados quando ainda não existem.

**Clientes e Produtos**

O catálogo de clientes e produtos é importado do iSAP, com códigos, grupo de contas, nomes locais e em inglês, moradas, país, códigos postais, telefone, referência do pai, métodos de pagamento e condições de pagamento.

**Jobs**

Os jobs abertos no iSAP são importados para o Skills Workflow, criando o projeto e o job. Os jobs fechados no iSAP são fechados no Skills Workflow, e a data de fim do job é definida para o dia em que foi fechado.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

**Jobs**

Os jobs criados no Skills Workflow são escritos num ficheiro de jobs e enviados para o iSAP. Todas as alterações posteriores ao job são igualmente enviadas, pelo que o iSAP tem sempre a versão atual.

A exportação é opcional e é ativada por empresa com a definição **Export Job**. Também pode ser limitada aos jobs explicitamente marcados para integração, em vez de todos os jobs, através de **Send Only To Integrate**, o que é útil quando só parte do trabalho da agência se destina a chegar ao back office.

---

### Definições Controladas pela Agência {#settings-the-agency-controls}

A integração é configurada por empresa, na área de definições de integração do Skills Workflow:

| Definição | O que faz |
| --- | --- |
| Send FTP Host / Port / Username / Password / Directory | A ligação por onde os jobs são enviados |
| Receive FTP Host / Port / Username / Password / Directory | A ligação de onde os ficheiros são recolhidos |
| Export Job | Se os jobs são ou não enviados para o iSAP |
| Send Only To Integrate | Limita a exportação aos jobs marcados para integração |
| Job File Sequence | O número de sequência que o próximo ficheiro de jobs de saída utilizará |
| Project Open Workflow State Name | A fase em que um projeto é colocado quando é aberto |
| Project Close Workflow State Name | A fase que representa um projeto fechado |
| Job Open Workflow State Name | A fase em que um job é colocado quando é aberto |
| Job Close Workflow State Name | A fase, ou fases separadas por `;`, que representam um job fechado |
| Account Executive Id | O campo que identifica o Account Executive |
| Account Manager Id | O campo que identifica o Account Manager |
| Leave Responsibles | Utilizadores, separados por `;`, cuja atribuição de responsável a integração não deve alterar |
| End Date Days | Com que antecedência pode ser definida a data de fim de um job |
| Continue On First Error | Se um registo com falha interrompe o ficheiro ou se a execução continua |
| Administrator Mail | Endereço que recebe as notificações de erro desta empresa |
| Log Level Type | Quanto detalhe é escrito no registo da integração |

As definições de estado de workflow são o que permite a cada agência mapear os seus próprios nomes de fase para os conceitos de aberto e fechado que o iSAP espera, em vez de ser forçada a usar nomes de fase fixos.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- Dois endpoints FTP, um para envio e outro para recolha, com diretórios e credenciais para cada um.
- As exportações do iSAP entregues no diretório de receção, seguindo a convenção de nomenclatura de ficheiros acima.
- O código da empresa utilizado no iSAP.
- Confirmação de que fases de workflow contam como abertas e fechadas para projetos e para jobs.
- Confirmação de que campos de utilizador contêm o Account Manager e o Account Executive.
- Um endereço de e-mail de administrador para receber as notificações da integração.

---

### Monitorização e Tratamento de Erros {#monitoring-and-error-handling}

Cada execução escreve no registo da integração dentro do Skills Workflow, com o nível de detalhe escolhido em **Log Level Type**. O registo é limpo no início de cada execução.

É enviado um e-mail de resumo para o endereço configurado em **Administrator Mail**. Se um registo com falha aborta ou não o resto do ficheiro é uma escolha da agência, através de **Continue On First Error**: o processamento estrito adequa-se a uma primeira implementação, em que um registo incorreto deve parar tudo e ser investigado; o processamento permissivo adequa-se ao funcionamento normal, em que uma linha mal formada não deve atrasar o trabalho do dia.

Um ficheiro que não pôde ser totalmente importado é movido para a pasta **Failure** e pode ser entregue de novo depois de resolvido o problema subjacente.

---

### Bom Saber {#good-to-know}

- Um job não é exportado se o seu Project Owner e o seu Job Creator não estiverem marcados como Account Manager / Account Executive no iSAP. Esta é a causa mais comum de erros de integração nesta interface.
- O iSAP é a fonte de verdade para colaboradores, clientes e produtos. As alterações manuais a esses registos no Skills Workflow serão substituídas.
- Os jobs são partilhados. Qualquer um dos sistemas pode abrir um, e fechá-lo num dos lados fecha-o no outro.
- A **Job File Sequence** faz parte do contrato com o iSAP. Alterá-la manualmente fará com que os ficheiros cheguem fora de ordem.
