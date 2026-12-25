'use client';
import { useLayoutEffect, useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
export default function ScaleMotion({ children }) {
  const root = useRef(null);
  const [showTop, setShowTop] = useState(false);
  useEffect(() => { const update = () => setShowTop(window.scrollY > 500); update(); window.addEventListener('scroll', update, { passive: true });return () => window.removeEventListener('scroll', update); }, []);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(root);
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const el = root.current;
      const hero = gsap.timeline({ scrollTrigger: { trigger: '.sb-opening', start: () => 'top top+=' + document.querySelector('.site-header').offsetHeight, end: 'bottom bottom', scrub: true, invalidateOnRefresh: true } });
      hero.to('.sb-hero-frame', { clipPath: 'inset(0px round 0px)', ease: 'none', duration: .28 }, 0).to('.sb-hero-copy', { opacity: 0, ease: 'none', duration: .2 }, 0).to('.sb-hero-shade', { backgroundColor: '#171617', ease: 'none', duration: .28 }, 0).fromTo('.sb-problem', { opacity: 0 }, { opacity: 1, duration: .2, ease: 'none' }, .08).to('.sb-statement h2 span', { color: '#f9fafb', stagger: .38 / el.querySelectorAll('.sb-statement h2 span').length, duration: .04, ease: 'none' }, .32).from('.sb-problem-points', { opacity: 0, y: 18, duration: .12 }, .72).to({}, { duration: .16 });
      const cards = [...el.querySelectorAll('.sb-audience-card')];
      const desktop = gsap.matchMedia();
      desktop.add('(min-width: 1024px)', () => {
        const cardWidth = () => cards[0].offsetWidth + 32;
        for (const [i, card] of cards.entries()) { if(i === 1) continue;const stack = { x: () => (1 - i) * cardWidth(), rotation: i === 0 ? -5.07 : 6.18, y: i === 0 ? -8 : -10 }; const tl = gsap.timeline({ scrollTrigger: { trigger: '.sb-audience-cards', start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });tl.fromTo(card, stack, { x: 0, rotation: 0, y: 0, duration: .22, ease: 'none' }, 0).to({}, { duration: .56 }).to(card, { ...stack, duration: .22, ease: 'none' }); }
      });
      desktop.add('(max-width: 1023px)', () => { cards.forEach((card, i) => gsap.from(card, { x: i % 2 ? 120 : -120, opacity: .4, scrollTrigger: { trigger: card, start: 'top 95%', end: 'top 60%', scrub: true } })); });
      el.querySelectorAll('[data-sb-reveal]').forEach(section => gsap.from(section.children, { opacity: 0, y: 16, duration: .7, stagger: .1, ease: 'power2.out', scrollTrigger: { trigger: section, start: 'top 90%', once: true } }));
      el.querySelectorAll('[data-sb-delivery]').forEach(item => gsap.fromTo(item, { opacity: .35 }, { opacity: 1, scrollTrigger: { trigger: item, start: 'top 75%', end: 'top 40%', scrub: true } }));
      el.querySelectorAll('[data-sb-quote]').forEach(item => gsap.from(item, { opacity: .3, y: 28, scale: .97, scrollTrigger: { trigger: item, start: 'top 94%', end: 'top 74%', scrub: true } }));
      const counts = [...el.querySelectorAll('[data-sb-count]')].map(node => ({ node, text: node.textContent }));
      counts.forEach(({ node, text }) => {const value = { amount: 0 };const final = parseInt(text, 10);const suffix = text.replace(String(final), '');gsap.to(value, { amount: final, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: node, start: 'top 92%', once: true }, onUpdate: () => { node.textContent = Math.round(value.amount) + suffix; } });});
      document.fonts.ready.then(() => ScrollTrigger.refresh());
      return () => { desktop.revert(); counts.forEach(({ node, text }) => { node.textContent = text; }); };
    });
    return () => media.revert();
  }, []);
  return <div ref={root} className="sb-home">{children}{showTop && <button type="button" className="sb-scroll-top" aria-label="Scroll to top" onClick={() => {const lenis = Lenis.get(document.documentElement);if (lenis) lenis.scrollTo(0);else window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });}}>↑</button>}</div>;
}
