import { ContactBanner, PageHeading, ServiceGrid } from '../components/site';
import { ServiceCatalog } from '../components/studio-sections';

import { getSection } from '../cms';

export async function generateMetadata() {
  return (await getSection('servicesPage')).seo;
}

export default async function Services() {
  const page = await getSection('servicesPage');
  return (
    <>
      <PageHeading {...page.heading} />
      <section className="section inner-section" aria-labelledby="catalog-title">
        <div className="shell">
          <header className="section-heading"><h2 id="catalog-title">{page.catalog.title}</h2><p>{page.catalog.description}</p></header>
          <ServiceGrid />
          <ServiceCatalog />
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
