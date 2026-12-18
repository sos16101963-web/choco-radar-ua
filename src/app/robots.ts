import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/siteConfig';

export default function robots(): MetadataRoute.Robots {
  const disallowed = [
    '/api/',
    '/partner/',
    '/for-makers?*',
    '/ru/for-makers?*',
    '/*?q=',
    '/*?city=',
    '/*?fav=',
    '/*?sort=',
    '/*?no_ga=',
  ];

  const aiBots = [
    'OAI-SearchBot',
    'ChatGPT-User',
    'GPTBot',
    'PerplexityBot',
    'Perplexity-User',
    'Claude-SearchBot',
    'Claude-User',
    'ClaudeBot',
    'Google-Extended',
    'Applebot-Extended',
  ];

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: disallowed,
      },
      ...aiBots.map((bot) => ({
        userAgent: bot,
        allow: '/',
        disallow: disallowed,
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
