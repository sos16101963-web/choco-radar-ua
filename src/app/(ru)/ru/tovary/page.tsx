import React from 'react';
import { Metadata } from 'next';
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
import { getMappedProducts } from '@/lib/catalogData';

const pageTitle = 'Все крафтовые товары с честной ценой за 100 г';
const pageDescription =
  'Сравнивайте реальную цену за 100 граммов крафтового шоколада, трюфелей, бенто-тортов и зефирных букетов от проверенных украинских мастерских.';

export const metadata: Metadata = {
  title: { absolute: `${pageTitle} | ${SITE_NAME}` },
  description: pageDescription,
  alternates: {
    canonical: `${SITE_URL}/ru/tovary`,
    languages: buildHreflangAlternates('/tovary'),
  },
  ...buildSocialMetadata({
    title: `${pageTitle} | ${SITE_NAME}`,
    description: pageDescription,
    url: `${SITE_URL}/ru/tovary`,
    lang: 'ru',
  }),
};

export default function RuTovaryPage() {
  const items = getMappedProducts();
  const schema = generateProductsCatalogSchema(items, 'ru');
  return (
    <div className="min-h-screen bg-[#FDF8F1] text-[#1E120D]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SubpageHeader lang="ru" activeNav="products" ukHref="/tovary" ruHref="/ru/tovary" />
      <main id="main-content" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-5">
        <Breadcrumbs
          items={[
            { label: 'Крафтовые сладости Украины', href: '/ru' },
            { label: 'Товары с ценой за 100 г' },
          ]}
        />
        <div>
          <h1 className="font-serif text-2xl sm:text-4xl font-semibold tracking-tight">
            {pageTitle}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#574D46] max-w-2xl">
            Сортируйте по реальной стоимости 100 г, фильтруйте без сахара или веган и переходите напрямую к мастерской без комиссии.
          </p>
        </div>
        <ProductsCatalogClient products={items} lang="ru" />
      </main>
      <BackToTopButton lang="ru" />
      <SubpageFooter lang="ru" />
    </div>
  );
}
