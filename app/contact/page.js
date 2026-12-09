import { PageHeading } from '../components/site';
import InquiryForm from '../components/inquiry-form';
import ProjectEstimator from '../components/project-estimator';
import { contactEmail, contactPhone, whatsappUrl } from '../content';

export const metadata = { title: 'Contact', description: 'Talk to Gorkha Pulse about a website, software, or AI automation project.' };

export default function Contact() {
  return (
    <>
      <PageHeading label="Get in touch" title="Have an idea worth building?">Tell us about your project and we’ll get back to you within one business day.</PageHeading>
      <section className="section inner-section">
        <div className="shell detail-layout">
          <div><h2>Tell us about your project</h2><InquiryForm /></div>
          <div className="contact-options"><h2>Contact details</h2><dl><div><dt>Email</dt><dd><a href={`mailto:${contactEmail}`}>{contactEmail}</a></dd></div><div><dt>Phone</dt><dd><a href="tel:+9779810185998">{contactPhone}</a></dd></div><div><dt>Location</dt><dd>Kathmandu, Nepal</dd></div></dl><a href={whatsappUrl} className="text-link">Message us on WhatsApp</a></div>
        </div>
      </section>
      <section className="section inner-section" id="estimate"><div className="shell"><p className="eyebrow">Project estimate</p><h2>An indicative scope in thirty seconds.</h2><p>Final quotes follow a discovery conversation.</p><ProjectEstimator /></div></section>
    </>
  );
}
