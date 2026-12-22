---
title: Integrações
description: "Todas as integrações disponíveis do Skills Workflow, o que cada uma abrange e em que sentido circulam os dados."
sidebar_label: Visão geral
---

O Skills Workflow liga-se aos sistemas que uma agência já utiliza (o ERP em que a área financeira trabalha, o sistema de RH que é dono das pessoas, a ferramenta de proofing em que os criativos fazem a revisão, o armazenamento onde vivem os ficheiros) para que cada informação seja mantida num único sítio e partilhada em todos os locais onde é necessária.

Esta página lista todas as integrações disponíveis, o que cada uma abrange e em que sentido circulam os dados.

---

### Como Ler a Coluna Direção {#how-to-read-the-direction-column}

| Direção | Significado |
| --- | --- |
| **Entrada** | O outro sistema é a fonte de verdade; o Skills Workflow segue-o |
| **Saída** | O Skills Workflow é a fonte de verdade; o outro sistema recebe os dados |
| **Ambos** | Cada sistema é dono de parte da troca; a página explica qual |

---

### ERP, Finanças e Dados Mestre {#erp-finance--master-data}

| Integração | O que abrange | Direção |
| --- | --- | --- |
| [AdnNet](adnet) | Entrada de clientes e fornecedores; saída de jobs, faturas e faturas de fornecedor | Ambos |
| [AdSolutions](./adsolutions) | Entrada de clientes, produtos, fornecedores e serviços a partir do AdIntegra; saída de jobs e projetos quando deixam de estar em rascunho | Ambos |
| [Banco Central do Brasil](/docs/integrations/banco-central-brazil) | Taxas de câmbio diárias (compra e venda, face ao BRL) de todas as moedas registadas, a partir do boletim de fecho do BCB | Entrada |
| [Granatum](./granatum) | Entrada de clientes, fornecedores e produtos; faturas e ordens de compra aprovadas lançadas à saída como movimentos financeiros | Ambos |
| [Jasmin](./jasmin) | Entrada de clientes, fornecedores e dados de referência a partir do ERP Jasmin da Primavera; saída de faturas, ordens de compra e faturas de fornecedor (notas de crédito a clientes construídas mas atualmente desativadas) | Ambos |
| [Kamul](./kamul) | Entrada de marcas, clientes, produtos e fornecedores; saída de faturas e ordens de compra, com o estado consultado de volta | Ambos |
| [Media360](media360) | Entrada de clientes e fornecedores; saída de serviços, projetos, contratos, faturas, notas de crédito, faturas de fornecedor e notas | Ambos |
| [MMS](mms) | Carregamento de dados mestre: clientes, produtos, fornecedores, serviços e utilizadores | Entrada |
| [Omie](./omie) | Saída diária de clientes para o Omie; saída de faturas como ordens de serviço, com a NFS-e emitida lida de volta | Ambos |
| [Primavera](./primavera) | Entrada de dados mestre financeiros; saída de faturas, notas de crédito, despesas, ordens de compra, faturas de fornecedor e notas | Ambos |
| [Publi](./publi) | Um orçamento de meios aprovado enviado para o Publi como um "orçamento" | Saída |
| [Sage](./sage) | Entrada de dados mestre financeiros; saída de faturas, notas de crédito, despesas, ordens de compra, faturas de fornecedor e notas | Ambos |
| [TOConline](toconline) | Faturas, notas de crédito a clientes e faturas de fornecedor aprovadas emitidas no TOConline, com o número do documento escrito de volta; clientes, fornecedores, serviços e impostos mantidos sincronizados | Ambos |
| [VBD](vbd) | O Skills Workflow consulta um feed VBD externo e cria clientes/projetos a partir dele | Entrada |
| [VBS](vbs) | Ciclo comercial e financeiro completo, com cada fluxo ativável por empresa | Ambos |
| [WK Radar](./wk-radar) | Entrada de clientes, fornecedores e serviços; saída de faturas e faturas de fornecedor (envio de faturas atualmente desativado) | Ambos |
| [iSAP](./isap) | Entrada de colaboradores, clientes e produtos; jobs nos dois sentidos, incluindo o fecho | Ambos |

---

### Gestão de Jobs e Produção {#job--production-management}

| Integração | O que abrange | Direção |
| --- | --- | --- |
| [7Log](./7log) | Jobs do 7Log criados/atualizados como projetos, com consulta de 15 em 15 minutos | Entrada |
| [Active Collab](./active-collab) | Tarefas do ActiveCollab espelhadas como jobs: criação, atualizações, fase, comentários e anexos | Entrada |
| [Automations: Generic Create Project](./automations) | Um endpoint de entrada genérico, protegido por credenciais, que qualquer sistema pode chamar para criar um projeto | Entrada |
| [Azure DevOps](./azure-devops) | Cria um work item do Azure DevOps para um deliverable e mantém o seu estado sincronizado com a fase do job | Saída |
| [CETA](./ceta) | Saída de clientes, produtos e timesheets aprovados; entrada de projetos e jobs | Ambos |
| [Client and Agencies](./client-and-agencies) | Sincronização de jobs/projetos/comentários entre o tenant Skills Workflow de uma agência e o do seu cliente: ambas as metades | Ambos |
| [HubSpot](./hubspot) | Os negócios ganhos/atualizados do HubSpot (um pipeline) tornam-se projetos e mantêm-se sincronizados como tal | Entrada |
| [JAM](./jam) | Saída de clientes, produtos, projetos e jobs; entrada de alterações de estado, atribuições e ficheiros | Ambos |
| [Visto](./visto) | Sincronização de fases de produção gráfica com o Visto: atualizações de fase à entrada; lado de saída entregue através do [Zappier](./zappier) | Ambos |
| [WMS](./wms) | Sincronização bidirecional de jobs/projetos/briefs/comentários/atribuições/produtos com um Work Management System externo | Ambos |
| [Zappier](./zappier) | Entrega os payloads de job/alteração de fase do Visto através de um webhook do Zapier: a metade de saída do [Visto](./visto) | Saída |

---

### RH e Pessoas {#hr--people}

| Integração | O que abrange | Direção |
| --- | --- | --- |
| [ADP](adp) | Provisionamento de colaboradores a partir dos ficheiros de processamento salarial da ADP | Entrada |
| [CS](cs) | Provisionamento e cessações de colaboradores a partir do Career Settings | Entrada |
| [EAS](./eas) | Utilizadores, ausências, timesheets, clientes, produtos e job jackets | Ambos |
| [HR-Link](hr-link) | Provisionamento de colaboradores a partir dos dados pessoais e de função do HR-Link | Entrada |
| [Reach](./reach) | Provisionamento de utilizadores a partir do SAP SuccessFactors | Entrada |
| [UtilPro](./utilpro) | Provisionamento de colaboradores, incluindo regras de tempo de trabalho | Entrada |
| [Workday Informatica](./workday-informatica) | Ausências e períodos de ausência do Workday, sincronizados diariamente / de 6 em 6 horas | Entrada |

---

### Tempo e Timesheets {#time--timesheets}

| Integração | O que abrange | Direção |
| --- | --- | --- |
| [VBS Timesheet](vbs-timesheet) | Saída de tempo e ausências para o VBS, com o estado lido de volta; inclui também uma vista de exportação de centros de custo específica de um cliente | Ambos |
| [GSP Timesheet Importer](gsp-dynamic-timesheet-importer) | Relatório de timesheets do Dynamics carregado para reporting | Entrada |
| [Timely](./timely) | Clientes/projetos/atribuições/tipos de trabalho sincronizados com o Timely; as horas registadas no Timely tornam-se timesheets (existem dois mecanismos de sincronização paralelos; consulte a página) | Ambos |

---

### Criatividade e Colaboração {#creative--collaboration}

| Integração | O que abrange | Direção |
| --- | --- | --- |
| [ZiFlow](ziflow) | As decisões de proof movem a fase do deliverable; os proofs também podem ser criados, vistos e geridos a partir do Skills Workflow | Ambos |
| [Microsoft Teams](microsoft-teams) | Publica um cartão num canal do Teams em qualquer evento configurado | Saída |
| [Cloud Storage](cloud-storage/box) | Box, Google Drive e SharePoint: pastas, carregamentos e pré-visualizações (criação automática de pastas de cliente atualmente desativada) | Ambos |
| [Sitecore](./sitecore) | Painel de submissão de order briefs e um painel de biblioteca de assets estreitamente relacionado com o [Swivle](./swivle) | Ambos |
| [Swivle](./swivle) | Painel de pesquisa/navegação/carrinho da biblioteca de assets incorporado num Request | Entrada |
| [Siphon](./siphon) | Encaminha os dados de um brief aprovado para um webhook externo, provavelmente para criar uma ligação partilhada do Swivle | Saída |

---

### Identidade e Acesso {#identity--access}

| Integração | O que abrange | Direção |
| --- | --- | --- |
| [Single Sign-On](./single-sign-on-sso) | Autenticação SAML 2.0 através do Google Suite, do Microsoft Entra ou do Okta | — |
| [Azure AD Blocker](azure-ad-blocker) | Bloqueia as contas Azure AD dos utilizadores com timesheets em atraso e desbloqueia-as a pedido | Saída |

---

### Reporting e Dados {#reporting--data}

| Integração | O que abrange | Direção |
| --- | --- | --- |
| [Power BI](powerbi) | Exportações agendadas de queries como origens de dados do Power BI | Saída |
| [Google Data Studio](google-data-studio) | Queries de extração de dados carregadas no Google BigQuery para reporting no Google Data Studio (Looker Studio) | Saída |
| [Custom Table Importer](custom-table-importer) | Ficheiros Excel carregados em custom tables | Entrada |
| [API](api) | A Integration API e a Client API do Skills Workflow | Ambos |

---

### Referências Cruzadas {#cross-references}

Alguns componentes e ligações abrangem mais do que uma página de integração desta lista:

| Componentes | Onde está documentado | O que os liga |
| --- | --- | --- |
| Módulo `Client and Agencies (Agency)` ↔ módulo `Client and Agencies (Client)` | [Client and Agencies](./client-and-agencies) | Dois tenants Skills Workflow (o de uma agência e o do seu cliente) que chamam os endpoints de integration-workflow um do outro para manter jobs/projetos/comentários sincronizados. Entregues como dois pacotes do Marketplace, documentados como uma única integração. |
| Módulo `WMS (Server)` ↔ módulo `WMS (Client)` | [WMS](./wms) | Duas metades de uma ponte para um Work Management System, que partilham a mesma credencial de webhook `x-shared-secret`. Entregues como dois pacotes do Marketplace, documentados como uma única integração. |
| Módulo `Visto` ↔ módulo `Zappier` | [Visto](./visto), [Zappier](./zappier) | Os componentes do pacote `Zappier` do Marketplace têm os nomes internos `Visto-StageChanged` / `Visto-JobStageUpdate-Get` / `Visto-JobById-Get`; apesar do nome do pacote, é a metade de saída da integração Visto, que entrega dados de jobs/fases ao Visto através de um catch-hook do Zapier. |
| Módulo `Sitecore` ↔ módulo `Swivle` | [Sitecore](./sitecore), [Swivle](./swivle) | Os Workspaces `Content Library` de ambos os módulos chamam as mesmas automações de integration-workflow subjacentes (pesquisa de assets, filtros) para o que parece ser o mesmo DAM. |
| Módulo `Box` ↔ módulo `Ziflow` | [Cloud Storage: Box](cloud-storage/box), [ZiFlow](ziflow) | A `Box - Ziflow - Create temporary shared link` cria ligações temporárias a ficheiros do Box, utilizadas para alimentar pré-visualizações nos proofs do ZiFlow. |
| Módulo `SQL Server` | [VBD](vbd) | Todos os componentes do módulo `SQL Server` da exportação do Marketplace têm o nome interno `VBD - ...`; está documentado na página VBD existente, cuja direção foi corrigida de "o Skills Workflow publica" para "o Skills Workflow consulta um feed VBD externo" com base na exportação. |
| `AdSolutions` vs `AdnNet` | [AdSolutions](./adsolutions), [AdnNet](adnet) | **Não são a mesma integração**, apesar do nome semelhante: a `AdSolutions` liga-se ao "AdIntegra" (um sistema externo diferente); é referido aqui apenas para evitar que as duas sejam confundidas. |

---

### Páginas de Produto e Referências Técnicas {#product-pages-and-technical-references}

Cada integração tem uma **página de produto**: é para ela que as tabelas acima remetem. Explica aquilo de que a integração trata, o que a agência tem de fornecer e o que pode ser configurado.

A maioria das páginas inclui também uma secção de **Referência Técnica** (ou, em algumas, uma página de Referência Técnica separada): a especificação de interface, com componentes, fluxo de dados, endpoints externos e configuração. Destina-se à equipa que implementa a troca de dados ou resolve problemas nela, e não é necessária para compreender ou configurar a integração.
