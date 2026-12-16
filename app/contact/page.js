import { PageHeading } from '../components/site';
import InquiryForm from '../components/inquiry-form';
import ProjectEstimator from '../components/project-estimator';

import { getSection } from '../cms';

export async function generateMetadata() {
  return (await getSection('contactPage')).seo;
}

export default async function Contact() {
  const [page, { contact }] = await Promise.all([getSection('contactPage'), getSection('settings')]);
  return (
    <>
      <PageHeading {...page.heading} />
      <section className="section inner-section">
        <div className="shell detail-layout">
          <div><h2>{page.form.heading}</h2><InquiryForm labels={page.form} contactEmail={contact.email} /></div>
          <div className="contact-options"><h2>{page.details.heading}</h2><dl><div><dt>{page.details.email}</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div><div><dt>{page.details.phone}</dt><dd><a href={`tel:${contact.phoneLink}`}>{contact.phone}</a></dd></div><div><dt>{page.details.location}</dt><dd>{contact.location}</dd></div></dl><a href={contact.whatsappUrl} className="text-link">{page.details.whatsapp}</a></div>
        </div>
      </section>
      <section className="section inner-section" id="estimate"><div className="shell"><p className="eyebrow">{page.estimate.label}</p><h2>{page.estimate.title}</h2><p>{page.estimate.description}</p><ProjectEstimator copy={page.estimate.calculator} /></div></section>
    </>
  );
}
