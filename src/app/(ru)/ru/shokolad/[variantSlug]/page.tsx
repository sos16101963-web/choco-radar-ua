import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ChocoRadarApp from '@/components/ChocoRadarApp';
import { CHOCOLATE_VARIANTS } from '@/data/sectionVariants';
import { getCatalogSummary, getMakersForSection } from '@/lib/catalogData';
import { buildHreflangAlternates, SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/siteConfig';
import { generateBreadcrumbSchema } from '@/utils/seoSchema';

interface PageProps {
  params: Promise<{ variantSlug: string }>;
}

export async function generateStaticParams() {
  return CHOCOLATE_VARIANTS.map((v) => ({
    variantSlug: v.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { variantSlug } = await params;
  const variant = CHOCOLATE_VARIANTS.find((v) => v.slug === variantSlug || v.id === variantSlug);
  if (!variant) return {};

  const title = `${variant.titleRu} — купить в Украине, проверенные мастерские`;
  const description = `${variant.shortDescRu} Сравнение состава, цены за 100 г, прямые сайты и контакты мастерских Украины.`;
  const url = `${SITE_URL}/ru/shokolad/${variant.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: buildHreflangAlternates(`/shokolad/${variant.slug}`),
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'ru_UA',
      type: 'website',
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function RuChocolateVariantPage({ params }: PageProps) {
  const { variantSlug } = await params;
  const variant = CHOCOLATE_VARIANTS.find((v) => v.slug === variantSlug || v.id === variantSlug);
  if (!variant) {
    notFound();
  }

  const url = `${SITE_URL}/ru/shokolad/${variant.slug}`;
  const breadcrumbsSchema = generateBreadcrumbSchema([
    { name: 'Крафтовые сладости Украины', url: `${SITE_URL}/ru` },
    { name: 'Крафтовый шоколад и конфеты', url: `${SITE_URL}/ru/shokolad` },
    { name: variant.titleRu, url },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <ChocoRadarApp
        initialSection="chocolate"
        initialCategory={variant.categorySlug}
        initialVariantId={variant.id}
        initialLang="ru"
        initialMakers={getMakersForSection('chocolate')}
        catalogSummary={getCatalogSummary()}
        seoOverride={{
          h1Uk: `${variant.titleUk}: перевірені майстерні України`,
          h1Ru: `${variant.titleRu}: проверенные мастерские Украины`,
          leadUk: variant.shortDescUk,
          leadRu: variant.shortDescRu,
          articleTitleUk: `Особливості вибору: ${variant.titleUk}`,
          articleTitleRu: `Особенности выбора: ${variant.titleRu}`,
          articleUk: `${variant.detailedAssortmentUk} Склад: ${variant.ingredientsUk} Термін зберігання: ${variant.shelfLifeUk}.`,
          articleRu: `${variant.detailedAssortmentRu} Состав: ${variant.ingredientsRu} Срок хранения: ${variant.shelfLifeRu}.`,
          breadcrumbs: [
            { labelUk: 'Крафтові солодощі України', labelRu: 'Крафтовые сладости Украины', hrefUk: '/', hrefRu: '/ru' },
            { labelUk: 'Крафтовий шоколад та цукерки', labelRu: 'Крафтовый шоколад и конфеты', hrefUk: '/shokolad', hrefRu: '/ru/shokolad' },
            { labelUk: variant.titleUk, labelRu: variant.titleRu },
          ],
        }}
      />
    </>
  );
}
