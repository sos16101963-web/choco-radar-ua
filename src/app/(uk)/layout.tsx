import type { Metadata, Viewport } from 'next';
import '../globals.css';
import RootDocument from '@/components/RootDocument';
import { MAKERS } from '@/data/chocolateData';
import { buildSocialMetadata, SITE_URL } from '@/lib/siteConfig';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#1E120D',
};

const makersCount = MAKERS.length;
const defaultTitle = 'CrafoHab — Крафтовий шоколад, торти та зефір України';
const defaultDescription = `Каталог ${makersCount} перевірених майстерень шоколаду, тортів та зефіру України. Чесна ціна за 100 г, натуральний склад і пряме замовлення без комісії.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: '%s | CrafoHab',
  },
  description: defaultDescription,
  ...buildSocialMetadata({
    title: defaultTitle,
    description: defaultDescription,
    url: SITE_URL,
    lang: 'uk',
  }),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'D87rZ83Y1kyLHz-wMdQARcc6rmKsv48KOeCSue6BEZE',
  },
};

export default function UkRootLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="uk">{children}</RootDocument>;
}
