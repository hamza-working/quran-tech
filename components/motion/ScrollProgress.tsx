'use client';

import { motion, useScroll, useSpring } from 'motion/react';
import { useLocale } from 'next-intl';

/** Thin gold reading-progress bar at the very top of the page (grows from the right in Arabic). */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  const rtl = useLocale() === 'ar';
  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 z-[60] pointer-events-none"
      style={{ scaleX, height: 'var(--m-progress-h)', boxShadow: 'var(--m-progress-glow)', transformOrigin: rtl ? '100% 50%' : '0% 50%', background: 'linear-gradient(90deg, #c9a24a, #e6d3a0, #1f7a55)' }}
    />
  );
}
