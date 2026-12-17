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
const defaultTitle = 'CrafoHab — Крафтовый шоколад, торты и зефир Украины';
const defaultDescription = `Каталог ${makersCount} проверенных мастерских шоколада, тортов и зефира Украины. Честная цена за 100 г, натуральный состав и прямой заказ без комиссии.`;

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
    url: `${SITE_URL}/ru`,
    lang: 'ru',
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

export default function RuRootLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="ru">{children}</RootDocument>;
}
