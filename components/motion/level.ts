/** Reads a numeric motion-level variable (see "MOTION LEVEL" in app/globals.css). Client-only; falls back when SSR or missing. */
export function mv(name: string, fallback: number): number {
  if (typeof window === 'undefined') return fallback;
  const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
  return Number.isFinite(v) ? v : fallback;
}
