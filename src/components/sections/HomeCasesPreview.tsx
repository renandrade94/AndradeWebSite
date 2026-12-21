import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Layers } from 'lucide-react';
import { casesData, getLocalizedCase } from '../../data/cases';
import { useLanguage } from '../../context/LanguageContext';

export const HomeCasesPreview = () => {
  const { language } = useLanguage();

  const headingPrefix =
    language === 'en'
      ? 'Production Case Studies & '
      : language === 'es'
      ? 'Casos de Éxito en '
      : 'Cases de Sucesso em ';
  const headingHighlight =
    language === 'en' ? 'Verified Results' : language === 'es' ? 'Producción' : 'Produção';
  const subtitle =
    language === 'en'
      ? 'Real web platforms, institutional sites, and B2B ecosystems built with React, TypeScript, PostgreSQL, and native GEO/SEO architecture.'
      : language === 'es'
      ? 'Plataformas web reales, sitios institucionales y ecosistemas B2B construidos con React, TypeScript, PostgreSQL y arquitectura GEO/SEO nativa.'
      : 'Plataformas reais, ecossistemas B2B e websites institucionais desenvolvidos com React, TypeScript, PostgreSQL e arquitetura nativa de GEO/SEO.';

  return (
    <section
      id="cases-producao"
      className="section-padding"
      style={{ position: 'relative', backgroundColor: 'var(--bg-dark-base)' }}
    >
      <div className="container">
        <div className="section-header" style={{ maxWidth: '840px', margin: '0 auto 3.25rem auto', textAlign: 'center' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <Layers size={13} color="#2dd4bf" />
            <span>{language === 'en' ? 'Proven Engineering' : language === 'es' ? 'Ingeniería Comprobada' : 'Projetos Reais em Produção'}</span>
          </div>
          <h2 className="text-section-title" style={{ color: '#ffffff', marginBottom: '1rem' }}>
            {headingPrefix}
            <span style={{ color: '#2dd4bf' }}>{headingHighlight}</span>
          </h2>
          <p style={{ color: '#cbd5e1', maxWidth: '720px', margin: '0 auto' }}>{subtitle}</p>
        </div>

        <div className="grid-3" style={{ gap: '1.5rem' }}>
          {casesData.map((caseItem) => {
            const loc = getLocalizedCase(caseItem, language);
            const deliveryMetric = loc.metrics[0];
            return (
              <article
                key={caseItem.id}
                className="glass-card"
                style={{
                  padding: 'clamp(1.5rem, 3vw, 2rem)',
                  backgroundColor: 'var(--bg-dark-surface)',
                  borderTop: '2px solid #0f766e',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.25rem',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      flexWrap: 'wrap',
                      marginBottom: '1rem',
                    }}
                  >
                    <span className="badge-pill" style={{ fontSize: '0.72rem', padding: '0.2rem 0.65rem' }}>
                      {loc.segment}
                    </span>
                    {deliveryMetric && (
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          color: '#2dd4bf',
                        }}
                      >
                        {deliveryMetric.label}: {deliveryMetric.value}
                      </span>
                    )}
                  </div>

                  <h3 style={{ fontSize: '1.22rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.5rem', lineHeight: 1.3 }}>
                    {loc.client} — {loc.badge}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.6, marginBottom: '1rem' }}>
                    {loc.solution}
                  </p>

                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {loc.results.slice(0, 2).map((res, idx) => (
                      <li
                        key={idx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.5rem',
                          fontSize: '0.85rem',
                          color: '#e2e8f0',
                          lineHeight: 1.5,
                        }}
                      >
                        <CheckCircle size={14} color="#2dd4bf" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  style={{
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--border-hairline)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {caseItem.technologies.slice(0, 3).map((tech) => (
                      <span key={tech} className="badge-tag" style={{ fontSize: '0.72rem' }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/cases/${caseItem.id}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      color: '#2dd4bf',
                      fontSize: '0.86rem',
                      fontWeight: 700,
                      textDecoration: 'none',
                    }}
                  >
                    <span>
                      {language === 'en' ? 'Read Case Study' : language === 'es' ? 'Ver Caso Completo' : 'Ler Estudo de Caso'}
                    </span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
          <Link
            to="/cases"
            className="btn btn-secondary"
            style={{
              padding: '0.8rem 2rem',
              fontSize: '0.92rem',
              textDecoration: 'none',
              borderRadius: 'var(--radius-full)',
            }}
          >
            <span>
              {language === 'en'
                ? 'Explore All Case Studies'
                : language === 'es'
                ? 'Ver Todos los Casos de Éxito'
                : 'Ver Todos os Cases de Sucesso'}
            </span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
};
