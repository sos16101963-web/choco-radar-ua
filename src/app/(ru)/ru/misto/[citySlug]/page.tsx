import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CITY_SEO_HUBS } from '@/data/blogData';
import { MAKERS } from '@/data/chocolateData';
import { GEO_VARIANT_TEMPLATES } from '@/data/programmaticSeo';
import ChocoRadarApp from '@/components/ChocoRadarApp';
import { getCatalogSummary, getMakersForSection } from '@/lib/catalogData';
import { buildHreflangAlternates, SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/siteConfig';
import {
  generateCityCategoryItemListSchema,
  generateBreadcrumbSchema,
} from '@/utils/seoSchema';

interface CityPageProps {
  params: Promise<{ citySlug: string }>;
}

export async function generateStaticParams() {
  return CITY_SEO_HUBS.map((city) => ({
    citySlug: city.slug,
  }));
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const { citySlug } = await params;
  const city = CITY_SEO_HUBS.find((c) => c.slug === citySlug);
  if (!city) return {};

  const url = `${SITE_URL}/ru/misto/${city.slug}`;

  return {
    title: city.h1Ru,
    description: city.descriptionRu,
    alternates: {
      canonical: url,
      languages: buildHreflangAlternates(`/misto/${city.slug}`),
    },
    openGraph: {
      title: city.h1Ru,
      description: city.descriptionRu,
      url,
      siteName: SITE_NAME,
      locale: 'ru_UA',
      type: 'website',
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function RuCityPage({ params }: CityPageProps) {
  const { citySlug } = await params;
  const city = CITY_SEO_HUBS.find((c) => c.slug === citySlug);
  if (!city) {
    notFound();
  }

  const needle = (city.regionFilterId || city.cityNameUk).toLowerCase();
  const cityMakers = MAKERS.filter(
    (m) =>
      (m.city || '').toLowerCase().includes(needle) ||
      (m.regionCity || '').toLowerCase().includes(needle)
  );

  const url = `${SITE_URL}/ru/misto/${city.slug}`;

  const itemListSchema = generateCityCategoryItemListSchema(
    city.h1Ru,
    city.cityNameRu,
    cityMakers.length > 0 ? cityMakers : MAKERS.slice(0, 5),
    'ru'
  );

  const breadcrumbsSchema = generateBreadcrumbSchema([
    { name: 'Крафтовые сладости Украины', url: `${SITE_URL}/ru` },
    { name: 'Каталог мастерских Украины', url: `${SITE_URL}/maysternya` },
    { name: `Крафтовые сладости: ${city.cityNameRu}`, url },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <ChocoRadarApp
        initialCategory="all"
        initialCity={city.regionFilterId}
        initialLang="ru"
        initialMakers={getMakersForSection('home')}
        catalogSummary={getCatalogSummary()}
        seoOverride={{
          h1Uk: city.h1Uk,
          h1Ru: city.h1Ru,
          leadUk: city.descriptionUk,
          leadRu: city.descriptionRu,
          articleTitleUk: `Крафтові солодощі: ${city.cityNameUk}`,
          articleTitleRu: `Крафтовые сладости: ${city.cityNameRu}`,
          articleUk: city.seoTextUk,
          articleRu: city.seoTextRu,
          relatedLinks: [
            {
              titleUk: `Популярні розділи у місті ${city.cityNameUk}:`,
              titleRu: `Популярные разделы (${city.cityNameRu}):`,
              items: GEO_VARIANT_TEMPLATES.map((tpl) => ({
                labelUk: `${tpl.shortUk} (${city.cityNameUk})`,
                labelRu: `${tpl.shortRu} (${city.cityNameRu})`,
                hrefUk: `/misto/${city.slug}/${tpl.variantSlug}`,
                hrefRu: `/ru/misto/${city.slug}/${tpl.variantSlug}`,
              })),
            },
          ],
          breadcrumbs: [
            { labelUk: 'Крафтові солодощі України', labelRu: 'Крафтовые сладости Украины', hrefUk: '/', hrefRu: '/ru' },
            { labelUk: 'Каталог майстерень України', labelRu: 'Каталог мастерских Украины', hrefUk: '/maysternya', hrefRu: '/maysternya' },
            { labelUk: `Крафтові солодощі: ${city.cityNameUk}`, labelRu: `Крафтовые сладости: ${city.cityNameRu}` },
          ],
        }}
      />
    </>
  );
}
