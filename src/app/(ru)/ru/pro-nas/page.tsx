import React from 'react';
import { Metadata } from 'next';
import AboutPageView from '@/components/AboutPageView';
import { buildHreflangAlternates, buildSocialMetadata, SITE_NAME, SITE_URL } from '@/lib/siteConfig';

const title = `О нас и методология проверки | ${SITE_NAME}`;
const description =
  'Как команда редакции CrafoHab отбирает 164 украинские мастерские шоколада, тортов и зефира, проверяет состав без глазури и считает цену за 100 г.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: `${SITE_URL}/ru/pro-nas`,
    languages: buildHreflangAlternates('/pro-nas'),
  },
  ...buildSocialMetadata({
    title,
    description,
    url: `${SITE_URL}/ru/pro-nas`,
    lang: 'ru',
  }),
};

export default function RuProNasPage() {
  return <AboutPageView lang="ru" />;
}
