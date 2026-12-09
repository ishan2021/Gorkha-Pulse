'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { audiences, featuredWork, services, whatsappUrl } from '../content';
import { publicPath } from '../public-path';
import Icon from './line-icon';

const navigation = [
  { id: 'audiences', label: 'Solutions', title: 'Find the right solution for your team', intro: 'Explore what we build for growing businesses, product teams, and operations teams.', overview: '/#who-we-build-for', overviewLabel: 'Who we build for', items: audiences.map(({ id, name, visual }) => ({ href: `/#${id}`, label: name, icon: visual })) },
  { id: 'industries', label: 'Industries', title: 'Explore our sector experience', intro: 'See how we have built websites, software, and automation across different sectors.', overview: '/work', overviewLabel: 'View selected work', items: featuredWork.map(({ id, category }) => ({ href: `/work#${id}`, label: category === 'Services' ? 'Service marketplaces' : category, icon: id })) },
  { id: 'services', label: 'Services', title: 'Technology, from strategy to launch', intro: 'Find the right team for your website, software, or automation project.', overview: '/services', overviewLabel: 'All services', items: services.map(({ slug, name, icon }) => ({ href: `/services/${slug}`, label: name, icon })) },
  { id: 'company', label: 'Company', title: 'Get to know Gorkha Pulse', intro: 'Meet our studio in Kathmandu and explore our work.', overview: '/about', overviewLabel: 'About Gorkha Pulse', items: [
    { href: '/about', label: 'Who we are', icon: 'transformation' },
    { href: '/#featured-work', label: 'Selected work', icon: 'software' },
    { href: '/capabilities', label: 'Capabilities', icon: 'product' },
    { href: '/contact#estimate', label: 'Project estimate', icon: 'growth' },
    { href: '/#faq', label: 'Project questions', icon: 'help' },
    { href: '/contact', label: 'Contact', icon: 'contact' },
  ] },
  { href: '/insights', label: 'Insights' },
];

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="GorkhaPulse Tech home">
      <Image src={publicPath('/gorkhapulse-mark-160.webp')} className="brand-mark" width={40} height={40} alt="" />
      <span>GorkhaPulse <span className="brand-tech">Tech</span></span>
    </Link>
  );
}

export function Navigation() {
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
    const desktop = window.matchMedia('(min-width: 1021px)');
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
      <div className="shell header-inner">
        <div className="header-brand"><Brand /></div>
        <a className="mobile-whatsapp" href={whatsappUrl} aria-label="Chat on WhatsApp"><Icon name="chat" size={22} /></a>
        <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="main-navigation" onClick={() => open ? closeNavigation() : setOpen(true)}>
          {open ? 'Close' : 'Menu'} <span aria-hidden="true">{open ? '×' : '+'}</span>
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
                  aria-expanded={expanded} aria-controls={`nav-${id}`} onClick={() => setActive(expanded ? null : id)}>
                  {label}<span className="nav-chevron" aria-hidden="true" />
                </button>
                <div id={`nav-${id}`} className="nav-dropdown" inert={!expanded} data-lenis-prevent>
                  <div className="shell nav-dropdown-panel">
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
                            <span className="nav-icon"><Icon name={item.icon} size={19} /></span>
                            <span>{item.label}</span>
                          </ItemLink>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          <Link href="/contact" className="button button-small nav-mobile-contact" onClick={closeNavigation}>Start a project</Link>
        </nav>
        <Link href="/contact" className="nav-contact nav-action" onClick={closeNavigation}>Contact us<span aria-hidden="true">↗</span></Link>
      </div>
    </header>
  );
}
