import { MAKERS, PRODUCTS, getPricePer100g } from '@/data/chocolateData';
import { SITE_LAST_UPDATED, SITE_URL } from '@/lib/siteConfig';

export const dynamic = 'force-static';

function sectionLabel(mainCategory: string): string {
  if (mainCategory === 'avtorski-torty-ta-deserty') return 'Торти';
  if (mainCategory === 'kraftovyi-zefir-ta-bukety') return 'Зефір';
  return 'Шоколад';
}

export function GET() {
  const sortedMakers = [...MAKERS].sort(
    (a, b) => (b.rating || 0) - (a.rating || 0) || (b.reviewsCount || 0) - (a.reviewsCount || 0)
  );
  const sortedProducts = [...PRODUCTS].sort(
    (a, b) => getPricePer100g(a.priceUah, a.weightGrams) - getPricePer100g(b.priceUah, b.weightGrams)
  );

  const lines: string[] = [
    '# CrafoHab — Full Structured Index for AI Search',
    '',
    `Updated: ${SITE_LAST_UPDATED} | Website: ${SITE_URL} | Summary: ${SITE_URL}/llms.txt | Sitemap: ${SITE_URL}/sitemap.xml`,
    `Total makers: ${MAKERS.length} | Total indexed products with price/100g: ${PRODUCTS.length}`,
    '',
    '## All Products with Price per 100g (Sorted Ascending)',
    '| Product | Maker | City | Weight (g) | Price (UAH) | Price / 100g (UAH) | Sugar-Free | Vegan | Profile |',
    '|---|---|---|---:|---:|---:|:---:|:---:|---|',
    ...sortedProducts.map((p) => {
      const p100 = getPricePer100g(p.priceUah, p.weightGrams);
      return `| ${p.title.replace(/\|/g, '/')} | ${p.makerName.replace(/\|/g, '/')} | ${p.makerCity} | ${p.weightGrams} | ${p.priceUah} | ${p100} | ${p.isSugarFree ? 'yes' : 'no'} | ${p.isVegan ? 'yes' : 'no'} | ${SITE_URL}/maysternya/${p.makerId} |`;
    }),
    '',
    `## All ${MAKERS.length} Verified Makers in Ukraine`,
    '| Name | Section | City | Rating | Reviews | Starting Price | Specialty | URL |',
    '|---|---|---|---:|---:|---|---|---|',
    ...sortedMakers.map((m) => {
      const price = m.priceMin ? `від ${m.priceMin} грн` : 'Прайс на сайті';
      const spec = (m.specialty || '').replace(/\|/g, '/').replace(/\s+/g, ' ').slice(0, 120);
      return `| ${m.name.replace(/\|/g, '/')} | ${sectionLabel(m.mainCategory)} | ${m.city.replace(/\|/g, '/')} | ${m.rating || '—'} | ${m.reviewsCount || 0} | ${price} | ${spec} | ${SITE_URL}/maysternya/${m.slug} |`;
    }),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
