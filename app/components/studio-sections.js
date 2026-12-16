import Link from 'next/link';
import { getEntries, getSection } from '../cms';
import Icon from './line-icon';
import TechnologyTags from './technology-tags';

const aiServices = [
  ['AI workflow automation', 'Automate enquiry routing, data entry between systems, follow-ups and report assembly, with a clear escalation path.', '15–25 staff hours saved per month', 'workflow'],
  ['AI chatbots & assistants', 'Nepali and English support and sales assistants can use live order or booking data and hand off with the conversation summarised.', 'Web, Messenger, WhatsApp and Viber', 'chat'],
  ['Knowledge assistants (RAG)', 'Search policies, contracts, manuals and past projects from one place, with answers that cite the source and respect file permissions.', 'Grounded answers with citations', 'search'],
  ['Document intelligence', 'Extract and validate data from bills, VAT invoices, forms and scans, including Devanagari. Send low-confidence pages to a reviewer.', 'Structured data into your database', 'document'],
  ['Predictive analytics', 'Forecast demand, churn, risk, stock and staffing from your history and share predictions in your existing dashboard.', 'Forecasts inside existing reporting', 'growth'],
  ['AI content systems', 'Draft product copy, listings, captions and SEO briefs using your tone rules. A person approves each draft before publication.', 'Draft in minutes, publish on approval', 'design'],
];

const automationStages = [
  ['Input', 'Emails, forms and documents', 'contact'],
  ['Understand', 'Extract and classify information', 'search'],
  ['Decide', 'Apply rules and check confidence', 'check'],
  ['Act', 'Update your systems or escalate', 'send'],
  ['Improve', 'Measure results and use corrections', 'refresh'],
];

export async function WhoWeAre({ home = false }) {
  const { studio } = await getSection('about');
  return (
    <section id="who-we-are" className="section studio-section" aria-labelledby="studio-title" data-reveal>
      <div className="shell studio-layout" id="about">
        <div className="studio-copy" data-item>
          <p className="eyebrow">{studio.heading.label}</p>
          <h2 id="studio-title">{studio.heading.title}</h2>
          <p>{studio.heading.description}</p>
          <dl className="studio-principles">
            {studio.principles.map(({ title, detail, icon }) => (
              <div key={title}>
                <dt><span className="icon-tile"><Icon name={icon} size={18} /></span>{title}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
          <Link href={home ? '#services' : '/services'} className="text-link">{studio.action}</Link>
        </div>
        <div className="operating-model" data-item>
          <h3>{studio.modelTitle}</h3>
          <ol>
            {studio.model.map(({ title, detail, icon }) => (
              <li key={title}>
                <span className="icon-tile"><Icon name={icon} size={18} /></span>
                <div><strong>{title}</strong><p>{detail}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export async function ServiceDetails({ service }) {
  const { detail } = await getSection('servicesPage');
  return (
    <div className="service-detail">
      <div><h3>{detail.deliverables}</h3><ul className="project-tags">{service.examples.map(item => <li key={item}>{item}</li>)}</ul></div>
      <div><h3>{detail.technologies}</h3><TechnologyTags tools={service.technologies} /></div>
      <div><h3>{service.core ? detail.core : detail.ai}</h3><p>{service.ai}</p></div>
    </div>
  );
}

export async function ServiceCatalog() {
  const [services, { catalog }] = await Promise.all([getEntries('service'), getSection('servicesPage')]);
  return (
    <div className="service-catalog">
      {services.map(service => (
        <details key={service.slug} name="service-catalog">
          <summary><span className="icon-label"><Icon name={service.icon} size={19} />{service.name}</span><span aria-hidden="true" /></summary>
          <div className="catalog-body">
            <p>{service.summary}</p>
            <ServiceDetails service={service} />
            <Link href={`/services/${service.slug}`} className="text-link">{catalog.detailLink} {service.name.toLowerCase()}</Link>
          </div>
        </details>
      ))}
    </div>
  );
}

export function AiServices() {
  return (
    <section className="section ai-section" id="ai" aria-labelledby="ai-title" data-reveal>
      <div className="shell">
        <header className="section-heading" data-item>
          <div><p className="eyebrow">AI-powered services</p><h2 id="ai-title">AI that works inside your business.</h2></div>
          <p>We start from a process you already run, like invoices, enquiries, reports or support tickets. Each system includes a human checkpoint, an audit trail and a monthly cost you can predict.</p>
        </header>
        <div className="automation-flow" data-item>
          <h3>How an automation actually runs</h3>
          <ol>{automationStages.map(([title, detail, icon]) => (
            <li key={title}><strong className="icon-label"><Icon name={icon} size={18} />{title}</strong><span>{detail}</span></li>
          ))}</ol>
        </div>
        <div className="ai-offerings">
          {aiServices.map(([title, detail, outcome, icon]) => (
            <article key={title} data-item>
              <span className="icon-tile"><Icon name={icon} size={22} /></span>
              <h3>{title}</h3><p>{detail}</p><strong>{outcome}</strong>
            </article>
          ))}
        </div>
        <dl className="ai-facts" data-item>
          <div><dt className="icon-label"><Icon name="clock" size={16} />Typical AI build</dt><dd>2–6 weeks</dd></div>
          <div><dt className="icon-label"><Icon name="cloud" size={16} />Hosting</dt><dd>Your cloud or ours</dd></div>
          <div><dt className="icon-label"><Icon name="shield" size={16} />Model providers</dt><dd>Zero retention</dd></div>
          <div><dt className="icon-label"><Icon name="finance" size={16} />Monthly run cost</dt><dd>Fixed</dd></div>
        </dl>
      </div>
    </section>
  );
}

export async function ProcessSection() {
  const { process } = await getSection('capabilities');
  return (
    <section id="process" className="section process-section" aria-labelledby="process-title" data-reveal>
      <div className="shell">
        <header className="section-heading" data-item><div><p className="eyebrow">{process.heading.label}</p><h2 id="process-title">{process.heading.title}</h2></div><p>{process.heading.description}</p></header>
        <ol className="process-list process-steps">
          {process.stages.map(({ name, detail }, i) => <li key={name} data-item><span className="eyebrow" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3>{name}</h3><p>{detail}</p></li>)}
        </ol>
      </div>
    </section>
  );
}

export async function CapabilitiesMap() {
  const { stack } = await getSection('capabilities');
  return (
    <section id="tech" className="section stack-section" aria-labelledby="stack-title" data-reveal>
      <div className="shell">
        <header className="section-heading" data-item><div><p className="eyebrow">{stack.heading.label}</p><h2 id="stack-title">{stack.heading.title}</h2></div><p>{stack.heading.description}</p></header>
        <dl className="stack-list">
          {stack.groups.map(({ name, tools, icon }) => (
            <div key={name} data-item>
              <dt className="icon-label"><span className="icon-tile"><Icon name={icon} size={19} /></span>{name}</dt>
              <dd><TechnologyTags tools={tools} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export async function WhyGorkhaPulse() {
  const { why } = await getSection('about');
  return (
    <section id="why" className="section approach-section" aria-labelledby="approach-title" data-reveal>
      <div className="shell">
        <header className="section-heading" data-item><div><p className="eyebrow">{why.heading.label}</p><h2 id="approach-title">{why.heading.title}</h2></div></header>
        <ul className="process-list process-steps">
          {why.reasons.map(({ title, detail }) => <li key={title} data-item><h3>{title}</h3><p>{detail}</p></li>)}
        </ul>
      </div>
    </section>
  );
}

export async function Testimonials() {
  const { testimonials, testimonialsTitle } = await getSection('about');
  return (
    <section id="voices" className="section voices-section" aria-labelledby="voices-title" data-reveal>
      <div className="shell">
        <header className="section-heading" data-item><h2 id="voices-title">{testimonialsTitle}</h2></header>
        <div className="voices-grid">
          {testimonials.map(({ quote, name, role }) => <figure key={name} data-item><blockquote>“{quote}”</blockquote><figcaption><strong>{name}</strong><span>{role}</span></figcaption></figure>)}
        </div>
      </div>
    </section>
  );
}
