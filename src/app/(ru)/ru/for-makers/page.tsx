import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import SubpageHeader from '@/components/SubpageHeader';
import SubpageFooter from '@/components/SubpageFooter';
import Breadcrumbs from '@/components/Breadcrumbs';
import BackToTopButton from '@/components/BackToTopButton';
import ForMakersAuditForm from '@/app/(uk)/for-makers/ForMakersAuditForm';
import { generateBreadcrumbSchema } from '@/utils/seoSchema';
import { buildHreflangAlternates, SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/siteConfig';

const pageTitle = 'Для мастеров и кондитерских — 0% комиссии | CrafoHab';
const pageDescription =
  'Добавьте вашу мастерскую шоколада, тортов или зефира в каталог CrafoHab. Прямые покупатели из поиска и индивидуальные заявки без комиссии с продаж (0%).';

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: `${SITE_URL}/ru/for-makers`,
    languages: buildHreflangAlternates('/for-makers'),
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${SITE_URL}/ru/for-makers`,
    siteName: SITE_NAME,
    locale: 'ru_UA',
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RuForMakersPage() {
  const breadcrumbsSchema = generateBreadcrumbSchema([
    { name: 'Крафтовые сладости Украины', url: `${SITE_URL}/ru` },
    { name: 'Для мастеров и кондитерских', url: `${SITE_URL}/ru/for-makers` },
  ]);
  return (
    <div className="min-h-screen bg-[#FDF8F1] text-[#1E120D]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <SubpageHeader
        lang="ru"
        activeNav="for-makers"
        ukHref="/for-makers"
        ruHref="/ru/for-makers"
        maxWidthClass="max-w-6xl"
      />

      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Крафтовые сладости Украины', href: '/ru' },
            { label: 'Мастерам шоколада, тортов и зефира' },
          ]}
        />
      </div>

      {/* Hero Section */}
      <section className="mx-auto max-w-5xl px-4 pt-6 pb-16 text-center space-y-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF3E3] border border-[#B87A28]/30 px-3.5 py-1 text-xs font-semibold text-[#8C5A16]">
          <Sparkles className="w-3.5 h-3.5 text-[#B87A28]" />
          <span>Для украинских кондитерских и шоколатье</span>
        </span>

        <h1 className="font-serif text-3xl sm:text-5xl font-semibold leading-[1.12] tracking-[-0.02em] text-[#1E120D]">
          Получайте прямых платёжеспособных покупателей{' '}
          <br className="hidden sm:inline" />
          <em className="italic font-semibold text-[#B87A28]">
            с 0% комиссии за заказы
          </em>
        </h1>

        <p className="text-sm sm:text-base text-[#574D46] max-w-2xl mx-auto leading-relaxed">
          CrafoHab — каталог украинских мастерских крафтовых сладостей. Мы не скрываем контакты
          и не берём процент с ваших продаж, как маркетплейсы (18–30%). Клиент покупает напрямую
          на вашем сайте, в Instagram или мессенджере по вашему прайсу.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#apply-form"
            className="rounded-full bg-[#B87A28] hover:bg-[#9A631D] text-white font-semibold px-7 py-3.5 text-sm shadow-crisp transition-colors flex items-center gap-2"
          >
            <span>Подать заявку на верификацию</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <Link
            href="/partner/stats"
            className="rounded-full border border-[#EAE1D5] bg-white hover:border-[#1E120D] text-[#1E120D] font-semibold px-6 py-3.5 text-sm transition-colors"
          >
            Кабинет аналитики переходов
          </Link>
        </div>
      </section>

      {/* 3 Pillars */}
      <section className="bg-white border-y border-[#EAE1D5] py-14 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B87A28]">
              Почему крафтовики выбирают CrafoHab
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
              3 ключевых преимущества для вашего кондитерского бизнеса
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#FDF8F1] border border-[#EAE1D5] space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#FDF3E3] border border-[#B87A28]/25 text-[#8C5A16] flex items-center justify-center text-lg font-bold">
                0%
              </div>
              <h3 className="font-serif text-lg font-semibold">Никакой комиссии с чека</h3>
              <p className="text-xs sm:text-sm text-[#574D46] leading-relaxed">
                Покупатель нажимает «На сайт» или «Telegram» и сразу попадает к вам. Оплата поступает
                напрямую на ваш счёт без задержек и процентных удержаний.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FDF8F1] border border-[#EAE1D5] space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#FDF3E3] border border-[#B87A28]/25 text-[#8C5A16] flex items-center justify-center text-lg font-bold">
                3–5
              </div>
              <h3 className="font-serif text-lg font-semibold">Заявки на индивидуальные заказы</h3>
              <p className="text-xs sm:text-sm text-[#574D46] leading-relaxed">
                Покупатели оставляют заявки на праздничные торты, зефирные букеты и корпоративные
                боксы — вы получаете готовый запрос с городом, датой и бюджетом.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FDF8F1] border border-[#EAE1D5] space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#FDF3E3] border border-[#B87A28]/25 text-[#8C5A16] flex items-center justify-center text-lg font-bold">
                SEO
              </div>
              <h3 className="font-serif text-lg font-semibold">Трафик из Google по городам</h3>
              <p className="text-xs sm:text-sm text-[#574D46] leading-relaxed">
                Ваша карточка автоматически попадает в локальные подборки по городу и нише
                (бенто-торты, дубайский шоколад, зефирные букеты) на двух языках.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#1E120D]">
            {[
              'Бесплатное базовое размещение после проверки состава',
              'Прямые ссылки на сайт, Instagram, Viber и Telegram',
              'Честное отображение цены за 100 г и преимуществ натурального сырья',
              'Возможность обновить цены, фото и описание в любой момент',
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-xl border border-[#EAE1D5] bg-[#FDF8F1] px-4 py-3 font-medium"
              >
                <CheckCircle2 className="w-4 h-4 text-[#B87A28] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section id="apply-form" className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="rounded-3xl border border-[#EAE1D5] bg-white p-6 sm:p-8 shadow-crisp space-y-4">
          <div className="text-center space-y-1">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
              Добавить или обновить мастерскую
            </h2>
            <p className="text-sm text-[#574D46]">
              Заполните короткую форму — редакция свяжется с вами в течение 1 рабочего дня.
            </p>
          </div>
          <ForMakersAuditForm />
        </div>
      </section>

      <BackToTopButton lang="ru" />
      <SubpageFooter lang="ru" maxWidthClass="max-w-6xl" />
    </div>
  );
}
