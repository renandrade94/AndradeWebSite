import { useParams, Navigate, Link } from 'react-router-dom';
import { CheckCircle, ExternalLink, Layers, Quote, ArrowLeft, ArrowRight, Code2 } from 'lucide-react';
import { casesData, getLocalizedCase } from '../data/cases';
import { useLanguage } from '../context/LanguageContext';
import { createWhatsAppUrl, companyData } from '../data/companyInfo';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';
import { SEO } from '../components/common/SEO';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import connectaLogo from '../assets/images/connectaodonto-symbol.png';
import souriantLogo from '../assets/images/souriant-logo.png';
import cestariLogo from '../assets/images/instituto-cestari-logo.png';

const getCaseLogo = (caseId: string, fallbackUrl?: string) => {
  if (caseId === 'connectaodonto') return connectaLogo;
  if (caseId === 'souriant-odontologia') return souriantLogo;
  if (caseId === 'instituto-cestari') return cestariLogo;
  return fallbackUrl || '';
};

export const CaseDetailPage = () => {
  const { caseId } = useParams<{ caseId: string }>();
  const { language, t } = useLanguage();

  const caseItem = casesData.find((item) => item.id === caseId);
  if (!caseItem) {
    return <Navigate to="/cases" replace />;
  }

  const loc = getLocalizedCase(caseItem, language);
  const otherCases = casesData.filter((item) => item.id !== caseItem.id);
  const canonicalUrl = `${companyData.websiteUrl}/cases/${caseItem.id}`;

  const caseFaqs = [
    {
      question:
        language === 'en'
          ? `What technologies were used to build ${loc.client}?`
          : language === 'es'
          ? `¿Qué tecnologías se utilizaron para desarrollar ${loc.client}?`
          : `Quais tecnologias foram utilizadas no projeto ${loc.client}?`,
      answer: `${loc.client} foi desenvolvido pela Andrade Serviços de Tecnologia utilizando ${caseItem.technologies.join(', ')}.`,
    },
    {
      question:
        language === 'en'
          ? `How long did the ${loc.client} project take to deliver?`
          : language === 'es'
          ? `¿Cuánto tiempo tomó entregar el proyecto ${loc.client}?`
          : `Qual foi o tempo de entrega do projeto ${loc.client}?`,
      answer: `O projeto ${loc.client} (${loc.badge}) foi entregue em ${loc.metrics[0]?.value || 'prazo recorde'}, com status ${loc.metrics[2]?.value || 'Em Produção'}.`,
    },
  ];

  const structuredData: Record<string, unknown>[] = [
    {
      '@type': 'Article',
      headline: `Case ${loc.client}: ${loc.title}`,
      description: `${loc.challenge} ${loc.solution}`,
      url: canonicalUrl,
      datePublished: '2026-09-03',
      dateModified: '2026-12-21',
      author: {
        '@id': `${companyData.websiteUrl}/#organization`,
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
      about: {
        '@type': 'Organization',
        name: loc.client,
        ...(caseItem.websiteUrl ? { url: caseItem.websiteUrl } : {}),
      },
      keywords: caseItem.technologies.join(', '),
    },
    {
      '@type': 'FAQPage',
      mainEntity: caseFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];

  const isLightLogo =
    caseItem.id === 'souriant-odontologia' ||
    caseItem.id === 'instituto-cestari';

  return (
    <div style={{ paddingTop: 'calc(var(--header-height) + 2.5rem)', paddingBottom: '6rem', backgroundColor: 'var(--bg-dark-base)' }}>
      <SEO
        title={`Case ${loc.client}: ${loc.title}`}
        description={`${loc.challenge} ${loc.solution}`.slice(0, 160)}
        canonicalUrl={canonicalUrl}
        ogType="article"
        datePublished="2026-09-03"
        dateModified="2026-12-21"
        keywords={[`Case ${loc.client}`, loc.badge, loc.segment, ...caseItem.technologies, 'Andrade Serviços de Tecnologia']}
        structuredData={structuredData}
      />

      <div className="container" style={{ maxWidth: '1040px' }}>
        <Breadcrumbs
          items={[
            { label: t('nav.cases'), to: '/cases' },
            { label: loc.client },
          ]}
          marginBottom="2rem"
        />

        {/* Case Header Card */}
        <article
          className="glass-card"
          style={{
            padding: 'clamp(1.5rem, 4vw, 3rem)',
            borderRadius: 'var(--radius-xl)',
            backgroundColor: 'var(--bg-dark-surface)',
            borderTop: '2px solid #2dd4bf',
            marginBottom: '2.5rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.25rem',
              marginBottom: '1.75rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              {caseItem.logoUrl && (
                <div
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: '12px',
                    backgroundColor: isLightLogo ? '#ffffff' : '#181d2b',
                    border: isLightLogo ? '1px solid #ffffff' : '1px solid var(--border-hairline)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={getCaseLogo(caseItem.id, caseItem.logoUrl)}
                    alt={`Logotipo ${loc.client} - Case Andrade Serviços de Tecnologia`}
                    width={40}
                    height={40}
                    style={{ width: 40, height: 40, objectFit: 'contain' }}
                  />
                </div>
              )}
              <div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff' }}>{loc.client}</div>
                <span className="badge-pill" style={{ fontSize: '0.75rem', marginTop: '0.3rem' }}>
                  {loc.segment}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              {caseItem.websiteUrl && (
                <a
                  href={caseItem.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  style={{ fontSize: '0.84rem', padding: '0.45rem 1rem', textDecoration: 'none' }}
                >
                  <span>{caseItem.id === 'connectaodonto' ? 'Visitar Plataforma' : 'Visitar Website'}</span>
                  <ExternalLink size={14} color="#2dd4bf" />
                </a>
              )}
              <div className="badge-pill">
                <Layers size={13} color="#2dd4bf" />
                <span>{loc.badge}</span>
              </div>
            </div>
          </div>

          <h1
            style={{
              fontSize: 'clamp(1.8rem, 4vw, 2.85rem)',
              fontWeight: 800,
              color: '#ffffff',
              lineHeight: 1.2,
              marginBottom: '1.75rem',
            }}
          >
            {loc.title}
          </h1>

          {/* Metrics Grid */}
          <div className="case-metrics-grid" style={{ marginBottom: '2.25rem' }}>
            {loc.metrics.map((metric, idx) => (
              <div
                key={idx}
                style={{
                  padding: '1rem 1.15rem',
                  backgroundColor: '#181d2b',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#2dd4bf', fontFamily: 'var(--font-mono)' }}>
                  {metric.value}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#cbd5e1', fontWeight: 600, marginTop: '0.2rem' }}>
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          {/* Challenge & Engineering Solution */}
          <div className="grid-2" style={{ gap: '1.75rem', marginBottom: '2rem' }}>
            <section
              style={{
                padding: '1.5rem',
                backgroundColor: 'rgba(255, 255, 255, 0.02)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-hairline)',
              }}
            >
              <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.65rem' }}>
                <span style={{ color: '#2dd4bf' }}>01.</span> {t('cases.challenge')}
              </h2>
              <p style={{ fontSize: '0.96rem', color: '#cbd5e1', lineHeight: 1.7, margin: 0 }}>
                {loc.challenge}
              </p>
            </section>

            <section
              style={{
                padding: '1.5rem',
                backgroundColor: 'rgba(255, 255, 255, 0.02)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-hairline)',
              }}
            >
              <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.65rem' }}>
                <span style={{ color: '#2dd4bf' }}>02.</span> {t('cases.solution')}
              </h2>
              <p style={{ fontSize: '0.96rem', color: '#cbd5e1', lineHeight: 1.7, margin: 0 }}>
                {loc.solution}
              </p>
            </section>
          </div>

          {/* Impact Results + Stack */}
          <div className="grid-2" style={{ gap: '1.75rem', marginBottom: '2rem' }}>
            <section
              style={{
                padding: '1.5rem',
                backgroundColor: 'rgba(4, 78, 70, 0.16)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid #0f766e',
              }}
            >
              <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', marginBottom: '1rem' }}>
                {t('cases.results')}
              </h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {loc.results.map((res, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.94rem', color: '#ffffff', lineHeight: 1.55 }}>
                    <CheckCircle size={18} color="#2dd4bf" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section
              style={{
                padding: '1.5rem',
                backgroundColor: '#131722',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-hairline)',
              }}
            >
              <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Code2 size={18} color="#2dd4bf" />
                <span>{t('cases.tech_stack')}</span>
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {caseItem.technologies.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      padding: '0.35rem 0.75rem',
                      borderRadius: '6px',
                      backgroundColor: '#181d2b',
                      border: '1px solid var(--border-hairline)',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      color: '#e2e8f0',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {loc.testimonial && (
            <blockquote
              style={{
                margin: 0,
                padding: '1.5rem',
                backgroundColor: '#131722',
                borderRadius: 'var(--radius-lg)',
                borderLeft: '3px solid #2dd4bf',
                display: 'flex',
                gap: '1.25rem',
                alignItems: 'flex-start',
              }}
            >
              <Quote size={24} color="#2dd4bf" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <p style={{ fontStyle: 'italic', color: '#cbd5e1', fontSize: '0.98rem', lineHeight: 1.65, marginBottom: '0.6rem', marginTop: 0 }}>
                  "{loc.testimonial.quote}"
                </p>
                <footer style={{ fontSize: '0.86rem', fontWeight: 700, color: '#ffffff' }}>
                  {loc.testimonial.author} — <span style={{ color: '#94a3b8', fontWeight: 500 }}>{loc.testimonial.role}</span>
                </footer>
              </div>
            </blockquote>
          )}
        </article>

        {/* CTA Banner */}
        <div className="glass-card cta-horizontal-card" style={{ marginBottom: '3.5rem' }}>
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.35rem' }}>
              Quer construir um projeto com a mesma velocidade e arquitetura?
            </h2>
            <p style={{ fontSize: '0.92rem', color: '#cbd5e1', margin: 0, lineHeight: 1.6 }}>
              Fale com a equipe da Andrade Serviços de Tecnologia pelo WhatsApp e receba uma estimativa técnica preliminar.
            </p>
          </div>
          <a
            href={createWhatsAppUrl(`Olá! Vi o case ${loc.client} e gostaria de conversar sobre um projeto semelhante.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg"
            style={{ textDecoration: 'none', whiteSpace: 'nowrap', flexShrink: 0 }}
          >
            <WhatsAppIcon size={18} color="#090a0f" />
            <span>{t('contact.whatsapp_cta')}</span>
          </a>
        </div>

        {/* Related Cases */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
              Outros Cases em Produção
            </h2>
            <Link to="/cases" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#2dd4bf', textDecoration: 'none', fontWeight: 700, fontSize: '0.9rem' }}>
              <ArrowLeft size={15} />
              <span>Ver todos os cases</span>
            </Link>
          </div>
          <div className="grid-2" style={{ gap: '1.25rem' }}>
            {otherCases.map((other) => {
              const otherLoc = getLocalizedCase(other, language);
              return (
                <Link
                  key={other.id}
                  to={`/cases/${other.id}`}
                  className="glass-card"
                  style={{
                    padding: '1.4rem',
                    backgroundColor: 'var(--bg-dark-surface)',
                    textDecoration: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.85rem',
                  }}
                >
                  <div>
                    <span className="badge-tag" style={{ fontSize: '0.7rem' }}>{otherLoc.badge}</span>
                    <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#ffffff', margin: '0.65rem 0 0.4rem 0' }}>
                      {otherLoc.client}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: '#cbd5e1', lineHeight: 1.55, margin: 0 }}>
                      {otherLoc.title}
                    </p>
                  </div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#2dd4bf', fontSize: '0.84rem', fontWeight: 700 }}>
                    <span>Ver estudo de caso</span>
                    <ArrowRight size={14} />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
