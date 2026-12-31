import Hero from '@/components/hero/Hero';
import PlotExperience from '@/components/plot3d/PlotExperience';
import About from '@/components/sections/About';
import Calculator from '@/components/sections/Calculator';
import Empire from '@/components/sections/Empire';
import Faq from '@/components/sections/Faq';
import FinalCall from '@/components/sections/FinalCall';
import Founder from '@/components/sections/Founder';
import HowToBuy from '@/components/sections/HowToBuy';
import Locations from '@/components/sections/Locations';
import Projects from '@/components/sections/Projects';
import SiteGallery from '@/components/sections/SiteGallery';
import { faqs } from '@/data/copy';
import { site } from '@/data/site';
import { meta } from '@/lib/meta';

export const metadata = meta({ title: site.title, description: site.description, path: '/', full: true });

export default function Page() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <main id="main">
      <Hero />
      <About />
      <PlotExperience />
      <Projects />
      <Empire />
      <Locations />
      <HowToBuy />
      <Calculator />
      <SiteGallery />
      <Founder />
      <Faq />
      <FinalCall />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </main>
  );
}
