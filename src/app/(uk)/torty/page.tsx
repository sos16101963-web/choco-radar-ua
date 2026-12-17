import React from 'react';
import { Metadata } from 'next';
import ChocoRadarApp from '@/components/ChocoRadarApp';
import { getCatalogSummary, getMakersForSection } from '@/lib/catalogData';
import { buildMacroSectionHubData } from '@/lib/seoPageBuilder';
import { buildHreflangAlternates, SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/siteConfig';

const title = 'Авторські та бенто-торти на замовлення в Україні — ціни від 480 грн';
const description =
  'Бенто-торти 450–600 г з вашим написом день у день, святкові мусові та дитячі торти, макарони з натуральних вершків 33%. Перевірені кондитерські України без комісії.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${SITE_URL}/torty`,
    languages: buildHreflangAlternates('/torty'),
  },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: `${SITE_URL}/torty`,
    siteName: SITE_NAME,
    locale: 'uk_UA',
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function TortyPage() {
  const { schemas, seoOverride } = buildMacroSectionHubData('cakes', 'uk');

  return (
    <>
      {schemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ChocoRadarApp
        initialSection="cakes"
        initialCategory="avtorski-torty-ta-deserty"
        initialVariantId="cakes-custom"
        initialMakers={getMakersForSection('cakes')}
        catalogSummary={getCatalogSummary()}
        seoOverride={seoOverride}
      />
    </>
  );
}
