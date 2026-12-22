---
id:  adp
title: 'ADP'
description: "Integración con ADP: ADP deja archivos de empleados cifrados en un servidor FTP y los nuevos empleados se crean en Skills Workflow como usuarios y empleados."
sidebar_label: ADP
---

### Descripción {#description}

Esta es la Documentación de cómo funciona la Integración entre ADP y `Skills Workflow`.

---

### Tecnología de Intercambio de Datos {#data-exchange-technology}

ADP deja en un Servidor FTP archivos que contienen información sobre los empleados.
Los archivos están cifrados con un certificado PGP.

---

### Intercambio de Datos (Hacia Skills Workflow) {#data-exchange-to-skills-workflow}

Los datos se intercambian con Vistas disponibles en el sistema.


**Se pueden asignar los siguientes campos de Employee:** <br />

Skills Workflow recibe los `Employees`. 

Los nuevos Employees creados en ADP se crean automáticamente en Skills Workflow como Users y Employees.
Cuando un Employee se modifica en ADP, los campos afectados son:
- IsActive 
- Termination Date

Datos de Employees Intercambiados
Los archivos de importación contienen los siguientes campos (separados por "|"):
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

Los campos que se rellenan en Users:
- Name - Se genera a partir de "Email" (la parte inicial, antes de la "@"), sustituyendo "." por espacios y aplicando las mayúsculas y minúsculas adecuadas 
- UserName - Se genera a partir de "Email"
- User Type - Se establece en "VinculoEmpregaticio"
- Company - Se deriva de "Empresa"
- External ID - Se establece en "Matr"
- Department - Se toma de "CR"
- Typology - Se asigna usando Department y "Funcao"
- E-mail - Se establece en "Email"
- Hire Date - Se establece en "Admissao"
- IsActive - Se deriva de "Demissao" cuando no está vacío
- SSO Username
- Responsible - El User indicado en "Chefia"
- Tax Payer Number - Se establece en "Contribuinte"

Los campos que se rellenan en Employees:
- Name - Se establece en "Nome"
- Company - Se deriva de "Empresa"
- External ID - Se establece en "Matr"
- IsActive - Se deriva de "Demissao" cuando no está vacío

Las siguientes entidades se crean si no existen:
- Department
- Typologies
- User Types

Los empleados dados de baja se desactivarán automáticamente en Skills Workflow.
SSO Username se rellenará con el correo electrónico procedente de ADP.

---

### Conclusión {#conclusion}

El contenido de este documento sienta las bases de la metodología de comunicación de datos y procesos entre Skills Workflow y los Clientes. Las transferencias de datos y procesos conocidas actualmente están recogidas en este documento, pero pueden crearse más a medida que se descubran nuevas necesidades de datos y procesos.
