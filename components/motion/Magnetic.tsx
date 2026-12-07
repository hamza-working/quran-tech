'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { mv } from './level';

/** Wraps a button/link so it is gently pulled toward the pointer (desktop with a mouse only). */
export default function Magnetic({ children, strength, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const k = strength ?? mv('--m-magnet', 0.3);
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * k);
      yTo((e.clientY - (r.top + r.height / 2)) * k);
    };
    const onLeave = () => { xTo(0); yTo(0); };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      gsap.set(el, { clearProps: 'transform' });
    };
  }, [strength]);

  return <span ref={ref} className={className}>{children}</span>;
}
