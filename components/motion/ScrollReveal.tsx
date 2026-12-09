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
        // The footer is persistent site chrome: it must never be hidden by a reveal animation.
        if (el.closest('footer')) return;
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
          // clamp(): an element near the page bottom still fires even if it can never reach 86% of the viewport
          scrollTrigger: { trigger: el, start: 'clamp(top 86%)', once: true },
        });
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);

    // Client-side navigations never fire `load`, and the page height often changes after mount
    // (lazy components, fetched data, images). Re-measure whenever the document height changes,
    // otherwise trigger positions go stale and elements can stay hidden.
    let timer: ReturnType<typeof setTimeout> | undefined;
    const ro = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(refresh, 120);
    });
    ro.observe(document.body);

    return () => {
      window.removeEventListener('load', refresh);
      clearTimeout(timer);
      ro.disconnect();
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
