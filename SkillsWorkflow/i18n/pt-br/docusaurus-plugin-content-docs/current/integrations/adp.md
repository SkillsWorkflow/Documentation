---
id:  adp
title: 'ADP'
description: "Integração com a ADP: a ADP coloca arquivos criptografados de funcionários em um servidor FTP, e os novos são criados no Skills Workflow como usuários."
sidebar_label: ADP
---

### Descrição {#description}

Esta é a Documentação de como funciona a Integração entre a ADP e o `Skills Workflow`.

---

### Tecnologia de Troca de Dados {#data-exchange-technology}

A ADP coloca em um Servidor FTP arquivos que contêm informações sobre os funcionários.
Os arquivos são criptografados com um certificado PGP.

---

### Troca de Dados (Para o Skills Workflow) {#data-exchange-to-skills-workflow}

Os dados são trocados com Views disponíveis no sistema.


**Os seguintes campos de Employee podem ser mapeados:** <br />

`Employees` são recebidos pelo Skills Workflow. 

Os novos Employees criados na ADP são criados automaticamente no Skills Workflow como Users e Employees.
Quando um Employee é modificado na ADP, os campos afetados são:
- IsActive 
- Termination Date

Dados de Employees Trocados
Os arquivos de importação contêm os seguintes campos (separados por "|"):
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

Os campos que são preenchidos em Users:
- Name - Gerado com base no "Email" (parte inicial, antes do "@"), substituindo "." por espaços e aplicando a capitalização adequada 
- UserName - Gerado com base no "Email"
- User Type - É definido como "VinculoEmpregaticio"
- Company - Derivado de "Empresa"
- External ID - Definido como "Matr"
- Department - Obtido de "CR"
- Typology - Mapeada usando o Department e "Funcao"
- E-mail - Definido como "Email"
- Hire Date - Definido como "Admissao"
- IsActive - Derivado de "Demissao" quando não está vazio
- SSO Username
- Responsible - O User definido em "Chefia"
- Tax Payer Number - Definido como "Contribuinte"

Os campos que são preenchidos em Employees:
- Name - Definido como "Nome"
- Company - Derivado de "Empresa"
- External ID - Definido como "Matr"
- IsActive - Derivado de "Demissao" quando não está vazio

As seguintes entidades são criadas se não existirem:
- Department
- Typologies
- User Types

Os funcionários desligados serão inativados automaticamente no Skills Workflow.
O SSO Username será preenchido com o e-mail vindo da ADP.

---

### Conclusão {#conclusion}

O conteúdo deste documento cria a base para a metodologia de comunicação de dados e processos entre o Skills Workflow e os Clientes. As transferências de dados e processos conhecidas atualmente estão contidas neste documento, mas outras podem ser criadas à medida que forem descobertas necessidades adicionais de dados e processos.
