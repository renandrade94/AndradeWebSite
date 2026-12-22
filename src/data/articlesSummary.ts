export type ArticleCategory = 'GEO & AI Search' | 'Engenharia com IA' | 'Agentes & RAG' | 'SEO Técnico';

export interface ArticleSummary {
  slug: string;
  category: ArticleCategory;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  datePublished: string;
  dateModified: string;
  readingTimeMinutes: number;
  keywords: string[];
}

export const articlesSummary: ArticleSummary[] = [
  {
    slug: 'guia-completo-geo-generative-engine-optimization',
    category: 'GEO & AI Search',
    title: 'O que é GEO (Generative Engine Optimization) e como fazer sua empresa ser citada pelo ChatGPT, Perplexity e Gemini',
    metaTitle: 'O que é GEO (Generative Engine Optimization) e como aparecer nas IAs',
    metaDescription:
      'Guia técnico de GEO (Generative Engine Optimization): como estruturar HTML, Schema.org, conteúdo citável e autoridade externa para ser recomendado por ChatGPT, Perplexity, Claude e Google AI Overviews.',
    excerpt:
      'Entenda por que apenas criar llms.txt não faz sua empresa aparecer nas IAs e conheça os 4 pilares técnicos e editoriais que realmente geram citações em ChatGPT, Perplexity e Google AI Overviews.',
    datePublished: '2026-10-15',
    dateModified: '2026-12-21',
    readingTimeMinutes: 9,
    keywords: [
      'GEO Generative Engine Optimization',
      'como aparecer no ChatGPT',
      'otimização para motores de busca por IA',
      'SEO para Perplexity e Gemini',
      'Schema.org para IAs',
      'Google AI Overviews Brasil',
    ],
  },
  {
    slug: 'quanto-custa-desenvolver-sistema-web-com-ia',
    category: 'Engenharia com IA',
    title: 'Quanto custa e quanto tempo leva desenvolver um sistema web sob medida com Inteligência Artificial em 2026?',
    metaTitle: 'Quanto custa e quanto tempo leva desenvolver um sistema web com IA',
    metaDescription:
      'Referência prática de prazos, escopos, arquitetura e fatores que determinam o investimento para desenvolver websites, plataformas B2B, SaaS e sistemas corporativos com IA sob medida.',
    excerpt:
      'Um guia transparente sobre escopos, prazos reais de entrega, fatores que encarecem ou barateiam um projeto sob medida e como avaliar propriedade intelectual (IP) e segurança LGPD antes de contratar.',
    datePublished: '2026-10-28',
    dateModified: '2026-12-21',
    readingTimeMinutes: 8,
    keywords: [
      'quanto custa desenvolver sistema web',
      'desenvolvimento de software com IA prazo',
      'criar plataforma SaaS sob medida Brasil',
      'empresa desenvolvimento software React TypeScript',
      'orçamento sistema corporativo com IA',
    ],
  },
  {
    slug: 'agentes-de-ia-whatsapp-rag-lgpd',
    category: 'Agentes & RAG',
    title: 'Agentes de IA no WhatsApp com RAG e LGPD: arquitetura técnica sem alucinações para empresas',
    metaTitle: 'Agentes de IA no WhatsApp com RAG e LGPD: Arquitetura Sem Alucinações',
    metaDescription:
      'Como projetar agentes autônomos de IA integrados à API Oficial do WhatsApp Business com RAG vetorial (pgvector), guardrails anti-alucinação, escalonamento humano e conformidade LGPD.',
    excerpt:
      'Veja como empresas automatizam atendimento, qualificação de leads e triagem operacional no WhatsApp 24/7 sem risco de banimento de número, sem respostas inventadas e em total conformidade com a LGPD.',
    datePublished: '2026-11-10',
    dateModified: '2026-12-21',
    readingTimeMinutes: 8,
    keywords: [
      'agente de IA WhatsApp empresas',
      'chatbot IA com RAG sem alucinações',
      'API Oficial WhatsApp Business IA',
      'pgvector RAG LGPD Brasil',
      'automação atendimento WhatsApp com IA',
    ],
  },
  {
    slug: 'seo-tecnico-react-spa-cloudflare-workers',
    category: 'SEO Técnico',
    title: 'Por que sites em React (SPA) ficam invisíveis no Bing e nas IAs — e como resolver com pré-renderização e Cloudflare Workers',
    metaTitle: 'SEO Técnico para React SPA: Pré-renderização e Cloudflare Workers',
    metaDescription:
      'Entenda por que SPAs em React falham no Bingbot, OAI-SearchBot e PerplexityBot — e como implementar SSG por rota, canonicals únicos e negociação Markdown no Cloudflare Workers.',
    excerpt:
      'Diagnóstico de engenharia dos 3 erros silenciosos mais comuns em sites React/Vite hospedados na Cloudflare e o passo a passo arquitetural para corrigi-los sem migrar toda a aplicação.',
    datePublished: '2026-11-24',
    dateModified: '2026-12-21',
    readingTimeMinutes: 7,
    keywords: [
      'SEO para React SPA',
      'pré-renderização Vite Cloudflare Workers',
      'Bingbot não renderiza JavaScript',
      'canonical duplicado SPA React',
      'OAI-SearchBot React SSR SSG',
    ],
  },
  {
    slug: 'checklist-auditoria-geo-seo-empresas',
    category: 'GEO & AI Search',
    title: 'Checklist Técnico de Auditoria GEO e SEO para Empresas B2B (Schema.org, Core Web Vitals e Autoridade)',
    metaTitle: 'Checklist Técnico de Auditoria GEO e SEO para Empresas B2B',
    metaDescription:
      'Checklist prático em 20 pontos para auditar seu site corporativo para Google, Bing, ChatGPT, Perplexity e Gemini: crawlabilidade, HTML sem JS, Schema.org, CWV e presença off-page.',
    excerpt:
      'Use este checklist objetivo de 20 verificações técnicas e estratégicas para diagnosticar por que seu site corporativo não gera leads orgânicos nem citações em assistentes de IA.',
    datePublished: '2026-12-08',
    dateModified: '2026-12-21',
    readingTimeMinutes: 6,
    keywords: [
      'checklist auditoria SEO técnico',
      'checklist GEO empresas B2B',
      'como auditar Schema.org e Core Web Vitals',
      'por que meu site não aparece nas IAs',
      'auditoria SEO Bing e Google',
    ],
  },
];
