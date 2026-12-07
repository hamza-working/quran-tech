'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { mv } from './level';

// Eight-pointed stars (khatam). The first 6 are always shown; the "extra" ones and the gold dust appear
// only at the strong motion level (see --m-extra-display in globals.css).
const STARS = [
  { x: '5%', y: '14%', s: 74, o: 0.22, dur: 90, depth: 0.5 },
  { x: '88%', y: '9%', s: 116, o: 0.16, dur: 130, depth: 0.8 },
  { x: '13%', y: '70%', s: 150, o: 0.12, dur: 160, depth: 1 },
  { x: '81%', y: '64%', s: 92, o: 0.2, dur: 110, depth: 0.6 },
  { x: '47%', y: '3%', s: 44, o: 0.24, dur: 70, depth: 0.3 },
  { x: '93%', y: '86%', s: 60, o: 0.18, dur: 100, depth: 0.45 },
  { x: '28%', y: '38%', s: 34, o: 0.3, dur: 45, depth: 0.25, extra: true },
  { x: '66%', y: '82%', s: 52, o: 0.24, dur: 65, depth: 0.55, extra: true },
  { x: '3%', y: '48%', s: 40, o: 0.28, dur: 55, depth: 0.35, extra: true },
  { x: '73%', y: '30%', s: 28, o: 0.32, dur: 40, depth: 0.2, extra: true },
];

const DUST = Array.from({ length: 18 }, (_, i) => ({
  x: `${(i * 37 + 11) % 97}%`,
  y: `${(i * 53 + 7) % 93}%`,
  s: 2 + (i % 3),
}));

export default function FloatingOrnaments() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const hero = el.parentElement;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const speed = mv('--m-orn-speed', 1.5);
    const float = mv('--m-orn-float', 12);
    const scroll = mv('--m-orn-scroll', 22);
    const pointer = mv('--m-orn-pointer', 0.35);
    const hidden = (n: Element | null) => !!n && getComputedStyle(n).display === 'none';

    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>('[data-star]').forEach((star, i) => {
        if (hidden(star.parentElement)) return;
        const dur = (Number(star.dataset.dur) || 100) * speed;
        gsap.to(star, { rotation: i % 2 ? -360 : 360, duration: dur, ease: 'none', repeat: -1 });
        gsap.to(star, { y: i % 2 ? float : -float, duration: 4 + (i % 5), ease: 'sine.inOut', yoyo: true, repeat: -1 });
      });
      el.querySelectorAll<HTMLElement>('[data-dust]').forEach((d, i) => {
        if (hidden(d)) return;
        gsap.fromTo(d, { opacity: 0.05 }, { opacity: 0.85, duration: 1.5 + (i % 4) * 0.6, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: i * 0.17 });
        gsap.to(d, { y: -40 - (i % 5) * 14, duration: 7 + (i % 6) * 1.4, ease: 'none', repeat: -1, yoyo: true });
      });
      if (hero) {
        gsap.to(el, { yPercent: scroll, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
      }
      if (hero && finePointer && pointer > 0) {
        const movers = Array.from(el.querySelectorAll<HTMLElement>('[data-depth]')).filter((m) => !hidden(m)).map((m) => ({
          depth: Number(m.dataset.depth) || 0.5,
          x: gsap.quickTo(m, 'x', { duration: 1.1, ease: 'power3' }),
          y: gsap.quickTo(m, 'y', { duration: 1.1, ease: 'power3' }),
        }));
        const onMove = (e: PointerEvent) => {
          const r = hero.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          movers.forEach((m) => { m.x(-nx * 90 * pointer * m.depth); m.y(-ny * 70 * pointer * m.depth); });
        };
        hero.addEventListener('pointermove', onMove);
        return () => hero.removeEventListener('pointermove', onMove);
      }
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      {STARS.map((s, i) => (
        <div key={i} data-depth={s.depth} data-extra={s.extra ? '' : undefined} className="absolute"
          style={{ left: s.x, top: s.y, marginLeft: -s.s / 2, marginTop: -s.s / 2, opacity: s.o }}>
          <svg data-star data-dur={s.dur} viewBox="0 0 40 40" width={s.s} height={s.s}>
            <g fill="none" stroke="#c9a24a" strokeWidth="1" strokeLinejoin="round">
              <rect x="9" y="9" width="22" height="22" />
              <rect x="9" y="9" width="22" height="22" transform="rotate(45 20 20)" />
              <circle cx="20" cy="20" r="3.2" />
            </g>
          </svg>
        </div>
      ))}
      {DUST.map((d, i) => (
        <span key={`d${i}`} data-dust data-extra="" className="absolute rounded-full" style={{ left: d.x, top: d.y, width: d.s, height: d.s, background: '#e6d3a0', opacity: 0.2 }} />
      ))}
    </div>
  );
}
