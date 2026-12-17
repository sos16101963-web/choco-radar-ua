import React from 'react';
import { Metadata } from 'next';
import { getMappedProducts } from '@/lib/catalogData';
import {
  buildHreflangAlternates,
  buildSocialMetadata,
  SITE_NAME,
  SITE_URL,
} from '@/lib/siteConfig';
import { generateProductsCatalogSchema } from '@/utils/seoSchema';
import SubpageHeader from '@/components/SubpageHeader';
import SubpageFooter from '@/components/SubpageFooter';
import Breadcrumbs from '@/components/Breadcrumbs';
import BackToTopButton from '@/components/BackToTopButton';
import ProductsCatalogClient from '@/components/ProductsCatalogClient';

const pageTitle = 'Усі крафтові товари з чесною ціною за 100 г';
const pageDescription =
  'Порівнюйте реальну ціну за 100 грамів крафтового шоколаду, трюфелів, бенто-тортів та зефірних букетів від перевірених українських майстерень.';

export const metadata: Metadata = {
  title: { absolute: `${pageTitle} | ${SITE_NAME}` },
  description: pageDescription,
  alternates: {
    canonical: `${SITE_URL}/tovary`,
    languages: buildHreflangAlternates('/tovary'),
  },
  ...buildSocialMetadata({
    title: `${pageTitle} | ${SITE_NAME}`,
    description: pageDescription,
    url: `${SITE_URL}/tovary`,
    lang: 'uk',
  }),
};

export default function TovaryPage() {
  const items = getMappedProducts();
  const schema = generateProductsCatalogSchema(items, 'uk');
  return (
    <div className="min-h-screen bg-[#FDF8F1] text-[#1E120D]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SubpageHeader lang="uk" activeNav="products" ukHref="/tovary" ruHref="/ru/tovary" />
      <main id="main-content" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-5">
        <Breadcrumbs
          items={[
            { label: 'Крафтові солодощі України', href: '/' },
            { label: 'Товари з ціною за 100 г' },
          ]}
        />
        <div>
          <h1 className="font-serif text-2xl sm:text-4xl font-semibold tracking-tight">
            {pageTitle}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#574D46] max-w-2xl">
            Сортуйте за реальною вартістю 100 г, фільтруйте без цукру або веган та переходьте напряму до майстерні без комісії.
          </p>
        </div>
        <ProductsCatalogClient products={items} lang="uk" />
      </main>
      <BackToTopButton lang="uk" />
      <SubpageFooter lang="uk" />
    </div>
  );
}
