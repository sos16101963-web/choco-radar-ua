import React from 'react';
import { Inter, Playfair_Display } from 'next/font/google';
import { generateGlobalEntityGraph } from '@/utils/seoSchema';
import GoogleAnalytics from '@/components/GoogleAnalytics';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin', 'cyrillic'],
  style: ['normal', 'italic'],
  weight: ['500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

export default function RootDocument({
  lang,
  children,
}: {
  lang: 'uk' | 'ru';
  children: React.ReactNode;
}) {
  const globalGraph = generateGlobalEntityGraph(lang);
  const skipLabel =
    lang === 'ru' ? 'Перейти к основному содержимому' : 'Перейти до основного змісту';

  return (
    <html lang={lang} className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalGraph) }}
        />
      </head>
      <body className="min-h-screen bg-[#FDF8F1] text-[#1E120D] antialiased selection:bg-[#B87A28]/20 selection:text-[#1E120D] font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-[#1E120D] focus:px-4 focus:py-2 focus:text-xs focus:font-extrabold focus:text-white focus:shadow-xl"
        >
          {skipLabel}
        </a>
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
