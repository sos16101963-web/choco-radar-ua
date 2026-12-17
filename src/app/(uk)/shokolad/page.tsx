import React from 'react';
import { Metadata } from 'next';
import ChocoRadarApp from '@/components/ChocoRadarApp';
import { getCatalogSummary, getMakersForSection } from '@/lib/catalogData';
import { buildMacroSectionHubData } from '@/lib/seoPageBuilder';
import { buildHreflangAlternates, SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/siteConfig';

const title = 'Шоколад та цукерки ручної роботи купити в Україні — ціни від 150 грн';
const description =
  'Крафтові плитки bean-to-bar, дубайський шоколад із катаїфі, корпусні цукерки, сирні трюфелі, шоколадні квіти та набори без цукру. Перевірені майстерні України з прямими контактами без комісії.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${SITE_URL}/shokolad`,
    languages: buildHreflangAlternates('/shokolad'),
  },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: `${SITE_URL}/shokolad`,
    siteName: SITE_NAME,
    locale: 'uk_UA',
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function ShokoladPage() {
  const { schemas, seoOverride } = buildMacroSectionHubData('chocolate', 'uk');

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
        initialMakers={getMakersForSection('chocolate')}
        catalogSummary={getCatalogSummary()}
        seoOverride={seoOverride}
      />
    </>
  );
}
