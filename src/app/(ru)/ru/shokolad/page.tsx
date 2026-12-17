import React from 'react';
import { Metadata } from 'next';
import ChocoRadarApp from '@/components/ChocoRadarApp';
import { getCatalogSummary, getMakersForSection } from '@/lib/catalogData';
import { buildMacroSectionHubData } from '@/lib/seoPageBuilder';
import { buildHreflangAlternates, SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/siteConfig';

const title = 'Шоколад и конфеты ручной работы купить в Украине — цены от 150 грн';
const description =
  'Крафтовые плитки bean-to-bar, дубайский шоколад с катаифи, корпусные конфеты, сырные трюфели, шоколадные цветы и изделия без сахара. Проверенные мастерские Украины с прямыми контактами.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${SITE_URL}/ru/shokolad`,
    languages: buildHreflangAlternates('/shokolad'),
  },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: `${SITE_URL}/ru/shokolad`,
    siteName: SITE_NAME,
    locale: 'ru_UA',
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RuShokoladPage() {
  const { schemas, seoOverride } = buildMacroSectionHubData('chocolate', 'ru');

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
        initialSection="chocolate"
        initialCategory="plytky-shokoladu"
        initialVariantId="choco-bars"
        initialLang="ru"
        initialMakers={getMakersForSection('chocolate')}
        catalogSummary={getCatalogSummary()}
        seoOverride={seoOverride}
      />
    </>
  );
}
