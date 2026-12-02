/**
 * Word-by-word reveal. Works on the server (pure CSS, no flash) and splits by WORDS only:
 * Arabic must never be split into letters, which would break its joined letterforms.
 */
export default function AnimatedWords({ text, delay = 0, step = 120 }: { text: string; delay?: number; step?: number }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span className="word-in" style={{ animationDelay: `${delay + i * step}ms` }}>{w}</span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </>
  );
}
