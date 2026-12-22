---
id: vbs-timesheet
title: 'VBS Timesheet'
description: "Esta integração é separada da integração de colaboradores VBS."
sidebar_label: VBS Timesheet
---

### Descrição {#description}

Esta integração é separada da integração de colaboradores [VBS](vbs). Enquanto essa traz as pessoas para o Skills Workflow, esta envia o **tempo** de volta: as horas e as ausências que as pessoas registam no Skills Workflow são enviadas para o VBS, para que os processos de custos, faturação e processamento salarial da agência corram sobre os mesmos dados de tempo que as equipas efetivamente introduziram.

Trata de todo o ciclo de vida de um registo de tempo, e não apenas da criação:

- Os registos de tempo e as ausências criados no Skills Workflow são enviados para o VBS.
- Os registos alterados no Skills Workflow são atualizados no VBS.
- Os registos eliminados no Skills Workflow são eliminados no VBS.
- O estado que o VBS devolve a um registo é escrito no registo no Skills Workflow.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A integração chama diretamente a API de timesheets do VBS, utilizando o endereço e os cabeçalhos de autenticação configurados pela agência. Não são necessários ficheiros, servidores FTP nem nenhuma aplicação instalada localmente.

A integração corre de forma agendada, empresa a empresa, e apenas dentro da janela de trabalho que a agência define. Cada empresa pode decidir:

- se a integração corre ao **sábado** e ao **domingo**
- a hora de trabalho **inicial** e **final** entre as quais lhe é permitido correr

Fora dessa janela, a empresa é simplesmente ignorada. Isto mantém o tráfego contra o VBS dentro das horas em que a agência quer que aconteça.

Só é considerado o tempo registado a partir da data configurada em **Timesheet Period From**, pelo que ligar a integração não envia anos de tempo histórico para o VBS.

---

### Troca de Dados (A Partir do Skills Workflow) {#data-exchange-from-skills-workflow}

**Registos de tempo e ausências**

O tempo registado no Skills Workflow é enviado para o VBS com o colaborador, a data, a duração, o cliente, o projeto e o tipo de trabalho. As ausências são enviadas da mesma forma, assinaladas como ausência e não como tempo trabalhado. Os feriados registados no Skills Workflow são tidos em conta.

O tempo pode ser enviado detalhado ou agrupado, consoante a forma como a agência quer que o VBS o veja:

| Definição | Efeito |
| --- | --- |
| Timesheet Group By Client | Os registos são agrupados por cliente antes de serem enviados |
| Timesheet Group By Project | Os registos são agrupados por projeto antes de serem enviados |

Depois de um registo ser aceite, o VBS devolve o seu próprio identificador, que é guardado no registo no Skills Workflow. É esse identificador que liga os dois registos a partir daí.

**Alterações e eliminações**

Quando um registo que já tinha sido enviado é alterado no Skills Workflow, o registo correspondente é atualizado no VBS. Quando é eliminado, é também eliminado no VBS e a ligação entre os dois sistemas é limpa, pelo que o tempo não fica para trás no VBS depois de ser removido do Skills Workflow.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

Depois do envio, a integração lê os registos de volta do VBS e atualiza o **estado** do timesheet ou da ausência correspondente no Skills Workflow. Isto significa que as equipas podem ver no Skills Workflow se o seu tempo foi aceite a jusante, sem terem de abrir o VBS.

---

### Definições Controladas pela Agência {#settings-the-agency-controls}

A integração é configurada por empresa, na área de definições de integração do Skills Workflow:

| Definição | O que faz |
| --- | --- |
| Api Link | Endereço da API de timesheets do VBS da agência |
| Authorization Header | Token de autenticação enviado com cada pedido |
| Id External System Header | Identificador do Skills Workflow como sistema externo no VBS |
| User Login | Utilizador com que a integração opera |
| Code | Código da empresa no VBS |
| Timesheet Period From | Data mais antiga a partir da qual o tempo é exportado |
| Timesheet Group By Client | Agrupa os registos por cliente antes do envio |
| Timesheet Group By Project | Agrupa os registos por projeto antes do envio |
| Run On Saturday / Run On Sunday | Se a integração corre ao fim de semana |
| Start Work Hour / Final Work Hour | Horas entre as quais a integração pode correr |
| Check Duplicity | Verifica no VBS se já existe um registo antes de criar um novo, para evitar duplicados |
| Administrator Mail | Endereço que recebe as notificações de erro desta empresa |
| Log Level Type | Quanto detalhe é escrito no registo da integração |

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- O endereço da API de timesheets do VBS, mais o token de autorização, o identificador de sistema externo e o utilizador com que a integração deve operar.
- O código da empresa no VBS.
- A data a partir da qual o tempo deve começar a ser exportado.
- A janela de trabalho e as regras de agrupamento que a agência quer aplicadas.
- Um endereço de e-mail de administrador para receber as notificações da integração.

---

### Monitorização e Tratamento de Erros {#monitoring-and-error-handling}

Cada execução escreve no registo da integração dentro do Skills Workflow, com o nível de detalhe escolhido em **Log Level Type**. O registo é limpo no início de cada execução.

Um registo que o VBS rejeite fica registado com o motivo indicado pelo VBS, e é enviado um e-mail de resumo para o endereço configurado em **Administrator Mail**. Os registos rejeitados não interrompem a execução (os restantes registos são enviados na mesma) e são tentados de novo na execução seguinte, pelo que um problema transitório no VBS se resolve por si assim que a ligação for restabelecida.

---

### Exportação do Marketplace: Workspace de Centros de Custo {#marketplace-export-cost-centre-workspace}

Um componente separado do Marketplace, **`VBS Time Sheet Cost Centre`** (Workspace, v3, Active, `[VBS] [Integrations] VBS Time Sheet Cost Centre v3 (Workspace) {Active} - Workspace.json`), implementa um mecanismo diferente do envio conduzido por definições descrito acima: uma vista de query dentro da aplicação que produz uma linha de exportação pronta para o VBS por cada registo de timesheet, aparentemente para uma passagem manual/baseada em Excel, e não para o envio automático pela API. A sua própria descrição (guardada no componente, em português) apresenta-o como "Business rules for the VBS Excel integration."

- A query calcula, por registo de timesheet: os ids externos do utilizador e do cliente, os códigos de **Company** e **Division** de destino e um **CostCenter**, utilizando as tabelas de consulta `LineofBusiness` e `DestinationCostCenter`.
- O encaminhamento por centro de custo segue a disciplina (tipo de departamento) e a linha de negócio do projeto, com exceções: as divisões assinaladas com "Don't Use Line of Business" (por exemplo, uma divisão central de produção) e os clientes classificados como `InterCompany` utilizam, em vez disso, o centro de custo e a filial do próprio utilizador; se um projeto não tiver linha de negócio, é utilizada a do cliente.
- Os utilizadores do tipo freelancer são excluídos.
- Só são incluídas as horas aprovadas (`Aprovado = 'S'`), e a linha tem um `cod_system = '24'` e um `TypeHour = 'D'` fixos.

Isto parece ser uma personalização específica de um cliente, sobreposta à integração nativa VBS Timesheet descrita no resto desta página ou em alternativa a ela; não é possível determinar a partir da exportação como as duas se relacionam operacionalmente (por exemplo, se este Workspace é utilizado em vez do envio pela API para este cliente, ou como uma vista manual de reconciliação/auditoria).

---

### Bom Saber {#good-to-know}

- Os registos são associados pelo identificador do VBS guardado no timesheet ou na ausência do Skills Workflow. Não deve ser editado manualmente.
- **Check Duplicity** é a rede de segurança para os casos em que um registo pode ter chegado ao VBS mas a confirmação não chegou ao Skills Workflow. Com esta opção ativada, a integração verifica primeiro o VBS em vez de criar um segundo registo.
- Os projetos precisam de ter a sua referência do VBS para que o tempo detalhado (não agrupado) seja exportado no job certo.
- Como a integração também lê os estados de volta, executá-la com mais frequência significa que as equipas veem o estado a jusante mais cedo.
