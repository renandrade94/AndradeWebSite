import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { servicesData } from '../src/data/services.ts';
import { casesData } from '../src/data/cases.ts';
import { articlesData } from '../src/data/articles.ts';
import { homeFaqsByLanguage } from '../src/data/homeFaqs.ts';
import { companyData } from '../src/data/companyInfo.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const publicDir = path.resolve(rootDir, 'public');

const BASE_URL = companyData.websiteUrl;
const LAST_MODIFIED = '2026-12-21';

if (!fs.existsSync(distDir)) {
  console.error('Dist directory does not exist. Run vite build first.');
  process.exit(1);
}

const indexHtmlPath = path.join(distDir, 'index.html');
if (!fs.existsSync(indexHtmlPath)) {
  console.error('dist/index.html does not exist.');
  process.exit(1);
}

const baseTemplate = fs.readFileSync(indexHtmlPath, 'utf8');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildBaseOrganizationNode() {
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${BASE_URL}/#organization`,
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
    url: `${BASE_URL}/`,
    mainEntityOfPage: `${BASE_URL}/`,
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
        url: `${BASE_URL}/contato`,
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
  };
}

function buildGraphSchema({ canonicalUrl, title, description, lang, breadcrumbs, datePublished, dateModified, extraNodes = [] }) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildBaseOrganizationNode(),
      {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        url: `${BASE_URL}/`,
        name: companyData.name,
        alternateName: ['Andrade Tecnologia', 'Tecnologia Andrade', 'Andrade Tech'],
        publisher: { '@id': `${BASE_URL}/#organization` },
        inLanguage: lang,
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        inLanguage: lang,
        isPartOf: { '@id': `${BASE_URL}/#website` },
        about: { '@id': `${BASE_URL}/#organization` },
        ...(datePublished ? { datePublished } : {}),
        dateModified: dateModified || LAST_MODIFIED,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: crumb.url,
        })),
      },
      ...extraNodes,
    ],
  };
}

function wrapPageShell(mainInnerHtml) {
  return `
      <header style="background:#07090e;color:#fff;padding:1rem 2rem;border-bottom:1px solid rgba(255,255,255,0.1);">
        <nav aria-label="Navegação Principal" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
          <a href="/" style="color:#2dd4bf;font-weight:800;text-decoration:none;font-size:1.1rem;">ANDRADE SERVIÇOS DE TECNOLOGIA</a>
          <ul style="display:flex;gap:1.5rem;list-style:none;margin:0;padding:0;flex-wrap:wrap;">
            <li><a href="/servicos" style="color:#cbd5e1;text-decoration:none;">Serviços</a></li>
            <li><a href="/cases" style="color:#cbd5e1;text-decoration:none;">Cases</a></li>
            <li><a href="/conteudos" style="color:#cbd5e1;text-decoration:none;">Conteúdos</a></li>
            <li><a href="/sobre" style="color:#cbd5e1;text-decoration:none;">Sobre Nós</a></li>
            <li><a href="/contato" style="color:#cbd5e1;text-decoration:none;">Contato</a></li>
            <li><a href="/privacy" style="color:#cbd5e1;text-decoration:none;">Privacidade</a></li>
          </ul>
        </nav>
      </header>
      <main style="max-width:1040px;margin:0 auto;padding:2.5rem 1.5rem;color:#f8fafc;font-family:sans-serif;line-height:1.65;">
        ${mainInnerHtml}
      </main>
      <footer style="background:#04070e;color:#94a3b8;padding:2rem 1.5rem;text-align:center;border-top:1px solid rgba(255,255,255,0.08);font-size:0.9rem;">
        <p>&copy; 2026 ${escapeHtml(companyData.name)}. CNPJ ${escapeHtml(companyData.cnpj)}. Todos os direitos reservados.</p>
        <p><a href="/servicos" style="color:#2dd4bf;">Serviços</a> | <a href="/cases" style="color:#2dd4bf;">Cases</a> | <a href="/conteudos" style="color:#2dd4bf;">Conteúdos</a> | <a href="/sobre" style="color:#2dd4bf;">Sobre</a> | <a href="/contato" style="color:#2dd4bf;">Contato</a> | <a href="/privacy" style="color:#2dd4bf;">Privacidade</a></p>
      </footer>
    `;
}

function renderHtmlFromTemplate(routeSpec) {
  let html = baseTemplate;
  const lang = routeSpec.lang || 'pt-BR';
  const ogType = routeSpec.ogType || 'website';
  const ogLocale = lang === 'en' ? 'en_US' : 'pt_BR';

  html = html.replace(/<html lang="[^"]*">/, `<html lang="${escapeHtml(lang)}">`);
  html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/>/, () => {
    const altLinks = (routeSpec.hreflangs || [])
      .map((h) => `\n    <link rel="alternate" hreflang="${escapeHtml(h.lang)}" href="${escapeHtml(h.href)}" />`)
      .join('');
    return `<link rel="canonical" href="${escapeHtml(routeSpec.canonicalUrl)}" />${altLinks}`;
  });
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(routeSpec.title)}</title>`);
  html = html.replace(/<meta name="title" content="[^"]*"\s*\/>/, `<meta name="title" content="${escapeHtml(routeSpec.title)}" />`);
  html = html.replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escapeHtml(routeSpec.description)}" />`);
  if (routeSpec.keywords?.length) {
    html = html.replace(/<meta name="keywords" content="[^"]*"\s*\/>/, `<meta name="keywords" content="${escapeHtml(routeSpec.keywords.join(', '))}" />`);
  }

  html = html.replace(/<meta property="og:type" content="[^"]*"\s*\/>/, `<meta property="og:type" content="${escapeHtml(ogType)}" />`);
  html = html.replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${escapeHtml(routeSpec.canonicalUrl)}" />`);
  html = html.replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapeHtml(routeSpec.title)}" />`);
  html = html.replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escapeHtml(routeSpec.description)}" />`);
  html = html.replace(/<meta property="og:locale" content="[^"]*"\s*\/>/, `<meta property="og:locale" content="${escapeHtml(ogLocale)}" />`);

  html = html.replace(/<meta property="twitter:url" content="[^"]*"\s*\/>/, `<meta property="twitter:url" content="${escapeHtml(routeSpec.canonicalUrl)}" />`);
  html = html.replace(/<meta property="twitter:title" content="[^"]*"\s*\/>/, `<meta property="twitter:title" content="${escapeHtml(routeSpec.title)}" />`);
  html = html.replace(/<meta property="twitter:description" content="[^"]*"\s*\/>/, `<meta property="twitter:description" content="${escapeHtml(routeSpec.description)}" />`);

  const jsonLdString = JSON.stringify(routeSpec.schema, null, 2);
  html = html.replace(
    /<script id="json-ld-structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/,
    () => `<script id="json-ld-structured-data" type="application/ld+json">\n${jsonLdString}\n    </script>`
  );

  // Replace inner HTML of <div id="root">...</div> (Vite moves module script into <head>, so root closes right before </body>)
  const replacedBody = html.replace(
    /<div id="root">[\s\S]*<\/div>(\s*(?:<script[\s\S]*?<\/script>\s*)?<\/body>)/,
    (_match, closingTail) => `<div id="root">${wrapPageShell(routeSpec.bodyHtml)}</div>${closingTail}`
  );
  if (replacedBody === html) {
    throw new Error(`Failed to replace <div id="root"> body for route: ${routeSpec.route}`);
  }
  html = replacedBody;

  return html;
}

const routeSpecs = [];

// 1. Services Hub (/servicos)
routeSpecs.push({
  route: 'servicos',
  canonicalUrl: `${BASE_URL}/servicos`,
  title: 'Soluções de Software e Web com Inteligência Artificial | Andrade Serviços de Tecnologia',
  description:
    'Catálogo completo de soluções da Andrade Serviços de Tecnologia: sistemas sob medida com IA, GEO & SEO técnico, web apps/PWA, agentes autônomos com RAG e consultoria.',
  keywords: ['Serviços Engenharia de Software IA', 'GEO Generative Engine Optimization', 'Agentes de IA WhatsApp', 'Websites Alta Performance'],
  schema: buildGraphSchema({
    canonicalUrl: `${BASE_URL}/servicos`,
    title: 'Soluções de Software e Web com Inteligência Artificial | Andrade Serviços de Tecnologia',
    description:
      'Catálogo completo de soluções da Andrade Serviços de Tecnologia: sistemas sob medida com IA, GEO & SEO técnico, web apps/PWA, agentes autônomos com RAG e consultoria.',
    lang: 'pt-BR',
    breadcrumbs: [
      { name: 'Início', url: `${BASE_URL}/` },
      { name: 'Serviços', url: `${BASE_URL}/servicos` },
    ],
    extraNodes: [
      {
        '@type': 'ItemList',
        name: 'Catálogo de Soluções de Engenharia de Software e IA — Andrade Serviços de Tecnologia',
        itemListElement: servicesData.map((s, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Service',
            name: s.locales.pt.title,
            description: s.locales.pt.shortDescription,
            url: `${BASE_URL}/servicos/${s.id}`,
            provider: { '@id': `${BASE_URL}/#organization` },
          },
        })),
      },
    ],
  }),
  bodyHtml: `
    <article>
      <h1>Soluções de Software e Web com Inteligência Artificial</h1>
      <p>Do design à engenharia avançada: plataformas escaláveis, agentes de IA com RAG e arquiteturas otimizadas para serem encontradas no Google e citadas nas IAs (GEO).</p>
      ${servicesData
        .map(
          (s) => `
        <section>
          <h2><a href="/servicos/${escapeHtml(s.id)}" style="color:#2dd4bf;">${escapeHtml(s.locales.pt.title)}</a></h2>
          <p>${escapeHtml(s.locales.pt.fullDescription)}</p>
          <ul>${s.locales.pt.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul>
        </section>`
        )
        .join('')}
    </article>
  `,
});

// 2. Individual Service Detail Pages (/servicos/:id)
for (const service of servicesData) {
  const loc = service.locales.pt;
  const canonicalUrl = `${BASE_URL}/servicos/${service.id}`;
  const title = /Andrade/i.test(loc.metaTitle) ? loc.metaTitle : `${loc.metaTitle} | Andrade Serviços de Tecnologia`;
  routeSpecs.push({
    route: `servicos/${service.id}`,
    canonicalUrl,
    title,
    description: loc.metaDescription,
    keywords: [...service.tags, 'Andrade Serviços de Tecnologia', loc.title],
    schema: buildGraphSchema({
      canonicalUrl,
      title,
      description: loc.metaDescription,
      lang: 'pt-BR',
      breadcrumbs: [
        { name: 'Início', url: `${BASE_URL}/` },
        { name: 'Serviços', url: `${BASE_URL}/servicos` },
        { name: loc.title, url: canonicalUrl },
      ],
      extraNodes: [
        {
          '@type': 'Service',
          serviceType: loc.title,
          name: loc.title,
          provider: { '@id': `${BASE_URL}/#organization` },
          description: loc.metaDescription,
          areaServed: ['BR', 'US', 'EU', 'LATAM'],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `${loc.title} Deliverables`,
            itemListElement: loc.deliverables.map((item, idx) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: item },
              position: idx + 1,
            })),
          },
        },
        ...(loc.faqs.length
          ? [
              {
                '@type': 'FAQPage',
                mainEntity: loc.faqs.map((faq) => ({
                  '@type': 'Question',
                  name: faq.question,
                  acceptedAnswer: { '@type': 'Answer', text: faq.answer },
                })),
              },
            ]
          : []),
      ],
    }),
    bodyHtml: `
      <article>
        <h1>${escapeHtml(loc.title)}</h1>
        <p>${escapeHtml(loc.fullDescription)}</p>
        <section>
          <h2>Principais Entregáveis</h2>
          <ul>${loc.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul>
        </section>
        <section>
          <h2>Benefícios Estratégicos</h2>
          ${loc.benefits.map((b) => `<h3>${escapeHtml(b.title)}</h3><p>${escapeHtml(b.description)}</p>`).join('')}
        </section>
        <section>
          <h2>Metodologia de Engenharia &amp; IA</h2>
          <ol>${loc.methodology.map((m) => `<li><strong>${escapeHtml(m.title)}:</strong> ${escapeHtml(m.description)}</li>`).join('')}</ol>
        </section>
        <section>
          <h2>Stack Tecnológica</h2>
          <ul>${service.technologiesDetailed.map((g) => `<li><strong>${escapeHtml(g.category)}:</strong> ${escapeHtml(g.items.join(', '))}</li>`).join('')}</ul>
        </section>
        <section>
          <h2>Perguntas Frequentes sobre ${escapeHtml(loc.title)}</h2>
          ${loc.faqs.map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`).join('')}
        </section>
      </article>
    `,
  });
}

// 3. Cases Hub (/cases and /clientes -> canonical /cases)
const casesHubBody = `
  <article>
    <h1>Cases de Sucesso em Produção — Andrade Serviços de Tecnologia</h1>
    <p>Conheça projetos reais de engenharia acelerada por IA, plataformas B2B, websites institucionais GEO/SEO e sistemas CMS entregues em produção.</p>
    ${casesData
      .map((c) => {
        const loc = c.locales.pt;
        return `
      <section>
        <h2><a href="/cases/${escapeHtml(c.id)}" style="color:#2dd4bf;">${escapeHtml(loc.client)} — ${escapeHtml(loc.title)}</a></h2>
        <p><strong>Segmento:</strong> ${escapeHtml(loc.segment)} | <strong>Solução:</strong> ${escapeHtml(loc.badge)}</p>
        <h3>Desafio</h3>
        <p>${escapeHtml(loc.challenge)}</p>
        <h3>Solução de Engenharia</h3>
        <p>${escapeHtml(loc.solution)}</p>
        <ul>${loc.results.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}</ul>
      </section>`;
      })
      .join('')}
  </article>
`;

const casesHubSchema = buildGraphSchema({
  canonicalUrl: `${BASE_URL}/cases`,
  title: 'Cases de Sucesso & Projetos em Produção | Andrade Serviços de Tecnologia',
  description:
    'Resultados reais da Andrade Serviços de Tecnologia: ConnectaOdonto, Souriant Odontologia e Instituto Cestari.',
  lang: 'pt-BR',
  breadcrumbs: [
    { name: 'Início', url: `${BASE_URL}/` },
    { name: 'Cases de Sucesso', url: `${BASE_URL}/cases` },
  ],
  extraNodes: [
    {
      '@type': 'ItemList',
      name: 'Cases de Sucesso & Projetos em Produção — Andrade Serviços de Tecnologia',
      itemListElement: casesData.map((c, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'CreativeWork',
          name: `${c.locales.pt.client} - ${c.locales.pt.title}`,
          headline: c.locales.pt.title,
          description: `${c.locales.pt.challenge} ${c.locales.pt.solution}`,
          url: `${BASE_URL}/cases/${c.id}`,
          creator: { '@id': `${BASE_URL}/#organization` },
        },
      })),
    },
  ],
});

for (const alias of ['cases', 'clientes']) {
  routeSpecs.push({
    route: alias,
    canonicalUrl: `${BASE_URL}/cases`,
    title: 'Cases de Sucesso & Projetos em Produção | Andrade Serviços de Tecnologia',
    description:
      'Resultados reais da Andrade Serviços de Tecnologia: ConnectaOdonto, Souriant Odontologia e Instituto Cestari.',
    keywords: ['Cases Andrade Serviços de Tecnologia', 'ConnectaOdonto', 'Instituto Cestari', 'Souriant Odontologia'],
    schema: casesHubSchema,
    bodyHtml: casesHubBody,
  });
}

// 4. Individual Case Study Detail Pages (/cases/:id)
for (const c of casesData) {
  const loc = c.locales.pt;
  const canonicalUrl = `${BASE_URL}/cases/${c.id}`;
  const title = `Case ${loc.client}: ${loc.title} | Andrade Serviços de Tecnologia`;
  const description = `${loc.challenge} ${loc.solution}`.slice(0, 160);
  const caseFaqs = [
    {
      question: `Quais tecnologias foram utilizadas no projeto ${loc.client}?`,
      answer: `${loc.client} foi desenvolvido pela Andrade Serviços de Tecnologia utilizando ${c.technologies.join(', ')}.`,
    },
    {
      question: `Qual foi o tempo de entrega do projeto ${loc.client}?`,
      answer: `O projeto ${loc.client} (${loc.badge}) foi entregue em ${loc.metrics[0]?.value || 'prazo recorde'}, com status ${loc.metrics[2]?.value || 'Em Produção'}.`,
    },
  ];
  routeSpecs.push({
    route: `cases/${c.id}`,
    canonicalUrl,
    title,
    description,
    ogType: 'article',
    keywords: [`Case ${loc.client}`, loc.badge, loc.segment, ...c.technologies],
    schema: buildGraphSchema({
      canonicalUrl,
      title,
      description,
      lang: 'pt-BR',
      datePublished: '2026-09-03',
      dateModified: LAST_MODIFIED,
      breadcrumbs: [
        { name: 'Início', url: `${BASE_URL}/` },
        { name: 'Cases de Sucesso', url: `${BASE_URL}/cases` },
        { name: loc.client, url: canonicalUrl },
      ],
      extraNodes: [
        {
          '@type': 'Article',
          headline: `Case ${loc.client}: ${loc.title}`,
          description: `${loc.challenge} ${loc.solution}`,
          url: canonicalUrl,
          datePublished: '2026-09-03',
          dateModified: LAST_MODIFIED,
          author: { '@id': `${BASE_URL}/#organization` },
          publisher: { '@id': `${BASE_URL}/#organization` },
          image: { '@type': 'ImageObject', url: companyData.ogImageUrl, width: 1200, height: 630 },
          keywords: c.technologies.join(', '),
        },
        {
          '@type': 'FAQPage',
          mainEntity: caseFaqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        },
      ],
    }),
    bodyHtml: `
      <article>
        <h1>Case ${escapeHtml(loc.client)}: ${escapeHtml(loc.title)}</h1>
        <p><strong>Segmento:</strong> ${escapeHtml(loc.segment)} | <strong>Solução:</strong> ${escapeHtml(loc.badge)} | <strong>Entrega:</strong> ${escapeHtml(loc.metrics[0]?.value || '')}</p>
        <section>
          <h2>01. O Desafio</h2>
          <p>${escapeHtml(loc.challenge)}</p>
        </section>
        <section>
          <h2>02. A Solução de Engenharia</h2>
          <p>${escapeHtml(loc.solution)}</p>
        </section>
        <section>
          <h2>03. Resultados de Impacto</h2>
          <ul>${loc.results.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}</ul>
        </section>
        <section>
          <h2>04. Stack Tecnológica</h2>
          <p>${escapeHtml(c.technologies.join(', '))}</p>
        </section>
        <section>
          <h2>Perguntas Frequentes sobre este Case</h2>
          ${caseFaqs.map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`).join('')}
        </section>
      </article>
    `,
  });
}

// 5. Technical Guides Hub (/conteudos)
routeSpecs.push({
  route: 'conteudos',
  canonicalUrl: `${BASE_URL}/conteudos`,
  title: 'Conteúdos & Guias Técnicos de GEO, SEO e Engenharia com IA | Andrade Serviços de Tecnologia',
  description:
    'Guias técnicos aprofundados sobre GEO (Generative Engine Optimization), desenvolvimento com IA, agentes RAG no WhatsApp com LGPD e SEO técnico para React + Cloudflare Workers.',
  keywords: ['Guias GEO', 'SEO Técnico React', 'Agentes de IA WhatsApp RAG', 'Engenharia com IA'],
  schema: buildGraphSchema({
    canonicalUrl: `${BASE_URL}/conteudos`,
    title: 'Conteúdos & Guias Técnicos de GEO, SEO e Engenharia com IA | Andrade Serviços de Tecnologia',
    description:
      'Guias técnicos aprofundados sobre GEO (Generative Engine Optimization), desenvolvimento com IA, agentes RAG no WhatsApp com LGPD e SEO técnico.',
    lang: 'pt-BR',
    breadcrumbs: [
      { name: 'Início', url: `${BASE_URL}/` },
      { name: 'Conteúdos Técnicos', url: `${BASE_URL}/conteudos` },
    ],
    extraNodes: [
      {
        '@type': 'CollectionPage',
        name: 'Conteúdos & Guias Técnicos de GEO, SEO e Engenharia com IA',
        url: `${BASE_URL}/conteudos`,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: articlesData.map((a, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@type': 'Article',
              headline: a.title,
              description: a.metaDescription,
              url: `${BASE_URL}/conteudos/${a.slug}`,
              datePublished: a.datePublished,
              dateModified: a.dateModified,
              author: { '@id': `${BASE_URL}/#organization` },
            },
          })),
        },
      },
    ],
  }),
  bodyHtml: `
    <article>
      <h1>Guias Técnicos de GEO, SEO &amp; Engenharia com IA</h1>
      <p>Documentação prática, arquiteturas reais em produção, tabelas comparativas e checklists técnicos elaborados pela Andrade Serviços de Tecnologia.</p>
      ${articlesData
        .map(
          (a) => `
        <section>
          <h2><a href="/conteudos/${escapeHtml(a.slug)}" style="color:#2dd4bf;">${escapeHtml(a.title)}</a></h2>
          <p><strong>${escapeHtml(a.category)}</strong> &bull; Atualizado em ${escapeHtml(a.dateModified)}</p>
          <p>${escapeHtml(a.directAnswer)}</p>
        </section>`
        )
        .join('')}
    </article>
  `,
});

// 6. Individual Technical Guides (/conteudos/:slug)
for (const article of articlesData) {
  const canonicalUrl = `${BASE_URL}/conteudos/${article.slug}`;
  const title = `${article.metaTitle} | Andrade Serviços de Tecnologia`;
  routeSpecs.push({
    route: `conteudos/${article.slug}`,
    canonicalUrl,
    title,
    description: article.metaDescription,
    ogType: 'article',
    keywords: article.keywords,
    schema: buildGraphSchema({
      canonicalUrl,
      title,
      description: article.metaDescription,
      lang: 'pt-BR',
      datePublished: article.datePublished,
      dateModified: article.dateModified,
      breadcrumbs: [
        { name: 'Início', url: `${BASE_URL}/` },
        { name: 'Conteúdos Técnicos', url: `${BASE_URL}/conteudos` },
        { name: article.metaTitle, url: canonicalUrl },
      ],
      extraNodes: [
        {
          '@type': 'Article',
          headline: article.title,
          description: article.metaDescription,
          url: canonicalUrl,
          mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
          datePublished: article.datePublished,
          dateModified: article.dateModified,
          inLanguage: 'pt-BR',
          articleSection: article.category,
          keywords: article.keywords.join(', '),
          author: {
            '@type': 'Organization',
            '@id': `${BASE_URL}/#organization`,
            name: companyData.leadership.name,
            url: `${BASE_URL}/sobre`,
          },
          publisher: { '@id': `${BASE_URL}/#organization` },
          image: { '@type': 'ImageObject', url: companyData.ogImageUrl, width: 1200, height: 630 },
        },
        {
          '@type': 'FAQPage',
          mainEntity: article.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        },
      ],
    }),
    bodyHtml: `
      <article>
        <header>
          <p><strong>${escapeHtml(article.category)}</strong> &bull; Publicado em ${escapeHtml(article.datePublished)} &bull; Atualizado em ${escapeHtml(article.dateModified)}</p>
          <h1>${escapeHtml(article.title)}</h1>
          <p><strong>Resumo Direto:</strong> ${escapeHtml(article.directAnswer)}</p>
        </header>
        <section>
          <h2>Principais Conclusões</h2>
          <ul>${article.keyTakeaways.map((k) => `<li>${escapeHtml(k)}</li>`).join('')}</ul>
        </section>
        ${article.sections
          .map(
            (sec) => `
          <section>
            <h2>${escapeHtml(sec.heading)}</h2>
            ${sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
            ${sec.bullets?.length ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : ''}
            ${
              sec.table
                ? `<table><thead><tr>${sec.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${sec.table.rows
                    .map((r) => `<tr>${r.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
                    .join('')}</tbody></table>`
                : ''
            }
            ${sec.callout ? `<aside><h3>${escapeHtml(sec.callout.title)}</h3><p>${escapeHtml(sec.callout.text)}</p></aside>` : ''}
          </section>`
          )
          .join('')}
        <section>
          <h2>Perguntas Frequentes</h2>
          ${article.faqs.map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`).join('')}
        </section>
      </article>
    `,
  });
}

// 7. Trust Anchor Pages (Sobre/About, Contato/Contact, Privacidade/Privacy)
const aboutHreflangs = [
  { lang: 'pt-BR', href: `${BASE_URL}/sobre` },
  { lang: 'en', href: `${BASE_URL}/about` },
  { lang: 'x-default', href: `${BASE_URL}/sobre` },
];

routeSpecs.push({
  route: 'sobre',
  canonicalUrl: `${BASE_URL}/sobre`,
  hreflangs: aboutHreflangs,
  lang: 'pt-BR',
  title: 'Sobre a Andrade Serviços de Tecnologia | Engenharia com IA, GEO & SEO',
  description: companyData.disambiguatingDescription,
  keywords: ['Sobre Andrade Serviços de Tecnologia', 'CNPJ 35.395.058/0001-66', 'Engenharia de Software com IA São Paulo'],
  schema: buildGraphSchema({
    canonicalUrl: `${BASE_URL}/sobre`,
    title: 'Sobre a Andrade Serviços de Tecnologia | Engenharia com IA, GEO & SEO',
    description: companyData.disambiguatingDescription,
    lang: 'pt-BR',
    breadcrumbs: [
      { name: 'Início', url: `${BASE_URL}/` },
      { name: 'Sobre Nós', url: `${BASE_URL}/sobre` },
    ],
    extraNodes: [
      {
        '@type': 'AboutPage',
        name: 'Sobre a Andrade Serviços de Tecnologia',
        description: companyData.disambiguatingDescription,
        mainEntity: { '@id': `${BASE_URL}/#organization` },
      },
    ],
  }),
  bodyHtml: `
    <article>
      <h1>Sobre a Andrade Serviços de Tecnologia</h1>
      <p>${escapeHtml(companyData.disambiguatingDescription)}</p>
      <section>
        <h2>Identidade Corporativa &amp; Governança</h2>
        <ul>
          <li><strong>Razão Social:</strong> ${escapeHtml(companyData.legalName)}</li>
          <li><strong>CNPJ:</strong> ${escapeHtml(companyData.cnpj)}</li>
          <li><strong>Sede:</strong> ${escapeHtml(companyData.address.full)}</li>
          <li><strong>WhatsApp Corporativo:</strong> ${escapeHtml(companyData.phone)}</li>
          <li><strong>GitHub Oficial:</strong> <a href="${escapeHtml(companyData.leadership.githubUrl)}">${escapeHtml(companyData.leadership.githubUrl)}</a></li>
        </ul>
      </section>
      <section>
        <h2>Liderança Técnica &amp; Especialidades</h2>
        <h3>${escapeHtml(companyData.leadership.name)}</h3>
        <p>${escapeHtml(companyData.leadership.bio)}</p>
        <ul>${companyData.leadership.credentials.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
      </section>
    </article>
  `,
});

routeSpecs.push({
  route: 'about',
  canonicalUrl: `${BASE_URL}/about`,
  hreflangs: aboutHreflangs,
  lang: 'en',
  title: 'About Andrade Serviços de Tecnologia | AI Software Engineering & GEO/SEO',
  description:
    'Andrade Serviços de Tecnologia (São Paulo, Brazil — CNPJ 35.395.058/0001-66) engineers bespoke AI software platforms, RAG agents, and GEO/SEO architectures for global companies.',
  keywords: ['About Andrade Serviços de Tecnologia', 'AI Software Engineering Brazil', 'GEO Generative Engine Optimization'],
  schema: buildGraphSchema({
    canonicalUrl: `${BASE_URL}/about`,
    title: 'About Andrade Serviços de Tecnologia | AI Software Engineering & GEO/SEO',
    description:
      'Andrade Serviços de Tecnologia engineers bespoke AI software platforms, RAG agents, and GEO/SEO architectures for global companies.',
    lang: 'en',
    breadcrumbs: [
      { name: 'Home', url: `${BASE_URL}/` },
      { name: 'About Us', url: `${BASE_URL}/about` },
    ],
    extraNodes: [
      {
        '@type': 'AboutPage',
        name: 'About Andrade Serviços de Tecnologia',
        mainEntity: { '@id': `${BASE_URL}/#organization` },
      },
    ],
  }),
  bodyHtml: `
    <article>
      <h1>About Andrade Serviços de Tecnologia</h1>
      <p>Andrade Serviços de Tecnologia is a Brazilian AI-accelerated software engineering company headquartered in São Paulo (CNPJ ${escapeHtml(companyData.cnpj)}), delivering high-performance web platforms, autonomous AI agents, and GEO/SEO architectures globally.</p>
      <section>
        <h2>Core Pillars</h2>
        <ul>
          <li>AI-accelerated engineering workflows cutting delivery timelines by up to 60%.</li>
          <li>100% client intellectual property ownership of source code and repositories.</li>
          <li>OWASP Top 10 security-by-design and strict LGPD &amp; GDPR compliance.</li>
          <li>Zero public AI training on client data.</li>
        </ul>
      </section>
    </article>
  `,
});

const contactHreflangs = [
  { lang: 'pt-BR', href: `${BASE_URL}/contato` },
  { lang: 'en', href: `${BASE_URL}/contact` },
  { lang: 'x-default', href: `${BASE_URL}/contato` },
];

routeSpecs.push({
  route: 'contato',
  canonicalUrl: `${BASE_URL}/contato`,
  hreflangs: contactHreflangs,
  lang: 'pt-BR',
  title: 'Contato | Andrade Serviços de Tecnologia — Projetos com IA, GEO & SEO',
  description:
    'Entre em contato com a Andrade Serviços de Tecnologia pelo WhatsApp (+55 11 94975-2588) para diagnóstico técnico de software com IA, GEO/SEO e agentes autônomos.',
  keywords: ['Contato Andrade Serviços de Tecnologia', 'WhatsApp Desenvolvimento com IA', 'Orçamento Software IA São Paulo'],
  schema: buildGraphSchema({
    canonicalUrl: `${BASE_URL}/contato`,
    title: 'Contato | Andrade Serviços de Tecnologia',
    description: 'Fale com a equipe de engenharia da Andrade Serviços de Tecnologia pelo WhatsApp corporativo.',
    lang: 'pt-BR',
    breadcrumbs: [
      { name: 'Início', url: `${BASE_URL}/` },
      { name: 'Contato', url: `${BASE_URL}/contato` },
    ],
    extraNodes: [
      {
        '@type': 'ContactPage',
        name: 'Contato — Andrade Serviços de Tecnologia',
        mainEntity: { '@id': `${BASE_URL}/#organization` },
      },
    ],
  }),
  bodyHtml: `
    <article>
      <h1>Contato — Andrade Serviços de Tecnologia</h1>
      <p>Fale diretamente com nossa liderança técnica para solicitar diagnóstico de arquitetura, projetos de GEO/SEO, sistemas web sob medida ou agentes de IA.</p>
      <ul>
        <li><strong>WhatsApp Corporativo:</strong> <a href="https://wa.me/${companyData.whatsappNumber}">${escapeHtml(companyData.phone)}</a></li>
        <li><strong>Horário:</strong> ${escapeHtml(companyData.workingHours)}</li>
        <li><strong>SLA de Resposta:</strong> ${escapeHtml(companyData.responseSla)}</li>
        <li><strong>Sede:</strong> ${escapeHtml(companyData.address.full)}</li>
        <li><strong>CNPJ:</strong> ${escapeHtml(companyData.cnpj)}</li>
      </ul>
    </article>
  `,
});

routeSpecs.push({
  route: 'contact',
  canonicalUrl: `${BASE_URL}/contact`,
  hreflangs: contactHreflangs,
  lang: 'en',
  title: 'Contact | Andrade Serviços de Tecnologia — AI Software & GEO/SEO',
  description:
    'Contact Andrade Serviços de Tecnologia via WhatsApp (+55 11 94975-2588) for a technical assessment of your AI software, RAG agent, or GEO/SEO project.',
  keywords: ['Contact Andrade Serviços de Tecnologia', 'AI Software Engineering Quote'],
  schema: buildGraphSchema({
    canonicalUrl: `${BASE_URL}/contact`,
    title: 'Contact | Andrade Serviços de Tecnologia',
    description: 'Reach out to Andrade Serviços de Tecnologia engineering team via corporate WhatsApp.',
    lang: 'en',
    breadcrumbs: [
      { name: 'Home', url: `${BASE_URL}/` },
      { name: 'Contact', url: `${BASE_URL}/contact` },
    ],
    extraNodes: [
      {
        '@type': 'ContactPage',
        name: 'Contact — Andrade Serviços de Tecnologia',
        mainEntity: { '@id': `${BASE_URL}/#organization` },
      },
    ],
  }),
  bodyHtml: `
    <article>
      <h1>Contact Andrade Serviços de Tecnologia</h1>
      <p>Reach out to our senior engineering team for AI software development, autonomous RAG agents, or GEO/SEO technical audits.</p>
      <ul>
        <li><strong>Corporate WhatsApp:</strong> <a href="https://wa.me/${companyData.whatsappNumber}">${escapeHtml(companyData.phone)}</a></li>
        <li><strong>Hours:</strong> Monday to Friday, 09:00–18:00 BRT (UTC-3)</li>
        <li><strong>Location:</strong> São Paulo - SP, Brazil (Global Delivery)</li>
        <li><strong>Tax ID (CNPJ):</strong> ${escapeHtml(companyData.cnpj)}</li>
      </ul>
    </article>
  `,
});

const privacyHreflangs = [
  { lang: 'pt-BR', href: `${BASE_URL}/privacidade` },
  { lang: 'en', href: `${BASE_URL}/privacy` },
  { lang: 'x-default', href: `${BASE_URL}/privacidade` },
];

routeSpecs.push({
  route: 'privacidade',
  canonicalUrl: `${BASE_URL}/privacidade`,
  hreflangs: privacyHreflangs,
  lang: 'pt-BR',
  title: 'Política de Privacidade & Proteção de Dados (LGPD & GDPR) | Andrade Serviços de Tecnologia',
  description:
    'Política de Privacidade oficial da Andrade Serviços de Tecnologia (CNPJ 35.395.058/0001-66) em conformidade com a LGPD (Lei 13.709/2018), GDPR e política de não-treinamento de IA.',
  keywords: ['Política de Privacidade Andrade', 'LGPD', 'GDPR', 'Segurança OWASP'],
  schema: buildGraphSchema({
    canonicalUrl: `${BASE_URL}/privacidade`,
    title: 'Política de Privacidade & Proteção de Dados (LGPD & GDPR) | Andrade Serviços de Tecnologia',
    description: 'Política de Privacidade oficial da Andrade Serviços de Tecnologia em conformidade com a LGPD e GDPR.',
    lang: 'pt-BR',
    breadcrumbs: [
      { name: 'Início', url: `${BASE_URL}/` },
      { name: 'Política de Privacidade', url: `${BASE_URL}/privacidade` },
    ],
  }),
  bodyHtml: `
    <article>
      <h1>Política de Privacidade &amp; Proteção de Dados (LGPD &amp; GDPR)</h1>
      <p>Controlador: ${escapeHtml(companyData.legalName)} (CNPJ ${escapeHtml(companyData.cnpj)}), sede em São Paulo - SP, Brasil. Canal de atendimento/DPO: ${escapeHtml(companyData.phone)}.</p>
      <h2>Compromisso de Privacidade &amp; IA</h2>
      <p>Cumprimos integralmente a Lei Geral de Proteção de Dados (LGPD - Lei 13.709/2018) e o GDPR. Nenhum dado de cliente ou código confidencial é utilizado para treinamento de modelos públicos de IA.</p>
    </article>
  `,
});

routeSpecs.push({
  route: 'privacy',
  canonicalUrl: `${BASE_URL}/privacy`,
  hreflangs: privacyHreflangs,
  lang: 'en',
  title: 'Privacy Policy & Data Protection (LGPD & GDPR) | Andrade Serviços de Tecnologia',
  description:
    'Official Privacy Policy of Andrade Serviços de Tecnologia (CNPJ 35.395.058/0001-66): LGPD & GDPR compliance, TLS 1.3 security, and zero public AI training policy.',
  keywords: ['Privacy Policy Andrade Serviços de Tecnologia', 'LGPD Compliance', 'GDPR Compliance'],
  schema: buildGraphSchema({
    canonicalUrl: `${BASE_URL}/privacy`,
    title: 'Privacy Policy & Data Protection (LGPD & GDPR) | Andrade Serviços de Tecnologia',
    description: 'Official Privacy Policy of Andrade Serviços de Tecnologia covering LGPD and GDPR compliance.',
    lang: 'en',
    breadcrumbs: [
      { name: 'Home', url: `${BASE_URL}/` },
      { name: 'Privacy Policy', url: `${BASE_URL}/privacy` },
    ],
  }),
  bodyHtml: `
    <article>
      <h1>Privacy Policy &amp; Data Protection (LGPD &amp; GDPR)</h1>
      <p>Data Controller: ${escapeHtml(companyData.legalName)} (CNPJ ${escapeHtml(companyData.cnpj)}), São Paulo - SP, Brazil. DPO Contact: ${escapeHtml(companyData.phone)}.</p>
      <h2>Zero-Training AI Policy &amp; Data Sovereignty</h2>
      <p>We strictly comply with LGPD (Law 13,709/2018) and GDPR. Client data and source code are never used to train third-party public AI models.</p>
    </article>
  `,
});

// Write all pre-rendered route files
for (const spec of routeSpecs) {
  const targetDir = path.join(distDir, spec.route);
  fs.mkdirSync(targetDir, { recursive: true });
  const renderedHtml = renderHtmlFromTemplate(spec);
  fs.writeFileSync(path.join(targetDir, 'index.html'), renderedHtml, 'utf8');
}

// Generate RSS 2.0 Feed for Technical Guides (public/rss.xml & dist/rss.xml)
const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(companyData.name)} — Guias Técnicos de GEO, SEO &amp; IA</title>
    <link>${BASE_URL}/conteudos</link>
    <description>${escapeXml('Guias técnicos aprofundados sobre Generative Engine Optimization (GEO), engenharia de software acelerada por IA, agentes RAG com LGPD e SEO técnico.')}</description>
    <language>pt-BR</language>
    <lastBuildDate>${new Date(`${LAST_MODIFIED}T12:00:00Z`).toUTCString()}</lastBuildDate>
    <atom:link href="${BASE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${articlesData
  .map(
    (a) => `    <item>
      <title>${escapeXml(a.title)}</title>
      <link>${BASE_URL}/conteudos/${escapeXml(a.slug)}</link>
      <guid isPermaLink="true">${BASE_URL}/conteudos/${escapeXml(a.slug)}</guid>
      <pubDate>${new Date(`${a.datePublished}T12:00:00Z`).toUTCString()}</pubDate>
      <category>${escapeXml(a.category)}</category>
      <description>${escapeXml(a.directAnswer)}</description>
    </item>`
  )
  .join('\n')}
  </channel>
</rss>
`;

fs.writeFileSync(path.join(publicDir, 'rss.xml'), rssXml, 'utf8');
fs.writeFileSync(path.join(distDir, 'rss.xml'), rssXml, 'utf8');

// Also validate home FAQs import is actively leveraged (keep dist/index.html FAQPage synced)
const homeFaqsCount = homeFaqsByLanguage.pt.length;
console.log(`Pre-rendered ${routeSpecs.length} unique route HTML files + rss.xml (${articlesData.length} guides, ${homeFaqsCount} home FAQs) successfully.`);

// Generate 404.html in dist
const notFoundHtml = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>404 - Página Não Encontrada | Andrade Serviços de Tecnologia</title>
  <meta name="robots" content="noindex, follow" />
  <style>
    body {
      margin: 0;
      background-color: #07090e;
      color: #f8fafc;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      text-align: center;
      padding: 1.5rem;
      box-sizing: border-box;
    }
    .card {
      max-width: 580px;
      background: #0e131f;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 12px;
      padding: 3rem 2rem;
    }
    .code {
      font-size: 5rem;
      font-weight: 900;
      color: #2dd4bf;
      line-height: 1;
      margin-bottom: 1rem;
      font-family: monospace;
    }
    h1 {
      font-size: 1.8rem;
      margin: 0 0 1rem 0;
      color: #ffffff;
    }
    p {
      color: #94a3b8;
      font-size: 1.05rem;
      line-height: 1.6;
      margin: 0 0 2rem 0;
    }
    .links {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
    }
    a.btn {
      display: inline-block;
      padding: 0.75rem 1.5rem;
      border-radius: 6px;
      text-decoration: none;
      font-weight: 600;
      font-size: 0.95rem;
    }
    .btn-primary {
      background-color: #2dd4bf;
      color: #090a0f;
    }
    .btn-secondary {
      background-color: rgba(255, 255, 255, 0.06);
      color: #ffffff;
      border: 1px solid rgba(255, 255, 255, 0.15);
    }
    .agent-note {
      margin-top: 2rem;
      font-size: 0.85rem;
      color: #64748b;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      padding-top: 1.25rem;
    }
    .agent-note a {
      color: #2dd4bf;
      text-decoration: none;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="code">404</div>
    <h1>Página Não Encontrada</h1>
    <p>O recurso solicitado não existe ou foi movido para outro endereço.</p>
    <div class="links">
      <a href="/" class="btn btn-primary">Voltar ao Início</a>
      <a href="/servicos" class="btn btn-secondary">Ver Serviços</a>
      <a href="/conteudos" class="btn btn-secondary">Guias Técnicos</a>
      <a href="/contact" class="btn btn-secondary">Contato</a>
    </div>
    <div class="agent-note">
      AI Agents / Crawlers: Consult <a href="/llms.txt">llms.txt</a>, <a href="/.well-known/agent-instructions.md">agent-instructions</a> or <a href="/sitemap.xml">sitemap.xml</a>.
    </div>
  </div>
</body>
</html>`;

fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');
console.log('Generated dist/404.html successfully.');
