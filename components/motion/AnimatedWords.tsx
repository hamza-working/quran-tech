import type { CSSProperties } from 'react';

/**
 * Word-by-word reveal. Works on the server (pure CSS, no flash) and splits by WORDS only:
 * Arabic must never be split into letters, which would break its joined letterforms.
 * Speed and distance come from the motion-level variables in globals.css.
 */
export default function AnimatedWords({ text, delay = 0 }: { text: string; delay?: number }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span className="word-in" style={{ '--w': i, '--d': `${delay}ms` } as CSSProperties}>{w}</span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </>
  );
}
