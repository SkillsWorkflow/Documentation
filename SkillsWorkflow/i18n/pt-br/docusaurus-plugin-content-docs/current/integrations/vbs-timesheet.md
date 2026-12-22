---
id: vbs-timesheet
title: 'VBS Timesheet'
description: "Esta integração é separada da integração de funcionários do VBS."
sidebar_label: VBS Timesheet
---

### Descrição {#description}

Esta integração é separada da integração de funcionários do [VBS](vbs). Enquanto aquela traz as pessoas para o Skills Workflow, esta envia o **tempo** de volta: as horas e as ausências que as pessoas registram no Skills Workflow são enviadas ao VBS, de modo que os processos de custo, faturamento e folha de pagamento da agência rodam sobre os mesmos dados de tempo que as equipes realmente inseriram.

Ela cuida de todo o ciclo de vida de um lançamento de tempo, não apenas da criação:

- Os lançamentos de tempo e as ausências criados no Skills Workflow são enviados ao VBS.
- Os lançamentos alterados no Skills Workflow são atualizados no VBS.
- Os lançamentos excluídos no Skills Workflow são excluídos no VBS.
- O status que o VBS devolve para um lançamento é gravado no lançamento no Skills Workflow.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A integração chama diretamente a API de timesheet do VBS, usando o endereço e os cabeçalhos de autenticação configurados pela agência. Não são necessários arquivos, servidores FTP nem aplicativo instalado localmente.

A integração roda de forma agendada, empresa por empresa, e apenas dentro da janela de trabalho que a agência define. Cada empresa pode decidir:

- se a integração roda no **sábado** e no **domingo**
- a hora de trabalho **inicial** e a **final** entre as quais ela pode rodar

Fora dessa janela, a empresa é simplesmente ignorada. Isso mantém o tráfego contra o VBS dentro das horas em que a agência quer que ele aconteça.

Apenas o tempo registrado a partir da data configurada em **Timesheet Period From** é considerado, de modo que ligar a integração não envia anos de tempo histórico ao VBS.

---

### Troca de Dados (Do Skills Workflow) {#data-exchange-from-skills-workflow}

**Lançamentos de tempo e ausências**

O tempo registrado no Skills Workflow é enviado ao VBS com o funcionário, a data, a duração, o cliente, o projeto e o tipo de trabalho. As ausências são enviadas da mesma forma, sinalizadas como ausência e não como tempo trabalhado. Os feriados cadastrados no Skills Workflow são levados em conta.

O tempo pode ser enviado detalhado ou agrupado, dependendo de como a agência quer que o VBS o veja:

| Configuração | Efeito |
| --- | --- |
| Timesheet Group By Client | Os lançamentos são agrupados por cliente antes de serem enviados |
| Timesheet Group By Project | Os lançamentos são agrupados por projeto antes de serem enviados |

Depois que um lançamento é aceito, o VBS retorna o seu próprio identificador, que é armazenado no lançamento no Skills Workflow. Esse identificador é o que liga os dois registros a partir de então.

**Alterações e exclusões**

Quando um lançamento que já tinha sido enviado é alterado no Skills Workflow, o lançamento correspondente é atualizado no VBS. Quando ele é excluído, é excluído também no VBS e o vínculo entre os dois sistemas é limpo, de modo que o tempo não fica para trás no VBS depois de removido do Skills Workflow.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

Depois do envio, a integração lê os lançamentos de volta do VBS e atualiza o **status** do timesheet ou da ausência correspondente no Skills Workflow. Isso significa que as equipes conseguem ver no Skills Workflow se o seu tempo foi aceito a jusante, sem precisar abrir o VBS.

---

### Configurações que a Agência Controla {#settings-the-agency-controls}

A integração é configurada por empresa, na área de configurações de integração do Skills Workflow:

| Configuração | O que faz |
| --- | --- |
| Api Link | Endereço da API de timesheet do VBS da agência |
| Authorization Header | Token de autenticação enviado com cada requisição |
| Id External System Header | Identificador do Skills Workflow como sistema externo no VBS |
| User Login | Usuário com o qual a integração opera |
| Code | Código da empresa no VBS |
| Timesheet Period From | Data mais antiga a partir da qual o tempo é exportado |
| Timesheet Group By Client | Agrupa os lançamentos por cliente antes do envio |
| Timesheet Group By Project | Agrupa os lançamentos por projeto antes do envio |
| Run On Saturday / Run On Sunday | Se a integração roda no fim de semana |
| Start Work Hour / Final Work Hour | Horas entre as quais a integração pode rodar |
| Check Duplicity | Verifica no VBS se já existe um lançamento antes de criar um novo, para evitar duplicados |
| Administrator Mail | Endereço que recebe as notificações de erro desta empresa |
| Log Level Type | Quanto detalhe é gravado no log da integração |

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- O endereço da API de timesheet do VBS, mais o token de autorização, o identificador de sistema externo e o usuário com o qual a integração deve operar.
- O código da empresa no VBS.
- A data a partir da qual o tempo deve começar a ser exportado.
- A janela de trabalho e as regras de agrupamento que a agência quer aplicar.
- Um endereço de e-mail de administrador para receber as notificações da integração.

---

### Monitoramento e Tratamento de Erros {#monitoring-and-error-handling}

Cada execução grava no log da integração dentro do Skills Workflow, no nível de detalhe escolhido em **Log Level Type**. O log é limpo no início de cada execução.

Um lançamento que o VBS rejeita é registrado com o motivo dado pelo VBS, e um e-mail de resumo é enviado para o endereço configurado em **Administrator Mail**. Os lançamentos rejeitados não interrompem a execução (os demais lançamentos continuam sendo enviados) e são tentados novamente na execução seguinte, de modo que um problema transitório no VBS se resolve sozinho quando a conexão volta.

---

### Exportação do Marketplace: Workspace de Centros de Custo {#marketplace-export-cost-centre-workspace}

Um componente separado do Marketplace, **`VBS Time Sheet Cost Centre`** (Workspace, v3, Active, `[VBS] [Integrations] VBS Time Sheet Cost Centre v3 (Workspace) {Active} - Workspace.json`), implementa um mecanismo diferente do envio conduzido por configurações descrito acima: uma view de query dentro do app que produz uma linha de exportação pronta para o VBS por lançamento de timesheet, aparentemente para uma entrega manual/baseada em Excel, e não para o envio automático pela API. A sua própria descrição (armazenada no componente, em português) o apresenta como "Business rules for the VBS Excel integration."

- A query calcula, por lançamento de timesheet: os external ids do usuário e do cliente, os códigos de **Company** e **Division** de destino e um **CostCenter**, usando as tabelas de consulta `LineofBusiness` e `DestinationCostCenter`.
- O roteamento de centros de custo segue a disciplina (tipo de departamento) e a linha de negócio do projeto, com exceções: as divisões sinalizadas com "Don't Use Line of Business" (por exemplo, uma divisão central de produção) e os clientes classificados como `InterCompany` usam, em vez disso, o centro de custo e a filial do próprio usuário; se um projeto não tiver linha de negócio, usa-se a do cliente.
- Os usuários do tipo freelancer são excluídos.
- Apenas as horas aprovadas (`Aprovado = 'S'`) são incluídas, e a linha leva os valores fixos `cod_system = '24'` e `TypeHour = 'D'`.

Isso parece uma customização específica de um cliente, aplicada sobre a integração nativa VBS Timesheet descrita no restante desta página ou como alternativa a ela; não é possível determinar, a partir da exportação, como as duas se relacionam operacionalmente (por exemplo, se este Workspace é usado no lugar do envio pela API para este cliente, ou como uma view manual de conciliação/auditoria).

---

### Bom Saber {#good-to-know}

- Os lançamentos são associados pelo identificador do VBS armazenado no timesheet ou na ausência do Skills Workflow. Ele não deve ser editado manualmente.
- **Check Duplicity** é a rede de segurança para os casos em que um lançamento pode ter chegado ao VBS sem que a confirmação tenha chegado ao Skills Workflow. Com ele ativado, a integração verifica primeiro o VBS em vez de criar um segundo lançamento.
- Os projetos precisam ter a sua referência do VBS para que o tempo detalhado (não agrupado) seja exportado no job certo.
- Como a integração também lê os status de volta, executá-la com mais frequência significa que as equipes veem o status a jusante mais cedo.
