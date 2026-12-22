---
title: 'Reach'
description: "Integração Reach (SAP SuccessFactors): provisionamento de utilizadores no Skills Workflow a partir de ficheiros CSV entregues por SFTP."
sidebar_label: Reach
sidebar_position: 1
---

### Descrição {#description}

O Reach (SAP SuccessFactors) é o sistema de RH da agência. Esta integração trata do provisionamento de utilizadores: as pessoas que existem nos RH são as pessoas que existem no Skills Workflow, mantidas atualizadas à medida que entram, mudam e saem, sem que os RH ou o IT mantenham uma segunda lista.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

Os dados circulam como **ficheiros CSV através de um servidor SFTP**. O servidor é configurado pela agência, que fornece as credenciais ao Skills Workflow.

Os ficheiros são separados por finalidade:

- Os ficheiros que transportam dados vão para o diretório **Data**.
- Os ficheiros que pedem um processo vão para o diretório **Process**.

Cada nome de ficheiro identifica quem o originou e o que contém, pelo que ambos os lados conseguem perceber de imediato se um ficheiro é de entrada, de saída, de dados, um comando de processo ou um resultado. O formato exato está na referência técnica.

---

### O Que É Trocado {#what-is-exchanged}

**User Accounts**: o registo de pessoas que provisiona e mantém os utilizadores no Skills Workflow.

Os dados do Reach são recolhidos uma vez por dia, e o ficheiro é entregue pelo menos uma vez por dia, por vezes mais. Cada entrega contém **apenas os utilizadores cujos dados mudaram**, o que mantém os ficheiros pequenos e o processamento rápido. Cada novo ficheiro substitui a informação dos anteriores.

---

### O Que a Agência Tem de Fornecer {#what-the-agency-needs-to-provide}

- Um servidor SFTP com os diretórios **Data** e **Process**, e credenciais para o Skills Workflow.
- A exportação de utilizadores do Reach entregue no diretório Data, seguindo a convenção de nomenclatura de ficheiros acordada.
- Acordo sobre que identificador liga uma pessoa entre os dois sistemas.

---

### Bom Saber {#good-to-know}

- O Reach é a fonte de verdade dos dados de pessoas que envia. As alterações manuais feitas a esses campos no Skills Workflow serão substituídas pelo ficheiro seguinte.
- Os ficheiros são consumidos e removidos depois de processados, independentemente do resultado.
- O sufixo do nome do ficheiro é um carimbo temporal, que determina a ordem de processamento quando há vários ficheiros à espera, pelo que uma entrega atrasada continua a ser aplicada na sequência certa.
- Como só são enviados os utilizadores alterados, uma pessoa que falte num ficheiro não foi removida; simplesmente não mudou.

---

Para as regras de nomenclatura de ficheiros, os modelos CSV e as descrições campo a campo, consulte a **[Referência Técnica](./reference)**.
