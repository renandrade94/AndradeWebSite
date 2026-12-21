import { useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { companyData } from '../../data/companyInfo';

export interface SEOProps {
  title: string;
  description: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogType?: 'website' | 'article';
  datePublished?: string;
  dateModified?: string;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

const CANONICAL_BASE = companyData.websiteUrl;

const ROUTE_ALTERNATES: Record<string, Array<{ lang: string; path: string }>> = {
  '/sobre': [
    { lang: 'pt-BR', path: '/sobre' },
    { lang: 'en', path: '/about' },
    { lang: 'x-default', path: '/sobre' },
  ],
  '/about': [
    { lang: 'pt-BR', path: '/sobre' },
    { lang: 'en', path: '/about' },
    { lang: 'x-default', path: '/sobre' },
  ],
  '/contato': [
    { lang: 'pt-BR', path: '/contato' },
    { lang: 'en', path: '/contact' },
    { lang: 'x-default', path: '/contato' },
  ],
  '/contact': [
    { lang: 'pt-BR', path: '/contato' },
    { lang: 'en', path: '/contact' },
    { lang: 'x-default', path: '/contato' },
  ],
  '/privacidade': [
    { lang: 'pt-BR', path: '/privacidade' },
    { lang: 'en', path: '/privacy' },
    { lang: 'x-default', path: '/privacidade' },
  ],
  '/privacy': [
    { lang: 'pt-BR', path: '/privacidade' },
    { lang: 'en', path: '/privacy' },
    { lang: 'x-default', path: '/privacidade' },
  ],
};

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export const SEO = ({
  title,
  description,
  keywords,
  canonicalUrl,
  ogType = 'website',
  datePublished,
  dateModified = '2026-12-21',
  structuredData,
}: SEOProps) => {
  const { language } = useLanguage();

  useEffect(() => {
    const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
    const langCode = language === 'en' ? 'en' : language === 'es' ? 'es' : 'pt-BR';
    document.documentElement.lang = langCode;

    // 1. Page Title (avoid duplicating brand name if already present)
    const hasBrand = /Andrade/i.test(title);
    const brandSuffix =
      language === 'en'
        ? 'Andrade Serviços de Tecnologia'
        : language === 'es'
        ? 'Andrade Serviços de Tecnologia'
        : 'Andrade Serviços de Tecnologia';
    const fullTitle = hasBrand ? title : `${title} | ${brandSuffix}`;
    document.title = fullTitle;

    // 2. Meta Description & Title
    upsertMeta('name', 'title', fullTitle);
    upsertMeta('name', 'description', description);

    // 3. Canonical URL (always normalized against official apex domain)
    const normalizedPath = pathname === '/' ? '/' : pathname;
    const resolvedCanonical = canonicalUrl || `${CANONICAL_BASE}${normalizedPath}`;
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', resolvedCanonical);

    // 4. Open Graph & Twitter Cards
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:url', resolvedCanonical);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:image', companyData.ogImageUrl);
    upsertMeta('property', 'og:locale', language === 'en' ? 'en_US' : language === 'es' ? 'es_ES' : 'pt_BR');

    upsertMeta('property', 'twitter:card', 'summary_large_image');
    upsertMeta('property', 'twitter:url', resolvedCanonical);
    upsertMeta('property', 'twitter:title', fullTitle);
    upsertMeta('property', 'twitter:description', description);
    upsertMeta('property', 'twitter:image', companyData.ogImageUrl);

    // 5. Hreflang Alternates (only for true distinct URLs — never conflicting ?lang= query params)
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    const alternates = ROUTE_ALTERNATES[pathname];
    if (alternates) {
      alternates.forEach(({ lang, path }) => {
        const link = document.createElement('link');
        link.setAttribute('rel', 'alternate');
        link.setAttribute('hreflang', lang);
        link.setAttribute('href', `${CANONICAL_BASE}${path}`);
        document.head.appendChild(link);
      });
    }

    // 6. Keywords
    if (keywords && keywords.length > 0) {
      upsertMeta('name', 'keywords', keywords.join(', '));
    }

    // 7. JSON-LD Structured Data (preserves complete Organization entity + WebSite + WebPage + BreadcrumbList + page nodes)
    const scriptId = 'json-ld-structured-data';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const extraNodes = Array.isArray(structuredData)
      ? structuredData
      : structuredData
      ? [structuredData]
      : [];

    const pathSegments = pathname.split('/').filter(Boolean);
    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: language === 'en' ? 'Home' : language === 'es' ? 'Inicio' : 'Início',
        item: `${CANONICAL_BASE}/`,
      },
    ];

    if (pathSegments.length > 0) {
      let accumulatedPath = '';
      pathSegments.forEach((segment, index) => {
        accumulatedPath += `/${segment}`;
        let itemName = segment;
        if (segment === 'servicos') {
          itemName = language === 'en' ? 'Services' : language === 'es' ? 'Servicios' : 'Serviços';
        } else if (segment === 'cases' || segment === 'clientes') {
          itemName = language === 'en' ? 'Case Studies' : language === 'es' ? 'Casos de Éxito' : 'Cases de Sucesso';
        } else if (segment === 'conteudos') {
          itemName = language === 'en' ? 'Technical Guides' : language === 'es' ? 'Guías Técnicas' : 'Conteúdos Técnicos';
        } else if (segment === 'sobre' || segment === 'about') {
          itemName = language === 'en' ? 'About' : language === 'es' ? 'Sobre' : 'Sobre Nós';
        } else if (segment === 'contato' || segment === 'contact') {
          itemName = language === 'en' ? 'Contact' : language === 'es' ? 'Contacto' : 'Contato';
        } else if (segment === 'privacy' || segment === 'privacidade') {
          itemName = language === 'en' ? 'Privacy Policy' : language === 'es' ? 'Privacidad' : 'Privacidade';
        } else {
          itemName = title.split('|')[0].trim();
        }

        breadcrumbItems.push({
          '@type': 'ListItem',
          position: index + 2,
          name: itemName,
          item: `${CANONICAL_BASE}${accumulatedPath}`,
        });
      });
    }

    const graphSchema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['Organization', 'ProfessionalService'],
          '@id': `${CANONICAL_BASE}/#organization`,
          name: companyData.name,
          alternateName: [
            'Andrade Tecnologia',
            'Tecnologia Andrade',
            'Andrade Tech',
            'Andrade Serviços de Tecnologia Ltda',
          ],
          legalName: companyData.legalName,
          taxID: companyData.cnpj,
          vatID: `BR${companyData.cnpjRaw}`,
          url: `${CANONICAL_BASE}/`,
          mainEntityOfPage: `${CANONICAL_BASE}/`,
          disambiguatingDescription: companyData.disambiguatingDescription,
          logo: {
            '@type': 'ImageObject',
            url: companyData.logoUrl,
            width: 512,
            height: 512,
          },
          image: {
            '@type': 'ImageObject',
            url: companyData.ogImageUrl,
            width: 1200,
            height: 630,
          },
          description:
            'Engenharia de Software com Inteligência Artificial, GEO (Generative Engine Optimization), SEO de Alta Performance e Conformidade LGPD/GDPR para Empresas Globais.',
          telephone: '+55 11 94975-2588',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'São Paulo',
            addressRegion: 'SP',
            addressCountry: 'BR',
          },
          contactPoint: [
            {
              '@type': 'ContactPoint',
              telephone: '+55 11 94975-2588',
              contactType: 'customer service',
              url: `${CANONICAL_BASE}/contato`,
              areaServed: ['BR', 'US', 'EU', 'LATAM'],
              availableLanguage: ['Portuguese', 'English', 'Spanish'],
            },
          ],
          sameAs: companyData.sameAs,
          areaServed: [
            { '@type': 'AdministrativeArea', name: 'Global' },
            { '@type': 'Country', name: 'Brazil' },
            { '@type': 'Country', name: 'United States' },
            { '@type': 'AdministrativeArea', name: 'Latin America' },
            { '@type': 'AdministrativeArea', name: 'Europe' },
          ],
          currenciesAccepted: 'BRL, USD, EUR',
          priceRange: '$$$',
          knowsAbout: [
            'Artificial Intelligence',
            'Generative Engine Optimization (GEO)',
            'Search Engine Optimization (SEO)',
            'Full Stack Software Engineering',
            'React',
            'TypeScript',
            'PostgreSQL',
            'Cloudflare Workers',
            'AI Agents & Automation',
            'Retrieval-Augmented Generation (RAG)',
            'Large Language Models (LLM)',
            'LGPD & GDPR Compliance',
            'Cybersecurity & OWASP',
          ],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Soluções em Engenharia de Software & IA',
            itemListElement: [
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Sistemas & Plataformas Corporativas com IA',
                  url: `${CANONICAL_BASE}/servicos/ai-systems-platforms`,
                  description:
                    'Arquitetura e desenvolvimento de sistemas inteligentes, portais B2B/B2C e plataformas escaláveis.',
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Otimização para GEO & SEO Técnico',
                  url: `${CANONICAL_BASE}/servicos/geo-seo-optimization`,
                  description:
                    'Indexação estruturada para topo do Google e citação em motores de IA generativa (ChatGPT, Perplexity, Gemini).',
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Aplicações Web & PWA de Alto Desempenho',
                  url: `${CANONICAL_BASE}/servicos/ai-web-applications`,
                  description:
                    'Web apps ultrarrápidos, Progressive Web Apps (PWA) e interfaces reativas de alto impacto.',
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Agentes Autônomos de IA & Automação de Processos',
                  url: `${CANONICAL_BASE}/servicos/ai-agents-automation`,
                  description:
                    'Agentes inteligentes, fluxos RAG e automação de operações de ponta a ponta.',
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Consultoria em Engenharia & Aceleração com IA',
                  url: `${CANONICAL_BASE}/servicos/ai-consulting-acceleration`,
                  description:
                    'Modernização de arquiteturas legadas e capacitação de times com ferramentas de IA.',
                },
              },
            ],
          },
        },
        {
          '@type': 'WebSite',
          '@id': `${CANONICAL_BASE}/#website`,
          url: `${CANONICAL_BASE}/`,
          name: companyData.name,
          alternateName: ['Andrade Tecnologia', 'Tecnologia Andrade', 'Andrade Tech'],
          publisher: {
            '@id': `${CANONICAL_BASE}/#organization`,
          },
          inLanguage: langCode,
        },
        {
          '@type': 'WebPage',
          '@id': `${resolvedCanonical}#webpage`,
          url: resolvedCanonical,
          name: fullTitle,
          description,
          inLanguage: langCode,
          isPartOf: {
            '@id': `${CANONICAL_BASE}/#website`,
          },
          about: {
            '@id': `${CANONICAL_BASE}/#organization`,
          },
          ...(datePublished ? { datePublished } : {}),
          dateModified,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbItems,
        },
        ...extraNodes,
      ],
    };

    script.textContent = JSON.stringify(graphSchema);
  }, [title, description, keywords, canonicalUrl, ogType, datePublished, dateModified, structuredData, language]);

  return null;
};
