'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { publicPath } from '../public-path';

function buildNavigation(copy, audiences, featuredWork, services) {
  return [
  { id: 'audiences', ...copy.solutions, overview: '/#who-we-build-for', items: audiences.map(({ id, name, summary }) => ({ href: `/#${id}`, label: name, summary })) },
  { id: 'industries', ...copy.industries, overview: '/work', items: featuredWork.map(({ id, category, summary }) => ({ href: `/work#${id}`, label: category === 'Services' ? copy.industries.servicesLabel : category, summary })) },
  { id: 'services', ...copy.services, overview: '/services', items: services.map(({ slug, name, summary }) => ({ href: `/services/${slug}`, label: name, summary })) },
  { id: 'company', ...copy.company, overview: '/about', items: [
    { href: '/about', label: copy.company.about },
    { href: '/#featured-work', label: copy.company.work },
    { href: '/capabilities', label: copy.company.capabilities },
    { href: '/contact#estimate', label: copy.company.estimate },
    { href: '/#faq', label: copy.company.faq },
    { href: '/contact', label: copy.company.contact },
  ] },
  { href: '/insights', label: copy.insights },
  ];
}

export function Brand({ brand }) {
  return (
    <Link href="/" className="brand" aria-label={`${brand.name} ${brand.suffix} home`}>
      <Image src={publicPath(brand.logo)} className="brand-mark" width={40} height={40} alt="" />
      <span>{brand.name} <span className="brand-tech">{brand.suffix}</span></span>
    </Link>
  );
}

export function Navigation({ settings, audiences, featuredWork, services }) {
  const { actions, brand } = settings;
  const navigation = buildNavigation(settings.navigation, audiences, featuredWork, services);
  const pathname = usePathname().replace(/\/$/, '') || '/';
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const toggle = useRef(null);
  const header = useRef(null);
  const triggers = useRef({});

  function closeNavigation() {
    setActive(null);
    setOpen(false);
  }

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    desktop.addEventListener('change', closeNavigation);
    return () => desktop.removeEventListener('change', closeNavigation);
  }, []);

  useEffect(() => {
    if (!open && !active) return;
    function onPointerDown(event) {
      if (!header.current?.contains(event.target)) closeNavigation();
    }
    function onKeyDown(event) {
      if (event.key !== 'Escape') return;
      if (active) {
        if (header.current?.contains(document.activeElement)) triggers.current[active]?.focus();
        setActive(null);
      } else {
        closeNavigation();
        toggle.current?.focus();
      }
    }
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [active, open]);

  return (
    <header ref={header} className="site-header">
      <div className="header-inner">
        <div className="header-brand" onClick={closeNavigation}><Brand brand={brand} /></div>
        <button ref={toggle} type="button" className="menu-toggle" aria-label={open ? actions.closeMenu : actions.menu}
          aria-expanded={open} aria-controls="main-navigation" onClick={() => open ? closeNavigation() : setOpen(true)}>
          <span aria-hidden="true" />
        </button>
        <nav id="main-navigation" aria-label="Main navigation" className={open ? 'nav-links is-open' : 'nav-links'} data-lenis-prevent={open ? '' : undefined}>
          {navigation.map(({ id, href, label, title, intro, overview, overviewLabel, items }) => {
            if (!items) return <Link key={href} className="nav-label" href={href} aria-current={pathname === href ? 'page' : undefined} onClick={closeNavigation}>{label}</Link>;
            const expanded = active === id;
            return (
              <div key={id} className="nav-group" data-expanded={expanded}
                onPointerEnter={(event) => { if (event.pointerType === 'mouse' && !open) setActive(id); }}
                onPointerLeave={(event) => {
                  if (event.pointerType === 'mouse' && !open && !event.currentTarget.querySelector('.nav-dropdown')?.contains(document.activeElement)) {
                    setActive((current) => current === id ? null : current);
                  }
                }}
                onBlur={(event) => {
                  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
                    setActive((current) => current === id ? null : current);
                  }
                }}>
                <button type="button" className="nav-label nav-trigger" ref={(element) => { triggers.current[id] = element; }}
                  aria-expanded={expanded} aria-controls={`nav-${id}`} onClick={(event) => setActive(expanded && (open || event.detail === 0) ? null : id)}>
                  {label}<span className="nav-chevron" aria-hidden="true" />
                </button>
                <div id={`nav-${id}`} className="nav-dropdown" inert={!expanded} data-lenis-prevent>
                  <div className="nav-dropdown-panel">
                    <div className="nav-intro">
                      <p className="nav-intro-title">{title}</p>
                      <p>{intro}</p>
                      <Link href={overview} onClick={closeNavigation}>{overviewLabel}</Link>
                    </div>
                    <div className="nav-dropdown-links">
                      {items.map((item) => {
                        const ItemLink = id === 'audiences' ? 'a' : Link;
                        return (
                          <ItemLink key={item.href} href={id === 'audiences' ? publicPath(item.href) : item.href} aria-current={pathname === item.href ? 'page' : undefined} onClick={closeNavigation}>
                            <span>{item.label}</span>
                            {item.summary && <small>{item.summary}</small>}
                          </ItemLink>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          <Link href="/contact" className="nav-contact nav-mobile-contact" onClick={closeNavigation}>{actions.startProject}<span aria-hidden="true">↗</span></Link>
        </nav>
        <Link href="/contact" className="nav-contact" onClick={closeNavigation}>{actions.contact}<span aria-hidden="true">↗</span></Link>
      </div>
    </header>
  );
}
