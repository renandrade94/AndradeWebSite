import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight, Clock, Rss } from 'lucide-react';
import { articlesData, type TechnicalArticle } from '../data/articles';
import { companyData, createWhatsAppUrl } from '../data/companyInfo';
import { SEO } from '../components/common/SEO';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';
import { useLanguage } from '../context/LanguageContext';

export const GuidesPage = () => {
  const { language, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<'all' | TechnicalArticle['category']>('all');

  const categories: Array<'all' | TechnicalArticle['category']> = [
    'all',
    'GEO & AI Search',
    'Engenharia com IA',
    'Agentes & RAG',
    'SEO Técnico',
  ];

  const filteredArticles =
    selectedCategory === 'all'
      ? articlesData
      : articlesData.filter((a) => a.category === selectedCategory);

  const hubSchema = {
    '@type': 'CollectionPage',
    name: 'Conteúdos & Guias Técnicos de GEO, SEO e Engenharia com IA — Andrade Serviços de Tecnologia',
    url: `${companyData.websiteUrl}/conteudos`,
    description:
      'Guias técnicos aprofundados, checklists auditáveis e arquiteturas de referência sobre Generative Engine Optimization (GEO), desenvolvimento com IA, agentes RAG e SEO técnico.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: articlesData.map((article, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Article',
          headline: article.title,
          description: article.metaDescription,
          url: `${companyData.websiteUrl}/conteudos/${article.slug}`,
          datePublished: article.datePublished,
          dateModified: article.dateModified,
          author: { '@id': `${companyData.websiteUrl}/#organization` },
        },
      })),
    },
  };

  return (
    <div style={{ paddingTop: 'calc(var(--header-height) + 2.5rem)', paddingBottom: '6rem', backgroundColor: 'var(--bg-dark-base)' }}>
      <SEO
        title="Conteúdos & Guias Técnicos de GEO, SEO e Engenharia com IA"
        description="Guias técnicos completos sobre GEO (Generative Engine Optimization), desenvolvimento de sistemas com IA, agentes de IA no WhatsApp com RAG/LGPD e SEO técnico para React."
        canonicalUrl={`${companyData.websiteUrl}/conteudos`}
        keywords={[
          'Guias GEO Generative Engine Optimization',
          'Blog Engenharia de Software com IA',
          'SEO Técnico React Cloudflare Workers',
          'Agentes de IA WhatsApp RAG LGPD',
          'Andrade Serviços de Tecnologia Conteúdos',
        ]}
        structuredData={hubSchema}
      />

      <div className="container">
        <Breadcrumbs items={[{ label: t('nav.guides') }]} marginBottom="2rem" />

        {/* Header */}
        <div style={{ maxWidth: '860px', margin: '0 auto 3rem auto', textAlign: 'center' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <BookOpen size={14} color="#2dd4bf" />
            <span>
              {language === 'en'
                ? 'Technical Knowledge Hub'
                : language === 'es'
                ? 'Centro de Conocimiento Técnico'
                : 'Central de Engenharia & GEO'}
            </span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              marginBottom: '1.25rem',
              color: '#ffffff',
            }}
          >
            Guias Técnicos de <span style={{ color: '#2dd4bf' }}>GEO, SEO &amp; IA</span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.15rem)',
              color: '#cbd5e1',
              lineHeight: 1.7,
              maxWidth: '740px',
              margin: '0 auto 1.5rem auto',
            }}
          >
            Documentação prática, arquiteturas reais em produção, tabelas comparativas e checklists técnicos elaborados pela engenharia da Andrade Serviços de Tecnologia.
          </p>

          <a
            href="/rss.xml"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              color: '#2dd4bf',
              fontSize: '0.84rem',
              fontWeight: 700,
              textDecoration: 'none',
            }}
          >
            <Rss size={14} />
            <span>Assinar Feed RSS (rss.xml)</span>
          </a>
        </div>

        {/* Category Filters */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.6rem',
            marginBottom: '3rem',
          }}
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '0.5rem 1.1rem',
                  borderRadius: 'var(--radius-full)',
                  border: isActive ? '1px solid #2dd4bf' : '1px solid var(--border-hairline)',
                  backgroundColor: isActive ? '#2dd4bf' : 'var(--bg-dark-surface)',
                  color: isActive ? '#090a0f' : '#cbd5e1',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {cat === 'all' ? 'Todos os Guias' : cat}
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        <div className="grid-2" style={{ gap: '1.75rem', marginBottom: '4rem' }}>
          {filteredArticles.map((article) => (
            <article
              key={article.slug}
              className="glass-card"
              style={{
                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                backgroundColor: 'var(--bg-dark-surface)',
                borderTop: '2px solid #2dd4bf',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.25rem',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                  <span className="badge-pill" style={{ fontSize: '0.72rem', padding: '0.2rem 0.65rem' }}>
                    {article.category}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                    <Clock size={13} color="#2dd4bf" />
                    <span>{article.readingTimeMinutes} min</span>
                    <span>&bull;</span>
                    <time dateTime={article.dateModified}>{article.dateModified}</time>
                  </div>
                </div>

                <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.3, marginBottom: '0.85rem' }}>
                  <Link to={`/conteudos/${article.slug}`} style={{ color: '#ffffff', textDecoration: 'none' }}>
                    {article.title}
                  </Link>
                </h2>

                <p style={{ fontSize: '0.94rem', color: '#cbd5e1', lineHeight: 1.65, marginBottom: '1.15rem' }}>
                  {article.excerpt}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {article.keywords.slice(0, 3).map((kw) => (
                    <span key={kw} className="badge-tag" style={{ fontSize: '0.72rem' }}>
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ paddingTop: '1.1rem', borderTop: '1px solid var(--border-hairline)' }}>
                <Link
                  to={`/conteudos/${article.slug}`}
                  className="btn btn-secondary"
                  style={{ width: '100%', textDecoration: 'none', justifyContent: 'center' }}
                >
                  <span>Ler Guia Técnico Completo</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="glass-card cta-horizontal-card">
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.3rem' }}>
              Quer aplicar essa engenharia de GEO, SEO e IA na sua empresa?
            </h2>
            <p style={{ fontSize: '0.92rem', color: '#cbd5e1', margin: 0 }}>
              Solicite um diagnóstico técnico do seu site ou plataforma diretamente com nossa equipe.
            </p>
          </div>
          <a
            href={createWhatsAppUrl('Olá! Li os guias técnicos de GEO e IA e gostaria de agendar um diagnóstico técnico para minha empresa.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg"
            style={{ textDecoration: 'none', whiteSpace: 'nowrap', flexShrink: 0 }}
          >
            <WhatsAppIcon size={18} color="#090a0f" />
            <span>{t('contact.whatsapp_cta')}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
