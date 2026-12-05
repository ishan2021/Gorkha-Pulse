'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export default function Motion({ children }) {
  const root = useRef(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    function checkScroll() { setShowTop(window.scrollY > 500); }
    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(root);

    media.add('(min-width: 901px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)', () => {
      const audience = root.current.querySelector('[data-audience-list]');
      const cards = Array.from(audience.querySelectorAll('[data-audience]'));
      const center = cards[1];
      const split = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          trigger: audience,
          start: () => `top top+=${Math.max(86, Math.round((window.innerHeight - audience.offsetHeight) / 2))}`,
          end: () => `+=${Math.round(window.innerHeight * 0.44)}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      split.fromTo(center, { scale: 1.19 }, { scale: 1, duration: 1 }, 0);
      for (const card of [cards[0], cards[2]]) {
        split.fromTo(card, {
          x: () => center.offsetLeft + (center.offsetWidth - card.offsetWidth) / 2 - card.offsetLeft,
          scale: 0.89,
          opacity: 0,
        }, { x: 0, scale: 1, opacity: 1, duration: 0.92 }, 0.08);
      }

      const projects = Array.from(root.current.querySelectorAll('[data-work-stack] .featured-project'));
      projects.slice(0, -1).forEach((project, index) => {
        gsap.to(project, {
          scale: 0.973,
          ease: 'none',
          scrollTrigger: { trigger: projects[index + 1], start: 'top 84%', end: 'top 24%', scrub: 0.38 },
        });
      });

      function revealAudienceTarget() {
        const target = document.getElementById(window.location.hash.slice(1));
        if (!target || !audience.contains(target)) return;

        const end = Math.ceil(split.scrollTrigger.end);
        const lenis = Lenis.get(document.documentElement);
        if (lenis) lenis.scrollTo(end, { immediate: true, force: true });
        else window.scrollTo({ top: end, behavior: 'instant' });
        split.progress(1);
      }

      let targetFrame;
      function queueAudienceTarget() {
        cancelAnimationFrame(targetFrame);
        targetFrame = requestAnimationFrame(revealAudienceTarget);
      }

      function handleSameAnchor(event) {
        const link = event.target.closest('a[href]');
        if (link?.pathname === window.location.pathname && link.hash === window.location.hash && link.hash) {
          queueAudienceTarget();
        }
      }

      queueAudienceTarget();
      window.addEventListener('hashchange', queueAudienceTarget);
      document.addEventListener('click', handleSameAnchor);
      return () => {
        cancelAnimationFrame(targetFrame);
        window.removeEventListener('hashchange', queueAudienceTarget);
        document.removeEventListener('click', handleSameAnchor);
      };
    });

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const problem = root.current.querySelector('[data-problem-panel]');
      gsap.from(problem.children, {
        y: 12,
        ease: 'none',
        scrollTrigger: { trigger: problem, start: 'top bottom', end: 'top 72%', scrub: true },
      });

      const results = root.current.querySelector('[data-results]');
      const counters = Array.from(results.querySelectorAll('[data-result-amount]'), (element) => {
        const amount = element.textContent;
        const number = Number.parseInt(amount, 10);
        const suffix = amount.slice(String(number).length);
        element.textContent = `0${suffix}`;
        return { element, amount, number, suffix };
      });
      const count = { progress: 0 };
      gsap.to(count, {
        progress: 1,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: { trigger: results, start: 'top 90%', once: true },
        onUpdate: () => {
          for (const { element, number, suffix } of counters) {
            const text = `${Math.floor(count.progress * number)}${suffix}`;
            if (element.textContent !== text) element.textContent = text;
          }
        },
      });

      for (const card of root.current.querySelectorAll('[data-audience]')) {
        gsap.fromTo(card.querySelector('[data-audience-art]'), { yPercent: 5 }, {
          yPercent: -5,
          ease: 'none',
          scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 0.45 },
        });
        gsap.from(card.querySelector('[data-audience-copy]'), {
          y: 14,
          opacity: 0.45,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: { trigger: card, start: 'top 82%', once: true },
        });
      }

      for (const section of root.current.querySelectorAll('[data-reveal]')) {
        gsap.from(section.querySelectorAll('[data-item]'), {
          y: 14,
          opacity: 0.62,
          duration: 0.48,
          stagger: { amount: 0.20 },
          ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 88%', once: true },
        });
      }

      return () => {
        for (const { element, amount } of counters) element.textContent = amount;
      };
    });

    return () => media.revert();
  }, []);

  return (
    <div ref={root}>
      {children}
      {showTop && <button className="scroll-top" type="button" aria-label="Scroll to top" onClick={() => {
        const lenis = Lenis.get(document.documentElement);
        if (lenis) lenis.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      }}>↑</button>}
    </div>
  );
}
