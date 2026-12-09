'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({
        lerp: 0.075,
        wheelMultiplier: 0.9,
        anchors: { offset: -86 },
        stopInertiaOnNavigate: true,
      });
      const update = (time) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(update);

      return () => {
        gsap.ticker.remove(update);
        lenis.destroy();
      };
    });

    return () => media.revert();
  }, []);

  return null;
}
