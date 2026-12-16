import Link from 'next/link';
import Image from 'next/image';
import { publicPath } from '../public-path';
import Icon from './line-icon';
import ScaleMotion from './scale-motion';
import ServiceRail from './service-rail';
import FaqAccordion from './faq-accordion';

export function Pill({ href, children, plain = false }) {
  return <Link href={href} className={`sb-pill${plain ? ' sb-pill-plain' : ''}`}>{children}<span aria-hidden="true">↗</span></Link>;
}
function Heading({ label, title, description, className = '' }) {
  return <header className={`sb-heading ${className}`} data-sb-reveal><p className="sb-label">{label}</p><h2>{title}</h2>{description && <p>{description}</p>}</header>;
}
export default function ScaleHome({ home, settings, services, featuredWork, insights, testimonials }) {
  const { hero, problem, trusted, audience, delivery, why, work: workCopy, results, services: serviceCopy, insights: insightCopy, faq } = home;
  return <ScaleMotion>
    <section className="sb-opening" aria-labelledby="hero-title"><div className="sb-hero-sticky"><div className="sb-hero-frame">
      <div className="sb-hero-media"><Image src={publicPath(hero.image)} alt="" fill preload sizes="100vw" /><div className="sb-hero-shade" /></div>
      <div className="sb-hero-copy"><div className="sb-hero-title"><p className="sb-label">{hero.label}</p><h1 id="hero-title">{hero.title}</h1><dl className="sb-hero-facts">{hero.facts.map(({ amount, label, shortLabel }) => <div key={label}><dt>{label}</dt><dd><span aria-hidden="true">⠿</span> {amount}{' '}{shortLabel}</dd></div>)}</dl></div><div className="sb-hero-action"><p>{hero.description}</p><Pill href="/contact">{settings.actions.startProject}</Pill></div></div>
      <div className="sb-problem" aria-labelledby="problem-title"><div className="sb-problem-inner"><div className="sb-statement"><p className="sb-label">{problem.label}</p><h2 id="problem-title">{problem.title.split(' ').map((word, i) => <span key={i}>{word} </span>)}</h2></div><div className="sb-problem-points">{problem.points.map(({ title, detail }) => <div key={title}><h3>{title}</h3><p>{detail}</p></div>)}</div></div></div>
    </div></div></section>
    <section className="sb-trusted"><p>{trusted.title} <em>{trusted.emphasis}</em></p><div className="sb-trusted-window"><div className="sb-trusted-track">{[0, 1].map(copy => <div key={copy} aria-hidden={copy === 1 || undefined}>{trusted.names.map(name => <span key={name}>{name}</span>)}</div>)}</div></div></section>
    <section className="sb-audience sb-container" id="who-we-build-for"><Heading {...audience.heading} /><div className="sb-audience-cards">{audience.cards.map((a, i) => <article className={`sb-audience-card sb-audience-${i}`} key={a.id} id={a.id}><div className="sb-audience-image"><Image src={publicPath(a.image || hero.image)} alt="" fill sizes="(max-width: 1023px) 90vw, 388px" /></div><div className="sb-audience-copy"><p className="sb-label">{a.label}</p><h3>{a.name}</h3><p>{a.summary}</p><Pill href={a.href} plain>{a.action}</Pill></div></article>)}</div></section>
    <section className="sb-dark" id="our-works">
      <div className="sb-delivery sb-container" id="process"><Heading {...delivery.heading} /><ol>{delivery.stages.map(({ title, detail, icon }) => <li key={title} data-sb-delivery><span className="sb-delivery-icon"><Icon name={icon} size={28} /></span><div><h3>{title}</h3><p>{detail}</p></div></li>)}</ol></div>
      <div className="sb-why sb-container" id="why">
        <Heading {...why.heading} />
        <ul className="sb-why-grid" role="list">
          {why.topics.map(topic => <li key={topic}>{topic}</li>)}
        </ul>
      </div>
      <div className="sb-work-stack" id="featured-work">{featuredWork.map((work, i) => <article className="sb-work" key={work.id} style={{ '--work-order': i }}><Image src={publicPath(work.image || workCopy.fallbackImage)} alt="" fill sizes="100vw" className="sb-work-backdrop" /><div className="sb-work-inner sb-container"><div className="sb-work-copy"><p className="sb-label">{workCopy.label}</p><h2>{work.name}</h2><p>{work.summary}</p><Link href={`/work#${work.id}`} className="sb-work-link">{workCopy.action} <span aria-hidden="true">↗</span></Link></div><div className="sb-work-image"><Image src={publicPath(work.image || workCopy.fallbackImage)} alt={`${work.name} project`} fill sizes="(max-width: 767px) 90vw, 55vw" /></div></div></article>)}</div>
    </section>
    <section className="sb-results sb-container"><Heading {...results.heading} /><dl>{results.facts.map(({ amount, label }) => <div key={label}><dd data-sb-count>{amount}</dd><dt>{label}</dt></div>)}</dl></section>
    <section className="sb-services" id="services"><div className="sb-container sb-services-heading"><Heading label={serviceCopy.heading.label} title={serviceCopy.heading.title} /><div><p>{serviceCopy.heading.description}</p><Pill href="/services">{serviceCopy.action}</Pill></div></div><ServiceRail services={services} action={serviceCopy.cardAction} chip={serviceCopy.cardChip} /></section>
    <section className="sb-testimonials sb-container" id="voices"><Heading {...home.testimonials} /><div className="sb-quotes">{testimonials.map(({ quote, name, role }) => <figure key={name} data-sb-quote><figcaption><span className="sb-avatar" aria-hidden="true">{name.split(' ').map(w => w[0]).slice(0, 2).join('')}</span><div><strong>{name}</strong><span>{role}</span></div><span className="sb-quote-mark" aria-hidden="true">❞</span></figcaption><blockquote>“{quote}”</blockquote></figure>)}</div></section>
    <section className="sb-insights sb-container" id="insights"><Heading {...insightCopy.heading} /><div className="sb-insight-grid">{insights.map((article, i) => <article key={article.slug} className={i === 0 ? 'sb-insight-featured' : ''} data-sb-reveal><Link href={`/insights/${article.slug}`}><div className="sb-insight-image"><Image src={publicPath(article.image)} alt="" fill sizes={i === 0 ? '(max-width: 767px) 90vw, 35vw' : '(max-width: 767px) 90vw, 30vw'} /></div><div className="sb-insight-copy"><p className="sb-insight-category">{article.category}</p><h3>{article.title}</h3>{i === 0 && <p>{article.summary}</p>}<span className="sb-read">{insightCopy.action} <span aria-hidden="true">→</span></span></div></Link></article>)}</div></section>
    <section className="sb-faq sb-container" id="faq"><Heading {...faq.heading} /><FaqAccordion questions={faq.questions} /></section>
  </ScaleMotion>;
}
