import { ContactBanner, PageHeading, ServiceGrid } from '../components/site';
import { ServiceCatalog } from '../components/studio-sections';

export const metadata = { title: 'Services', description: 'Explore all eight Gorkha Pulse disciplines across web, software, AI, transformation, marketing, search and design.' };

export default function Services() {
  return (
    <>
      <PageHeading label="Services" title="What we build, and how.">Eight disciplines, one team, with strategy, design and engineering under one roof.</PageHeading>
      <section className="section inner-section" aria-labelledby="catalog-title">
        <div className="shell">
          <header className="section-heading"><h2 id="catalog-title">Capabilities, end to end.</h2><p>Explore each service’s deliverables and technologies, and where AI helps.</p></header>
          <ServiceGrid />
          <ServiceCatalog />
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
