import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { Mail, ShieldCheck, ArrowUpRight, Sparkles, Database, FileText } from 'lucide-react';
import SubpageHeader from '@/components/SubpageHeader';
import SubpageFooter from '@/components/SubpageFooter';
import Breadcrumbs from '@/components/Breadcrumbs';
import BackToTopButton from '@/components/BackToTopButton';
import { buildHreflangAlternates, SITE_EMAIL, SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/siteConfig';

const pageTitle = 'Политика конфиденциальности и контакты редакции';
const pageDescription = `Политика конфиденциальности платформы CrafoHab: как мы обрабатываем заявки, храним избранное в браузере и работаем с обращениями владельцев мастерских на ${SITE_EMAIL}.`;
const pageUrl = `${SITE_URL}/ru/privacy`;

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pageUrl,
    languages: buildHreflangAlternates('/privacy'),
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: `${pageTitle} | ${SITE_NAME}`,
    description: pageDescription,
    url: pageUrl,
    siteName: SITE_NAME,
    locale: 'ru_UA',
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RuPrivacyPage() {
  return (
    <div className="min-h-screen bg-[#FDF8F1] text-[#1E120D]">
      <SubpageHeader
        lang="ru"
        activeNav="none"
        ukHref="/privacy"
        ruHref="/ru/privacy"
        maxWidthClass="max-w-5xl"
      />

      <main id="main-content" className="mx-auto max-w-4xl px-4 py-8 sm:py-10 sm:px-6 space-y-8">
        <Breadcrumbs
          items={[
            { label: 'Крафтовые сладости Украины', href: '/ru' },
            { label: pageTitle },
          ]}
        />

        <div className="space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF3E3] border border-[#B87A28]/30 px-3.5 py-1 text-xs font-semibold text-[#8C5A16]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#B87A28]" />
            <span>Прозрачные правила CrafoHab</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
            {pageTitle}
          </h1>
          <p className="text-sm sm:text-base text-[#574D46] leading-relaxed">
            Кратко и без сложных формулировок: как CrafoHab работает с вашими заявками, локальными сохранениями в браузере и обращениями владельцев мастерских.
          </p>
        </div>

        <div className="space-y-6 rounded-3xl border border-[#EAE1D5] bg-white p-6 sm:p-8 shadow-crisp">
          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#B87A28] shrink-0" />
              <span>1. О каталоге CrafoHab</span>
            </h2>
            <p className="text-sm text-[#574D46] leading-relaxed">
              CrafoHab (<strong>crafohab.com.ua</strong>) — независимый украинский каталог мастерских крафтового шоколада, авторских тортов и зефира. Мы не являемся интернет-магазином или посредником в оплатах: пользователи переходят напрямую на сайты, в Viber или Telegram выбранных производителей без наценок и комиссий платформы (0%).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#B87A28] shrink-0" />
              <span>2. Какие данные мы получаем</span>
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#574D46] leading-relaxed">
              <li>
                <strong>Данные из заявок на сайте:</strong> когда вы заполняете форму индивидуального заказа, добавления мастерской или заявку на аудит, мы получаем только те поля, которые вы добровольно указали (город, описание, название мастерской, ссылку и контакт для обратной связи).
              </li>
              <li>
                <strong>Локальные сохранения в браузере (localStorage):</strong> избранные мастерские, недавно просмотренные профили и выбранная тема хранятся исключительно в вашем браузере и не передаются на наши серверы.
              </li>
              <li>
                <strong>Агрегированные клики переходов:</strong> переходы на внешние сайты и контакты мастерских учитываются как обезличенная статистика без сбора ваших персональных данных.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#B87A28] shrink-0" />
              <span>3. Цель обработки и защита контактов</span>
            </h2>
            <p className="text-sm text-[#574D46] leading-relaxed">
              Контактные данные из заявок используются исключительно для передачи вашего запроса мастерам по выбранному городу или для связи редакции с владельцем мастерской. Мы не продаём и не передаём контакты сторонним рекламным базам.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold flex items-center gap-2">
              <Database className="w-5 h-5 text-[#B87A28] shrink-0" />
              <span>4. Открытые источники и обновление профилей</span>
            </h2>
            <p className="text-sm text-[#574D46] leading-relaxed">
              Информация о мастерских в каталоге взята из открытых публичных источников. Если вы владелец мастерской и хотите обновить описание, контакты, фотографии или удалить профиль — напишите нам на почту редакции, мы обработаем запрос в течение 1–2 рабочих дней.
            </p>
          </section>

          <section className="rounded-2xl border border-[#B87A28]/30 bg-[#FDF3E3] p-5 space-y-3">
            <h2 className="font-serif text-lg font-semibold flex items-center gap-2 text-[#1E120D]">
              <Mail className="w-5 h-5 text-[#B87A28] shrink-0" />
              <span>5. Контакты редакции CrafoHab</span>
            </h2>
            <p className="text-sm text-[#574D46]">
              По любым вопросам, связанным с персональными данными, сотрудничеством или редактированием карточек мастерских, пишите на:
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${SITE_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#1E120D] hover:bg-[#B87A28] text-white px-5 py-2.5 text-xs font-semibold transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{SITE_EMAIL}</span>
              </a>
              <Link
                href="/ru/for-makers"
                className="inline-flex items-center gap-1 rounded-full border border-[#EAE1D5] bg-white hover:border-[#1E120D] px-4 py-2.5 text-xs font-semibold text-[#1E120D] transition-colors"
              >
                <span>Условия для мастеров</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#B87A28]" />
              </Link>
              <Link
                href="/ru/maysternya"
                className="inline-flex items-center gap-1 rounded-full border border-[#EAE1D5] bg-white hover:border-[#1E120D] px-4 py-2.5 text-xs font-semibold text-[#1E120D] transition-colors"
              >
                <span>Каталог мастерских</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#B87A28]" />
              </Link>
            </div>
          </section>
        </div>
      </main>

      <BackToTopButton lang="ru" />
      <SubpageFooter lang="ru" maxWidthClass="max-w-5xl" />
    </div>
  );
}
