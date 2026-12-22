---
id: cyber-security-faq
title: FAQ de Cibersegurança
description: "Este documento responde às perguntas mais frequentes sobre nossas políticas, práticas e certificações de Cibersegurança."
sidebar_label: FAQ de Cibersegurança
---

## Visão geral {#overview}

Este documento responde às perguntas mais frequentes sobre nossas políticas, práticas e certificações de Cibersegurança. Seu objetivo é ajudar clientes e partes interessadas a entender como o Skills Workflow garante a confidencialidade, a integridade e a disponibilidade de seus sistemas e dos dados dos clientes.

---

## Certificações e conformidade {#certifications-and-compliance}

- **O Skills Workflow possui certificações de terceiros, como ISO 27001 ou SOC 2?**  
  Sim. Temos certificados de segurança de terceiros.

- **Há auditorias de segurança ou testes de intrusão?**  
  Sim. Realizamos testes de intrusão anuais por terceiros e fazemos análise estática de código regularmente.

- **Vocês seguem um SDLC formal com revisões de segurança?**  
  Sim. A segurança está integrada em todo o nosso SDLC, incluindo revisões de código seguro e correção de vulnerabilidades antes da implantação em produção.

---

## Proteção de dados {#data-protection}

- **Os dados dos clientes são usados em ambientes de desenvolvimento ou de teste?**  
  Não. Os dados dos clientes nunca são usados fora do ambiente de produção.

- **Os ambientes de desenvolvimento, teste e produção são segregados?**  
  Sim. Mantemos uma separação rigorosa dos ambientes para reduzir riscos e garantir estabilidade.

- **Os dados em repouso são criptografados?**  
  Sim. O Microsoft Azure usa Transparent Data Encryption (TDE) para proteger todos os dados em repouso.

- **Os dados em trânsito são criptografados?**  
  Sim. Todos os dados em trânsito são criptografados usando HTTPS e TLS 1.3.

- **Os dados de um cliente são separados logicamente dos dados de outros clientes?**  
  Sim. Os dados de cada cliente são segregados logicamente para garantir privacidade e isolamento.

- **Os backups são criptografados e gerenciados com segurança?**  
  Sim. Os backups são criptografados e gerenciados pelo Microsoft Azure de acordo com seus padrões de conformidade e segurança.

---

## Controle de acesso {#access-control}

- **Os direitos de acesso dos usuários são revisados periodicamente?**  
  Sim. Os direitos de acesso são revisados regularmente e ajustados com base na função e na necessidade do negócio.

- **Existe uma política de senhas aplicada em todos os sistemas?**  
  Sim. Nossa política de senhas define requisitos mínimos de complexidade, expiração e redefinição.

---

## Conscientização dos colaboradores e políticas de RH {#employee-awareness--hr-policies}

- **Os colaboradores são obrigados a participar de treinamento de conscientização em segurança?**  
  Sim. Todos os colaboradores concluem o onboarding de segurança e participam de sessões de treinamento periódicas.

- **As políticas de RH são revisadas e aprovadas pela gestão?**  
  Sim. As políticas de RH são mantidas, revisadas e aprovadas em vários níveis, incluindo RH, chefes de departamento e liderança executiva.

- **As verificações de antecedentes fazem parte do processo de contratação?**  
  Sim. Todos os novos contratados passam por triagem como parte do processo de recrutamento.

---

## Desenvolvimento seguro {#secure-development}

- **As aplicações são revisadas do ponto de vista de segurança antes do lançamento?**  
  Sim. Todos os lançamentos seguem os pontos de verificação de segurança definidos no nosso SDLC.

- **A codificação segura é praticada e verificada?**  
  Sim. Usamos análise estática de código e realizamos revisões de código seguro.

- **O que acontece se forem encontradas vulnerabilidades antes da implantação?**  
  Qualquer vulnerabilidade alta ou crítica bloqueia a promoção para produção até ser resolvida.

- **As atualizações de infraestrutura e de sistema operacional são gerenciadas internamente?**  
  Não. As atualizações de infraestrutura são gerenciadas pelo Microsoft Azure. Os clientes configuram suas próprias funcionalidades dentro da aplicação.

---

## Políticas e governança {#policies-and-governance}

- **Vocês têm uma política de gestão de ativos?**  
  Sim. Todos os equipamentos e ativos dos colaboradores são rastreados e regidos por política interna.

- **As informações são classificadas com base na sensibilidade ou em requisitos regulatórios?**  
  Sim. A documentação interna segue um modelo de classificação em níveis. Os clientes são responsáveis por classificar seus dados dentro do sistema.

- **Existem controles formais de gestão de mudanças?**  
  Sim. Todas as alterações na base de código seguem um processo documentado de controle de mudanças. As configurações do lado do cliente são gerenciadas por cada cliente de forma independente.

---

## Outras perguntas? {#additional-questions}

Se sua organização precisar de um questionário de segurança personalizado, de documentos de políticas específicos ou de atestados de terceiros, entre em contato com nossa equipe de conformidade em [security@skillsworkflow.com](mailto:security@skillsworkflow.com).
