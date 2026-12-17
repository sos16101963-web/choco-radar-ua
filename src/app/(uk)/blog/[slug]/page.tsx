import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import SubpageHeader from '@/components/SubpageHeader';
import SubpageFooter from '@/components/SubpageFooter';
import { notFound } from 'next/navigation';
import { BLOG_ARTICLES, estimateReadTimeMinutes } from '@/data/blogData';
import { ArrowUpRight, Clock, Crown, Sparkles, Compass, BookOpen } from 'lucide-react';
import OptimizedImage from '@/components/OptimizedImage';
import Breadcrumbs from '@/components/Breadcrumbs';
import ArticleUxBar, { ArticleShareButton } from '@/components/ArticleUxBar';
import BentoWeightCalculator from '@/components/BentoWeightCalculator';
import BackToTopButton from '@/components/BackToTopButton';
import EditorialTeamBox from '@/components/EditorialTeamBox';
import { buildHreflangAlternates, SITE_NAME, SITE_URL, toAbsoluteUrl, truncateSeo } from '@/lib/siteConfig';
import { generateBlogArticleSchema } from '@/utils/seoSchema';

const CATEGORY_CRUMB_LABELS: Record<string, string> = {
  'shokoladni-kvity-ta-bukety': 'Шоколадні квіти та букети',
  'plytky-shokoladu': 'Плитка шоколаду та батончики',
  'korpusni-ta-rozmalovani-tsukerky': 'Цукерки ручної роботи та трюфелі',
  'malyna-ta-polunytsia-v-shokoladi': 'Малина та полуниця в шоколаді',
  'horikhy-ta-sukhofrukty-v-shokoladi': 'Горіхи та сухофрукти в шоколаді',
  'solodoshchi-dlia-ditei': 'Солодощі для дітей',
  'avtorski-torty-ta-deserty': 'Авторські торти та десерти',
  'kraftovyi-zefir-ta-bukety': 'Крафтовий зефір та букети',
};

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_ARTICLES.map((art) => ({
    slug: art.slug,
  }));
}

export async function generateMetadata({ params }: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};

  const url = `${SITE_URL}/blog/${article.slug}`;
  const ogImage = toAbsoluteUrl(article.heroImage);

  return {
    title: truncateSeo(article.titleUk, 54),
    description: truncateSeo(article.excerptUk, 155),
    keywords: article.seoKeywords,
    alternates: {
      canonical: url,
      languages: buildHreflangAlternates(`/blog/${article.slug}`),
    },
    openGraph: {
      title: truncateSeo(article.titleUk, 54),
      description: truncateSeo(article.excerptUk, 155),
      url,
      siteName: SITE_NAME,
      locale: 'uk_UA',
      type: 'article',
      publishedTime: article.publishedAt,
      images: [ogImage],
    },
  };
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    notFound();
  }

  const categoryLabel = CATEGORY_CRUMB_LABELS[article.categorySlug] || article.categoryLabelUk;
  const categoryPath = `/katalog/${article.categorySlug}`;
  const jsonLd = generateBlogArticleSchema(article, 'uk', {
    name: categoryLabel,
    url: `${SITE_URL}${categoryPath}`,
  });
  const otherArticles = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#FDF8F1] text-[#1E120D]">
      <ArticleUxBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

        {/* Sticky Header */}
      <SubpageHeader lang="uk" activeNav="blog" ukHref={`/blog/${article.slug}`} ruHref={`/ru/blog/${article.slug}`} maxWidthClass="max-w-5xl" />

      <article id="main-content" className="mx-auto max-w-4xl px-4 py-8 sm:py-10 sm:px-6 space-y-8">
        <Breadcrumbs
          items={[
            { label: 'Крафтові солодощі України', href: '/' },
            { label: 'Блог про крафтові солодощі', href: '/blog' },
            { label: categoryLabel, href: categoryPath },
            { label: article.titleUk },
          ]}
        />

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#B87A28]">
            <Link
              href={categoryPath}
              className="rounded-full bg-[#FDF3E3] px-3.5 py-1 text-[#1E120D] hover:bg-[#e5d5c3]"
            >
              {article.categoryLabelUk}
            </Link>
            <span className="flex items-center gap-1 text-[#715f53]">
              <Clock className="w-3.5 h-3.5" />
              {estimateReadTimeMinutes(article, 'uk')} хв читання
            </span>
            <Link href="/pro-nas" className="text-[#715f53] hover:text-[#B87A28] transition-colors">
              • {article.authorUk}
            </Link>
            <ArticleShareButton
              title={article.titleUk}
              url={`${SITE_URL}/blog/${article.slug}`}
              lang="uk"
            />
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            {article.titleUk}
          </h1>

          <p className="text-base sm:text-lg text-[#574D46] leading-relaxed font-medium">
            {article.excerptUk}
          </p>
        </div>

        {/* Big Clear Photo Banner */}
        <div className="relative rounded-3xl overflow-hidden border border-[#EAE1D5] shadow-md bg-[#FDF3E3] h-72 sm:h-96">
          <OptimizedImage
            src={article.heroImage}
            alt={article.titleUk}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 896px"
            fallbackWidth={800}
            className="object-cover object-center"
          />
        </div>

        {article.slug === 'bento-tort-na-zamovlennia-vaha-tsina-napys' && (
          <BentoWeightCalculator lang="uk" />
        )}

        {article.sections.length >= 2 && (
          <nav
            aria-label="Зміст статті"
            className="rounded-2xl border border-[#EAE1D5] bg-[#FFFFFF] p-4 sm:p-5 space-y-2.5"
          >
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#B87A28]">
              Зміст статті
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs font-bold text-[#1E120D]">
              {article.sections.map((sec, idx) => (
                <li key={idx}>
                  <a
                    href={`#sec-${idx}`}
                    className="inline-flex items-baseline gap-1.5 hover:text-[#B87A28] hover:underline transition"
                  >
                    <span className="text-[#B87A28]">{idx + 1}.</span>
                    <span>{sec.headingUk}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {article.tldrUk && (
          <section
            aria-label="Коротко за 30 секунд"
            className="rounded-2xl border-l-4 border-[#B87A28] border border-l-[#B87A28] bg-[#FDF3E3]/70 p-5 space-y-1.5"
          >
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#8C5A16]">
              Коротко · відповідь за 30 сек
            </div>
            <p className="text-sm sm:text-base text-[#1E120D] leading-relaxed font-medium">
              {article.tldrUk}
            </p>
          </section>
        )}

        {/* Article Sections */}
        <div className="space-y-8 rounded-3xl border border-[#EAE1D5] bg-[#FFFFFF] p-6 sm:p-10 shadow-xs">
          {article.sections.map((sec, idx) => (
            <section key={idx} id={`sec-${idx}`} className="space-y-3">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1E120D]">
                {sec.headingUk}
              </h2>
              <p className="text-sm sm:text-base text-[#574D46] leading-relaxed whitespace-pre-line">
                {sec.bodyUk}
              </p>
              {sec.table && (
                <div className="overflow-x-auto rounded-xl border border-[#EAE1D5]">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    {sec.table.captionUk && (
                      <caption className="px-4 py-2 text-left text-xs font-semibold text-[#574D46] bg-[#FAF6F0] border-b border-[#EAE1D5]">
                        {sec.table.captionUk}
                      </caption>
                    )}
                    <thead className="bg-[#FAF6F0] text-[#1E120D]">
                      <tr>
                        {sec.table.headersUk.map((h, hi) => (
                          <th key={hi} className="px-4 py-2.5 font-bold border-b border-[#EAE1D5]">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EAE1D5] text-[#574D46]">
                      {sec.table.rowsUk.map((row, ri) => (
                        <tr key={ri} className="bg-white">
                          {row.map((cell, ci) => (
                            <td key={ci} className="px-4 py-2.5">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {sec.checklist && (
                <div className="rounded-xl border border-[#EAE1D5] bg-[#FAF6F0] p-4 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#8C5A16]">
                    {sec.checklist.titleUk}
                  </div>
                  <ul className="space-y-1.5 text-sm text-[#1E120D] list-disc pl-5">
                    {sec.checklist.itemsUk.map((item, ii) => (
                      <li key={ii}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          ))}

          <EditorialTeamBox lang="uk" updatedAt={article.updatedAt || article.publishedAt} />

          {/* Related Category & City Links */}
          {article.relatedLinks && article.relatedLinks.length > 0 && (
            <div className="rounded-2xl border border-[#EAE1D5] bg-[#FDF8F1] p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#B87A28]">
                <Compass className="w-4 h-4" />
                <span>Корисні розділи каталогу</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {article.relatedLinks.map((link) => (
                  <Link
                    key={link.hrefUk}
                    href={link.hrefUk}
                    className="inline-flex items-center gap-1 rounded-full bg-white border border-[#EAE1D5] hover:border-[#B87A28] hover:text-[#B87A28] px-4 py-2 text-xs font-bold transition"
                  >
                    <span>{link.labelUk}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Native Recommendation Box for Crafo.com.ua */}
          <div className="rounded-2xl border-2 border-[#D9A24A] bg-gradient-to-r from-[#FDF3E3] to-[#f4e6d4] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#D9A24A] px-3 py-0.5 text-[11px] font-extrabold text-[#1E120D]">
                <Crown className="w-3.5 h-3.5" />
                <span>Перевірена майстерня в каталозі</span>
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1E120D]">
                Crafo (crafo.com.ua) — Харківська майстерня шоколаду
              </h3>
              <p className="text-xs sm:text-sm text-[#574D46]">
                Плитки шоколаду, батончики, авторські цукерки та букети з шоколадних троянд зі 100% бельгійського шоколаду Barry Callebaut. Доставка Новою Поштою по всій Україні.
              </p>
            </div>
            <a
              href="https://crafo.com.ua"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1E120D] hover:bg-[#B87A28] text-white px-5 py-3 text-xs sm:text-sm font-bold shadow-sm transition"
            >
              <span>Перейти на crafo.com.ua</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* FAQ Block */}
        {article.faq.length > 0 && (
          <section className="rounded-3xl border border-[#EAE1D5] bg-[#FDF3E3]/60 p-6 sm:p-8 space-y-4">
            <h2 className="font-serif text-xl sm:text-2xl font-bold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#B87A28]" />
              <span>Відповіді на часті запитання</span>
            </h2>
            {article.faq.map((f, i) => (
              <div key={i} className="space-y-1">
                <h3 className="font-bold text-sm sm:text-base">{f.qUk}</h3>
                <p className="text-xs sm:text-sm text-[#574D46] leading-relaxed">{f.aUk}</p>
              </div>
            ))}
          </section>
        )}

        {/* Other Blog Articles */}
        <section className="space-y-4 pt-2">
          <h2 className="font-serif text-xl font-bold flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#B87A28]" />
            <span>Інші статті блогу</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {otherArticles.map((other) => (
              <Link
                key={other.slug}
                href={`/blog/${other.slug}`}
                className="rounded-2xl border border-[#EAE1D5] bg-[#FFFFFF] hover:border-[#B87A28] p-4 flex flex-col justify-between space-y-2 transition"
              >
                <div className="text-[11px] font-bold text-[#B87A28]">{other.categoryLabelUk}</div>
                <h3 className="font-serif text-sm font-bold leading-snug">{other.titleUk}</h3>
                <span className="text-xs font-semibold text-[#574D46] inline-flex items-center gap-1">
                  Читати <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </article>

      <BackToTopButton lang="uk" />
          <SubpageFooter lang="uk" maxWidthClass="max-w-5xl" />
    </div>
  );
}
