import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Scale, MessageCircle, Award, Mail, ArrowRight } from 'lucide-react';
import { MAKERS, PRODUCTS } from '@/data/chocolateData';
import { SITE_EMAIL, SITE_LAST_UPDATED, SITE_URL } from '@/lib/siteConfig';
import { generateBreadcrumbSchema } from '@/utils/seoSchema';
import SubpageHeader from '@/components/SubpageHeader';
import SubpageFooter from '@/components/SubpageFooter';
import Breadcrumbs from '@/components/Breadcrumbs';
import BackToTopButton from '@/components/BackToTopButton';

export default function AboutPageView({ lang }: { lang: 'uk' | 'ru' }) {
  const isRu = lang === 'ru';
  const prefix = isRu ? '/ru' : '';
  const pageUrl = `${SITE_URL}${prefix}/pro-nas`;

  const chocCount = MAKERS.filter(
    (m) => m.mainCategory !== 'avtorski-torty-ta-deserty' && m.mainCategory !== 'kraftovyi-zefir-ta-bukety'
  ).length;
  const cakeCount = MAKERS.filter((m) => m.mainCategory === 'avtorski-torty-ta-deserty').length;
  const zefirCount = MAKERS.filter((m) => m.mainCategory === 'kraftovyi-zefir-ta-bukety').length;
  const pricedCount = MAKERS.filter((m) => Boolean(m.priceMin)).length;
  const cityCount = new Set(MAKERS.map((m) => m.city.split(',')[0].trim()).filter(Boolean)).size;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: isRu ? 'О проекте CrafoHab и методология проверки' : 'Про проєкт CrafoHab та методологія перевірки',
        dateModified: SITE_LAST_UPDATED,
        inLanguage: isRu ? 'ru-UA' : 'uk-UA',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
      },
      generateBreadcrumbSchema([
        {
          name: isRu ? 'Крафтовые сладости Украины' : 'Крафтові солодощі України',
          url: isRu ? `${SITE_URL}/ru` : SITE_URL,
        },
        {
          name: isRu ? 'О нас и методология' : 'Про нас та методологія',
          url: pageUrl,
        },
      ]),
    ],
  };

  const criteria = [
    {
      icon: ShieldCheck,
      title: isRu ? '1. Проверка состава (без глазури)' : '1. Перевірка складу (без глазурі)',
      text: isRu
        ? 'Мы добавляем мастерские, которые открыто указывают сырьё: натуральное какао-масло (например, Barry Callebaut, Veliche или фермерские бобы Fino de Aroma), сливочное масло 82,5%, фруктово-ягодное пюре и агар-агар без пальмовых заменителей.'
        : 'Ми додаємо майстерні, які відкрито вказують сировину: натуральне какао-масло (зокрема Barry Callebaut, Veliche або фермерські боби Fino de Aroma), вершкове масло 82,5%, фруктово-ягідне пюре та агар-агар без пальмових замінників.',
    },
    {
      icon: Scale,
      title: isRu ? '2. Честная цена за 100 г' : '2. Чесна ціна за 100 г',
      text: isRu
        ? 'В крафтовом сегменте плитки часто весят 55 г, 85 г или 145 г. В разделе «Товары / 100 г» мы автоматически пересчитываем стоимость каждого изделия по формуле (цена ÷ вес в граммах) × 100, чтобы вы сравнивали реальную выгоду. Мы не придумываем цены для мастерских без опубликованного прайса — показываем честную плашку «Прайс на сайте».'
        : 'У крафтовому сегменті плитки часто важать 55 г, 85 г або 145 г. У розділі «Товари / 100 г» ми автоматично перераховуємо вартість кожного виробу за формулою (ціна ÷ вага в грамах) × 100, щоб ви порівнювали реальну вигоду. Ми не вигадуємо ціни для майстерень без опублікованого прайсу — показуємо чесну плашку «Прайс на сайті».',
    },
    {
      icon: MessageCircle,
      title: isRu ? '3. Прямой заказ и 0% комиссии' : '3. Пряме замовлення та 0% комісії',
      text: isRu
        ? 'CrafoHab — не посредник и не берёт процент с продаж. Покупатель переходит напрямую на сайт, в Instagram, Viber или Telegram мастерской, либо отправляет бесплатную заявку через «Персональный подбор».'
        : 'CrafoHab — не посередник і не бере відсоток із продажів. Покупець переходить напряму на сайт, в Instagram, Viber або Telegram майстерні або надсилає безкоштовну заявку через «Персональний підбір».',
    },
    {
      icon: Award,
      title: isRu ? '4. Прозрачная маркировка партнёров' : '4. Прозоре маркування партнерів',
      text: isRu
        ? 'Мастерские, поддерживающие развитие каталога, могут получать пометку «Партнёр платформы» или приоритетное размещение в подборках. При этом правила прозрачного состава и прямых контактов одинаковы для всех участников.'
        : 'Майстерні, які підтримують розвиток каталогу, можуть отримувати позначку «Партнер платформи» або пріоритетне розміщення в добірках. Водночас правила прозорого складу та прямих контактів однакові для всіх учасників.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FDF8F1] text-[#1E120D]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SubpageHeader
        lang={lang}
        activeNav="none"
        ukHref="/pro-nas"
        ruHref="/ru/pro-nas"
        maxWidthClass="max-w-5xl"
      />

      <main id="main-content" className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs
          items={[
            { label: isRu ? 'Крафтовые сладости Украины' : 'Крафтові солодощі України', href: prefix || '/' },
            { label: isRu ? 'О нас и методология' : 'Про нас та методологія' },
          ]}
        />

        <section className="space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B87A28]">
            {isRu ? 'Команда редакции CrafoHab' : 'Команда редакції CrafoHab'}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight">
            {isRu
              ? 'О проекте CrafoHab и как мы проверяем мастерские'
              : 'Про проєкт CrafoHab і як ми перевіряємо майстерні'}
          </h1>
          <p className="text-base sm:text-lg text-[#574D46] max-w-3xl leading-relaxed">
            {isRu
              ? 'CrafoHab — двуязычный каталог крафтового шоколада, авторских тортов и зефира ручной работы в Украине. Наша цель — помочь быстро найти проверенного мастера в вашем городе или с доставкой Новой Почтой, без наценок посредников и с честным сравнением цены за 100 г.'
              : 'CrafoHab — двомовний каталог крафтового шоколаду, авторських тортів та зефіру ручної роботи в Україні. Наша мета — допомогти швидко знайти перевіреного майстра у вашому місті або з доставкою Новою Поштою, без націнок посередників і з чесним порівнянням ціни за 100 г.'}
          </p>
        </section>

        {/* Live Numbers */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {[
            { value: String(MAKERS.length), label: isRu ? 'мастерских в базе' : 'майстерень у базі' },
            { value: `${chocCount} / ${cakeCount} / ${zefirCount}`, label: isRu ? 'шоколад / торты / зефир' : 'шоколад / торти / зефір' },
            { value: String(cityCount), label: isRu ? 'городов Украины' : 'міст України' },
            { value: `${pricedCount} / ${PRODUCTS.length}`, label: isRu ? 'с ценой / товаров 100 г' : 'із ціною / товарів 100 г' },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[#EAE1D5] bg-white p-4 sm:p-5 text-center"
            >
              <div className="font-serif text-xl sm:text-2xl font-bold text-[#1E120D]">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-[#574D46]">{stat.label}</div>
            </div>
          ))}
        </section>

        {/* Methodology */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
            {isRu ? 'Методология отбора и проверки' : 'Методологія відбору та перевірки'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {criteria.map((c, idx) => {
              const Icon = c.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#EAE1D5] bg-white p-5 sm:p-6 space-y-2.5"
                >
                  <div className="w-10 h-10 rounded-full bg-[#FDF3E3] text-[#8C5A16] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#1E120D]">{c.title}</h3>
                  <p className="text-sm text-[#574D46] leading-relaxed">{c.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Sources & Updates */}
        <section className="rounded-3xl border border-[#EAE1D5] bg-white p-6 sm:p-8 space-y-4">
          <h2 className="font-serif text-xl sm:text-2xl font-semibold">
            {isRu ? 'Источники данных и обновления' : 'Джерела даних та оновлення'}
          </h2>
          <p className="text-sm sm:text-base text-[#574D46] leading-relaxed">
            {isRu
              ? `Профили мастерских собраны редакцией из открытых публичных источников (официальные сайты, публичные Instagram-страницы, карты и каталоги) и регулярно сверяются. Последнее системное обновление каталога: ${SITE_LAST_UPDATED}. Если вы заметили неточность в контактах, ценах или ассортименте — напишите нам, и мы исправим карточку в кратчайшие сроки.`
              : `Профілі майстерень зібрані редакцією з відкритих публічних джерел (офіційні сайти, публічні Instagram-сторінки, карти й каталоги) та регулярно звіряються. Останнє системне оновлення каталогу: ${SITE_LAST_UPDATED}. Якщо ви помітили неточність у контактах, цінах чи асортименті — напишіть нам, і ми виправимо картку в найкоротші терміни.`}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#1E120D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#352017] transition-colors"
            >
              <Mail className="w-4 h-4" />
              {SITE_EMAIL}
            </a>
            <Link
              href={`${prefix}/for-makers`}
              className="inline-flex items-center gap-2 rounded-full border border-[#EAE1D5] bg-[#FAF6F0] px-5 py-2.5 text-sm font-semibold text-[#1E120D] hover:border-[#1E120D] transition-colors"
            >
              {isRu ? 'Добавить или обновить мастерскую' : 'Додати або оновити майстерню'}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <SubpageFooter lang={lang} maxWidthClass="max-w-5xl" />
      <BackToTopButton lang={lang} />
    </div>
  );
}
