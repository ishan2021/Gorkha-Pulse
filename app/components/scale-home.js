import Link from 'next/link';
import Image from 'next/image';
import { audiences, featuredWork, insights, projectQuestions, services, studioFacts } from '../content';
import { publicPath } from '../public-path';
import Icon from './line-icon';
import ScaleMotion from './scale-motion';
import ServiceRail from './service-rail';
import FaqAccordion from './faq-accordion';

export function Pill({ href, children, plain = false }) {
  return <Link href={href} className={`sb-pill${plain ? ' sb-pill-plain' : ''}`}>{children}<span aria-hidden="true">↗</span></Link>;
}
function Heading({ label, title, children, className = '' }) {
  return <header className={`sb-heading ${className}`} data-sb-reveal><p className="sb-label">{label}</p><h2>{title}</h2>{children && <p>{children}</p>}</header>;
}
const delivery = [
  ['Strategy', 'Define the audience, constraints and business outcome first.', 'target'],
  ['Design', 'Build the interface, structure and visual system around how people use it.', 'design'],
  ['Engineering', 'Write reliable, documented code using tools chosen for longevity.', 'code'],
  ['Launch', 'Ship a working product, with the documentation and support your team needs.', 'send'],
  ['Growth', 'Improve search, campaigns and the product once it is live and measurable.', 'growth'],
];
const comparison = ['Getting started', 'Seniority', 'Design, code & AI', 'Pricing', 'Communication', 'Flexibility', 'Built to scale', 'Long-term ownership'];
const quotes = [
  ['They understood the business before they wrote a single line of code. The platform we shipped still holds up two years on.', 'Satish Prasad Bhatt', 'Chairperson · GEMS Investment'],
  ['One team from strategy to launch meant nothing got lost in translation. Fast, clear, and genuinely invested in the outcome.', 'Dashrath Singh Saud', 'CEO · Gantabya Foundation'],
  ['The automation they built quietly removed hours of manual work every week. It just runs.', 'Dilip Singh Karki', 'Operations Lead · Client · Services'],
];
const problem = 'Good ideas get stuck between strategy and delivery. We build the digital foundations businesses grow on.';

export default function ScaleHome() {
  return <ScaleMotion>
    <section className="sb-opening" aria-labelledby="hero-title"><div className="sb-hero-sticky"><div className="sb-hero-frame">
      <div className="sb-hero-media"><Image src={publicPath('/hero-studio.webp')} alt="" fill preload sizes="100vw" /><div className="sb-hero-shade" /></div>
      <div className="sb-hero-copy"><div className="sb-hero-title"><p className="sb-label">Kathmandu, Nepal · Building globally</p><h1 id="hero-title">Built for Growth</h1><dl className="sb-hero-facts">{studioFacts.map(({ amount, label }) => <div key={label}><dt>{label}</dt><dd><span aria-hidden="true">⠿</span> {amount}{label === 'Disciplines' ? ' Disciplines' : label === 'AI services' ? ' AI Services' : ' Projects'}</dd></div>)}</dl></div><div className="sb-hero-action"><p>GorkhaPulse Tech builds high-performance websites, custom software and AI automation for ambitious businesses, from strategy through deployment.</p><Pill href="/contact">Start a project</Pill></div></div>
      <div className="sb-problem" aria-labelledby="problem-title"><div className="sb-problem-inner"><div className="sb-statement"><p className="sb-label">The problem</p><h2 id="problem-title">{problem.split(' ').map((word, i) => <span key={i}>{word} </span>)}</h2></div><div className="sb-problem-points"><div><h3>Connected from the start</h3><p>We plan, design, and build as one team so decisions carry through to the finished product.</p></div><div><h3>Built for everyday work</h3><p>We connect the systems your team relies on and use automation where it removes real work.</p></div></div></div></div>
    </div></div></section>
    <section className="sb-trusted"><p>TRUSTED BY MANY, <em>AND YOU</em></p><div className="sb-trusted-window"><div className="sb-trusted-track">{[0, 1].map(copy => <div key={copy} aria-hidden={copy === 1 || undefined}>{['GEMS Investment', 'Gantabya Foundation', 'Client · Services', 'GorkhaPulse Tech'].map(name => <span key={name}>{name}</span>)}</div>)}</div></div></section>
    <section className="sb-audience sb-container" id="who-we-build-for"><Heading label="Who we build for" title="Built around the work you do.">From reaching new customers to improving internal operations, we build around what your business needs next.</Heading><div className="sb-audience-cards">{audiences.map((a, i) => <article className={`sb-audience-card sb-audience-${i}`} key={a.id} id={a.id}><div className="sb-audience-image"><Image src={publicPath(a.image)} alt="" fill sizes="(max-width: 1023px) 90vw, 388px" /></div><div className="sb-audience-copy"><p className="sb-label">{['Growing businesses', 'Product teams', 'Operations teams'][i]}</p><h3>{a.name}</h3><p>{a.summary}</p><Pill href={a.href} plain>{['Website solutions', 'Software solutions', 'AI & automation'][i]}</Pill></div></article>)}</div></section>
    <section className="sb-dark" id="our-works">
      <div className="sb-delivery sb-container" id="process"><Heading label="How we deliver" title="One team. From idea to impact.">Strategy, design, engineering, AI and growth. Connected from the first business question to a shipped, maintained product.</Heading><ol>{delivery.map(([title, detail, icon]) => <li key={title} data-sb-delivery><span className="sb-delivery-icon"><Icon name={icon} size={28} /></span><div><h3>{title}</h3><p>{detail}</p></div></li>)}</ol></div>
      <div className="sb-comparison sb-container" id="why"><Heading label="Why GorkhaPulse" title="Why teams build with us and stay.">Business-focused technology. Strategy and execution, one team. Custom systems built around the people who use them.</Heading><div className="sb-comparison-scroll" tabIndex={0} role="region" aria-label="Compare delivery approaches"><table><caption className="sr-only">GorkhaPulse compared with other delivery approaches</caption><thead><tr><th scope="col"><span className="sr-only">Capability</span></th>{['GorkhaPulse Tech', 'Freelancers', 'Traditional agency', 'In-house team'].map(name => <th scope="col" key={name}>{name}</th>)}</tr></thead><tbody>{comparison.map((name, i) => <tr key={name}><th scope="row">{name}</th>{[true, i === 0 || i === 5, false, i === 1 || i === 4 || i === 7].map((yes, col) => <td key={col}><span className={yes ? 'sb-yes' : 'sb-no'} aria-label={yes ? 'Included' : 'Varies by provider'}>{yes ? '✓' : '×'}</span></td>)}</tr>)}</tbody></table></div><p className="sb-comparison-note">A guide to our approach; individual providers and engagements vary.</p></div>
      <div className="sb-work-stack" id="featured-work">{featuredWork.map((work, i) => <article className="sb-work" key={work.id} style={{ '--work-order': i }}><Image src={publicPath(work.image || '/hero-studio.webp')} alt="" fill sizes="100vw" className="sb-work-backdrop" /><div className="sb-work-inner sb-container"><div className="sb-work-copy"><p className="sb-label">Our work</p><h2>{work.name}</h2><p>{work.summary}</p><Link href={`/work#${work.id}`} className="sb-work-link">View full project <span aria-hidden="true">↗</span></Link></div><div className="sb-work-image"><Image src={publicPath(work.image || '/hero-studio.webp')} alt={`${work.name} project`} fill sizes="(max-width: 767px) 90vw, 55vw" /></div></div></article>)}</div>
    </section>
    <section className="sb-results sb-container"><Heading label="Our studio" title="Eight disciplines. One team.">A multidisciplinary studio pairing sharp strategy with serious engineering, rooted in Nepal and building globally.</Heading><dl>{[['50+', 'Projects shipped'], ['8', 'Disciplines'], ['6', 'AI services'], ['1', 'Connected team']].map(([amount, label]) => <div key={label}><dd data-sb-count>{amount}</dd><dt>{label}</dt></div>)}</dl></section>
    <section className="sb-services" id="services"><div className="sb-container sb-services-heading"><Heading label="What we do" title="Capabilities, end to end." /><div><p>Eight disciplines, one team. Explore what each service delivers and where AI helps your business.</p><Pill href="/services">Explore all services</Pill></div></div><ServiceRail services={services} /></section>
    <section className="sb-testimonials sb-container" id="voices"><Heading label="Testimonial" title="Built on trust. Made to last.">Partnerships built around real challenges, clear communication, and digital systems that work in everyday business.</Heading><div className="sb-quotes">{quotes.map(([quote, name, role]) => <figure key={name} data-sb-quote><figcaption><span className="sb-avatar" aria-hidden="true">{name.split(' ').map(w => w[0]).slice(0, 2).join('')}</span><div><strong>{name}</strong><span>{role}</span></div><span className="sb-quote-mark" aria-hidden="true">❞</span></figcaption><blockquote>“{quote}”</blockquote></figure>)}</div></section>
    <section className="sb-insights sb-container" id="insights"><Heading label="Insights" title="Perspectives for building better.">Practical ideas on websites, software, automation and the work behind a successful digital project.</Heading><div className="sb-insight-grid">{insights.map((article, i) => <article key={article.slug} className={i === 0 ? 'sb-insight-featured' : ''} data-sb-reveal><Link href={`/insights/${article.slug}`}><div className="sb-insight-image"><Image src={publicPath(article.image)} alt="" fill sizes={i === 0 ? '(max-width: 767px) 90vw, 35vw' : '(max-width: 767px) 90vw, 30vw'} /></div><div className="sb-insight-copy"><p className="sb-insight-category">{article.category}</p><h3>{article.title}</h3>{i === 0 && <p>{article.summary}</p>}<span className="sb-read">Read Article <span aria-hidden="true">→</span></span></div></Link></article>)}</div></section>
    <section className="sb-faq sb-container" id="faq"><Heading label="FAQ" title="Questions? We have answers.">What clients ask on the first call. If yours is not here, ask us directly before you commit.</Heading><FaqAccordion questions={projectQuestions} /></section>
  </ScaleMotion>;
}
