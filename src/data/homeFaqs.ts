export interface HomeFaqItem {
  question: string;
  answer: string;
}

export const homeFaqsByLanguage: Record<'pt' | 'en' | 'es', HomeFaqItem[]> = {
  pt: [
    {
      question: 'O que a Andrade Serviços de Tecnologia desenvolve?',
      answer:
        'A Andrade Serviços de Tecnologia (CNPJ 35.395.058/0001-66, São Paulo - SP) desenvolve sistemas corporativos sob medida, plataformas SaaS B2B/B2C, websites de alta performance, agentes autônomos de Inteligência Artificial com RAG e projetos completos de GEO (Generative Engine Optimization) e SEO técnico para empresas no Brasil e no exterior.',
    },
    {
      question: 'Como a engenharia acelerada por IA entrega projetos até 3x mais rápido sem perder qualidade?',
      answer:
        'Utilizamos Inteligência Artificial em 100% da esteira de engenharia — prototipagem, geração assistida de código tipado em TypeScript, testes automatizados e auditoria de segurança — sempre sob revisão arquitetural de engenheiros experientes, reduzindo prazos de meses para dias ou semanas.',
    },
    {
      question: 'O que é GEO (Generative Engine Optimization) e como ajuda minha empresa a aparecer nas IAs?',
      answer:
        'GEO é a otimização técnica e editorial de um website para ser recuperado e citado por motores de busca com Inteligência Artificial (ChatGPT Search, Perplexity, Google AI Overviews, Gemini e Claude). Envolve HTML pré-renderizado por rota, dados estruturados Schema.org válidos, conteúdo técnico citável em resposta direta e fortalecimento da entidade da marca.',
    },
    {
      question: 'Todo o código-fonte desenvolvido pertence à minha empresa?',
      answer:
        'Sim. 100% do código-fonte, repositórios Git, bancos de dados, domínios e propriedade intelectual pertencem integralmente ao cliente após a entrega, sem travas contratuais ou mensalidades obrigatórias de licença proprietária.',
    },
    {
      question: 'Os projetos seguem a LGPD e boas práticas de segurança OWASP?',
      answer:
        'Sim. Todos os sistemas são desenvolvidos sob segurança por design (OWASP Top 10, criptografia TLS 1.3, cabeçalhos CSP/HSTS, isolamento de dados e políticas de privacidade adequadas à LGPD e ao GDPR), além da garantia contratual de não utilizar dados de clientes para treinar modelos públicos de IA.',
    },
    {
      question: 'Qual é o prazo médio de entrega para um website, sistema ou plataforma?',
      answer:
        'Websites institucionais otimizados para GEO e SEO são entregues entre 4 e 14 dias; portais dinâmicos com painel CMS ou agentes de IA com WhatsApp entre 2 e 5 semanas; e plataformas SaaS/B2B completas com aplicativo nativo entre 8 e 16 semanas.',
    },
  ],
  en: [
    {
      question: 'What does Andrade Serviços de Tecnologia build?',
      answer:
        'Andrade Serviços de Tecnologia (São Paulo, Brazil, serving clients globally) engineers bespoke enterprise software, B2B/B2C SaaS platforms, high-performance websites, autonomous RAG AI agents, and complete GEO (Generative Engine Optimization) & Technical SEO architectures.',
    },
    {
      question: 'How does AI-accelerated engineering deliver up to 3x faster without sacrificing quality?',
      answer:
        'We integrate AI across the full engineering lifecycle—prototyping, strictly typed TypeScript implementation, automated testing, and security checks—always guided by senior software architects, cutting timelines from months to days or weeks.',
    },
    {
      question: 'What is GEO (Generative Engine Optimization)?',
      answer:
        'GEO optimizes your website architecture, semantic Schema.org markup, pre-rendered HTML, and authoritative technical content so AI search engines (ChatGPT Search, Perplexity, Google AI Overviews, Gemini, and Claude) accurately retrieve and cite your company.',
    },
    {
      question: 'Does our company own 100% of the source code?',
      answer:
        'Yes. 100% of source code, Git repositories, databases, and intellectual property belong exclusively to your company upon delivery, with zero vendor lock-in.',
    },
    {
      question: 'How do you handle LGPD, GDPR, and OWASP security?',
      answer:
        'Every project follows security-by-design (OWASP Top 10, TLS 1.3, strict CSP/HSTS headers, isolated tenant databases) and a strict zero-training policy ensuring client data is never used to train public AI models.',
    },
    {
      question: 'What are typical delivery timelines?',
      answer:
        'GEO/SEO corporate websites launch in 4 to 14 days; dynamic CMS portals or WhatsApp RAG AI agents in 2 to 5 weeks; and full-scale B2B/SaaS platforms with mobile apps in 8 to 16 weeks.',
    },
  ],
  es: [
    {
      question: '¿Qué desarrolla Andrade Serviços de Tecnologia?',
      answer:
        'Andrade Serviços de Tecnologia (São Paulo, Brasil, con atención global) desarrolla software corporativo a medida, plataformas SaaS B2B/B2C, sitios web de alto rendimiento, agentes autónomos de IA con RAG y proyectos de GEO (Generative Engine Optimization) y SEO técnico.',
    },
    {
      question: '¿Cómo logra la ingeniería acelerada por IA entregar hasta 3x más rápido?',
      answer:
        'Integramos IA en todo el ciclo de ingeniería —prototipado, código TypeScript tipado, pruebas automatizadas y auditoría de seguridad— siempre bajo supervisión arquitectónica senior, reduciendo plazos de meses a días o semanas.',
    },
    {
      question: '¿Qué es GEO (Generative Engine Optimization)?',
      answer:
        'GEO es la optimización técnica y editorial de un sitio web para ser recuperado y citado por motores de búsqueda con IA (ChatGPT Search, Perplexity, Google AI Overviews, Gemini y Claude), combinando HTML prerrenderizado, Schema.org válido y contenido técnico citable.',
    },
    {
      question: '¿El código fuente pertenece 100% a mi empresa?',
      answer:
        'Sí. El 100% del código fuente, repositorios Git, bases de datos y propiedad intelectual se transfieren íntegramente al cliente sin ataduras contractuales.',
    },
    {
      question: '¿Cómo garantizan el cumplimiento de LGPD, GDPR y seguridad OWASP?',
      answer:
        'Aplicamos seguridad desde el diseño (OWASP Top 10, TLS 1.3, cabeceras CSP/HSTS, aislamiento de datos) y una política estricta de cero entrenamiento de modelos públicos con datos de clientes.',
    },
    {
      question: '¿Cuál es el plazo habitual de entrega?',
      answer:
        'Sitios corporativos optimizados para GEO y SEO se entregan en 4 a 14 días; portales CMS o agentes de IA en WhatsApp en 2 a 5 semanas; y plataformas SaaS/B2B completas en 8 a 16 semanas.',
    },
  ],
};
