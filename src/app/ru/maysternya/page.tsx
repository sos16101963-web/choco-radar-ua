import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { MAKERS } from '@/data/chocolateData';
import { CITY_SEO_HUBS } from '@/data/blogData';
import { MAKERS_RU } from '@/data/makersRu';
import { localizeText } from '@/lib/homePreviewData';
import { buildHreflangAlternates, SITE_EMAIL, SITE_NAME, SITE_URL } from '@/lib/siteConfig';
import { generateBreadcrumbSchema } from '@/utils/seoSchema';
import Breadcrumbs from '@/components/Breadcrumbs';
import MakersDirectoryFilter, {
  DirectoryMaker,
  DirectorySegmentGroup,
} from '@/components/MakersDirectoryFilter';
import BackToTopButton from '@/components/BackToTopButton';

const pageTitle = `Все ${MAKERS.length} крафтовых мастерских Украины`;
const pageDescription = `Полный справочник проверенных крафтовых производителей шоколада, конфет ручной работы, шоколадных цветов, авторских тортов и зефира в Украине (${MAKERS.length} мастерских). Прямые контакты, рейтинги и сайты без комиссии.`;
const pageUrl = `${SITE_URL}/ru/maysternya`;

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pageUrl,
    languages: buildHreflangAlternates('/maysternya'),
  },
  openGraph: {
    title: `${pageTitle} | ${SITE_NAME}`,
    description: pageDescription,
    url: pageUrl,
    siteName: SITE_NAME,
    locale: 'ru_UA',
    type: 'website',
  },
};

const SEGMENT_GROUPS_RU: DirectorySegmentGroup[] = [
  { id: 'chocolatier-bonbons', title: 'Шоколатье, корпусные конфеты и авторские плитки', emoji: '🍬' },
  { id: 'bean-to-bar', title: 'Ремесленный шоколад Bean-to-Bar', emoji: '🍫' },
  { id: 'flowers-berries-nuts', title: 'Шоколадные цветы, ягоды и орехи в шоколаде', emoji: '🌹' },
  { id: 'healthy-vegan', title: 'Изделия без сахара, веган и для детей', emoji: '🌿' },
  { id: 'craft-zefir-pastila', title: 'Крафтовый зефир, зефирные букеты и пастила', emoji: '🌸' },
  { id: 'custom-cakes-pastry', title: 'Авторские торты, бенто и кондитерские ателье', emoji: '🎂' },
];

const DIRECTORY_MAKERS_RU: DirectoryMaker[] = MAKERS.map((m) => {
  const ru = MAKERS_RU[m.id];
  return {
    id: m.id,
    slug: m.slug,
    name: ru?.name || localizeText(m.name, 'ru'),
    city: ru?.city || localizeText(m.city, 'ru'),
    regionCity: localizeText(m.regionCity, 'ru'),
    segment: m.segment,
    specialty: ru?.specialty || localizeText(m.specialty, 'ru'),
    rating: m.rating,
    isVerified: m.isVerified,
    imageUrl: m.imageUrl,
  };
});

export default function RuMakersDirectoryPage() {
  const breadcrumbsSchema = generateBreadcrumbSchema([
    { name: 'Крафтовые сладости Украины', url: `${SITE_URL}/ru` },
    { name: 'Каталог крафтовых мастерских Украины', url: pageUrl },
  ]);

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: pageTitle,
        description: pageDescription,
        inLanguage: 'ru-UA',
      },
      {
        '@type': 'ItemList',
        name: `Каталог крафтовых мастерских Украины (${MAKERS.length})`,
        numberOfItems: Math.min(MAKERS.length, 30),
        itemListElement: DIRECTORY_MAKERS_RU.slice(0, 30).map((m, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${SITE_URL}/ru/maysternya/${m.slug}`,
          name: m.name,
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#fbf6ee] text-[#302016] overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#e1d5c8] bg-[#fbf6ee]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/ru" className="flex items-center gap-2.5 shrink-0">
            <span className="grid w-9 h-9 place-items-center rounded-xl bg-gradient-to-br from-[#7a4a2b] to-[#3a2113] text-white shadow-md text-base">
              🍫
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-serif text-base sm:text-lg font-bold tracking-tight">
                Crafo<span className="text-[#b06a1e]">Hab</span>
              </span>
              <span className="text-[10px] font-medium text-[#4a382e]">crafohab.com.ua</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-2 text-xs font-bold">
            <Link href="/ru/shokolad" className="rounded-full px-3 py-1.5 hover:bg-[#f1e6da] transition">
              🍫 Шоколад
            </Link>
            <Link href="/ru/torty" className="rounded-full px-3 py-1.5 hover:bg-[#f1e6da] transition">
              🎂 Торты
            </Link>
            <Link href="/ru/zefir" className="rounded-full px-3 py-1.5 hover:bg-[#f1e6da] transition">
              🌸 Зефир
            </Link>
            <Link href="/ru/blog" className="rounded-full px-3 py-1.5 hover:bg-[#f1e6da] transition">
              📖 Блог
            </Link>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex items-center rounded-full p-0.5 border border-[#d4c3b3] bg-[#f1e6da] text-[11px] font-extrabold">
              <Link
                href="/maysternya"
                className="rounded-full px-2 py-1 text-[#4a382e] hover:text-[#1a100c] transition"
              >
                УКР
              </Link>
              <span className="rounded-full px-2 py-1 bg-[#462b1f] text-[#faf4eb]">РУС</span>
            </div>
            <Link
              href="/ru"
              className="rounded-full bg-[#462b1f] hover:bg-[#b06a1e] text-white px-4 py-2 text-xs font-bold transition shrink-0"
            >
              ← На главную
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Крафтовые сладости Украины', href: '/ru' },
            { label: 'Каталог крафтовых мастерских Украины' },
          ]}
        />

        {/* Hero Header */}
        <div className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e39851]/20 border border-[#b06a1e]/40 px-3.5 py-1 text-xs font-extrabold text-[#8c4f12]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Каталог CrafoHab • {MAKERS.length} мастерских</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
            Каталог крафтовых мастерских Украины — {MAKERS.length} проверенных производителей
          </h1>
          <p className="text-sm sm:text-base text-[#5a4638] leading-relaxed">
            Персональные профили украинских шоколатье, кондитерских студий и мастерских зефирной флористики. Выбирайте производителя по специализации и городу и переходите на прямой заказ без комиссии.
          </p>
        </div>

        {/* Section & City Hubs Internal Linking Bar */}
        <section className="rounded-2xl border border-[#e1d5c8] bg-[#fefbf7] p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="text-[#8c4f12] mr-1">Разделы:</span>
            <Link
              href="/ru/shokolad"
              className="rounded-full bg-[#462b1f] hover:bg-[#b06a1e] text-white px-3.5 py-1.5 transition"
            >
              🍫 Крафтовый шоколад и конфеты
            </Link>
            <Link
              href="/ru/torty"
              className="rounded-full bg-[#8e2f4a] hover:bg-[#b06a1e] text-white px-3.5 py-1.5 transition"
            >
              🎂 Авторские и бенто-торты
            </Link>
            <Link
              href="/ru/zefir"
              className="rounded-full bg-[#b06a1e] hover:bg-[#462b1f] text-white px-3.5 py-1.5 transition"
            >
              🌸 Зефирные букеты и пастила
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
            <span className="text-[#7a6858] mr-1">Города Украины:</span>
            {CITY_SEO_HUBS.map((hub) => (
              <Link
                key={hub.slug}
                href={`/ru/misto/${hub.slug}`}
                className="rounded-full border border-[#d4c3b3] bg-white hover:border-[#b06a1e] hover:text-[#b06a1e] px-2.5 py-1 text-[#462b1f] transition"
              >
                {hub.cityNameRu}
              </Link>
            ))}
          </div>
        </section>

        {/* Grouped Directory with Instant Client Search & Filter */}
        <MakersDirectoryFilter
          makers={DIRECTORY_MAKERS_RU}
          segmentGroups={SEGMENT_GROUPS_RU}
          lang="ru"
        />
      </main>

      <BackToTopButton lang="ru" />

      {/* Footer with Legal Disclaimer */}
      <footer className="mt-12 border-t border-[#e1d5c8] bg-[#f1e6da] py-8 px-4 text-center text-xs text-[#4a382e] space-y-4">
        <div className="font-bold text-[#302016]">
          CrafoHab Украина (crafohab.com.ua) — Все {MAKERS.length} проверенных мастерских
        </div>
        <p className="max-w-3xl mx-auto text-[11px] leading-relaxed text-[#7a6858]">
          Информация взята из открытых публичных источников для ознакомления покупателей. Если вы являетесь владельцем мастерской и хотите обновить данные или удалить профиль — свяжитесь с нами:{' '}
          <a href={`mailto:${SITE_EMAIL}`} className="font-bold underline hover:text-[#b06a1e]">
            {SITE_EMAIL}
          </a>
          {' • '}
          <Link href="/privacy" className="underline hover:text-[#b06a1e]">
            Политика конфиденциальности и контакты
          </Link>
        </p>
      </footer>
    </div>
  );
}
