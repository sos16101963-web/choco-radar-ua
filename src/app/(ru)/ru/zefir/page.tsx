import React from 'react';
import { Metadata } from 'next';
import ChocoRadarApp from '@/components/ChocoRadarApp';
import { getCatalogSummary, getMakersForSection } from '@/lib/catalogData';
import { buildMacroSectionHubData } from '@/lib/seoPageBuilder';
import { buildHreflangAlternates, SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/siteConfig';

const title = 'Крафтовый зефир и зефирные букеты ручной работы — цены от 380 грн';
const description =
  'Съедобные букеты из зефирных пионов и роз, натуральный ягодный зефир на агар-агаре, зефир в шоколаде и пастила. Доставка Новой Почтой и самовывоз по Украине.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${SITE_URL}/ru/zefir`,
    languages: buildHreflangAlternates('/zefir'),
  },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: `${SITE_URL}/ru/zefir`,
    siteName: SITE_NAME,
    locale: 'ru_UA',
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RuZefirPage() {
  const { schemas, seoOverride } = buildMacroSectionHubData('zefir', 'ru');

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
        initialSection="zefir"
        initialCategory="kraftovyi-zefir-ta-bukety"
        initialVariantId="zefir-bouquets"
        initialLang="ru"
        initialMakers={getMakersForSection('zefir')}
        catalogSummary={getCatalogSummary()}
        seoOverride={seoOverride}
      />
    </>
  );
}
