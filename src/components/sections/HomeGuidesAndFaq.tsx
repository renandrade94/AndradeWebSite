import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronDown, HelpCircle } from 'lucide-react';
import { articlesSummary } from '../../data/articlesSummary';
import { homeFaqsByLanguage } from '../../data/homeFaqs';
import { useLanguage } from '../../context/LanguageContext';

export const HomeGuidesAndFaq = () => {
  const { language } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const faqs = homeFaqsByLanguage[language] || homeFaqsByLanguage.pt;
  const featuredArticles = articlesSummary.slice(0, 3);

  return (
    <>
      {/* Technical Guides Preview (GEO & AI Engineering Authority Hub) */}
      <section
        id="guias-tecnicos"
        className="section-padding"
        style={{ position: 'relative', backgroundColor: 'var(--bg-dark-base)' }}
      >
        <div className="container">
          <div className="section-header" style={{ maxWidth: '840px', margin: '0 auto 3.25rem auto', textAlign: 'center' }}>
            <div className="badge-pill" style={{ marginBottom: '1rem' }}>
              <BookOpen size={13} color="#2dd4bf" />
              <span>
                {language === 'en'
                  ? 'Engineering & GEO Knowledge Base'
                  : language === 'es'
                  ? 'Base de Conocimiento Técnico'
                  : 'Guias Técnicos de GEO, SEO & IA'}
              </span>
            </div>
            <h2 className="text-section-title" style={{ color: '#ffffff', marginBottom: '1rem' }}>
              {language === 'en' ? 'Technical Guides on ' : language === 'es' ? 'Guías Técnicas sobre ' : 'Conteúdo Técnico sobre '}
              <span style={{ color: '#2dd4bf' }}>GEO, IA & Arquitetura Web</span>
            </h2>
            <p style={{ color: '#cbd5e1', maxWidth: '720px', margin: '0 auto' }}>
              {language === 'en'
                ? 'Deep-dive architectural guides, checklists, and real benchmarks on Generative Engine Optimization, RAG AI agents, and high-performance software engineering.'
                : language === 'es'
                ? 'Guías arquitectónicas, checklists y referencias reales sobre Generative Engine Optimization (GEO), agentes de IA con RAG e ingeniería web.'
                : 'Guias aprofundados com arquiteturas de referência, tabelas comparativas e checklists práticos sobre Generative Engine Optimization (GEO), agentes de IA com RAG e SEO técnico.'}
            </p>
          </div>

          <div className="grid-3" style={{ gap: '1.5rem' }}>
            {featuredArticles.map((article) => (
              <article
                key={article.slug}
                className="glass-card"
                style={{
                  padding: '1.75rem',
                  backgroundColor: 'var(--bg-dark-surface)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.25rem',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', gap: '0.5rem' }}>
                    <span className="badge-tag">{article.category}</span>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                      {article.readingTimeMinutes} min
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.35, marginBottom: '0.75rem' }}>
                    <Link
                      to={`/conteudos/${article.slug}`}
                      style={{ color: '#ffffff', textDecoration: 'none' }}
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#cbd5e1', lineHeight: 1.6, margin: 0 }}>
                    {article.excerpt}
                  </p>
                </div>

                <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-hairline)' }}>
                  <Link
                    to={`/conteudos/${article.slug}`}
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
                    <span>{language === 'en' ? 'Read Full Guide' : language === 'es' ? 'Leer Guía Completa' : 'Ler Guia Completo'}</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
            <Link
              to="/conteudos"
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
                  ? 'Browse All Technical Guides'
                  : language === 'es'
                  ? 'Ver Todas las Guías Técnicas'
                  : 'Ver Todos os Conteúdos Técnicos'}
              </span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Home FAQ Section (Structured Answers for Humans, Google & AI Engines) */}
      <section
        id="perguntas-frequentes"
        className="section-padding"
        style={{ position: 'relative', backgroundColor: 'var(--bg-dark-base)' }}
      >
        <div className="container">
          <div className="section-header" style={{ maxWidth: '800px', margin: '0 auto 3rem auto', textAlign: 'center' }}>
            <div className="badge-pill" style={{ marginBottom: '1rem' }}>
              <HelpCircle size={13} color="#2dd4bf" />
              <span>
                {language === 'en'
                  ? 'Frequently Asked Questions'
                  : language === 'es'
                  ? 'Preguntas Frecuentes'
                  : 'Perguntas Frequentes'}
              </span>
            </div>
            <h2 className="text-section-title" style={{ color: '#ffffff', marginBottom: '0.85rem' }}>
              {language === 'en' ? 'Direct Answers About ' : language === 'es' ? 'Respuestas Directas sobre ' : 'Respostas Diretas sobre '}
              <span style={{ color: '#2dd4bf' }}>IA, GEO & Prazos</span>
            </h2>
          </div>

          <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="glass-card"
                  style={{
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    backgroundColor: 'var(--bg-dark-surface)',
                    border: isOpen ? '1px solid #0f766e' : '1px solid var(--border-hairline)',
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    style={{
                      width: '100%',
                      padding: '1.2rem 1.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      background: 'transparent',
                      border: 'none',
                      color: '#ffffff',
                      fontSize: '1.02rem',
                      fontWeight: 700,
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={18}
                      color="#2dd4bf"
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.25s ease',
                        flexShrink: 0,
                        marginLeft: '1rem',
                      }}
                    />
                  </button>
                  <div
                    style={{
                      display: isOpen ? 'block' : 'none',
                      padding: '0.9rem 1.5rem 1.35rem 1.5rem',
                      color: '#cbd5e1',
                      fontSize: '0.94rem',
                      lineHeight: 1.7,
                      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                    }}
                  >
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
