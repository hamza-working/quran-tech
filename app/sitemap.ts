import { MetadataRoute } from 'next';
import { BASE_URL, LOCALES } from '@/lib/seo';

// Public, indexable pages only (dashboard/profile/admin/register are private or transactional).
const PAGES = ['', '/program', '/faq', '/mushaf', '/tajweed', '/islam', '/technology', '/english', '/french', '/quiz', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.flatMap((locale) =>
    PAGES.map((page) => ({
      url: `${BASE_URL}/${locale}${page}`,
      changeFrequency: 'weekly' as const,
      priority: page === '' ? 1 : page === '/program' || page === '/faq' ? 0.9 : 0.7,
      alternates: {
        languages: Object.fromEntries(LOCALES.map((l) => [l, `${BASE_URL}/${l}${page}`])),
      },
    }))
  );
}