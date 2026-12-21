export interface CompanyInfo {
  name: string;
  tradingName: string;
  legalName: string;
  cnpj: string;
  cnpjRaw: string;
  tagline: string;
  disambiguatingDescription: string;
  domain: string;
  websiteUrl: string;
  logoUrl: string;
  ogImageUrl: string;
  phone: string;
  phoneRaw: string;
  whatsappNumber: string;
  whatsappMessageDefault: string;
  sameAs: string[];
  workingHours: string;
  responseSla: string;
  address: {
    city: string;
    state: string;
    country: string;
    full: string;
  };
  leadership: {
    name: string;
    role: string;
    bio: string;
    githubUrl: string;
    credentials: string[];
  };
  sla: string;
  globalCoverage: string;
}

export const companyData: CompanyInfo = {
  name: "Andrade Serviços de Tecnologia",
  tradingName: "Andrade Serviços de Tecnologia",
  legalName: "Andrade Serviços de Tecnologia",
  cnpj: "35.395.058/0001-66",
  cnpjRaw: "35395058000166",
  tagline: "Desenvolvimento de Software com Inteligência Artificial, GEO & SEO para Empresas Globais",
  disambiguatingDescription:
    "Empresa brasileira oficial de engenharia de software acelerada por Inteligência Artificial, sediada em São Paulo sob o CNPJ 35.395.058/0001-66 e titular do domínio canônico tecnologiandrade.com.br.",
  domain: "tecnologiandrade.com.br",
  websiteUrl: "https://tecnologiandrade.com.br",
  logoUrl: "https://tecnologiandrade.com.br/logo.png",
  ogImageUrl: "https://tecnologiandrade.com.br/og-image.png",
  phone: "+55 (11) 94975-2588",
  phoneRaw: "5511949752588",
  whatsappNumber: "5511949752588",
  whatsappMessageDefault:
    "Olá! Gostaria de conversar com um especialista da Andrade Serviços de Tecnologia sobre desenvolvimento com Inteligência Artificial.",
  sameAs: [
    "https://wa.me/5511949752588",
    "https://github.com/renandrade94",
  ],
  workingHours: "Segunda a Sexta, das 09h às 18h (BRT / UTC-3)",
  responseSla: "Inferior a 4 horas úteis em dias comerciais",
  address: {
    city: "São Paulo",
    state: "SP",
    country: "Brasil",
    full: "São Paulo - SP, Brasil (Atendimento Global: Brasil e exterior)",
  },
  leadership: {
    name: "Equipe de Engenharia — Andrade Serviços de Tecnologia",
    role: "Arquitetura de Software, IA Generativa & GEO/SEO Técnico",
    bio: "Time liderado por engenheiros full-stack especializados em React, TypeScript, Node.js, Python, PostgreSQL, Cloudflare Edge, pipelines RAG e Generative Engine Optimization (GEO) para empresas B2B no Brasil, EUA e Europa.",
    githubUrl: "https://github.com/renandrade94",
    credentials: [
      "Arquitetura Full-Stack (React, TypeScript, Node.js, Python, PostgreSQL)",
      "Generative Engine Optimization (GEO) & SEO Técnico Avançado",
      "Agentes Autônomos de IA, RAG Vetorial (pgvector) & Guardrails",
      "Segurança OWASP Top 10 & Conformidade LGPD / GDPR por Design",
    ],
  },
  sla: "Atendimento Corporativo Especializado",
  globalCoverage: "Projetos desenvolvidos para clientes globais com padrões internacionais de segurança e LGPD/GDPR",
};

export const createWhatsAppUrl = (message?: string): string => {
  const text = encodeURIComponent(message || companyData.whatsappMessageDefault);
  return `https://wa.me/${companyData.whatsappNumber}?text=${text}`;
};
