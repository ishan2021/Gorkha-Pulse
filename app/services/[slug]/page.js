import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ContactBanner, PageHeading } from '../../components/site';
import { ServiceDetails } from '../../components/studio-sections';
import { getEntries, getSection } from '../../cms';

export async function generateStaticParams() {
  const entries = await getEntries('service');
  return entries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = (await getEntries('service')).find((entry) => entry.slug === slug);
  return service ? { title: service.name, description: service.summary } : {};
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = (await getEntries('service')).find((entry) => entry.slug === slug);
  if (!service) notFound();
  const { heading, detail } = await getSection('servicesPage');

  return (
    <>
      <PageHeading label={heading.label} title={service.name}>{service.summary}</PageHeading>
      <section className="section inner-section">
        <div className="shell">
          <header className="section-heading"><h2>{detail.title}</h2><p>{service.detail}</p></header>
          <ServiceDetails service={service} />
          {service.core && <Link className="text-link" href="/#ai">{detail.exploreAi}</Link>}
          <p><Link className="text-link" href="/services">{detail.allServices}</Link></p>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
