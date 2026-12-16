'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { services } from '../content.mjs';
import Icon from './line-icon';

const scrollSpeed = 34; // CSS pixels per second.

export default function ServiceCarousel() {
  const track = useRef(null);

  useEffect(() => {
    const element = track.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hover = window.matchMedia('(hover: hover)');
    const firstCopy = element.children[services.length];
    let loopWidth = 0;
    let frame = 0;
    let previousTime = 0;
    let remaining = 0;
    let manualUntil = 0;
    let visible = false;

    function measure() {
      loopWidth = firstCopy.offsetLeft;
    }

    function tick(time) {
      const interacting = element.matches(':focus-within') || (hover.matches && element.matches(':hover'));
      if (previousTime && loopWidth && time >= manualUntil && !interacting) {
        remaining += Math.min(time - previousTime, 50) * scrollSpeed / 1000;
        const pixels = Math.floor(remaining);
        if (pixels) {
          element.scrollLeft = (element.scrollLeft + pixels) % loopWidth;
          remaining -= pixels;
        }
      }

      previousTime = time;
      frame = requestAnimationFrame(tick);
    }

    function update() {
      cancelAnimationFrame(frame);
      previousTime = 0;
      element.toggleAttribute('data-loop', !motion.matches);
      measure();
      if (visible && !motion.matches && !document.hidden) frame = requestAnimationFrame(tick);
    }

    function allowManualScroll(event) {
      if (event.type === 'wheel' && !event.deltaX && !event.shiftKey) return;
      manualUntil = performance.now() + 1600;
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    const resize = new ResizeObserver(measure);
    const interactions = ['wheel', 'touchstart', 'touchmove', 'touchend'];

    update();
    intersection.observe(element);
    resize.observe(element);
    motion.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    for (const type of interactions) element.addEventListener(type, allowManualScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      resize.disconnect();
      motion.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
      for (const type of interactions) element.removeEventListener(type, allowManualScroll);
      element.removeAttribute('data-loop');
    };
  }, []);

  return (
    <ul id="service-track" className="service-track" ref={track} tabIndex={0} aria-label="Services" data-lenis-prevent-horizontal>
      {[...services, ...services].map(({ slug, name, summary, icon }, index) => {
        const duplicate = index >= services.length;
        return (
          <li className="service-slide" key={duplicate ? slug + '-copy' : slug} data-service-copy={duplicate ? '' : undefined} aria-hidden={duplicate || undefined}>
            <span className="icon-tile"><Icon name={icon} size={22} /></span>
            <h3>{name}</h3>
            <p>{summary}</p>
            <Link
              className="text-link"
              href={`/services/${slug}`}
              aria-label={`Explore ${name}`}
              tabIndex={duplicate ? -1 : undefined}
              onMouseDown={duplicate ? event => event.preventDefault() : undefined}
            >Explore service</Link>
          </li>
        );
      })}
    </ul>
  );
}
