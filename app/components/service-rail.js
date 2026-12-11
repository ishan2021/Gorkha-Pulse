'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { publicPath } from '../public-path';
const images = ['/audience-businesses.webp', '/audience-product-teams.webp', '/audience-operations.webp', '/hero-studio.webp'];
const scrollSpeed = 40; // CSS pixels per second.

export default function ServiceRail({ services }) {
  const rail = useRef(null);

  useEffect(() => {
    const track = rail.current;
    const firstCopy = track.children[services.length];
    if (!firstCopy) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const canHover = window.matchMedia('(hover: hover)');
    let visible = false;
    let frame = 0;
    let previousTime = 0;
    let remaining = 0;
    let manualUntil = 0;
    let loopWidth = 0;

    function measure() {
      loopWidth = firstCopy.offsetLeft - track.firstElementChild.offsetLeft;
    }

    function tick(time) {
      const interacting = track.matches(':focus-within') || (canHover.matches && track.matches(':hover'));
      if (previousTime && loopWidth && time >= manualUntil && !interacting) {
        remaining += Math.min(time - previousTime, 50) * scrollSpeed / 1000;
        const pixels = Math.floor(remaining);
        if (pixels) {
          track.scrollLeft = (track.scrollLeft + pixels) % loopWidth;
          remaining -= pixels;
        }
      }
      previousTime = time;
      frame = requestAnimationFrame(tick);
    }

    function update() {
      cancelAnimationFrame(frame);
      previousTime = 0;
      measure();
      if (visible && !reducedMotion.matches) frame = requestAnimationFrame(tick);
    }

    function pauseForGesture(event) {
      if (event.type === 'wheel' && !event.deltaX && !event.shiftKey) return;
      manualUntil = performance.now() + 1500;
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    const resize = new ResizeObserver(measure);
    const gestureEvents = ['wheel', 'touchstart', 'touchmove', 'touchend'];

    intersection.observe(track);
    resize.observe(track);
    reducedMotion.addEventListener('change', update);
    for (const type of gestureEvents) track.addEventListener(type, pauseForGesture, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      resize.disconnect();
      reducedMotion.removeEventListener('change', update);
      for (const type of gestureEvents) track.removeEventListener(type, pauseForGesture);
    };
  }, [services.length]);

  function move(direction) {
    const track = rail.current;
    if (!track?.firstElementChild) return;

    const firstLeft = track.firstElementChild.offsetLeft;
    const end = track.scrollWidth - track.clientWidth;
    const positions = Array.from(track.children, card => Math.min(card.offsetLeft - firstLeft, end));
    const current = track.scrollLeft;
    const target = direction > 0
      ? positions.find(left => left > current + 1)
      : positions.findLast(left => left < current - 1);

    if (target === undefined) return;
    track.scrollTo({
      left: target,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }

  function handleKeyDown(event) {
    if (event.target !== event.currentTarget || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;

    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  }

  return (
    <div className="sb-service-rail" ref={rail} tabIndex={0} role="region" aria-label="Services carousel" data-lenis-prevent-horizontal onKeyDown={handleKeyDown}>
      {[...services, ...services].map((service, index) => {
        const duplicate = index >= services.length;
        const i = index % services.length;

        return (
          <article key={duplicate ? `${service.slug}-copy` : service.slug} id={!duplicate && service.core ? 'ai' : undefined} aria-hidden={duplicate || undefined}>
            <div className="sb-service-copy">
              <p className="sb-label">{String(i + 1).padStart(2, '0')}. {service.name}</p>
              <h3>{service.examples.slice(0, 2).join(' & ')}</h3>
              <p>{service.summary}</p>
              <Link href={`/services/${service.slug}`} tabIndex={duplicate ? -1 : undefined} onMouseDown={duplicate ? event => event.preventDefault() : undefined}>
                Learn More <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="sb-service-image">
              <Image src={publicPath(images[i % images.length])} alt="" fill sizes="(max-width: 767px) 85vw, 344px" />
              <div className="sb-service-chip"><span>Built for your business</span><strong>{service.technologies[0]}</strong></div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
