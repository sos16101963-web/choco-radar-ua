import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/siteConfig';

export default function robots(): MetadataRoute.Robots {
  const aiSearchBots = [
    'OAI-SearchBot',
    'ChatGPT-User',
    'PerplexityBot',
    'Claude-SearchBot',
    'ClaudeBot',
    'Google-Extended',
  ];

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/partner/', '/*?q=', '/*?city='],
      },
      ...aiSearchBots.map((bot) => ({
        userAgent: bot,
        allow: '/',
        disallow: ['/api/', '/partner/', '/*?q=', '/*?city='],
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
