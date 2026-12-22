---
title: Integrações
description: "Todas as integrações disponíveis do Skills Workflow, o que cada uma cobre e em que sentido os dados fluem."
sidebar_label: Visão geral
---

O Skills Workflow se conecta aos sistemas que uma agência já utiliza (o ERP em que o financeiro trabalha, o sistema de RH que é dono das pessoas, a ferramenta de aprovação em que os criativos revisam, o armazenamento em que os arquivos ficam), de modo que cada informação é mantida em um só lugar e compartilhada em todos os lugares em que é necessária.

Esta página lista todas as integrações disponíveis, o que cada uma cobre e em que sentido os dados fluem.

---

### Como Ler a Coluna Direção {#how-to-read-the-direction-column}

| Direção | Significado |
| --- | --- |
| **In** | O outro sistema é a fonte de verdade; o Skills Workflow o acompanha |
| **Out** | O Skills Workflow é a fonte de verdade; o outro sistema recebe os dados |
| **Both** | Cada sistema é dono de uma parte da troca; a página explica qual |

---

### ERP, Finanças e Dados Mestres {#erp-finance--master-data}

| Integração | O que cobre | Direção |
| --- | --- | --- |
| [AdnNet](adnet) | Entrada de clientes e fornecedores; saída de jobs, faturas e faturas de fornecedor | Both |
| [AdSolutions](./adsolutions) | Entrada de clientes, produtos, fornecedores e serviços a partir do AdIntegra; saída de jobs e projetos quando deixam o rascunho | Both |
| [Banco Central do Brasil](/docs/integrations/banco-central-brazil) | Taxas de câmbio diárias (compra e venda, em relação ao BRL) de todas as moedas cadastradas, a partir do boletim de fechamento do BCB | In |
| [Granatum](./granatum) | Entrada de clientes, fornecedores e produtos; saída de faturas e ordens de compra aprovadas, lançadas como lançamentos financeiros | Both |
| [Jasmin](./jasmin) | Entrada de clientes, fornecedores e dados de referência a partir do ERP Jasmin da Primavera; saída de faturas, ordens de compra e faturas de fornecedor (notas de crédito de cliente construídas, mas atualmente desativadas) | Both |
| [Kamul](./kamul) | Entrada de marcas, clientes, produtos e fornecedores; saída de faturas e ordens de compra, com o status consultado de volta | Both |
| [Media360](media360) | Entrada de clientes e fornecedores; saída de serviços, projetos, contratos, faturas, notas de crédito, faturas de fornecedor e notas | Both |
| [MMS](mms) | Carga de dados mestres: clientes, produtos, fornecedores, serviços e usuários | In |
| [Omie](./omie) | Saída diária de clientes para o Omie; saída de faturas como ordens de serviço, com a nota fiscal NFS-e emitida lida de volta | Both |
| [Primavera](./primavera) | Entrada de dados mestres financeiros; saída de faturas, notas de crédito, despesas, ordens de compra, faturas de fornecedor e notas | Both |
| [Publi](./publi) | Um orçamento de mídia aprovado enviado ao Publi como um "orçamento" | Out |
| [Sage](./sage) | Entrada de dados mestres financeiros; saída de faturas, notas de crédito, despesas, ordens de compra, faturas de fornecedor e notas | Both |
| [TOConline](toconline) | Faturas, notas de crédito de cliente e faturas de fornecedor aprovadas emitidas no TOConline, com o número do documento gravado de volta; clientes, fornecedores, serviços e impostos mantidos em sincronia | Both |
| [VBD](vbd) | O Skills Workflow consulta um feed VBD externo e cria clientes/projetos a partir dele | In |
| [VBS](vbs) | Ciclo comercial e financeiro completo, com cada fluxo ativável por empresa | Both |
| [WK Radar](./wk-radar) | Entrada de clientes, fornecedores e serviços; saída de faturas e faturas de fornecedor (entrega de faturas atualmente desativada) | Both |
| [iSAP](./isap) | Entrada de funcionários, clientes e produtos; jobs nos dois sentidos, incluindo o encerramento | Both |

---

### Gestão de Jobs e Produção {#job--production-management}

| Integração | O que cobre | Direção |
| --- | --- | --- |
| [7Log](./7log) | Jobs do 7Log criados/atualizados como projetos, em uma consulta a cada 15 minutos | In |
| [Active Collab](./active-collab) | Tarefas do ActiveCollab espelhadas como jobs: criação, atualizações, etapa, comentários e anexos | In |
| [Automations: Generic Create Project](./automations) | Um endpoint de entrada genérico, protegido por credenciais, que qualquer sistema pode chamar para criar um projeto | In |
| [Azure DevOps](./azure-devops) | Cria um work item do Azure DevOps para um entregável e mantém o seu status sincronizado com a etapa do job | Out |
| [CETA](./ceta) | Saída de clientes, produtos e timesheets aprovados; entrada de projetos e jobs | Both |
| [Client and Agencies](./client-and-agencies) | Sincronização de jobs/projetos/comentários entre o tenant do Skills Workflow de uma agência e o do seu cliente, nas duas metades | Both |
| [HubSpot](./hubspot) | Negócios ganhos/atualizados do HubSpot (um pipeline) se tornam projetos e ficam sincronizados como tal | In |
| [JAM](./jam) | Saída de clientes, produtos, projetos e jobs; entrada de mudanças de status, atribuições e arquivos | Both |
| [Visto](./visto) | Sincronização de etapas de produção gráfica com o Visto: atualizações de etapa de entrada; lado de saída entregue via [Zappier](./zappier) | Both |
| [WMS](./wms) | Sincronização bidirecional de jobs/projetos/briefs/comentários/atribuições/produtos com um Work Management System externo | Both |
| [Zappier](./zappier) | Entrega os payloads de job/mudança de etapa do Visto por um webhook do Zapier: a metade de saída do [Visto](./visto) | Out |

---

### RH e Pessoas {#hr--people}

| Integração | O que cobre | Direção |
| --- | --- | --- |
| [ADP](adp) | Provisionamento de funcionários a partir dos arquivos de folha de pagamento do ADP | In |
| [CS](cs) | Provisionamento e desligamentos de funcionários a partir do Career Settings | In |
| [EAS](./eas) | Usuários, ausências, timesheets, clientes, produtos e job jackets | Both |
| [HR-Link](hr-link) | Provisionamento de funcionários a partir dos dados pessoais e de cargo do HR-Link | In |
| [Reach](./reach) | Provisionamento de usuários a partir do SAP SuccessFactors | In |
| [UtilPro](./utilpro) | Provisionamento de funcionários, incluindo as regras de tempo de trabalho | In |
| [Workday Informatica](./workday-informatica) | Ausências e períodos de licença do Workday, sincronizados diariamente / a cada 6 horas | In |

---

### Tempo e Timesheets {#time--timesheets}

| Integração | O que cobre | Direção |
| --- | --- | --- |
| [VBS Timesheet](vbs-timesheet) | Saída de tempo e ausências para o VBS, com o status lido de volta; inclui também uma view de exportação de centros de custo específica de um cliente | Both |
| [GSP Timesheet Importer](gsp-dynamic-timesheet-importer) | Relatório de timesheets do Dynamics carregado para relatórios | In |
| [Timely](./timely) | Clientes/projetos/atribuições/tipos de trabalho sincronizados com o Timely; as horas registradas no Timely se tornam timesheets (existem dois mecanismos de sincronização paralelos; consulte a página) | Both |

---

### Criação e Colaboração {#creative--collaboration}

| Integração | O que cobre | Direção |
| --- | --- | --- |
| [ZiFlow](ziflow) | As decisões das provas movem a etapa do entregável; as provas também podem ser criadas, visualizadas e gerenciadas a partir do Skills Workflow | Both |
| [Microsoft Teams](microsoft-teams) | Publica um cartão em um canal do Teams em qualquer evento configurado | Out |
| [Cloud Storage](cloud-storage/box) | Box, Google Drive e SharePoint: pastas, uploads e pré-visualizações (criação automática da pasta do cliente atualmente desativada) | Both |
| [Sitecore](./sitecore) | Painel de envio de order brief mais um painel de biblioteca de ativos intimamente relacionado ao [Swivle](./swivle) | Both |
| [Swivle](./swivle) | Painel de busca/navegação/carrinho da biblioteca de ativos incorporado em um Request | In |
| [Siphon](./siphon) | Encaminha os dados de um brief aprovado para um webhook externo, provavelmente para criar um link compartilhado do Swivle | Out |

---

### Identidade e Acesso {#identity--access}

| Integração | O que cobre | Direção |
| --- | --- | --- |
| [Single Sign-On](./single-sign-on-sso) | Autenticação SAML 2.0 via Google Suite, Microsoft Entra ou Okta | — |
| [Azure AD Blocker](azure-ad-blocker) | Bloqueia as contas do Azure AD dos usuários em atraso com os timesheets e as desbloqueia mediante solicitação | Out |

---

### Relatórios e Dados {#reporting--data}

| Integração | O que cobre | Direção |
| --- | --- | --- |
| [Power BI](powerbi) | Exportações agendadas de queries como fontes de dados do Power BI | Out |
| [Google Data Studio](google-data-studio) | Queries de extração de dados carregadas no Google BigQuery para relatórios no Google Data Studio (Looker Studio) | Out |
| [Custom Table Importer](custom-table-importer) | Arquivos Excel carregados em custom tables | In |
| [API](api) | A Integration API e a Client API do Skills Workflow | Both |

---

### Referências Cruzadas {#cross-references}

Alguns componentes e conexões abrangem mais de uma página de integração desta lista:

| Componentes | Onde está documentado | O que os liga |
| --- | --- | --- |
| Módulo `Client and Agencies (Agency)` ↔ módulo `Client and Agencies (Client)` | [Client and Agencies](./client-and-agencies) | Dois tenants do Skills Workflow (o de uma agência e o do seu cliente) chamando os endpoints de integration-workflow um do outro para manter jobs/projetos/comentários em sincronia. Entregue como dois pacotes do Marketplace, documentado como uma única integração. |
| Módulo `WMS (Server)` ↔ módulo `WMS (Client)` | [WMS](./wms) | Duas metades de uma ponte para um Work Management System, compartilhando a mesma credencial de webhook `x-shared-secret`. Entregue como dois pacotes do Marketplace, documentado como uma única integração. |
| Módulo `Visto` ↔ módulo `Zappier` | [Visto](./visto), [Zappier](./zappier) | Os componentes do pacote `Zappier` do Marketplace têm os nomes internos `Visto-StageChanged` / `Visto-JobStageUpdate-Get` / `Visto-JobById-Get`; apesar do nome do pacote, ele é a metade de saída da integração Visto, entregando dados de job/etapa ao Visto por um catch-hook do Zapier. |
| Módulo `Sitecore` ↔ módulo `Swivle` | [Sitecore](./sitecore), [Swivle](./swivle) | Os Workspaces `Content Library` dos dois módulos chamam as mesmas automações de integration-workflow subjacentes (busca de ativos, filtros) para o que parece ser o mesmo DAM. |
| Módulo `Box` ↔ módulo `Ziflow` | [Cloud Storage: Box](cloud-storage/box), [ZiFlow](ziflow) | `Box - Ziflow - Create temporary shared link` cria links temporários de arquivos do Box usados para alimentar pré-visualizações nas provas do ZiFlow. |
| Módulo `SQL Server` | [VBD](vbd) | Todos os componentes do módulo `SQL Server` da exportação do Marketplace têm o nome interno `VBD - ...`; ele está documentado na página VBD existente, cuja direção foi corrigida de "o Skills Workflow publica" para "o Skills Workflow consulta um feed VBD externo" com base na exportação. |
| `AdSolutions` vs `AdnNet` | [AdSolutions](./adsolutions), [AdnNet](adnet) | **Não são a mesma integração**, apesar do nome parecido: o `AdSolutions` se conecta ao "AdIntegra" (um sistema externo diferente); mencionado aqui apenas para evitar que os dois sejam confundidos. |

---

### Páginas de Produto e Referências Técnicas {#product-pages-and-technical-references}

Toda integração tem uma **página de produto**; é para ela que as tabelas acima apontam. Ela explica do que a integração cuida, o que a agência precisa fornecer e o que pode ser configurado.

A maioria das páginas também inclui uma seção de **Referência Técnica** (ou, em algumas, uma página separada de Referência Técnica): a especificação de interface, com componentes, fluxo de dados, endpoints externos e configuração. Ela é escrita para a equipe que implementa ou soluciona problemas da troca de dados, e não é necessária para entender ou configurar a integração.
