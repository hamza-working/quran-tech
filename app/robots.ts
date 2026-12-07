import { MetadataRoute } from 'next';
import { BASE_URL } from '@/lib/seo';

// Private / non-content routes. Paths are locale-prefixed (/ar/admin), so wildcards are required.
const PRIVATE = ['/api/', '/*/admin', '/*/dashboard', '/*/profile', '/*/register'];

// AI search and answer-engine crawlers are explicitly allowed so public pages can be cited.
const AI_CRAWLERS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot-Extended', 'CCBot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: PRIVATE },
      { userAgent: AI_CRAWLERS, allow: '/', disallow: PRIVATE },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}