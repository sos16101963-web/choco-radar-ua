import React from 'react';
import { Metadata } from 'next';
import AboutPageView from '@/components/AboutPageView';
import { buildHreflangAlternates, buildSocialMetadata, SITE_NAME, SITE_URL } from '@/lib/siteConfig';

const title = `Про нас та методологія перевірки | ${SITE_NAME}`;
const description =
  'Як команда редакції CrafoHab відбирає 164 українські майстерні шоколаду, тортів і зефіру, перевіряє склад без глазурі та рахує ціну за 100 г.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: `${SITE_URL}/pro-nas`,
    languages: buildHreflangAlternates('/pro-nas'),
  },
  ...buildSocialMetadata({
    title,
    description,
    url: `${SITE_URL}/pro-nas`,
    lang: 'uk',
  }),
};

export default function ProNasPage() {
  return <AboutPageView lang="uk" />;
}
