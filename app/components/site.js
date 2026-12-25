import Link from 'next/link';
import Image from 'next/image';
import { siInstagram, siWhatsapp } from 'simple-icons';
import { getEntries, getSection } from '../cms';
import { publicPath } from '../public-path';
import { Brand } from './navigation';
import FooterWordmark from './footer-wordmark';
import Icon from './line-icon';

function getSocialLinks(contact) {
  return [
  { name: 'Instagram', href: contact.instagramUrl, path: siInstagram.path },
  {
    name: 'LinkedIn',
    href: contact.linkedinUrl,
    path: 'M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 19H5V9h3v10ZM6.5 7.7a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-5.1c0-1.3-.4-2.1-1.5-2.1-1.2 0-1.8.8-1.8 2.1V19h-3V9h3v1.3a3.3 3.3 0 0 1 2.8-1.6c2 0 3.5 1.2 3.5 4V19Z',
  },
  { name: 'WhatsApp', href: contact.whatsappUrl, path: siWhatsapp.path },
  ];
}

export async function ServiceGrid() {
  const [services, page] = await Promise.all([getEntries('service'), getSection('servicesPage')]);
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((service) => (
        <Link key={service.slug} href={`/services/${service.slug}`} className="service-card" data-item>
          <span className="icon-tile"><Icon name={service.icon} /></span>
          <h3>{service.name}</h3>
          <p>{service.summary}</p>
          <span className="card-link">{page.catalog.cardLink} <span aria-hidden="true">+</span></span>
        </Link>
      ))}
    </div>
  );
}

export async function ProjectGrid({ linked = false }) {
  const featuredWork = await getEntries('project');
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

export async function InsightGrid() {
  const insights = await getEntries('insight');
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

export async function PageHeading({ label, title, description, image, children }) {
  const { actions, pageImage } = await getSection('settings');
  return <section className="page-heading"><Image className="page-heading-image" src={publicPath(image || pageImage)} alt="" fill preload sizes="100vw" /><div className="page-heading-shade" /><div className="page-heading-content"><div><p className="sb-label">{label}</p><h1>{title}</h1></div><div className="page-heading-action"><p className="lead">{description ?? children}</p><Link href="/contact" className="sb-pill">{actions.startProject}<span aria-hidden="true">↗</span></Link></div></div></section>;
}

export async function ContactBanner() {
  const { actions, banner, contact } = await getSection('settings');
  return (
    <section className="contact-band">
      <div className="shell flex flex-wrap items-center justify-between gap-7">
        <div><h2>{banner.title}</h2><p>{banner.description}</p></div>
        <div className="hero-links"><Link href="/contact" className="nav-action">{actions.startProject}<span aria-hidden="true">↗</span></Link><a className="text-link" href={contact.whatsappUrl}>{actions.talkToTeam}</a></div>
      </div>
    </section>
  );
}

export function Footer({ settings, services, projects, audiences }) {
  const { actions, banner, brand, contact, footer, navigation } = settings;
  const { links } = footer;
  return (
    <footer className="sb-footer">
      <div className="sb-booking sb-container">
        <div><h2>{banner.title}</h2><Link href="/contact" className="sb-pill">{actions.startProject}<span aria-hidden="true">↗</span></Link></div>
        <div className="sb-booking-card"><div className="sb-booking-avatars" aria-hidden="true"><span>GP</span>+<span>You</span></div><h3>{actions.talkToTeam}</h3><p>{footer.conversationPrompt}</p><Link href="/contact">{footer.conversationLink} <span aria-hidden="true">↗</span></Link></div>
      </div>
      <div className="sb-footer-panel sb-container">
        <nav className="sb-footer-main" aria-label="Footer">
          <div>
            <h3>{links.services}</h3>
            {services.slice(0, 4).map(({ slug, name }) => (
              <Link key={slug} href={`/services/${slug}`}>{name}</Link>
            ))}
            <Link className="sb-footer-more" href="/services">{navigation.services.overviewLabel} ↗</Link>
          </div>
          <div>
            <h3>{navigation.solutions.label}</h3>
            {audiences.map(({ id, name }) => (
              <a key={id} href={publicPath(`/#${id}`)}>{name}</a>
            ))}
            <Link href="/capabilities">{links.capabilities}</Link>
          </div>
          <div>
            <h3>{links.work}</h3>
            {projects.map(({ id, name }) => <Link key={id} href={`/work#${id}`}>{name}</Link>)}
            <Link className="sb-footer-more" href="/work">{navigation.industries.overviewLabel} ↗</Link>
          </div>
          <div>
            <h3>{navigation.company.label}</h3>
            <Link href="/">{links.home}</Link>
            <Link href="/about">{links.about}</Link>
            <Link href="/insights">{links.insights}</Link>
            <Link href="/contact#estimate">{links.estimate}</Link>
            <Link href="/contact">{links.contact}</Link>
          </div>
        </nav>
        <div className="sb-footer-contact">
          <div>
            <Brand brand={brand} />
            <p>{footer.tagline}</p>
            <p>{contact.location}</p>
          </div>
          <div>
            <h3>{footer.contactTitle}</h3>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={`tel:${contact.phoneLink}`}>{contact.phone}</a>
            <div className="sb-footer-socials">
              {getSocialLinks(contact).map(({ name, href, path }) => (
                <a href={href} key={name} aria-label={name}>
                  <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="sb-footer-bottom"><p>{footer.copyright}</p><p>{footer.locationLine}</p></div>
        <FooterWordmark name={brand.name} />
      </div>
    </footer>
  );
}
