import React from 'react';
import { Metadata } from 'next';
import ChocoRadarApp from '@/components/ChocoRadarApp';
import { getCatalogSummary, getMakersForSection } from '@/lib/catalogData';
import { buildMacroSectionHubData } from '@/lib/seoPageBuilder';
import { buildHreflangAlternates, SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/siteConfig';

const title = 'Авторские и бенто-торты на заказ в Украине — цены от 480 грн';
const description =
  'Бенто-торты 450–600 г с вашей надписью день в день, праздничные муссовые и детские торты, макароны из натуральных сливок 33%. Проверенные кондитерские Украины без комиссии.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${SITE_URL}/ru/torty`,
    languages: buildHreflangAlternates('/torty'),
  },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: `${SITE_URL}/ru/torty`,
    siteName: SITE_NAME,
    locale: 'ru_UA',
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RuTortyPage() {
  const { schemas, seoOverride } = buildMacroSectionHubData('cakes', 'ru');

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
        initialLang="ru"
        initialMakers={getMakersForSection('cakes')}
        catalogSummary={getCatalogSummary()}
        seoOverride={seoOverride}
      />
    </>
  );
}
