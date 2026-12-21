import { Clock, MapPin, ShieldCheck, Building2 } from 'lucide-react';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';
import { SEO } from '../components/common/SEO';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { companyData, createWhatsAppUrl } from '../data/companyInfo';
import { useLanguage } from '../context/LanguageContext';

export const ContactPage = () => {
  const { t } = useLanguage();

  const contactFaqs = [
    {
      question: 'Como funciona o diagnóstico técnico inicial?',
      answer:
        'Basta enviar uma mensagem pelo WhatsApp corporativo descrevendo seu objetivo (website GEO/SEO, sistema sob medida, agente de IA ou modernização). Retornamos em menos de 4 horas úteis com uma avaliação de escopo, arquitetura recomendada e estimativa de prazo.',
    },
    {
      question: 'Vocês assinam Acordo de Confidencialidade (NDA) antes da reunião?',
      answer:
        'Sim. Assinamos NDA antes de receber especificações técnicas ou acesso a repositórios legados, garantindo sigilo integral e conformidade com a LGPD/GDPR.',
    },
    {
      question: 'A Andrade atende empresas fora de São Paulo ou do Brasil?',
      answer:
        'Sim. Embora nossa sede seja em São Paulo - SP, atendemos empresas em todo o Brasil, América Latina, Estados Unidos e Europa, com comunicação em português, inglês e espanhol.',
    },
  ];

  const contactSchemas: Record<string, unknown>[] = [
    {
      '@type': 'ContactPage',
      name: 'Contato — Andrade Serviços de Tecnologia',
      description: t('contact.subtitle'),
      mainEntity: { '@id': `${companyData.websiteUrl}/#organization` },
    },
    {
      '@type': 'FAQPage',
      mainEntity: contactFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <div style={{ paddingTop: 'calc(var(--header-height) + 2rem)', paddingBottom: '6rem', backgroundColor: 'var(--bg-dark-base)' }}>
      <SEO
        title={t('contact.title') + t('contact.title_highlight')}
        description={t('contact.subtitle')}
        keywords={[
          'Contato Andrade Serviços de Tecnologia',
          'Desenvolvimento com IA',
          'Consultoria GEO e SEO',
          'WhatsApp Atendimento Tecnologia',
          'Atendimento Global Tecnologia',
        ]}
        structuredData={contactSchemas}
      />

      <div className="container">
        {/* Breadcrumb Navigation */}
        <Breadcrumbs items={[{ label: t('nav.contact') }]} marginBottom="2.5rem" />

        {/* Page Header */}
        <div style={{ maxWidth: '820px', margin: '0 auto 3.5rem auto', textAlign: 'center' }}>
          <h1
            style={{
              fontSize: 'clamp(2.3rem, 5vw, 3.5rem)',
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              marginBottom: '1.25rem',
              color: '#ffffff',
            }}
          >
            {t('contact.title')}
            <span style={{ color: '#2dd4bf' }}>{t('contact.title_highlight')}</span>
          </h1>
          <p
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.2rem)',
              color: '#cbd5e1',
              lineHeight: 1.7,
              maxWidth: '680px',
              margin: '0 auto',
            }}
          >
            {t('contact.subtitle')}
          </p>
        </div>

        {/* Direct Contact Layout */}
        <div style={{ maxWidth: '920px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Main Direct WhatsApp Banner */}
          <div className="glass-card cta-horizontal-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flex: 1 }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: '12px',
                  backgroundColor: '#181d2b',
                  border: '1px solid var(--border-hairline)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <WhatsAppIcon size={26} color="#2dd4bf" />
              </div>
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.25rem' }}>
                  {t('contact.banner_title')}
                </h2>
                <p style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.5, margin: 0 }}>
                  {t('contact.banner_desc')}
                </p>
              </div>
            </div>

            <a
              href={createWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg"
              style={{ textDecoration: 'none', whiteSpace: 'nowrap', flexShrink: 0 }}
            >
              <WhatsAppIcon size={18} color="#090a0f" />
              <span>{t('contact.whatsapp_cta')}</span>
            </a>
          </div>

          {/* Corporate Trust & SLA Grid */}
          <div className="grid-3" style={{ gap: '1.25rem' }}>
            <div className="glass-card" style={{ padding: '1.5rem', backgroundColor: 'var(--bg-dark-surface)' }}>
              <Clock size={20} color="#2dd4bf" style={{ marginBottom: '0.75rem' }} />
              <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.4rem' }}>
                Horário &amp; SLA
              </h3>
              <p style={{ fontSize: '0.88rem', color: '#cbd5e1', lineHeight: 1.6, margin: 0 }}>
                {companyData.workingHours}. Resposta comercial: {companyData.responseSla}.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '1.5rem', backgroundColor: 'var(--bg-dark-surface)' }}>
              <MapPin size={20} color="#2dd4bf" style={{ marginBottom: '0.75rem' }} />
              <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.4rem' }}>
                Sede &amp; Abrangência
              </h3>
              <p style={{ fontSize: '0.88rem', color: '#cbd5e1', lineHeight: 1.6, margin: 0 }}>
                {companyData.address.full}. Atendimento em Português, Inglês e Espanhol.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '1.5rem', backgroundColor: 'var(--bg-dark-surface)' }}>
              <Building2 size={20} color="#2dd4bf" style={{ marginBottom: '0.75rem' }} />
              <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.4rem' }}>
                Dados Corporativos
              </h3>
              <p style={{ fontSize: '0.88rem', color: '#cbd5e1', lineHeight: 1.6, margin: 0 }}>
                {companyData.legalName} &bull; CNPJ {companyData.cnpj} &bull; {companyData.phone}
              </p>
            </div>
          </div>

          {/* Pre-Project FAQ */}
          <section
            className="glass-card"
            style={{
              padding: 'clamp(1.5rem, 3vw, 2.25rem)',
              backgroundColor: 'var(--bg-dark-surface)',
              borderTop: '2px solid #0f766e',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.5rem' }}>
              <ShieldCheck size={20} color="#2dd4bf" />
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                Dúvidas Frequentes Antes de Iniciar seu Projeto
              </h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {contactFaqs.map((faq, idx) => (
                <div key={idx} style={{ borderBottom: idx < contactFaqs.length - 1 ? '1px solid var(--border-hairline)' : 'none', paddingBottom: idx < contactFaqs.length - 1 ? '1.15rem' : 0 }}>
                  <h3 style={{ fontSize: '1.02rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.4rem' }}>
                    {faq.question}
                  </h3>
                  <p style={{ fontSize: '0.92rem', color: '#cbd5e1', lineHeight: 1.65, margin: 0 }}>
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
