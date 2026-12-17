import { CATEGORIES, MAKERS } from '@/data/chocolateData';
import { BLOG_ARTICLES, CITY_SEO_HUBS } from '@/data/blogData';
import { CITY_SECTION_COMBOS } from '@/data/cityCategorySeo';
import {
  GEO_VARIANT_LANDINGS,
  GIFT_OCCASION_LANDINGS,
  NICHE_TREND_LANDINGS,
} from '@/data/programmaticSeo';
import { CAKE_VARIANTS, CHOCOLATE_VARIANTS, ZEFIR_VARIANTS } from '@/data/sectionVariants';
import { buildHreflangAlternates, SITE_LAST_UPDATED, SITE_URL } from '@/lib/siteConfig';

export const SITEMAP_SECTIONS = [
  'pages',
  'catalog',
  'geo',
  'makers',
  'blog',
] as const;

export type SitemapSection = (typeof SITEMAP_SECTIONS)[number];

interface SitemapUrlEntry {
  loc: string;
  lastmod: string;
  alternates: Record<string, string>;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toIsoDate(raw: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return `${raw}T00:00:00+00:00`;
  const d = new Date(raw);
  return Number.isNaN(d.getTime()) ? `${SITE_LAST_UPDATED}T00:00:00+00:00` : d.toISOString();
}

function bilingualPair(ukPath: string, lastmod: string = SITE_LAST_UPDATED): SitemapUrlEntry[] {
  const normalized = ukPath === '/' ? '' : ukPath.replace(/\/$/, '');
  const alternates = buildHreflangAlternates(ukPath);
  const iso = toIsoDate(lastmod);
  return [
    { loc: `${SITE_URL}${normalized}`, lastmod: iso, alternates },
    { loc: `${SITE_URL}/ru${normalized}`, lastmod: iso, alternates },
  ];
}

export function getSitemapEntries(section: SitemapSection): SitemapUrlEntry[] {
  switch (section) {
    case 'pages':
      return [
        ...bilingualPair('/'),
        ...bilingualPair('/shokolad'),
        ...bilingualPair('/torty'),
        ...bilingualPair('/zefir'),
        ...bilingualPair('/tovary'),
        ...bilingualPair('/maysternya'),
        ...bilingualPair('/blog'),
        ...bilingualPair('/for-makers'),
        ...bilingualPair('/pro-nas'),
        ...CHOCOLATE_VARIANTS.flatMap((v) => bilingualPair(`/shokolad/${v.slug}`)),
        ...CAKE_VARIANTS.flatMap((v) => bilingualPair(`/torty/${v.slug}`)),
        ...ZEFIR_VARIANTS.flatMap((v) => bilingualPair(`/zefir/${v.slug}`)),
      ];
    case 'catalog':
      return [
        ...CATEGORIES.filter((c) => c.slug !== 'all').flatMap((cat) =>
          bilingualPair(`/katalog/${cat.slug}`)
        ),
        ...NICHE_TREND_LANDINGS.flatMap((trend) => bilingualPair(`/katalog/${trend.slug}`)),
        ...GIFT_OCCASION_LANDINGS.flatMap((gift) => bilingualPair(`/podarunky/${gift.slug}`)),
      ];
    case 'geo':
      return [
        ...CITY_SEO_HUBS.flatMap((city) => bilingualPair(`/misto/${city.slug}`)),
        ...CITY_SECTION_COMBOS.flatMap((combo) =>
          bilingualPair(`/misto/${combo.citySlug}/${combo.categorySlug}`)
        ),
        ...GEO_VARIANT_LANDINGS.filter((entry) => entry.localCount > 0).flatMap((entry) =>
          bilingualPair(`/misto/${entry.citySlug}/${entry.sectionSlug}`)
        ),
      ];
    case 'makers':
      return MAKERS.flatMap((maker) => bilingualPair(`/maysternya/${maker.slug}`));
    case 'blog':
      return BLOG_ARTICLES.flatMap((art) =>
        bilingualPair(`/blog/${art.slug}`, art.updatedAt || art.publishedAt)
      );
  }
}

export function renderSitemapIndexXml(): string {
  const latestBlog = BLOG_ARTICLES.reduce(
    (acc, art) => {
      const d = art.updatedAt || art.publishedAt;
      return d > acc ? d : acc;
    },
    SITE_LAST_UPDATED
  );
  const items = SITEMAP_SECTIONS.map((section) => {
    const lastmod = section === 'blog' ? toIsoDate(latestBlog) : toIsoDate(SITE_LAST_UPDATED);
    return `  <sitemap>\n    <loc>${escapeXml(`${SITE_URL}/sitemaps/${section}.xml`)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>\n`;
}

export function renderUrlSetXml(entries: SitemapUrlEntry[]): string {
  const body = entries
    .map((entry) => {
      const links = Object.entries(entry.alternates)
        .map(
          ([hreflang, href]) =>
            `    <xhtml:link rel="alternate" hreflang="${escapeXml(hreflang)}" href="${escapeXml(href)}" />`
        )
        .join('\n');
      return `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n${links}\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`;
}

export const XML_HEADERS = {
  'Content-Type': 'application/xml; charset=utf-8',
  'Cache-Control': 'public, max-age=3600, s-maxage=86400',
};
