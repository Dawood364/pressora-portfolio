import Hero from '../sections/Hero';
import Marquee from '../sections/Marquee';
import Expertise from '../sections/Expertise';
import Services from '../sections/Services';
import Projects from '../sections/Projects';
import Process from '../sections/Process';
import WhyMe from '../sections/WhyMe';
import About from '../sections/About';
import FAQ from '../sections/FAQ';
import Contact from '../sections/Contact';
import useDocumentMeta from '../hooks/useDocumentMeta';
import { faqs } from '../data/content';
import { services } from '../data/services';
import { siteConfig } from '../data/siteConfig';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
      logo: siteConfig.siteUrl + siteConfig.logo,
      description: siteConfig.seo.description,
      telephone: '+' + siteConfig.whatsappNumber,
      areaServed: siteConfig.markets,
      knowsAbout: services.map((s) => s.title),
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
};

export default function Home() {
  useDocumentMeta({ path: '/' });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Marquee />
      <Expertise />
      <Services />
      <Projects />
      <Process />
      <WhyMe />
      <About />
      <FAQ />
      <Contact />
    </>
  );
}
