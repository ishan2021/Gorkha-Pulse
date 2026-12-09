import Link from 'next/link';
import Image from 'next/image';
import { contactEmail, contactPhone, featuredWork, insights, services, whatsappUrl } from '../content';
import { publicPath } from '../public-path';
import { Brand } from './navigation';
import Icon from './line-icon';

export function ServiceGrid() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((service) => (
        <Link key={service.slug} href={`/services/${service.slug}`} className="service-card" data-item>
          <span className="icon-tile"><Icon name={service.icon} /></span>
          <h3>{service.name}</h3>
          <p>{service.summary}</p>
          <span className="card-link">Explore service <span aria-hidden="true">+</span></span>
        </Link>
      ))}
    </div>
  );
}

export function ProjectGrid({ linked = false }) {
  return (
    <div className="featured-list" data-work-stack={linked ? '' : undefined}>
      {featuredWork.map(({ id, name, category, year, title, summary, image, tags }, index) => (
        <article className="featured-project" key={id} id={linked ? undefined : id} style={linked ? { '--work-layer': index + 1 } : undefined}>
          {image && <div className="project-image"><Image src={publicPath(image)} alt={`${name} website preview`} fill sizes="(max-width: 767px) 95vw, 55vw" /></div>}
          <div className="project-copy">
            <p className="eyebrow">{category} · {year}</p>
            <h3>{name}</h3>
            <p><strong>{title}</strong> {summary}</p>
            <ul className="project-tags">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            {linked && <Link className="text-link" href={`/work#${id}`}>View project</Link>}
          </div>
        </article>
      ))}
    </div>
  );
}

export function InsightGrid() {
  return (
    <div className="insight-grid">
      {insights.map(({ slug, category, title, summary, image }) => (
        <article className="insight-card" key={slug} data-item>
          <Link href={`/insights/${slug}`}>
            <div className="insight-image"><Image src={publicPath(image)} alt="" fill sizes="(max-width: 767px) 90vw, 45vw" /></div>
            <div><p className="eyebrow">{category}</p><h3>{title}</h3><p>{summary}</p></div>
          </Link>
        </article>
      ))}
    </div>
  );
}

export function PageHeading({ label, title, children }) {
  return <section className="page-heading"><Image className="page-heading-image" src={publicPath('/hero-studio.webp')} alt="" fill preload sizes="100vw" /><div className="page-heading-shade" /><div className="page-heading-content"><div><p className="sb-label">{label}</p><h1>{title}</h1></div><div className="page-heading-action"><p className="lead">{children}</p><Link href="/contact" className="sb-pill">Start a project<span aria-hidden="true">↗</span></Link></div></div></section>;
}

export function ContactBanner({ booking = false }) {
  if (booking) {
    return (
      <section className="section booking-section">
        <div className="shell booking-layout">
          <div>
            <p className="eyebrow">Start a project</p>
            <h2>Let’s build what’s next.</h2>
            <p className="booking-intro">Bring one idea or one stubborn workflow. In 45 minutes, we’ll talk through what it takes to build, what it costs to find out and whether AI belongs in it.</p>
            <Link href="/contact" className="nav-action">Start a project<span aria-hidden="true">↗</span></Link>
          </div>
          <div className="booking-card">
            <h3>Talk to our team</h3>
            <p>Tell us what you’re building. We’ll help you work out the scope and the next step.</p>
            <a href={whatsappUrl} className="text-link">Talk to our team on WhatsApp</a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="contact-band">
      <div className="shell flex flex-wrap items-center justify-between gap-7">
        <div><h2>Let’s build what’s next.</h2><p>Bring one idea or one stubborn workflow to a 45-minute conversation about scope, cost and where AI fits.</p></div>
        <div className="hero-links"><Link href="/contact" className="nav-action">Start a project<span aria-hidden="true">↗</span></Link><a className="text-link" href={whatsappUrl}>Talk to our team</a></div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="sb-footer">
      <div className="sb-booking sb-container">
        <div><h2>Let’s build what’s next.</h2><Link href="/contact" className="sb-pill">Start a project<span aria-hidden="true">↗</span></Link></div>
        <div className="sb-booking-card"><div className="sb-booking-avatars" aria-hidden="true"><span>GP</span>+<span>You</span></div><h3>Talk to our team</h3><p>Tell us what you’re building.</p><Link href="/contact">Start a conversation <span aria-hidden="true">↗</span></Link></div>
      </div>
      <div className="sb-footer-panel">
        <div className="sb-footer-main">
          <div><Brand /><p>Building intelligent digital systems for ambitious businesses.</p></div>
          <div><h3>Pages</h3><nav aria-label="Footer"><Link href="/">Home</Link><Link href="/about">About us</Link><Link href="/services">Services</Link><Link href="/work">Selected work</Link><Link href="/capabilities">Capabilities</Link><Link href="/insights">Insights</Link><Link href="/contact">Contact us</Link><Link href="/contact#estimate">Project estimate</Link></nav></div>
          <div className="sb-footer-contact"><h3>Get in touch</h3><p><a href={`mailto:${contactEmail}`}>{contactEmail}</a></p><p><a href="tel:+9779810185998">{contactPhone}</a></p><p>Kathmandu, Nepal</p><div><a href="https://www.instagram.com/gorkhapulse">Instagram</a><a href="https://www.linkedin.com/company/gorkhapulse">LinkedIn</a><a href={whatsappUrl}>WhatsApp</a></div></div>
        </div>
        <div className="sb-footer-bottom"><p>© 2026 GorkhaPulse Tech. All rights reserved.</p><p>Based in Nepal. Building globally.</p></div>
      </div>
    </footer>
  );
}
