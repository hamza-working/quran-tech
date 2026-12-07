'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { mv } from './level';

/**
 * Global, attribute-driven scroll reveal (GSAP + ScrollTrigger).
 *   data-reveal                      → the element fades/slides up when it scrolls into view
 *   data-reveal data-reveal-stagger  → its children appear one after another
 * Elements already visible on load are left alone (no flash), content stays visible without JS,
 * and nothing animates when the visitor prefers reduced motion.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const vh = window.innerHeight;
    const dist = mv('--m-reveal-y', 32);
    const from = mv('--m-reveal-s', 0.985);
    const dur = mv('--m-reveal-dur', 0.9);
    const step = mv('--m-reveal-step', 0.09);

    const ctx = gsap.context(() => {
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        if (el.getBoundingClientRect().top < vh * 0.92) return;
        const targets = el.hasAttribute('data-reveal-stagger') ? Array.from(el.children) : [el];
        gsap.set(targets, { opacity: 0, y: dist, scale: from });
        gsap.to(targets, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: dur,
          ease: 'power3.out',
          stagger: step,
          clearProps: 'transform,opacity', // give control back to CSS (hover transforms etc.)
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        });
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    return () => {
      window.removeEventListener('load', refresh);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
