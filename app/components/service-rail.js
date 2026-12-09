'use client';
import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { publicPath } from '../public-path';
const images = ['/audience-businesses.webp', '/audience-product-teams.webp', '/audience-operations.webp', '/hero-studio.webp'];
export default function ServiceRail({ services }) {
  const rail = useRef(null);
  function move(direction) { rail.current?.scrollBy({ left: direction * (rail.current.querySelector('article')?.offsetWidth + 16 || 700), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); }
  return <><div className="sb-service-rail" ref={rail} tabIndex={0} role="region" aria-label="Services carousel" data-lenis-prevent>{services.map((service, i) => <article key={service.slug} id={service.core ? 'ai' : undefined}><div className="sb-service-copy"><p className="sb-label">{String(i + 1).padStart(2, '0')}. {service.name}</p><h3>{service.examples.slice(0, 2).join(' & ')}</h3><p>{service.summary}</p><Link href={`/services/${service.slug}`}>Learn More <span aria-hidden="true">↗</span></Link></div><div className="sb-service-image"><Image src={publicPath(images[i % images.length])} alt="" fill sizes="(max-width: 767px) 85vw, 344px" /><div className="sb-service-chip"><span>Built for your business</span><strong>{service.technologies[0]}</strong></div></div></article>)}</div><div className="sb-rail-controls"><button type="button" onClick={() => move(-1)} aria-label="Previous services">←</button><button type="button" onClick={() => move(1)} aria-label="Next services">→</button></div></>;
}
