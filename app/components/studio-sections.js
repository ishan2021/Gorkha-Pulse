import Link from 'next/link';
import { process, services } from '../content';
import Icon from './line-icon';
import TechnologyTags from './technology-tags';

const principles = [
  ['End-to-end delivery', 'Strategy, design, build and AI under one roof.', 'workflow'],
  ['Multidisciplinary', 'Web, software, AI, marketing and brand.', 'software'],
  ['Built to scale', 'Maintainable systems your team can grow with.', 'growth'],
  ['Long-term support', 'A partner for launch, maintenance and improvements.', 'support'],
];

const operatingModel = [
  ['Strategy', 'Define the audience, constraints and business outcome first.', 'target'],
  ['Design', 'Build the interface, structure and visual system around how people use it.', 'design'],
  ['Engineering', 'Write reliable, documented code using tools chosen for longevity.', 'code'],
  ['AI', 'Use models where they remove repetitive work, with a human checkpoint.', 'automation'],
  ['Growth', 'Improve search, campaigns and the product once it is live and measurable.', 'growth'],
];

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

const technology = [
  ['Frontend', ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Motion & SVG'], 'web'],
  ['Backend', ['Node.js', 'NestJS', 'PHP', 'Laravel', 'Django', 'REST & GraphQL'], 'server'],
  ['CMS & Commerce', ['WordPress', 'WooCommerce', 'Sanity', 'Headless CMS'], 'services-industry'],
  ['Data & Infrastructure', ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'Prisma', 'Vercel', 'Cloudflare', 'AWS'], 'database'],
  ['Automation & AI', ['n8n', 'LLM APIs', 'pgvector / embeddings', 'Workflow automation', 'Chatbot integration', 'Python & OCR', 'Evaluation harnesses'], 'automation'],
];

const reasons = [
  ['Business-focused technology', 'Every technical decision maps to a business outcome.'],
  ['Strategy and execution, one team', 'The people who plan the project are the people who build it.'],
  ['Custom systems', 'We design around your workflow and the people who use it.'],
  ['Transparent communication', 'Clear scope, honest timelines and visible progress at every stage.'],
  ['AI where it pays back', 'We look for the simplest tool that produces the result you need.'],
  ['Local insight, global standards', 'Rooted in Nepal and building to the standards international products are held to.'],
];

const testimonials = [
  ['They understood the business before they wrote a single line of code. The platform we shipped still holds up two years on.', 'Satish Prasad Bhatt', 'Chairperson · GEMS Investment'],
  ['One team from strategy to launch meant nothing got lost in translation. Fast, clear, and genuinely invested in the outcome.', 'Dashrath Singh Saud', 'CEO · Gantabya Foundation'],
  ['The automation they built quietly removed hours of manual work every week. It just runs.', 'Dilip Singh Karki', 'Operations Lead · Client · Services'],
];

export function WhoWeAre({ home = false }) {
  return (
    <section id="who-we-are" className="section studio-section" aria-labelledby="studio-title" data-reveal>
      <div className="shell studio-layout" id="about">
        <div className="studio-copy" data-item>
          <p className="eyebrow">Who we are</p>
          <h2 id="studio-title">We do more than build websites. We build the digital foundations businesses grow on.</h2>
          <p>GorkhaPulse Tech is a multidisciplinary studio pairing sharp strategy with serious engineering. We work end to end, from the first business question to a shipped, maintained product. We use AI where it takes repetitive work off your team’s plate.</p>
          <dl className="studio-principles">
            {principles.map(([title, detail, icon]) => (
              <div key={title}>
                <dt><span className="icon-tile"><Icon name={icon} size={18} /></span>{title}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
          <Link href={home ? '#services' : '/services'} className="text-link">See what we do</Link>
        </div>
        <div className="operating-model" data-item>
          <h3>Operating model</h3>
          <ol>
            {operatingModel.map(([title, detail, icon]) => (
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

export function ServiceDetails({ service }) {
  return (
    <div className="service-detail">
      <div><h3>Deliverables</h3><ul className="project-tags">{service.examples.map(item => <li key={item}>{item}</li>)}</ul></div>
      <div><h3>Technologies</h3><TechnologyTags tools={service.technologies} /></div>
      <div><h3>{service.core ? 'Core discipline' : 'AI inside'}</h3><p>{service.ai}</p></div>
    </div>
  );
}

export function ServiceCatalog() {
  return (
    <div className="service-catalog">
      {services.map(service => (
        <details key={service.slug} name="service-catalog">
          <summary><span className="icon-label"><Icon name={service.icon} size={19} />{service.name}</span><span aria-hidden="true" /></summary>
          <div className="catalog-body">
            <p>{service.summary}</p>
            <ServiceDetails service={service} />
            <Link href={`/services/${service.slug}`} className="text-link">Explore {service.name.toLowerCase()}</Link>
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

export function ProcessSection() {
  return (
    <section id="process" className="section process-section" aria-labelledby="process-title" data-reveal>
      <div className="shell">
        <header className="section-heading" data-item><div><p className="eyebrow">How we work</p><h2 id="process-title">A process with a measurable pulse.</h2></div><p>Six stages, each with work you can review and sign off, from kickoff through launch and ongoing support.</p></header>
        <ol className="process-list process-steps">
          {process.map(({ name, detail }, i) => <li key={name} data-item><span className="eyebrow" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3>{name}</h3><p>{detail}</p></li>)}
        </ol>
      </div>
    </section>
  );
}

export function CapabilitiesMap() {
  return (
    <section id="tech" className="section stack-section" aria-labelledby="stack-title" data-reveal>
      <div className="shell">
        <header className="section-heading" data-item><div><p className="eyebrow">Capabilities map</p><h2 id="stack-title">The stack behind the work.</h2></div><p>We pick tools for reliability and longevity, based on what each project needs.</p></header>
        <dl className="stack-list">
          {technology.map(([name, tools, icon]) => (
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

export function WhyGorkhaPulse() {
  return (
    <section id="why" className="section approach-section" aria-labelledby="approach-title" data-reveal>
      <div className="shell">
        <header className="section-heading" data-item><div><p className="eyebrow">Why Gorkha Pulse</p><h2 id="approach-title">Why teams build with us and stay.</h2></div></header>
        <ul className="process-list process-steps">
          {reasons.map(([title, detail]) => <li key={title} data-item><h3>{title}</h3><p>{detail}</p></li>)}
        </ul>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section id="voices" className="section voices-section" aria-labelledby="voices-title" data-reveal>
      <div className="shell">
        <header className="section-heading" data-item><h2 id="voices-title">In their words.</h2></header>
        <div className="voices-grid">
          {testimonials.map(([quote, name, role]) => <figure key={name} data-item><blockquote>“{quote}”</blockquote><figcaption><strong>{name}</strong><span>{role}</span></figcaption></figure>)}
        </div>
      </div>
    </section>
  );
}
