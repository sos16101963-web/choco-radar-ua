import React from 'react';
import { Metadata } from 'next';
import ChocoRadarApp from '@/components/ChocoRadarApp';
import { getCatalogSummary, getMakersForSection } from '@/lib/catalogData';
import { buildMacroSectionHubData } from '@/lib/seoPageBuilder';
import { buildHreflangAlternates, SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/siteConfig';

const title = 'Крафтовий зефір та зефірні букети ручної роботи — ціни від 380 грн';
const description =
  'Їстівні букети з зефірних півоній і троянд, натуральний ягідний зефір на агар-агарі, зефір у шоколаді та пастила. Доставка Новою Поштою та самовивіз по Україні.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${SITE_URL}/zefir`,
    languages: buildHreflangAlternates('/zefir'),
  },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: `${SITE_URL}/zefir`,
    siteName: SITE_NAME,
    locale: 'uk_UA',
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function ZefirPage() {
  const { schemas, seoOverride } = buildMacroSectionHubData('zefir', 'uk');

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
        initialMakers={getMakersForSection('zefir')}
        catalogSummary={getCatalogSummary()}
        seoOverride={seoOverride}
      />
    </>
  );
}
