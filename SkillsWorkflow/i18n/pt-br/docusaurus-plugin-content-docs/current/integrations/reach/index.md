---
title: 'Reach'
description: "Integração Reach (SAP SuccessFactors): provisionamento de usuários no Skills Workflow a partir de arquivos CSV entregues por SFTP."
sidebar_label: Reach
sidebar_position: 1
---

### Descrição {#description}

O Reach (SAP SuccessFactors) é o sistema de RH da agência. Esta integração cuida do provisionamento de usuários: as pessoas que existem no RH são as pessoas que existem no Skills Workflow, mantidas atualizadas à medida que entram, mudam e saem, sem que o RH ou a TI mantenham uma segunda lista.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

Os dados trafegam como **arquivos CSV em um servidor SFTP**. O servidor é configurado pela agência, que fornece as credenciais ao Skills Workflow.

Os arquivos são separados por finalidade:

- Os arquivos que transportam dados vão para o diretório **Data**.
- Os arquivos que solicitam um processo vão para o diretório **Process**.

Cada nome de arquivo identifica quem o originou e o que ele contém, de modo que os dois lados conseguem dizer de imediato se um arquivo é de entrada, de saída, de dados, um comando de processo ou um resultado. O formato exato está na referência técnica.

---

### O Que É Trocado {#what-is-exchanged}

**User Accounts**: o registro de pessoas que provisiona e mantém os usuários no Skills Workflow.

Os dados do Reach são capturados uma vez por dia, e o arquivo é entregue pelo menos uma vez por dia, às vezes mais. Cada entrega contém **apenas os usuários cujos dados mudaram**, o que mantém os arquivos pequenos e o processamento rápido. Cada novo arquivo substitui as informações dos anteriores.

---

### O Que a Agência Precisa Fornecer {#what-the-agency-needs-to-provide}

- Um servidor SFTP com os diretórios **Data** e **Process**, e credenciais para o Skills Workflow.
- A exportação de usuários do Reach entregue no diretório Data, seguindo a convenção de nomenclatura de arquivos combinada.
- Um acordo sobre qual identificador liga uma pessoa entre os dois sistemas.

---

### Bom Saber {#good-to-know}

- O Reach é a fonte de verdade dos dados de pessoas que envia. Alterações manuais nesses campos no Skills Workflow serão sobrescritas pelo próximo arquivo.
- Os arquivos são consumidos e removidos depois de processados, independentemente do resultado.
- O sufixo do nome do arquivo é um carimbo de data e hora, que determina a ordem de processamento quando há vários arquivos aguardando, de modo que uma entrega atrasada ainda é aplicada na sequência certa.
- Como apenas os usuários alterados são enviados, uma pessoa ausente de um arquivo não foi removida; ela simplesmente não mudou.

---

Para as regras de nomenclatura de arquivos, os modelos CSV e as descrições campo a campo, consulte a **[Referência Técnica](./reference)**.
