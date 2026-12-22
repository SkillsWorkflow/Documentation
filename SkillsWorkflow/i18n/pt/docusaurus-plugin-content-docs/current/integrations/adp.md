---
id:  adp
title: 'ADP'
description: "Integração com o ADP: o ADP coloca ficheiros de colaboradores encriptados num servidor FTP, e os novos colaboradores são criados como Users e Employees."
sidebar_label: ADP
---

### Descrição {#description}

Esta é a documentação de como funciona a integração entre o ADP e o `Skills Workflow`.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

O ADP coloca num servidor FTP ficheiros que contêm informação sobre os colaboradores.
Os ficheiros são encriptados com um certificado PGP.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

Os dados são trocados com Views disponíveis no sistema.


**Podem ser mapeados os seguintes campos de Employee:** <br />

Os `Employees` são recebidos pelo Skills Workflow. 

Os novos Employees criados no ADP são criados automaticamente no Skills Workflow como Users e Employees.
Quando um Employee é modificado no ADP, os campos afetados são:
- IsActive 
- Termination Date

Dados de Employees trocados
Os ficheiros de importação contêm os seguintes campos (separados por "|"):
- Matr
- Nome
- Empresa
- CR
- CRNome
- Funcao
- Chefia
- VinculoEmpregaticio
- Nascto
- EMail
- Telefone
- Contribuinte
- Pais
- Naturalidade
- Admissao
- Demissao

Os campos preenchidos em Users:
- Name - Gerado com base no "Email" (parte inicial, antes do "@"), substituindo "." por espaços e aplicando maiúsculas iniciais 
- UserName - Gerado com base no "Email"
- User Type - Definido com "VinculoEmpregaticio"
- Company - Derivado de "Empresa"
- External ID - Definido com "Matr"
- Department - Obtido de "CR"
- Typology - Mapeada usando o Department e "Funcao"
- E-mail - Definido com "Email"
- Hire Date - Definido com "Admissao"
- IsActive - Derivado de "Demissao" quando não está vazio
- SSO Username
- Responsible - O User indicado em "Chefia"
- Tax Payer Number - Definido com "Contribuinte"

Os campos preenchidos em Employees:
- Name - Definido com "Nome"
- Company - Derivado de "Empresa"
- External ID - Definido com "Matr"
- IsActive - Derivado de "Demissao" quando não está vazio

As seguintes entidades são criadas se não existirem:
- Department
- Typologies
- User Types

Os colaboradores que cessaram funções são inativados automaticamente no Skills Workflow.
O SSO Username é preenchido com o e-mail vindo do ADP.

---

### Conclusão {#conclusion}

O conteúdo deste documento estabelece a base da metodologia de comunicação de dados e processos entre o Skills Workflow e os Clientes. As transferências de dados e processos atualmente conhecidas estão contidas neste documento, mas podem ser criadas outras à medida que forem identificadas necessidades adicionais de dados e processos.
