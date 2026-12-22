import { lazy, Suspense } from 'react';
import { Hero } from '../components/sections/Hero';
import { SEO } from '../components/common/SEO';
import { homeFaqsByLanguage } from '../data/homeFaqs';
import { useLanguage } from '../context/LanguageContext';

// Below-the-fold sections lazy-loaded to keep initial JS bundle lean for LCP/INP
const Services = lazy(() => import('../components/sections/Services').then((m) => ({ default: m.Services })));
const HomeCasesPreview = lazy(() => import('../components/sections/HomeCasesPreview').then((m) => ({ default: m.HomeCasesPreview })));
const SpeedInfographic = lazy(() => import('../components/sections/SpeedInfographic').then((m) => ({ default: m.SpeedInfographic })));
const InteractiveGeoDemo = lazy(() => import('../components/sections/InteractiveGeoDemo').then((m) => ({ default: m.InteractiveGeoDemo })));
const HomeGuidesAndFaq = lazy(() => import('../components/sections/HomeGuidesAndFaq').then((m) => ({ default: m.HomeGuidesAndFaq })));
const TechStack = lazy(() => import('../components/sections/TechStack').then((m) => ({ default: m.TechStack })));

export const HomePage = () => {
  const { language } = useLanguage();
  const faqs = homeFaqsByLanguage[language] || homeFaqsByLanguage.pt;

  const homeFaqSchema = {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <SEO
        title="Andrade Serviços de Tecnologia | Engenharia de Software com Inteligência Artificial, GEO & SEO"
        description="Desenvolvemos sistemas, plataformas web, agentes de IA e websites com Inteligência Artificial. Entregas até 3x mais rápidas, GEO (Generative Engine Optimization), SEO técnico e conformidade LGPD."
        canonicalUrl="https://tecnologiandrade.com.br/"
        keywords={[
          'Andrade Serviços de Tecnologia',
          'Desenvolvimento de Software com IA',
          'GEO Generative Engine Optimization',
          'SEO para IAs e Google',
          'Sistemas Web Corporativos',
          'Agentes de IA WhatsApp RAG',
          'Conformidade LGPD',
        ]}
        structuredData={homeFaqSchema}
      />

      <Hero />
      <Suspense fallback={<div style={{ minHeight: '40vh' }} />}>
        <Services />
        <HomeCasesPreview />
        <SpeedInfographic />
        <InteractiveGeoDemo />
        <HomeGuidesAndFaq />
        <TechStack />
      </Suspense>
    </>
  );
};
