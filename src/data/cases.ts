export interface CaseStudyLocalized {
  title: string;
  client: string;
  segment: string;
  badge: string;
  challenge: string;
  solution: string;
  results: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  websiteUrl?: string;
  logoUrl?: string;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface CaseStudyItem {
  id: string;
  segmentKey: 'healthtech' | 'media' | 'logtech' | 'fintech' | 'ecommerce' | 'agtech' | 'all';
  technologies: string[];
  featured?: boolean;
  websiteUrl?: string;
  logoUrl?: string;
  locales: {
    pt: CaseStudyLocalized;
    en: CaseStudyLocalized;
    es: CaseStudyLocalized;
  };
}

export const casesData: CaseStudyItem[] = [
  {
    id: 'connectaodonto',
    segmentKey: 'healthtech',
    websiteUrl: 'https://www.connectaodonto.com',
    logoUrl: '/images/clients/connectaodonto-symbol.png',
    technologies: [
      'React & Vite',
      'TypeScript',
      'PostgreSQL & RLS',
      'Capacitor (Android Native)',
      'PWA & WebPush',
      'Edge Functions',
      'Tailwind CSS'
    ],
    featured: true,
    locales: {
      pt: {
        title: 'Desenvolvimento do Ecossistema B2B da Odontologia Moderna',
        client: 'ConnectaOdonto',
        segment: 'Healthtech & Odontologia Digital',
        badge: 'Ecossistema B2B & Plataforma Web',
        challenge: 'O mercado odontológico brasileiro operava de forma descentralizada e burocrática para a divulgação de vagas profissionais (dentistas, ASB e TSB), sublocação de consultórios ociosos e conexão com laboratórios e fornecedores, dependendo de canais informais sem segurança jurídica ou governança.',
        solution: 'Desenvolvimento completo da plataforma ConnectaOdonto: um ecossistema digital inteligente que conecta profissionais, clínicas e fornecedores. Inclui portal público moderno, busca e anúncio de vagas fixas e freelance, locação e monetização de salas/consultórios, marketplace de fornecedores e painel administrativo integrado em tempo real.',
        results: [
          'Plataforma 100% digital integrando dentistas, clínicas, laboratórios e fornecedores em um único hub.',
          'Gestão centralizada de oportunidades de trabalho, consultórios e parcerias comerciais.',
          'Painel administrativo integrado para moderação, métricas e governança operacional.',
          'Arquitetura segura com criptografia, alta disponibilidade e conformidade estrita com a LGPD.'
        ],
        metrics: [
          { label: 'Tempo de Entrega', value: '4 Meses' },
          { label: 'Solução', value: 'Ecossistema B2B' },
          { label: 'Status', value: 'Em Produção' }
        ],
        websiteUrl: 'https://www.connectaodonto.com',
        logoUrl: '/images/clients/connectaodonto-symbol.png',
        testimonial: {
          quote: 'A Andrade Serviços de Tecnologia transformou a visão da ConnectaOdonto em uma plataforma digital robusta, moderna e de alta usabilidade, unindo a prática odontológica à mais avançada engenharia de software.',
          author: 'ConnectaOdonto',
          role: 'Ecossistema da Odontologia Moderna'
        }
      },
      en: {
        title: 'End-to-End Engineering of the B2B Modern Dental Ecosystem',
        client: 'ConnectaOdonto',
        segment: 'Healthtech & Digital Dentistry',
        badge: 'B2B Ecosystem & Web Platform',
        challenge: 'The dental healthcare sector operated in a fragmented manner for hiring dental professionals (dentists, assistants, hygienists), monetizing idle clinic rooms, and sourcing laboratory partners, lacking a centralized secure platform.',
        solution: 'Full development of the ConnectaOdonto platform: an intelligent digital hub connecting dental clinics, professionals, and suppliers. Features modern web portal, fixed and freelance recruitment, clinic space rental marketplace, supplier catalog, and real-time administrative management panel.',
        results: [
          'Unified 100% digital platform connecting clinics, dentists, assistants, and suppliers.',
          'Centralized management of dental career opportunities, clinic spaces, and supplier relations.',
          'Comprehensive administrative portal for platform governance, moderation, and analytics.',
          'Secure cloud architecture with data encryption and full GDPR/LGPD compliance.'
        ],
        metrics: [
          { label: 'Delivery Time', value: '4 Months' },
          { label: 'Solution', value: 'B2B Ecosystem' },
          { label: 'Status', value: 'Live in Prod' }
        ],
        websiteUrl: 'https://www.connectaodonto.com',
        logoUrl: '/images/clients/connectaodonto-symbol.png',
        testimonial: {
          quote: 'Andrade turned ConnectaOdonto vision into a robust, state-of-the-art digital ecosystem, combining real-world dental expertise with top-tier software engineering.',
          author: 'ConnectaOdonto',
          role: 'Modern Dental Ecosystem'
        }
      },
      es: {
        title: 'Desarrollo Integral del Ecosistema B2B de la Odontología Moderna',
        client: 'ConnectaOdonto',
        segment: 'Healthtech & Odontología Digital',
        badge: 'Ecosistema B2B & Plataforma Web',
        challenge: 'El sector odontológico operaba de forma descentralizada para la contratación de profesionales, subalquiler de consultorios inactivos y conexión con proveedores, dependiendo de canales informales sin seguridad ni control.',
        solution: 'Desarrollo integral de la plataforma ConnectaOdonto: un ecosistema digital que conecta clínicas, profesionales y proveedores. Incluye portal web moderno, oportunidades de trabajo para odontólogos y auxiliares, sistema de alquiler de consultorios, catálogo de proveedores y panel de administración en tiempo real.',
        results: [
          'Plataforma 100% digital que integra dentistas, clínicas, laboratorios y proveedores en un único hub.',
          'Gestión centralizada de oportunidades de trabajo, consultorios y alianzas comerciales.',
          'Panel administrativo para gobernanza, moderación y métricas de operación.',
          'Arquitetura segura en la nube con cifrado y estricto cumplimiento de LGPD.'
        ],
        metrics: [
          { label: 'Tiempo de Entrega', value: '4 Meses' },
          { label: 'Solución', value: 'Ecosistema B2B' },
          { label: 'Estado', value: 'En Producción' }
        ],
        websiteUrl: 'https://www.connectaodonto.com',
        logoUrl: '/images/clients/connectaodonto-symbol.png',
        testimonial: {
          quote: 'Andrade convirtió la visión de ConnectaOdonto en un ecosistema digital robusto y moderno, uniendo la experiencia odontológica con la más avanzada ingeniería de software.',
          author: 'ConnectaOdonto',
          role: 'Ecosistema de Odontología Moderna'
        }
      }
    }
  },
  {
    id: 'souriant-odontologia',
    segmentKey: 'healthtech',
    // [TEMPORARY] Domínio souriantodontologia.com.br congelado no Registro.br desde 14/12/2026; reativar após renovação pelo cliente.
    // websiteUrl: 'https://souriantodontologia.com.br',
    logoUrl: '/images/clients/souriant-logo.png',
    technologies: [
      'React & Vite',
      'TypeScript',
      'Schema.org JSON-LD',
      'Core Web Vitals',
      'Google Analytics',
      'CSS / Design System'
    ],
    featured: true,
    locales: {
      pt: {
        title: 'Website Institucional de Alta Performance e Posicionamento GEO/SEO',
        client: 'Souriant Odontologia',
        segment: 'Clínica & Odontologia Especializada',
        badge: 'Website Institucional & Presença Digital',
        challenge: 'A Souriant Odontologia necessitava de um website institucional moderno e com estética de alto padrão para consolidar sua autoridade médica no setor odontológico, comunicar suas especialidades clínicas e ranquear com destaque nas buscas locais do Google e motores de busca por Inteligência Artificial (GEO).',
        solution: 'Desenvolvimento de website institucional ultrarrápido com arquitetura moderna em React/TypeScript, metadados semânticos completos (Schema.org/MedicalBusiness) para GEO e SEO, design visual sofisticado e canais de contato otimizados para conversão de novos pacientes.',
        results: [
          'Website institucional elegante com navegação instantânea e design responsivo premium.',
          'Estrutura técnica otimizada para Core Web Vitals e indexação prioritária no Google e em IAs.',
          'Experiência do paciente aprimorada com apresentação clara de tratamentos e canais diretos de atendimento.'
        ],
        metrics: [
          { label: 'Tempo de Entrega', value: '4 Dias' },
          { label: 'Solução', value: 'Website & SEO' },
          { label: 'Status', value: 'Em Produção' }
        ],
        testimonial: {
          quote: 'A Andrade Serviços de Tecnologia desenvolveu uma presença digital impecável para a Souriant, unindo sofisticação visual, carregamento ultrarrápido e uma experiência clara e fluida para os nossos pacientes.',
          author: 'Souriant Odontologia',
          role: 'Odontologia Especializada'
        }
      },
      en: {
        title: 'High-Performance Institutional Website & GEO/SEO Optimization',
        client: 'Souriant Odontologia',
        segment: 'Specialized Dental Clinic',
        badge: 'Institutional Website & Digital Reach',
        challenge: 'Souriant Odontologia required a state-of-the-art institutional website to reflect its clinical authority, present specialized dental treatments, and rank prominently on Google local search and AI search engines (GEO).',
        solution: 'Engineered a modern, lightning-fast institutional website in React/TypeScript with full semantic schema markup (Schema.org/MedicalBusiness), sophisticated typography, and conversion pathways tailored for patient engagement.',
        results: [
          'High-authority institutional web platform with instant page loads and responsive design.',
          'Optimized technical foundations for Core Web Vitals and Generative AI search indexing.',
          'Seamless patient journey with intuitive presentation of specialized clinical services.'
        ],
        metrics: [
          { label: 'Delivery Time', value: '4 Days' },
          { label: 'Solution', value: 'Website & SEO' },
          { label: 'Status', value: 'Live in Prod' }
        ],
        testimonial: {
          quote: 'Andrade built a spotless digital presence for Souriant, combining aesthetic sophistication, rapid performance, and a smooth patient experience.',
          author: 'Souriant Odontologia',
          role: 'Specialized Dental Clinic'
        }
      },
      es: {
        title: 'Sitio Web Institucional de Alto Rendimiento y Posicionamiento GEO/SEO',
        client: 'Souriant Odontologia',
        segment: 'Clínica & Odontología Especializada',
        badge: 'Sitio Web Institucional & Presencia Digital',
        challenge: 'Souriant Odontologia requería un sitio web institucional moderno y de alta categoría estética para comunicar sus especialidades clínicas y posicionar en Google y motores de búsqueda con IA (GEO).',
        solution: 'Desarrollo de un sitio web ultrarrápido en React/TypeScript con metadados semánticos completos para GEO y SEO, diseño visual sofisticado y canales directos para la captación de pacientes.',
        results: [
          'Sitio web institucional de alta categoría con navegación instantánea y diseño responsive.',
          'Estructura técnica optimizada para Core Web Vitals e indexación en motores de IA.',
          'Experiencia del paciente optimizada con presentación clara de tratamientos clínicos.'
        ],
        metrics: [
          { label: 'Tiempo de Entrega', value: '4 Días' },
          { label: 'Solución', value: 'Website & SEO' },
          { label: 'Estado', value: 'En Producción' }
        ],
        testimonial: {
          quote: 'Andrade desarrolló una presencia digital impecable para Souriant, uniendo sofisticación visual, velocidad y una experiencia excelente para nuestros pacientes.',
          author: 'Souriant Odontologia',
          role: 'Odontología Especializada'
        }
      }
    }
  },
  {
    id: 'instituto-cestari',
    segmentKey: 'healthtech',
    websiteUrl: 'https://institutocestari.com.br',
    logoUrl: '/images/clients/instituto-cestari-logo.png',
    technologies: [
      'React & Vite',
      'TypeScript',
      'Schema.org JSON-LD',
      'Generative Engine Optimization (GEO)',
      'SEO Técnico & Core Web Vitals',
      'Design System Responsivo'
    ],
    featured: true,
    locales: {
      pt: {
        title: 'Website Institucional de Alta Performance com Otimização GEO & SEO',
        client: 'Instituto Cestari',
        segment: 'Saúde Especializada & Clínica Médica',
        badge: 'Website Institucional GEO & SEO',
        challenge: 'O Instituto Cestari necessitava de uma presença digital de excelência médica para consolidar sua autoridade em saúde especializada, apresentar tratamentos e equipe médica de forma clara e elegante, e garantir indexação prioritária nos motores de busca tradicionais (Google) e assistentes de Inteligência Artificial generativa (GEO - ChatGPT, Perplexity, Claude, Gemini).',
        solution: 'Desenvolvimento e publicação em tempo recorde de website institucional moderno com arquitetura ultrarrápida em React/TypeScript, dados estruturados Schema.org completos (MedicalBusiness e MedicalOrganization), otimização estrita de Core Web Vitals e canais diretos para agendamento e atendimento ao paciente.',
        results: [
          'Website institucional médico de alto padrão com tempo de carregamento ultrarrápido e design responsivo.',
          'Estrutura semântica avançada para citação prioritária em motores de IA generativa (GEO) e topo do Google.',
          'Jornada do paciente humanizada com acesso rápido a especialidades, corpo clínico e canais diretos de contato.'
        ],
        metrics: [
          { label: 'Tempo de Entrega', value: '12 Dias' },
          { label: 'Solução', value: 'Website GEO & SEO' },
          { label: 'Status', value: 'Em Produção' }
        ],
        websiteUrl: 'https://institutocestari.com.br',
        testimonial: {
          quote: 'A Andrade Serviços de Tecnologia entregou um website institucional impecável em apenas 12 dias. A combinação de elegância visual, velocidade e estruturação semântica para motores de busca e inteligência artificial superou nossas expectativas.',
          author: 'Instituto Cestari',
          role: 'Saúde Especializada'
        }
      },
      en: {
        title: 'High-Performance Institutional Website & Advanced GEO/SEO Optimization',
        client: 'Instituto Cestari',
        segment: 'Specialized Healthcare & Medical Clinic',
        badge: 'GEO & SEO Institutional Website',
        challenge: 'Instituto Cestari required an institutional digital presence of medical excellence to establish its authority, present specialized clinical care and staff, and achieve prominent visibility across Google and generative AI search engines (GEO).',
        solution: 'Engineered a modern, high-speed institutional medical platform in React/TypeScript with full semantic Schema.org markup (MedicalBusiness/MedicalOrganization), Core Web Vitals optimization, and conversion-focused patient communication pathways, delivered in 12 days.',
        results: [
          'High-authority medical platform with instant loading speeds and responsive mobile design.',
          'Full semantic knowledge graph for priority visibility in Generative Engine Optimization (GEO) and Google.',
          'Seamless patient journey with intuitive presentation of clinical specialties and direct booking channels.'
        ],
        metrics: [
          { label: 'Delivery Time', value: '12 Days' },
          { label: 'Solution', value: 'GEO & SEO Website' },
          { label: 'Status', value: 'Live in Prod' }
        ],
        websiteUrl: 'https://institutocestari.com.br',
        testimonial: {
          quote: 'Andrade delivered an impeccable institutional website in just 12 days. The combination of visual elegance, performance, and semantic optimization for search and AI exceeded our expectations.',
          author: 'Instituto Cestari',
          role: 'Specialized Healthcare'
        }
      },
      es: {
        title: 'Sitio Web Institucional de Alto Rendimiento y Posicionamiento GEO/SEO',
        client: 'Instituto Cestari',
        segment: 'Salud Especializada & Clínica Médica',
        badge: 'Sitio Web Institucional GEO & SEO',
        challenge: 'El Instituto Cestari requería una presencia digital institucional de excelencia médica para consolidar su autoridad en salud especializada, comunicar sus tratamientos y asegurar máxima visibilidad en Google y motores de Inteligencia Artificial (GEO).',
        solution: 'Desarrollo de un sitio web institucional moderno en React/TypeScript con arquitectura semántica Schema.org completa (MedicalBusiness), optimización exhaustiva de Core Web Vitals y canales directos para pacientes, entregado en 12 días.',
        results: [
          'Sitio web médico institucional de alto estándar con navegación instantánea y diseño responsive.',
          'Estructura semántica completa para consolidar autoridad médica en Google y motores de IA (GEO).',
          'Experiencia ágil y directa para contacto y solicitud de citas médicas.'
        ],
        metrics: [
          { label: 'Tiempo de Entrega', value: '12 Días' },
          { label: 'Solución', value: 'Sitio Web GEO & SEO' },
          { label: 'Estado', value: 'En Producción' }
        ],
        websiteUrl: 'https://institutocestari.com.br',
        testimonial: {
          quote: 'Andrade entregó un sitio web institucional impecable en solo 12 días. La combinación de elegancia visual, velocidad y optimización semántica para IA y buscadores superó nuestras expectativas.',
          author: 'Instituto Cestari',
          role: 'Salud Especializada'
        }
      }
    }
  }
];

export const getLocalizedCase = (caseItem: CaseStudyItem, language: 'pt' | 'en' | 'es'): CaseStudyLocalized => {
  return caseItem.locales[language] || caseItem.locales.pt;
};
