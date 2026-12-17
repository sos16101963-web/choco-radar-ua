import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import SubpageHeader from '@/components/SubpageHeader';
import SubpageFooter from '@/components/SubpageFooter';
import BackToTopButton from '@/components/BackToTopButton';
import { BLOG_ARTICLES, CITY_SEO_HUBS, estimateReadTimeMinutes } from '@/data/blogData';
import { CATEGORIES, MAKERS } from '@/data/chocolateData';
import { ArrowUpRight, BookOpen, Clock, Sparkles, MapPin } from 'lucide-react';
import OptimizedImage from '@/components/OptimizedImage';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buildHreflangAlternates, SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/siteConfig';
import { generateBreadcrumbSchema } from '@/utils/seoSchema';

export const metadata: Metadata = {
  title: {
    absolute: 'Блог CrafoHab — Как выбирать крафтовый шоколад, зефир и торты',
  },
  description: 'Экспертные гиды CrafoHab: как выбрать крафтовый шоколад, бенто-торт и зефирный букет, рассчитать вес торта и проверить состав без пальмового масла.',
  alternates: {
    canonical: `${SITE_URL}/ru/blog`,
    languages: buildHreflangAlternates('/blog'),
  },
  openGraph: {
    title: 'Блог CrafoHab — Как выбирать крафтовый шоколад, зефир и торты',
    description:
      'Практические статьи о крафтовом шоколаде, шоколадных цветах, сладостях без сахара, зефире и тортах на заказ в Украине.',
    url: `${SITE_URL}/ru/blog`,
    siteName: SITE_NAME,
    locale: 'ru_UA',
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RuBlogIndexPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Экспертный блог CrafoHab Украина',
    url: `${SITE_URL}/ru/blog`,
    inLanguage: 'ru-UA',
    description:
      'Обзоры, рейтинги и гиды по выбору крафтового шоколада, шоколадных цветов, изделий без сахара, сладостей для детей, зефира и авторских тортов в Украине.',
    blogPost: BLOG_ARTICLES.map((art) => ({
      '@type': 'BlogPosting',
      headline: art.titleRu,
      description: art.excerptRu,
      datePublished: art.publishedAt,
      url: `${SITE_URL}/ru/blog/${art.slug}`,
      author: {
        '@id': `${SITE_URL}/#organization`,
      },
    })),
  };

  const breadcrumbsSchema = generateBreadcrumbSchema([
    { name: 'Крафтовые сладости Украины', url: `${SITE_URL}/ru` },
    { name: 'Блог о крафтовом шоколаде, тортах и зефире', url: `${SITE_URL}/ru/blog` },
  ]);

  return (
    <div className="min-h-screen bg-[#FDF8F1] text-[#1E120D]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />

      {/* Header */}
      <SubpageHeader lang="ru" activeNav="blog" ukHref="/blog" ruHref="/ru/blog" />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:py-10 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Крафтовые сладости Украины', href: '/ru' },
            { label: 'Блог о крафтовом шоколаде, тортах и зефире' },
          ]}
        />

        <div className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9A24A]/20 border border-[#B87A28]/40 px-3.5 py-1 text-xs font-bold text-[#8C5A16]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Журнал CrafoHab • Заметки о крафтовых сладостях</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            Блог о крафтовом шоколаде, сладостях без сахара, тортах и букетах
          </h1>
          <p className="text-sm sm:text-base text-[#574D46] leading-relaxed">
            Честные разборы состава, рейтинги украинских производителей, секреты выбора шоколадных цветов Callebaut, безопасных детских лакомств на кэробе и авторских тортов.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BLOG_ARTICLES.map((article, idx) => (
            <article
              key={article.slug}
              className="group rounded-3xl border border-[#EAE1D5] bg-[#FFFFFF] overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col"
            >
              <Link href={`/ru/blog/${article.slug}`} className="relative h-72 sm:h-80 overflow-hidden bg-[#FDF3E3] block">
                <OptimizedImage
                  src={article.heroImage}
                  alt={article.titleRu}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  fallbackWidth={600}
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="rounded-full bg-[#1E120D]/90 backdrop-blur-md px-3.5 py-1.5 text-xs font-bold text-white shadow-sm">
                    {article.categoryLabelRu}
                  </span>
                </div>
              </Link>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-xs text-[#715f53] font-medium">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#B87A28]" />
                      {estimateReadTimeMinutes(article, 'ru')} мин чтения
                    </span>
                    <span>•</span>
                    <span>{article.authorRu}</span>
                  </div>

                  <Link href={`/ru/blog/${article.slug}`}>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold leading-snug group-hover:text-[#B87A28] transition">
                      {article.titleRu}
                    </h2>
                  </Link>

                  <p className="text-sm text-[#574D46] leading-relaxed">{article.excerptRu}</p>
                </div>

                <div className="pt-3 border-t border-[#EAE1D5] flex items-center justify-between">
                  <Link
                    href={`/ru/blog/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#B87A28] hover:underline"
                  >
                    <span>Читать статью полностью</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={`/katalog/${article.categorySlug}`}
                    className="text-xs font-semibold text-[#715f53] hover:text-[#1E120D]"
                  >
                    Перейти в рубрику →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* SEO Navigation Hub: Categories & Cities */}
        <section className="rounded-3xl border border-[#EAE1D5] bg-[#FDF3E3]/60 p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#B87A28]" />
              <span>Разделы каталога и города Украины</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#574D46]">
              Быстрый переход к мастерским по виду сладостей или вашему городу:
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#B87A28]">
              Все рубрики изделий:
            </h3>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.filter((c) => c.slug !== 'all').map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/katalog/${cat.slug}`}
                  className="rounded-full bg-[#FFFFFF] border border-[#EAE1D5] hover:border-[#B87A28] px-3.5 py-1.5 text-xs font-bold transition"
                >
                  {cat.emoji} {cat.shortTitle}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#B87A28] flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>Крафтовые мастерские по городам:</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {CITY_SEO_HUBS.map((city) => (
                <Link
                  key={city.slug}
                  href={`/ru/misto/${city.slug}`}
                  className="rounded-full bg-[#1E120D] hover:bg-[#B87A28] text-white px-4 py-1.5 text-xs font-bold transition"
                >
                  📍 {city.cityNameRu}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
          <BackToTopButton lang="ru" />
      <SubpageFooter lang="ru" maxWidthClass="max-w-7xl" />
    </div>
  );
}
