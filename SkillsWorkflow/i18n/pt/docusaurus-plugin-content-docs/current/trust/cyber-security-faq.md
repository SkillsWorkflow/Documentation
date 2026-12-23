---
id: cyber-security-faq
title: FAQ de Cibersegurança
description: "Este documento responde às perguntas mais frequentes sobre as nossas políticas, práticas e certificações de Cibersegurança."
sidebar_label: FAQ de Cibersegurança
---

## Visão geral {#overview}

Este documento responde às perguntas mais frequentes sobre as nossas políticas, práticas e certificações de Cibersegurança. Destina-se a ajudar os clientes e as partes interessadas a compreender como o Skills Workflow garante a confidencialidade, a integridade e a disponibilidade dos seus sistemas e dos dados dos clientes.

---

## Certificações e conformidade {#certifications-and-compliance}

- **O Skills Workflow possui certificações de terceiros, como a ISO 27001 ou o SOC 2?**  
  Sim. Temos certificados de segurança de terceiros.

- **Existem auditorias de segurança ou testes de intrusão?**  
  Sim. Realizamos anualmente testes de intrusão por terceiros e fazemos regularmente análise estática de código.

- **Seguem um SDLC formal com revisões de segurança?**  
  Sim. A segurança está integrada em todo o nosso SDLC, incluindo revisões de código seguro e a correção de vulnerabilidades antes da implementação em produção.

---

## Proteção de dados {#data-protection}

- **Os dados dos clientes são utilizados em ambientes de desenvolvimento ou de teste?**  
  Não. Os dados dos clientes nunca são utilizados fora do ambiente de produção.

- **Os ambientes de desenvolvimento, teste e produção estão segregados?**  
  Sim. Mantemos uma separação rigorosa dos ambientes para reduzir o risco e garantir a estabilidade.

- **Os dados em repouso são encriptados?**  
  Sim. O Microsoft Azure utiliza Transparent Data Encryption (TDE) para proteger todos os dados em repouso.

- **Os dados em trânsito são encriptados?**  
  Sim. Todos os dados em trânsito são encriptados com HTTPS e TLS 1.3.

- **Os dados de um cliente estão logicamente separados dos dados dos outros clientes?**  
  Sim. Os dados de cada cliente estão logicamente segregados para garantir a privacidade e o isolamento.

- **As cópias de segurança são encriptadas e geridas de forma segura?**  
  Sim. As cópias de segurança são encriptadas e geridas pelo Microsoft Azure de acordo com as suas normas de conformidade e segurança.

---

## Controlo de acesso {#access-control}

- **Os direitos de acesso dos utilizadores são revistos periodicamente?**  
  Sim. Os direitos de acesso são revistos regularmente e ajustados com base na função e na necessidade do negócio.

- **Existe uma política de palavras-passe aplicada em todos os sistemas?**  
  Sim. A nossa política de palavras-passe define os requisitos mínimos de complexidade, expiração e redefinição.

---

## Sensibilização dos colaboradores e políticas de RH {#employee-awareness--hr-policies}

- **Os colaboradores são obrigados a frequentar formação de sensibilização para a segurança?**  
  Sim. Todos os colaboradores concluem o onboarding de segurança e frequentam sessões de formação periódicas.

- **As políticas de RH são revistas e aprovadas pela gestão?**  
  Sim. As políticas de RH são mantidas, revistas e aprovadas a vários níveis, incluindo RH, diretores de departamento e direção executiva.

- **A verificação de antecedentes faz parte do processo de contratação?**  
  Sim. Todas as novas contratações passam por uma triagem como parte do processo de recrutamento.

---

## Desenvolvimento seguro {#secure-development}

- **As aplicações são revistas do ponto de vista da segurança antes de serem lançadas?**  
  Sim. Todos os lançamentos seguem os pontos de controlo de revisão de segurança definidos no nosso SDLC.

- **A programação segura é praticada e verificada?**  
  Sim. Utilizamos análise estática de código e realizamos revisões de código seguro.

- **O que acontece se forem encontradas vulnerabilidades antes da implementação?**  
  Qualquer vulnerabilidade alta ou crítica bloqueia a promoção para produção até ser resolvida.

- **As atualizações de infraestrutura e de sistema operativo são geridas internamente?**  
  Não. As atualizações de infraestrutura são geridas pelo Microsoft Azure. Os clientes configuram as suas próprias funcionalidades dentro da aplicação.

---

## Políticas e governação {#policies-and-governance}

- **Têm uma política de gestão de ativos?**  
  Sim. Todos os equipamentos e ativos dos colaboradores são rastreados e regidos por política interna.

- **A informação é classificada com base na sensibilidade ou em requisitos regulamentares?**  
  Sim. A documentação interna segue um modelo de classificação por níveis. Os clientes são responsáveis por classificar os seus dados dentro do sistema.

- **Existem controlos formais de gestão de alterações?**  
  Sim. Todas as alterações à base de código seguem um processo documentado de controlo de alterações. As configurações do lado do cliente são geridas por cada cliente de forma independente.

---

## Mais perguntas? {#additional-questions}

Se a sua organização precisar de um questionário de segurança personalizado, de documentos de política específicos ou de atestações de terceiros, contacte a nossa equipa de conformidade em [security@skillsworkflow.com](mailto:security@skillsworkflow.com).
