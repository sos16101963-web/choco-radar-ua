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
    absolute: 'Блог CrafoHab — Як обирати крафтовий шоколад, зефір і торти',
  },
  description: 'Експертні гіди CrafoHab: як обрати крафтовий шоколад, бенто-торт і зефірний букет, розрахувати вагу торта та перевірити склад без пальмової олії.',
  alternates: {
    canonical: `${SITE_URL}/blog`,
    languages: buildHreflangAlternates('/blog'),
  },
  openGraph: {
    title: 'Блог CrafoHab — Як обирати крафтовий шоколад, зефір і торти',
    description:
      'Практичні статті про крафтовий шоколад, шоколадні квіти, солодощі без цукру, зефір і авторські торти в Україні.',
    url: `${SITE_URL}/blog`,
    siteName: SITE_NAME,
    locale: 'uk_UA',
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function BlogIndexPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Експертний блог CrafoHab Україна',
    url: `${SITE_URL}/blog`,
    description:
      'Огляди, рейтинги та гіди з вибору крафтового шоколаду, шоколадних квітів, виробів без цукру, солодощів для дітей, зефіру та авторських тортів в Україні.',
    blogPost: BLOG_ARTICLES.map((art) => ({
      '@type': 'BlogPosting',
      headline: art.titleUk,
      description: art.excerptUk,
      datePublished: art.publishedAt,
      url: `${SITE_URL}/blog/${art.slug}`,
      author: {
        '@id': `${SITE_URL}/#organization`,
      },
    })),
  };

  const breadcrumbsSchema = generateBreadcrumbSchema([
    { name: 'Крафтові солодощі України', url: SITE_URL },
    { name: 'Блог про крафтовий шоколад, торти та зефір', url: `${SITE_URL}/blog` },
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
      <SubpageHeader lang="uk" activeNav="blog" ukHref="/blog" ruHref="/ru/blog" />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:py-10 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Крафтові солодощі України', href: '/' },
            { label: 'Блог про крафтовий шоколад, торти та зефір' },
          ]}
        />

        <div className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9A24A]/20 border border-[#B87A28]/40 px-3.5 py-1 text-xs font-bold text-[#8C5A16]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Журнал CrafoHab • Нотатки про крафтові солодощі</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            Блог про крафтовий шоколад, солодощі без цукру, торти та букети
          </h1>
          <p className="text-sm sm:text-base text-[#574D46] leading-relaxed">
            Чесні розбори складу, рейтинги українських виробників, секрети вибору шоколадних квітів Callebaut, безпечних дитячих ласощів на керобі та авторських тортів.
          </p>
        </div>

        {/* Articles Grid with Large 2x Photo Windows */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BLOG_ARTICLES.map((article, idx) => (
            <article
              key={article.slug}
              className="group rounded-3xl border border-[#EAE1D5] bg-[#FFFFFF] overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col"
            >
              <Link href={`/blog/${article.slug}`} className="relative h-72 sm:h-80 overflow-hidden bg-[#FDF3E3] block">
                <OptimizedImage
                  src={article.heroImage}
                  alt={article.titleUk}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  fallbackWidth={600}
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="rounded-full bg-[#1E120D]/90 backdrop-blur-md px-3.5 py-1.5 text-xs font-bold text-white shadow-sm">
                    {article.categoryLabelUk}
                  </span>
                </div>
              </Link>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-xs text-[#715f53] font-medium">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#B87A28]" />
                      {estimateReadTimeMinutes(article, 'uk')} хв читання
                    </span>
                    <span>•</span>
                    <span>{article.authorUk}</span>
                  </div>

                  <Link href={`/blog/${article.slug}`}>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold leading-snug group-hover:text-[#B87A28] transition">
                      {article.titleUk}
                    </h2>
                  </Link>

                  <p className="text-sm text-[#574D46] leading-relaxed">{article.excerptUk}</p>
                </div>

                <div className="pt-3 border-t border-[#EAE1D5] flex items-center justify-between">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#B87A28] hover:underline"
                  >
                    <span>Читати статтю повністю</span>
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
              <span>Розділи каталогу та міста України</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#574D46]">
              Швидкий перехід до майстерень за видом солодощів або вашим містом:
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#B87A28]">
              Всі рубрики виробів:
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
              <span>Крафтові майстерні за містами:</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {CITY_SEO_HUBS.map((city) => (
                <Link
                  key={city.slug}
                  href={`/misto/${city.slug}`}
                  className="rounded-full bg-[#1E120D] hover:bg-[#B87A28] text-white px-4 py-1.5 text-xs font-bold transition"
                >
                  📍 {city.cityNameUk}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
          <BackToTopButton lang="uk" />
      <SubpageFooter lang="uk" maxWidthClass="max-w-7xl" />
    </div>
  );
}
