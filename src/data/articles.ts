export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  callout?: {
    title: string;
    text: string;
  };
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface TechnicalArticle {
  slug: string;
  category: 'GEO & AI Search' | 'Engenharia com IA' | 'Agentes & RAG' | 'SEO Técnico';
  title: string;
  metaTitle: string;
  metaDescription: string;
  directAnswer: string;
  excerpt: string;
  datePublished: string;
  dateModified: string;
  readingTimeMinutes: number;
  keywords: string[];
  keyTakeaways: string[];
  sections: ArticleSection[];
  faqs: ArticleFaq[];
  relatedServiceIds: string[];
}

export const articlesData: TechnicalArticle[] = [
  {
    slug: 'guia-completo-geo-generative-engine-optimization',
    category: 'GEO & AI Search',
    title: 'O que é GEO (Generative Engine Optimization) e como fazer sua empresa ser citada pelo ChatGPT, Perplexity e Gemini',
    metaTitle: 'O que é GEO (Generative Engine Optimization) e como aparecer nas IAs',
    metaDescription:
      'Guia técnico de GEO (Generative Engine Optimization): como estruturar HTML, Schema.org, conteúdo citável e autoridade externa para ser recomendado por ChatGPT, Perplexity, Claude e Google AI Overviews.',
    directAnswer:
      'GEO (Generative Engine Optimization) é o conjunto de práticas de engenharia web, estruturação semântica e autoridade de entidade que aumenta a probabilidade de uma marca ser recuperada, sintetizada e citada como fonte em respostas de motores de busca com IA — como ChatGPT Search, Perplexity, Google AI Overviews, Microsoft Copilot e Claude.',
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
    keyTakeaways: [
      'Motores de busca por IA dependem de índices web reais (Google, Bing e crawlers próprios como OAI-SearchBot e PerplexityBot) — se a página não entrega HTML semântico sem depender de JavaScript, ela fica invisível.',
      'Conteúdo auto-promocional genérico raramente é citado; páginas com resposta direta nos primeiros 50 palavras, dados concretos, tabelas comparativas e FAQs estruturados multiplicam a taxa de extração.',
      'Arquivos como llms.txt são complementares, nunca substitutos de SSR/SSG, canonical correto, Schema.org válido e menções em fontes externas (Bing Places, Google Business Profile, diretórios B2B e imprensa técnica).',
      'Sem desambiguação de entidade (CNPJ, domínio canônico, sameAs consistente e backlinks externos), IAs confundem empresas homônimas e evitam citar marcas sem validação de terceiros.',
    ],
    sections: [
      {
        id: 'como-motores-de-ia-escolhem-fontes',
        heading: 'Como ChatGPT, Perplexity, Gemini e Claude escolhem quais empresas citar',
        paragraphs: [
          'Diferente do mito popular de que modelos de linguagem "decoram" sites apenas lendo um arquivo llms.txt, os sistemas modernos de busca generativa operam majoritariamente via RAG (Retrieval-Augmented Generation) sobre índices de busca em tempo real.',
          'Na prática, o ChatGPT Search e o Microsoft Copilot apoiam-se fortemente na indexação do Bing e do crawler OAI-SearchBot; o Google AI Overviews e o Gemini usam o índice principal do Google Search; e o Perplexity combina o PerplexityBot próprio com sinais de autoridade e frescor da web aberta.',
        ],
        table: {
          headers: ['Motor de IA', 'Fonte Principal de Recuperação', 'Fator Técnico Crítico', 'Sinal de Autoridade Decisivo'],
          rows: [
            ['Google AI Overviews / Gemini', 'Google Search Index + Knowledge Graph', 'Core Web Vitals, HTML renderizado, Schema.org válido', 'E-E-A-T, conteúdo útil profundo e backlinks editoriais'],
            ['ChatGPT Search / Copilot', 'Bing Index + OAI-SearchBot', 'HTML pré-renderizado (SSR/SSG) — Bing renderiza mal SPAs CSR', 'Bing Webmaster Tools, IndexNow, sinais sociais e diretórios B2B'],
            ['Perplexity', 'PerplexityBot + busca web em tempo real', 'Resposta direta por seção (H2/H3), tabelas e datas atualizadas', 'Citações independentes, estudos técnicos e documentação objetiva'],
            ['Claude Search', 'Claude-SearchBot / Claude-User', 'HTML limpo, sem bloqueio em robots.txt/WAF, Markdown opcional', 'Precisão factual, especificidade técnica e ausência de fluff comercial'],
          ],
        },
      },
      {
        id: 'por-que-llms-txt-sozinho-nao-basta',
        heading: 'Por que Schema.org e llms.txt sozinhos não colocam sua marca nas respostas',
        paragraphs: [
          'Muitas empresas implementam apenas JSON-LD básico na homepage e publicam um arquivo /llms.txt esperando aparecer imediatamente quando alguém pergunta a uma IA qual fornecedor contratar. Isso falha por três motivos objetivos:',
          'Primeiro, se o site é uma SPA (Single Page Application) em React sem pré-renderização real por rota, todas as subpáginas devolvem o mesmo HTML da Home — frequentemente com a tag rel="canonical" apontando para a raiz — fazendo o Bingbot e bots de IA ignorarem serviços, cases e FAQs.',
          'Segundo, páginas puramente promocionais ("somos líderes em alta performance") têm baixíssimo ganho de informação (Information Gain). Quando um usuário faz uma busca consultiva ou comparativa, o modelo seleciona fontes que explicam critérios técnicos, prazos, arquiteturas e trade-offs reais.',
          'Terceiro, IAs aplicam consenso entre múltiplas fontes: se apenas o seu próprio site afirma que sua empresa é especialista, mas não há nenhuma menção externa em diretórios técnicos, GitHub, LinkedIn, Google Business Profile ou portais do setor, o grau de confiança estatística permanece baixo.',
        ],
      },
      {
        id: 'quatro-pilares-praticos-geo',
        heading: 'Os 4 pilares práticos de uma engenharia de GEO que funciona',
        paragraphs: [
          'Na Andrade Serviços de Tecnologia, tratamos GEO como disciplina de engenharia de software combinada com arquitetura de informação. Os quatro pilares executáveis são:',
        ],
        bullets: [
          '1. Entrega HTML completa por rota (SSR ou SSG): cada URL de serviço, case e guia técnico precisa entregar seu próprio <title>, <meta description>, <link rel="canonical"> autorreferente, <h1> único e corpo textual completo no primeiro byte.',
          '2. Estrutura de blocos citáveis (Pirâmide Invertida): iniciar cada guia ou página de solução com uma definição objetiva de 40 a 60 palavras, seguida de subtítulos em formato de pergunta, tabelas comparativas, checklists e FAQs com schema FAQPage válido.',
          '3. Grafo de Entidade sem erros: Organization + ProfessionalService com logo raster (PNG/WebP >= 112x112px, nunca SVG), taxID/CNPJ, disambiguatingDescription, sameAs apontando para perfis verificáveis e BreadcrumbList + Article/Service separados corretamente no @graph.',
          '4. Validação externa de entidade (Off-Page): cadastro no Google Business Profile e Bing Places, envio de sitemap ao Google Search Console e Bing Webmaster Tools com IndexNow, perfis em Clutch/LinkedIn/GitHub e backlinks legítimos em projetos publicados.',
        ],
        callout: {
          title: 'Regra de Ouro para Desambiguação de Marca',
          text: 'Se o nome da sua empresa possui homônimos no Brasil, inclua de forma consistente a mesma combinação de Razão Social, CNPJ, cidade/estado, domínio canônico e especialidade principal no site, no Schema.org e em todos os diretórios externos.',
        },
      },
    ],
    faqs: [
      {
        question: 'GEO substitui o SEO tradicional?',
        answer:
          'Não. GEO estende o SEO técnico tradicional. Mais de 80% das citações em motores de busca generativa vêm de páginas que já possuem boa rastreabilidade, HTML semântico, carregamento rápido e autoridade no Google e no Bing.',
      },
      {
        question: 'O arquivo llms.txt é obrigatório para aparecer no ChatGPT ou Perplexity?',
        answer:
          'Não é obrigatório nem fator isolado de ranqueamento. Ele funciona como um mapa resumido útil para agentes que consultam o domínio diretamente, mas o posicionamento em buscas por IA depende primariamente de HTML pré-renderizado, conteúdo profundo e autoridade externa.',
      },
      {
        question: 'Quanto tempo leva para uma empresa começar a ser citada em buscas por IA?',
        answer:
          'Correções técnicas de pré-renderização, canonical e envio ao Bing Webmaster Tools / Google Search Console passam a ser reindexadas entre 2 e 6 semanas. Citações recorrentes em consultas não-marca consolidam-se geralmente entre 2 e 4 meses de publicação de guias técnicos e fortalecimento de menções externas.',
      },
    ],
    relatedServiceIds: ['geo-seo-optimization', 'ai-web-applications'],
  },
  {
    slug: 'quanto-custa-desenvolver-sistema-web-com-ia',
    category: 'Engenharia com IA',
    title: 'Quanto custa e quanto tempo leva desenvolver um sistema web sob medida com Inteligência Artificial em 2026?',
    metaTitle: 'Quanto custa e quanto tempo leva desenvolver um sistema web com IA',
    metaDescription:
      'Referência prática de prazos, escopos, arquitetura e fatores que determinam o investimento para desenvolver websites, plataformas B2B, SaaS e sistemas corporativos com IA sob medida.',
    directAnswer:
      'O desenvolvimento sob medida acelerado por Inteligência Artificial reduz o prazo tradicional em 50% a 65%: websites institucionais com GEO/SEO ficam prontos em 4 a 14 dias, sistemas com painel CMS ou automações em 2 a 5 semanas, e plataformas SaaS/B2B completas com banco relacional, autenticação e aplicativo em 8 a 16 semanas.',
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
    keyTakeaways: [
      'Aceleração por IA não significa "código gerado sem revisão": significa automatizar scaffolding, testes, tipagem e integrações repetitivas mantendo revisão humana de arquitetura, segurança OWASP e modelagem de dados.',
      'Os quatro maiores drivers de esforço são: número de perfis/permissões (RBAC/RLS), integrações externas (ERP, pagamento, WhatsApp API), volume de regras de negócio e necessidade de compliance/auditoria.',
      'Exigir 100% da propriedade intelectual (repositório Git, infraestrutura e banco em nome da sua empresa) evita aprisionamento tecnológico (vendor lock-in).',
    ],
    sections: [
      {
        id: 'comparativo-prazos-escopos',
        heading: 'Tabela comparativa de prazos: modelo tradicional vs. engenharia acelerada por IA',
        paragraphs: [
          'Com base em entregas reais em produção (como websites institucionais médicos em 4 a 12 dias e ecossistemas B2B multi-plataforma em 4 meses), o cronograma de um projeto moderno varia conforme a complexidade arquitetural:',
        ],
        table: {
          headers: ['Tipo de Projeto', 'Escopo Típico', 'Fábrica Tradicional', 'Engenharia Acelerada por IA'],
          rows: [
            ['Website Institucional GEO/SEO', 'Design exclusivo, React/SSG, Schema.org, Core Web Vitals, WhatsApp/CRM', '4 a 8 semanas', '4 a 14 dias'],
            ['Portal Dinâmico + CMS', 'Site público + painel administrativo, banco PostgreSQL, CDN de mídia', '2 a 3 meses', '10 a 21 dias'],
            ['Agente de IA + RAG WhatsApp', 'Base vetorial pgvector, API Oficial WhatsApp, guardrails, painel de auditoria', '2 a 4 meses', '3 a 5 semanas'],
            ['Plataforma SaaS / Ecossistema B2B', 'Multi-tenant, PostgreSQL RLS, pagamentos, PWA/Mobile nativo, painel admin', '6 a 12 meses', '8 a 16 semanas'],
          ],
        },
      },
      {
        id: 'fatores-que-definem-investimento',
        heading: 'O que define o investimento em um software sob medida',
        paragraphs: [
          'Comparar propostas de desenvolvimento apenas pelo valor final sem abrir a arquitetura é o erro mais comum em compras B2B de tecnologia. Cinco variáveis técnicas explicam quase toda a diferença de custo:',
        ],
        bullets: [
          'Arquitetura de dados e isolamento (Multi-tenant & RLS): sistemas com múltiplos clientes ou dados sensíveis exigem Row Level Security no PostgreSQL, trilhas de auditoria e criptografia.',
          'Integrações com terceiros: gateways de pagamento, emissão fiscal, API Oficial do WhatsApp Business, ERPs legados ou CRMs (HubSpot, RD Station, Salesforce).',
          'Camada de Inteligência Artificial (LLMs e RAG): além do desenvolvimento, é preciso estimar o custo operacional por token/consulta e aplicar cache semântico para manter a margem saudável.',
          'Requisitos de SEO/GEO e Performance: pré-renderização (SSR/SSG), edge caching na Cloudflare, dados estruturados e metas rigorosas de LCP (< 2.5s), INP (< 200ms) e CLS (< 0.1).',
          'Transferência de propriedade intelectual e documentação: código tipado em TypeScript, testes automatizados e entrega integral do repositório Git ao cliente.',
        ],
      },
      {
        id: 'checklist-antes-de-contratar',
        heading: 'Checklist técnico antes de fechar com uma empresa de desenvolvimento',
        paragraphs: [
          'Antes de assinar qualquer contrato de software sob medida, valide objetivamente estes pontos com o fornecedor:',
        ],
        bullets: [
          'O repositório Git e as contas de nuvem (Cloudflare, banco PostgreSQL, domínio) ficarão em nome da minha empresa desde o primeiro dia?',
          'As entregas são feitas em sprints funcionais semanais ou quinzenais em ambiente de homologação navegável?',
          'O código segue controles OWASP Top 10 e requisitos da LGPD (sem usar dados da minha empresa para treinar modelos públicos de IA)?',
          'O site ou sistema já nasce com pré-renderização, canonicals corretos e Core Web Vitals verificáveis no Lighthouse?',
        ],
      },
    ],
    faqs: [
      {
        question: 'Desenvolver com IA compromete a segurança ou a qualidade do código?',
        answer:
          'Não quando a IA é usada dentro de um processo formal de engenharia: arquitetura definida por engenheiros experientes, TypeScript estrito, análise estática (lint/typecheck), revisão de vulnerabilidades OWASP e testes automatizados antes de cada deploy.',
      },
      {
        question: 'Vale a pena começar por um MVP antes da plataforma completa?',
        answer:
          'Sim. Entregar um MVP funcional em 3 a 5 semanas com o fluxo principal validado por usuários reais reduz risco financeiro e permite priorizar as próximas funcionalidades com base em uso real, não em suposições.',
      },
    ],
    relatedServiceIds: ['ai-systems-platforms', 'ai-consulting-acceleration'],
  },
  {
    slug: 'agentes-de-ia-whatsapp-rag-lgpd',
    category: 'Agentes & RAG',
    title: 'Agentes de IA no WhatsApp com RAG e LGPD: arquitetura técnica sem alucinações para empresas',
    metaTitle: 'Agentes de IA no WhatsApp com RAG e LGPD: Arquitetura Sem Alucinações',
    metaDescription:
      'Como projetar agentes autônomos de IA integrados à API Oficial do WhatsApp Business com RAG vetorial (pgvector), guardrails anti-alucinação, escalonamento humano e conformidade LGPD.',
    directAnswer:
      'Um agente de IA corporativo confiável no WhatsApp combina quatro camadas: API Oficial do WhatsApp Business (Cloud API da Meta), recuperação semântica RAG em banco vetorial privado (como PostgreSQL + pgvector), guardrails de validação que restringem respostas a documentos aprovados e transbordo imediato para atendimento humano em casos fora de escopo.',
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
    keyTakeaways: [
      'Nunca conecte agentes corporativos em automações não-oficiais de WhatsApp Web: use a Cloud API Oficial da Meta para evitar bloqueios de número e garantir SLA.',
      'RAG (Retrieval-Augmented Generation) com limiar de similaridade e citação interna de trechos reduz drasticamente alucinações e impede que a IA invente preços ou políticas.',
      'Para conformidade com a LGPD, dados de clientes devem trafegar via APIs empresariais com política de retenção zero (zero-training), mascaramento de dados sensíveis em logs e trilha de auditoria.',
    ],
    sections: [
      {
        id: 'arquitetura-em-4-camadas',
        heading: 'Arquitetura de referência em 4 camadas para agentes de IA corporativos',
        paragraphs: [
          'Chatbots baseados apenas em um prompt genérico falham em produção porque alucinam preços, prometem prazos inexistentes ou vazam instruções internas. Uma arquitetura de engenharia resolve isso separando responsabilidades:',
        ],
        table: {
          headers: ['Camada', 'Tecnologia Recomendada', 'Função Principal', 'Proteção Garantida'],
          rows: [
            ['1. Canal Oficial', 'WhatsApp Business Cloud API (Meta) + Webhooks HTTPS', 'Recebimento e envio confiável de mensagens, áudio e mídia', 'Conformidade Meta, zero risco de banimento por automação pirata'],
            ['2. Memória & RAG', 'PostgreSQL + pgvector + Embeddings semânticos', 'Indexação versionada de catálogos, FAQs, contratos e políticas', 'Respostas ancoradas apenas em documentos aprovados pela empresa'],
            ['3. Orquestração & Guardrails', 'Node.js / FastAPI + Tool Calling + Validador de saída', 'Consulta a CRM/agenda, verificação de confiança e bloqueio de desvios', 'Impede inventar valores, dados médicos/jurídicos ou sair do escopo'],
            ['4. Governança & Transbordo', 'Painel de Auditoria + Handoff Humano + LGPD', 'Transferência imediata para humano e histórico auditável com mascaramento', 'Rastreabilidade completa e atendimento aos direitos da LGPD'],
          ],
        },
      },
      {
        id: 'como-eliminar-alucinacoes',
        heading: 'Como eliminar alucinações em atendimento comercial e suporte',
        paragraphs: [
          'Em ambientes empresariais, é melhor o agente reconhecer que não encontrou uma informação do que inventar uma resposta convincente. Aplicamos quatro controles combinados:',
        ],
        bullets: [
          'Chunking semântico limpo: dividir manuais, tabelas de preço e políticas por tópico completo (nunca cortes arbitrários no meio de frases ou tabelas).',
          'Threshold de similaridade: se nenhum trecho recuperado no pgvector atingir o score mínimo de relevância, o agente aciona automaticamente o fallback para um especialista humano.',
          'Tool Calling determinístico: cálculos de preço, disponibilidade de agenda e status de pedido nunca são "adivinhados" pelo LLM — são consultados diretamente na API do ERP/CRM.',
          'Bateria de testes de regressão (Evals): antes de publicar alterações de prompt ou base de conhecimento, rodamos dezenas de conversas simuladas incluindo tentativas de prompt injection.',
        ],
      },
      {
        id: 'lgpd-agentes-ia',
        heading: 'Conformidade com a LGPD em fluxos com modelos de linguagem',
        paragraphs: [
          'Sob a Lei nº 13.709/2018 (LGPD), empresas que operam agentes de IA precisam garantir transparência, minimização de dados e contratos de processamento adequados:',
        ],
        bullets: [
          'Utilizar exclusivamente endpoints corporativos de API com política contratual de não-treinamento (zero data training on customer inputs).',
          'Aplicar sanitização/anonimização de CPF, dados bancários ou informações sensíveis antes de gravar logs de telemetria.',
          'Garantir isolamento por tenant (PostgreSQL RLS) quando a plataforma atende múltiplas unidades ou clientes.',
          'Informar claramente ao titular que o atendimento inicial é assistido por IA e oferecer opção de falar com um humano a qualquer momento.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Um agente de IA no WhatsApp consegue agendar reuniões e atualizar o CRM automaticamente?',
        answer:
          'Sim. Por meio de Tool Calling (chamada estruturada de funções), o agente coleta os dados de qualificação, consulta horários disponíveis na agenda e cria o lead ou negócio diretamente no HubSpot, RD Station, Pipedrive ou CRM próprio.',
      },
      {
        question: 'Meus dados confidenciais são usados para treinar modelos públicos de IA?',
        answer:
          'Não. Nas arquiteturas corporativas implementadas pela Andrade Serviços de Tecnologia, utilizamos APIs empresariais com política de não-treinamento e bancos vetoriais privados dedicados à sua empresa.',
      },
    ],
    relatedServiceIds: ['ai-agents-automation', 'ai-systems-platforms'],
  },
  {
    slug: 'seo-tecnico-react-spa-cloudflare-workers',
    category: 'SEO Técnico',
    title: 'Por que sites em React (SPA) ficam invisíveis no Bing e nas IAs — e como resolver com pré-renderização e Cloudflare Workers',
    metaTitle: 'SEO Técnico para React SPA: Pré-renderização e Cloudflare Workers',
    metaDescription:
      'Entenda por que SPAs em React falham no Bingbot, OAI-SearchBot e PerplexityBot — e como implementar SSG por rota, canonicals únicos e negociação Markdown no Cloudflare Workers.',
    directAnswer:
      'Single Page Applications (SPAs) puras em React entregam um HTML quase vazio ou idêntico em todas as rotas e dependem de JavaScript no cliente para preencher títulos, canonicals e textos. Como o Bingbot e a maioria dos crawlers de IA (OAI-SearchBot, GPTBot, PerplexityBot, ClaudeBot) não executam JavaScript de forma completa, essas páginas deixam de ser indexadas ou são tratadas como duplicatas da homepage.',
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
    keyTakeaways: [
      'Copiar dist/index.html para subpastas sem reescrever <title>, <meta description>, <link rel="canonical"> e o conteúdo do <body> cria dezenas de páginas duplicadas apontando canonical para a Home.',
      'Um Cloudflare Worker configurado com run_worker_first: true deve resolver cada rota para o respectivo arquivo pré-renderizado (/rota/index.html) em vez de redirecionar todas as rotas para /.',
      'UseEffect no cliente que sobrescreve o JSON-LD do HTML inicial pode apagar campos críticos como sameAs e disambiguatingDescription durante a hidratação.',
    ],
    sections: [
      {
        id: 'tres-armadilhas-react-spa',
        heading: 'As 3 armadilhas silenciosas de SEO em projetos React + Vite',
        paragraphs: [
          'Mesmo equipes experientes em frontend cometem três falhas clássicas ao colocar uma SPA React em produção visando Google, Bing e IAs:',
        ],
        bullets: [
          'Armadilha 1 — Canonical preso na Homepage: o index.html possui <link rel="canonical" href="https://dominio.com/" />. Quando o servidor devolve esse mesmo arquivo em /servicos/meu-servico, crawlers sem JS interpretam a página como cópia da Home e a removem do índice.',
          'Armadilha 2 — Hreflang apontando para query strings (?lang=en) enquanto o canonical remove query strings: isso cria contradição direta de sinalização, levando o Google a ignorar todas as anotações hreflang.',
          'Armadilha 3 — FAQ em acordeão removendo respostas do DOM: quando o componente faz {isOpen && <div>{answer}</div>}, apenas a pergunta aberta existe no HTML renderizado; as demais somem para leitores e rastreadores.',
        ],
      },
      {
        id: 'arquitetura-ssg-cloudflare-workers',
        heading: 'Solução prática: SSG por rota + Cloudflare Workers com Vary: Accept',
        paragraphs: [
          'Sem precisar reescrever o site inteiro em um framework pesado, você pode atingir nota máxima em rastreabilidade, Core Web Vitals e compatibilidade com agentes de IA usando três componentes simples:',
        ],
        table: {
          headers: ['Componente', 'Responsabilidade', 'Benefício Mensurável'],
          rows: [
            ['Script de Pré-renderização (SSG)', 'Gera dist/<rota>/index.html com <title>, <meta>, <canonical>, JSON-LD e HTML semântico exclusivo de cada rota', '100% do conteúdo legível no primeiro byte para Bingbot, Googlebot e bots de IA'],
            ['Cloudflare Worker Roteador', 'Serve o /<rota>/index.html correspondente para HTML e Markdown específico da rota quando Accept: text/markdown', 'HTTP 404 real para URLs inexistentes + latência de borda < 50ms'],
            ['Validação Automatizada no CI', 'Testes automatizados verificam canonical único, ausência de logo SVG em Schema e presença de H1/H2 por rota', 'Impede regressões silenciosas de SEO em futuros deploys'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'O Googlebot consegue renderizar React sem pré-renderização?',
        answer:
          'O Googlebot consegue executar JavaScript em uma segunda onda de renderização, mas isso atrasa a indexação, consome crawl budget e ainda falha se o canonical estático no HTML inicial contradisser a URL. Além disso, o Bingbot e a maioria dos crawlers de IA não executam JS de forma confiável — tornando SSR ou SSG essencial.',
      },
      {
        question: 'Pré-renderizar páginas em React prejudica a interatividade do site?',
        answer:
          'Não. O navegador recebe imediatamente o HTML semântico completo (melhorando inclusive o LCP) e o React assume a interface na sequência, mantendo toda a fluidez e interatividade de uma aplicação moderna.',
      },
    ],
    relatedServiceIds: ['geo-seo-optimization', 'ai-web-applications'],
  },
  {
    slug: 'checklist-auditoria-geo-seo-empresas',
    category: 'GEO & AI Search',
    title: 'Checklist Técnico de Auditoria GEO e SEO para Empresas B2B (Schema.org, Core Web Vitals e Autoridade)',
    metaTitle: 'Checklist Técnico de Auditoria GEO e SEO para Empresas B2B',
    metaDescription:
      'Checklist prático em 20 pontos para auditar seu site corporativo para Google, Bing, ChatGPT, Perplexity e Gemini: crawlabilidade, HTML sem JS, Schema.org, CWV e presença off-page.',
    directAnswer:
      'Uma auditoria completa de GEO e SEO B2B precisa validar quatro frentes na seguinte ordem de prioridade: (1) rastreabilidade e HTML pré-renderizado com canonical único por rota, (2) Core Web Vitals (LCP < 2.5s, INP < 200ms, CLS < 0.1), (3) conteúdo citável com dados estruturados Schema.org válidos e (4) presença de entidade verificável fora do domínio próprio.',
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
    keyTakeaways: [
      'Sempre teste suas subpáginas com curl (sem JavaScript): se o canonical apontar para a home ou o conteúdo principal não aparecer no HTML bruto, corrija isso antes de investir em novos textos.',
      'Valide INP (< 200ms) — ele substituiu o FID nos Core Web Vitals desde março de 2024.',
      'Sem Google Search Console, Bing Webmaster Tools (IndexNow) e menções externas consistentes, mesmo um site tecnicamente impecável demora muito mais para ganhar citações.',
    ],
    sections: [
      {
        id: 'fase-1-crawl-html',
        heading: 'Bloco 1 — Crawlabilidade, HTML Bruto e Canonical (Obrigatório)',
        paragraphs: [
          'Antes de produzir conteúdo novo, confirme que buscadores e bots de IA conseguem ler cada URL individualmente:',
        ],
        bullets: [
          'robots.txt permite explicitamente Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot e aponta para o sitemap.xml.',
          'WAF / CDN (ex.: Cloudflare) não bloqueia bots legítimos de busca por IA com desafios JS inesperados.',
          'Cada URL do sitemap retorna HTTP 200 com seu próprio <title>, <meta description>, <link rel="canonical"> autorreferente e <h1> no HTML sem JavaScript.',
          'Rotas inexistentes retornam HTTP 404 real (nunca Soft 404 com status 200).',
          'sitemap.xml contém apenas URLs canônicas válidas e está submetido no Google Search Console e no Bing Webmaster Tools.',
        ],
      },
      {
        id: 'fase-2-schema-cwv',
        heading: 'Bloco 2 — Dados Estruturados (Schema.org) e Core Web Vitals',
        paragraphs: [
          'Valide os metadados no Google Rich Results Test e no PageSpeed Insights (mobile e desktop):',
        ],
        bullets: [
          'Organization / ProfessionalService inclui nome legal, CNPJ/taxID, endereço, telefone, sameAs reais e logo em PNG/JPG/WebP (mínimo 112x112px — nunca SVG).',
          'Páginas de serviço possuem Service + FAQPage separado no @graph; artigos possuem Article/BlogPosting + BreadcrumbList.',
          'LCP (Largest Contentful Paint) < 2.5s, INP (Interaction to Next Paint) < 200ms e CLS (Cumulative Layout Shift) < 0.1 em dispositivos móveis.',
          'Open Graph completo (og:title, og:description, og:image 1200x630px, og:url, og:type) e feed RSS ativo para descoberta rápida de novos artigos.',
        ],
      },
      {
        id: 'fase-3-conteudo-offpage',
        heading: 'Bloco 3 — Conteúdo Citável e Autoridade de Entidade (Off-Page)',
        paragraphs: [
          'É neste bloco que empresas saem de "indexadas pelo nome" para "recomendadas organicamente nas respostas de IA":',
        ],
        bullets: [
          'Páginas individuais de Cases de Sucesso com problema, arquitetura, stack e resultados verificáveis.',
          'Guias técnicos pilares respondendo perguntas reais de compra (preços, prazos, comparativos, arquiteturas) em formato de resposta direta + tabela + FAQ.',
          'Perfis oficiais consistentes em Google Business Profile, Bing Places, LinkedIn Company Page, GitHub e diretórios B2B (Clutch, GoodFirms, Crunchbase).',
          'Backlinks reais a partir de portfólios, artigos convidados em comunidades técnicas (TabNews, Dev.to, LinkedIn) e créditos em projetos publicados.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Como saber rapidamente se um bot de IA consegue ler meu site?',
        answer:
          'Execute um comando curl simples em uma subpágina interna (por exemplo, uma página de serviço ou artigo) e verifique se o título, o link canonical da própria página, o H1 e os parágrafos principais aparecem diretamente no código-fonte retornado sem executar JavaScript.',
      },
      {
        question: 'Qual ferramenta gratuita devo configurar primeiro após corrigir o site?',
        answer:
          'Configure simultaneamente o Google Search Console (para Google Search e AI Overviews) e o Bing Webmaster Tools com IndexNow (fundamental para Bing, Microsoft Copilot e descoberta pelo ChatGPT Search).',
      },
    ],
    relatedServiceIds: ['geo-seo-optimization', 'ai-consulting-acceleration'],
  },
];

export const getArticleBySlug = (slug: string): TechnicalArticle | undefined => {
  return articlesData.find((article) => article.slug === slug);
};
