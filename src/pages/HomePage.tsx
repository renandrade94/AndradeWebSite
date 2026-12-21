import { Hero } from '../components/sections/Hero';
import { Services } from '../components/sections/Services';
import { HomeCasesPreview } from '../components/sections/HomeCasesPreview';
import { SpeedInfographic } from '../components/sections/SpeedInfographic';
import { InteractiveGeoDemo } from '../components/sections/InteractiveGeoDemo';
import { HomeGuidesAndFaq } from '../components/sections/HomeGuidesAndFaq';
import { TechStack } from '../components/sections/TechStack';
import { SEO } from '../components/common/SEO';
import { homeFaqsByLanguage } from '../data/homeFaqs';
import { useLanguage } from '../context/LanguageContext';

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
      <Services />
      <HomeCasesPreview />
      <SpeedInfographic />
      <InteractiveGeoDemo />
      <HomeGuidesAndFaq />
      <TechStack />
    </>
  );
};
