import type { Metadata } from 'next';

export const BASE_URL = 'https://quran-techn.netlify.app';
export const LOCALES = ['ar', 'fr', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export const normalizeLocale = (locale: string): Locale =>
  (LOCALES as readonly string[]).includes(locale) ? (locale as Locale) : 'ar';

/** Canonical + hreflang (including x-default) for a path such as '' or '/program'. */
export function localizedAlternates(locale: string, path = ''): NonNullable<Metadata['alternates']> {
  const l = normalizeLocale(locale);
  return {
    canonical: `${BASE_URL}/${l}${path}`,
    languages: {
      ar: `${BASE_URL}/ar${path}`,
      fr: `${BASE_URL}/fr${path}`,
      en: `${BASE_URL}/en${path}`,
      'x-default': `${BASE_URL}/ar${path}`,
    },
  };
}

type Localized = Record<Locale, string>;

/** Builds a generateMetadata function for a route layout. */
export function routeMetadata(path: string, titles: Localized, descriptions: Localized) {
  return async function generateMetadata({
    params,
  }: {
    params: Promise<{ locale: string }>;
  }): Promise<Metadata> {
    const l = normalizeLocale((await params).locale);
    return {
      title: titles[l],
      description: descriptions[l],
      alternates: localizedAlternates(l, path),
      openGraph: { title: titles[l], description: descriptions[l], url: `${BASE_URL}/${l}${path}` },
    };
  };
}