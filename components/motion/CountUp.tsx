'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { mv } from './level';

/** "+50", "114", "3" … counts up from 0 when it scrolls into view. The final value is what the server renders. */
export default function CountUp({ value, duration }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const m = value.match(/^(\D*)(\d[\d.,]*)(\D*)$/);
    if (!m) return;
    const [, prefix, num, suffix] = m;
    const end = parseFloat(num.replace(/,/g, ''));
    if (!Number.isFinite(end)) return;

    gsap.registerPlugin(ScrollTrigger);
    const state = { v: 0 };
    const render = () => { el.textContent = `${prefix}${Math.round(state.v)}${suffix}`; };
    const ctx = gsap.context(() => {
      render();
      gsap.to(state, {
        v: end,
        duration: duration ?? mv('--m-count-dur', 1.8),
        ease: 'power2.out',
        onUpdate: render,
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      });
    });
    return () => {
      ctx.revert();
      el.textContent = value;
    };
  }, [value, duration]);

  // innerHTML (a trusted constant) keeps React from managing the text node that GSAP updates
  return <span ref={ref} dangerouslySetInnerHTML={{ __html: value }} />;
}
