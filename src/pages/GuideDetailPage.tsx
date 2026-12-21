import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Sparkles, BookOpen, ShieldCheck } from 'lucide-react';
import { articlesData, getArticleBySlug } from '../data/articles';
import { getServiceById } from '../data/services';
import { companyData, createWhatsAppUrl } from '../data/companyInfo';
import { SEO } from '../components/common/SEO';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';

export const GuideDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return <Navigate to="/conteudos" replace />;
  }

  const canonicalUrl = `${companyData.websiteUrl}/conteudos/${article.slug}`;
  const relatedArticles = articlesData.filter((a) => a.slug !== article.slug).slice(0, 3);
  const relatedServices = article.relatedServiceIds
    .map((id) => getServiceById(id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const articleSchemas: Record<string, unknown>[] = [
    {
      '@type': 'Article',
      headline: article.title,
      description: article.metaDescription,
      url: canonicalUrl,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
      datePublished: article.datePublished,
      dateModified: article.dateModified,
      inLanguage: 'pt-BR',
      articleSection: article.category,
      keywords: article.keywords.join(', '),
      author: {
        '@type': 'Organization',
        '@id': `${companyData.websiteUrl}/#organization`,
        name: companyData.leadership.name,
        url: `${companyData.websiteUrl}/sobre`,
      },
      publisher: {
        '@id': `${companyData.websiteUrl}/#organization`,
      },
      image: {
        '@type': 'ImageObject',
        url: companyData.ogImageUrl,
        width: 1200,
        height: 630,
      },
    },
    ...(article.faqs.length > 0
      ? [
          {
            '@type': 'FAQPage',
            mainEntity: article.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ]
      : []),
  ];

  return (
    <div style={{ paddingTop: 'calc(var(--header-height) + 2.5rem)', paddingBottom: '6rem', backgroundColor: 'var(--bg-dark-base)' }}>
      <SEO
        title={article.metaTitle}
        description={article.metaDescription}
        canonicalUrl={canonicalUrl}
        ogType="article"
        datePublished={article.datePublished}
        dateModified={article.dateModified}
        keywords={article.keywords}
        structuredData={articleSchemas}
      />

      <div className="container" style={{ maxWidth: '940px' }}>
        <Breadcrumbs
          items={[
            { label: 'Conteúdos', to: '/conteudos' },
            { label: article.metaTitle },
          ]}
          marginBottom="2rem"
        />

        <article>
          {/* Article Header */}
          <header style={{ marginBottom: '2.25rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <span className="badge-pill">
                <BookOpen size={13} color="#2dd4bf" />
                <span>{article.category}</span>
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.82rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                <Clock size={13} color="#2dd4bf" />
                <span>{article.readingTimeMinutes} min de leitura</span>
              </span>
              <span style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
                Atualizado em <time dateTime={article.dateModified}>{article.dateModified}</time>
              </span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(1.9rem, 4.2vw, 3rem)',
                fontWeight: 800,
                color: '#ffffff',
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
                marginBottom: '1.5rem',
              }}
            >
              {article.title}
            </h1>

            {/* Direct Answer Block (Inverted Pyramid for GEO & Featured Snippets) */}
            <div
              className="glass-card"
              style={{
                padding: '1.5rem 1.75rem',
                backgroundColor: 'rgba(4, 78, 70, 0.2)',
                border: '1px solid #0f766e',
                borderLeft: '4px solid #2dd4bf',
                marginBottom: '1.5rem',
              }}
            >
              <div style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#2dd4bf', marginBottom: '0.5rem' }}>
                Resumo Direto
              </div>
              <p style={{ fontSize: '1.05rem', color: '#f8fafc', lineHeight: 1.7, margin: 0, fontWeight: 500 }}>
                {article.directAnswer}
              </p>
            </div>

            {/* Key Takeaways */}
            <div
              className="glass-card"
              style={{
                padding: '1.5rem 1.75rem',
                backgroundColor: 'var(--bg-dark-surface)',
              }}
            >
              <div style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#94a3b8', marginBottom: '0.85rem' }}>
                Principais Conclusões
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {article.keyTakeaways.map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', color: '#e2e8f0', fontSize: '0.94rem', lineHeight: 1.6 }}>
                    <CheckCircle2 size={17} color="#2dd4bf" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </header>

          {/* Article Body Sections */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.75rem', marginBottom: '3.5rem' }}>
            {article.sections.map((section) => (
              <section key={section.id} id={section.id}>
                <h2
                  style={{
                    fontSize: 'clamp(1.35rem, 2.8vw, 1.85rem)',
                    fontWeight: 800,
                    color: '#ffffff',
                    lineHeight: 1.3,
                    marginBottom: '1rem',
                    paddingBottom: '0.5rem',
                    borderBottom: '1px solid var(--border-hairline)',
                  }}
                >
                  {section.heading}
                </h2>

                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} style={{ fontSize: '1.02rem', color: '#cbd5e1', lineHeight: 1.8, marginBottom: '1rem' }}>
                    {p}
                  </p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul style={{ listStyle: 'none', padding: 0, margin: '1rem 0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {section.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.65rem',
                          padding: '0.9rem 1.1rem',
                          backgroundColor: 'var(--bg-dark-surface)',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid var(--border-hairline)',
                          color: '#e2e8f0',
                          fontSize: '0.95rem',
                          lineHeight: 1.65,
                        }}
                      >
                        <CheckCircle2 size={17} color="#2dd4bf" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div style={{ overflowX: 'auto', margin: '1.25rem 0', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-hairline)' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '600px' }}>
                      <thead>
                        <tr style={{ backgroundColor: '#131722' }}>
                          {section.table.headers.map((header, hIdx) => (
                            <th
                              key={hIdx}
                              style={{
                                textAlign: 'left',
                                padding: '0.9rem 1rem',
                                color: '#2dd4bf',
                                fontWeight: 700,
                                borderBottom: '1px solid var(--border-hairline)',
                              }}
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            style={{
                              backgroundColor: rIdx % 2 === 0 ? 'var(--bg-dark-surface)' : 'rgba(255,255,255,0.02)',
                            }}
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                style={{
                                  padding: '0.85rem 1rem',
                                  color: cIdx === 0 ? '#ffffff' : '#cbd5e1',
                                  fontWeight: cIdx === 0 ? 700 : 400,
                                  lineHeight: 1.55,
                                  borderBottom: '1px solid var(--border-hairline)',
                                }}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.callout && (
                  <aside
                    style={{
                      marginTop: '1.25rem',
                      padding: '1.25rem 1.5rem',
                      backgroundColor: '#131722',
                      borderRadius: 'var(--radius-md)',
                      borderLeft: '3px solid #2dd4bf',
                    }}
                  >
                    <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#2dd4bf', marginBottom: '0.4rem' }}>
                      {section.callout.title}
                    </div>
                    <p style={{ fontSize: '0.94rem', color: '#e2e8f0', lineHeight: 1.65, margin: 0 }}>
                      {section.callout.text}
                    </p>
                  </aside>
                )}
              </section>
            ))}
          </div>

          {/* FAQ Section (always rendered in DOM for full crawlability) */}
          {article.faqs.length > 0 && (
            <section
              className="glass-card"
              style={{
                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                backgroundColor: 'var(--bg-dark-surface)',
                borderTop: '2px solid #2dd4bf',
                marginBottom: '2.5rem',
              }}
            >
              <div className="badge-pill" style={{ marginBottom: '0.85rem' }}>
                <Sparkles size={13} color="#2dd4bf" />
                <span>Perguntas Frequentes</span>
              </div>
              <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#ffffff', marginBottom: '1.5rem' }}>
                Dúvidas Frequentes sobre este Tema
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {article.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    style={{
                      paddingBottom: idx < article.faqs.length - 1 ? '1.25rem' : 0,
                      borderBottom: idx < article.faqs.length - 1 ? '1px solid var(--border-hairline)' : 'none',
                    }}
                  >
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.45rem' }}>
                      {faq.question}
                    </h3>
                    <p style={{ fontSize: '0.95rem', color: '#cbd5e1', lineHeight: 1.7, margin: 0 }}>
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Author / E-E-A-T Box */}
          <aside
            className="glass-card"
            style={{
              padding: '1.5rem',
              backgroundColor: '#131722',
              border: '1px solid var(--border-hairline)',
              marginBottom: '2.5rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', color: '#2dd4bf', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
              <ShieldCheck size={16} />
              <span>Autoria &amp; Revisão Técnica</span>
            </div>
            <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.35rem' }}>
              {companyData.leadership.name}
            </div>
            <p style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.6, marginBottom: '0.75rem' }}>
              {companyData.leadership.bio}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.84rem' }}>
              <Link to="/sobre" style={{ color: '#2dd4bf', fontWeight: 700, textDecoration: 'none' }}>
                Sobre a {companyData.name} &rarr;
              </Link>
              <a href={companyData.leadership.githubUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#cbd5e1', textDecoration: 'none' }}>
                GitHub Oficial
              </a>
            </div>
          </aside>
        </article>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <section style={{ marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#ffffff', marginBottom: '1rem' }}>
              Serviços Relacionados
            </h2>
            <div className="grid-2" style={{ gap: '1.25rem' }}>
              {relatedServices.map((srv) => (
                <Link
                  key={srv.id}
                  to={`/servicos/${srv.id}`}
                  className="glass-card"
                  style={{
                    padding: '1.35rem',
                    backgroundColor: 'var(--bg-dark-surface)',
                    textDecoration: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                  }}
                >
                  <div>
                    <span className="badge-tag">{srv.locales.pt.badge}</span>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#ffffff', margin: '0.6rem 0 0.35rem 0' }}>
                      {srv.locales.pt.title}
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: '#cbd5e1', lineHeight: 1.55, margin: 0 }}>
                      {srv.locales.pt.shortDescription}
                    </p>
                  </div>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#2dd4bf', fontSize: '0.84rem', fontWeight: 700 }}>
                    <span>Ver detalhes do serviço</span>
                    <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <div className="glass-card cta-horizontal-card" style={{ marginBottom: '3rem' }}>
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.3rem' }}>
              Precisa implementar essa arquitetura no seu projeto?
            </h2>
            <p style={{ fontSize: '0.9rem', color: '#cbd5e1', margin: 0 }}>
              Converse diretamente com a equipe da Andrade Serviços de Tecnologia pelo WhatsApp.
            </p>
          </div>
          <a
            href={createWhatsAppUrl(`Olá! Li o guia "${article.metaTitle}" e gostaria de conversar sobre um projeto.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg"
            style={{ textDecoration: 'none', whiteSpace: 'nowrap', flexShrink: 0 }}
          >
            <WhatsAppIcon size={18} color="#090a0f" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>

        {/* Related Guides */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
              Continue Lendo
            </h2>
            <Link to="/conteudos" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#2dd4bf', textDecoration: 'none', fontWeight: 700, fontSize: '0.88rem' }}>
              <ArrowLeft size={14} />
              <span>Todos os guias técnicos</span>
            </Link>
          </div>
          <div className="grid-3" style={{ gap: '1.25rem' }}>
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                to={`/conteudos/${rel.slug}`}
                className="glass-card"
                style={{
                  padding: '1.35rem',
                  backgroundColor: 'var(--bg-dark-surface)',
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <div>
                  <span className="badge-tag" style={{ fontSize: '0.7rem' }}>{rel.category}</span>
                  <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.35, margin: '0.6rem 0 0 0' }}>
                    {rel.title}
                  </h3>
                </div>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#2dd4bf', fontSize: '0.82rem', fontWeight: 700 }}>
                  <span>Ler guia</span>
                  <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
