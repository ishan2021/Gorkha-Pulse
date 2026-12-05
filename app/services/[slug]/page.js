import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ContactBanner, PageHeading } from '../../components/site';
import { ServiceDetails } from '../../components/studio-sections';
import { services } from '../../content';

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find((entry) => entry.slug === slug);
  return service ? { title: service.name, description: service.summary } : {};
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = services.find((entry) => entry.slug === slug);
  if (!service) notFound();

  return (
    <>
      <PageHeading label="Services" title={service.name}>{service.summary}</PageHeading>
      <section className="section inner-section">
        <div className="shell">
          <header className="section-heading"><h2>What we can build</h2><p>{service.detail}</p></header>
          <ServiceDetails service={service} />
          {service.core && <Link className="text-link" href="/#ai">Explore the six AI-powered services</Link>}
          <p><Link className="text-link" href="/services">All services</Link></p>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
