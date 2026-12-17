import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import SubpageHeader from '@/components/SubpageHeader';
import {
  Award,
  CheckCircle2,
  MapPin,
  Sparkles,
  Truck,
  ArrowUpRight,
  Calendar,
} from 'lucide-react';
import { CATEGORIES, CraftMaker, MAKERS, PRODUCTS, getPricePer100g } from '@/data/chocolateData';
import { CITY_SEO_HUBS } from '@/data/blogData';
import { DISCOVERED_CATEGORY_URLS } from '@/data/categoryLinks';
import { MAKERS_RU } from '@/data/makersRu';
import { PROFILE_PHRASES_RU } from '@/data/profileExtrasRu';
import { localizeText } from '@/lib/homePreviewData';
import { buildHreflangAlternates, extractPhoneDigits, SITE_EMAIL, SITE_NAME, SITE_URL, toAbsoluteUrl, truncateSeo } from '@/lib/siteConfig';
import { generateMakerProfileSchema } from '@/utils/seoSchema';
import OptimizedImage from '@/components/OptimizedImage';
import MakerProfileActions from '@/components/MakerProfileActions';
import MakerProfileOwnerBanner from '@/components/MakerProfileOwnerBanner';
import Breadcrumbs from '@/components/Breadcrumbs';
import BackToTopButton from '@/components/BackToTopButton';

const CATEGORY_LABELS_RU: Record<string, string> = {
  'plytky-shokoladu': 'Плитки шоколада и батончики',
  'korpusni-ta-rozmalovani-tsukerky': 'Корпусные конфеты и трюфели',
  'shokoladni-kvity-ta-bukety': 'Шоколадные цветы и букеты',
  'malyna-ta-polunytsia-v-shokoladi': 'Малина и клубника в шоколаде',
  'horikhy-ta-sukhofrukty-v-shokoladi': 'Орехи и сухофрукты в шоколаде',
  'bez-tsukru-ta-vegan': 'Без сахара и веган',
  'solodoshchi-dlia-ditei': 'Сладости для детей',
  'kraftovyi-zefir-ta-bukety': 'Крафтовый зефир и букеты',
  'avtorski-torty-ta-deserty': 'Авторские торты и десерты',
};

function getEffectiveMakerPrice(maker: CraftMaker): {
  min?: number;
  max?: number;
  unit?: string;
} {
  if (typeof maker.priceMin === 'number') {
    return {
      min: maker.priceMin,
      max: maker.priceMax,
      unit: maker.priceUnit,
    };
  }
  const makerProducts = PRODUCTS.filter((p) => p.makerId === maker.id && p.priceUah > 0);
  if (makerProducts.length === 0) return {};
  const prices = makerProducts.map((p) => p.priceUah);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return {
    min,
    max: max > min ? max : undefined,
  };
}

function getMakerFieldRu(
  maker: CraftMaker,
  field: 'name' | 'city' | 'specialty' | 'description' | 'address' | 'shippingNote' | 'priceUnit',
  lang: 'uk' | 'ru'
): string {
  const ukVal = maker[field] || '';
  if (lang === 'uk') return ukVal;
  const ruOverride = MAKERS_RU[maker.id]?.[field];
  if (ruOverride) return ruOverride;
  return localizeText(ukVal, 'ru');
}

function localizeProfilePhrase(text: string, lang: 'uk' | 'ru'): string {
  if (lang === 'uk' || !text) return text;
  if (PROFILE_PHRASES_RU[text]) return PROFILE_PHRASES_RU[text];
  return localizeText(text, 'ru')
    .replace(/Бельгія/g, 'Бельгия')
    .replace(/натуральні вершки/g, 'натуральные сливки')
    .replace(/ягідне пюре/g, 'ягодное пюре')
    .replace(/Фісташкова паста й хрустке тісто катаїфі/g, 'Фисташковая паста и хрустящее тесто катаифи')
    .replace(/Вершковий сир та натуральні фруктові начинки/g, 'Сливочный сыр и натуральные фруктовые начинки')
    .replace(/Без пальмової олії/g, 'Без пальмового масла')
    .replace(/перевірений склад/gi, 'проверенный состав')
    .replace(/день у день/g, 'день в день')
    .replace(/Центр Харкова/g, 'Центр Харькова')
    .replace(/Центр Львова/g, 'Центр Львова')
    .replace(/Центр Дніпра/g, 'Центр Днепра')
    .replace(/Центр Луцька/g, 'Центр Луцка')
    .replace(/Власне виробництво/g, 'Собственное производство')
    .replace(/Швидка доставка/g, 'Быстрая доставка')
    .replace(/Свіжі партії щодня/g, 'Свежие партии ежедневно')
    .replace(/Авторський дизайн/g, 'Авторский дизайн')
    .replace(/Індивідуальний декор/g, 'Индивидуальный декор')
    .replace(/Натуральні вершки/g, 'Натуральные сливки')
    .replace(/Дитячі та святкові торти/g, 'Детские и праздничные торты')
    .replace(/Зефірні букети/g, 'Зефирные букеты')
    .replace(/Дубайський шоколад/g, 'Дубайский шоколад')
    .replace(/Полуниця в шоколаді/g, 'Клубника в шоколаде')
    .replace(/Макарони та бенто/g, 'Макароны и бенто')
    .replace(/Нова Пошта по Україні/g, 'Новая Почта по Украине')
    .replace(/Тростинний цукор/g, 'Тростниковый сахар')
    .replace(/Мед/g, 'Мед')
    .replace(/Кокосовий нектар/g, 'Кокосовый нектар')
    .replace(/Без цукру/g, 'Без сахара')
    .replace(/Ціна за 100 г/g, 'Цена за 100 г')
    .replace(/агар-агар/g, 'агар-агар');
}

export function buildMakerProfileMetadata(slug: string, lang: 'uk' | 'ru'): Metadata {
  const maker = MAKERS.find((m) => m.slug === slug);
  if (!maker) return {};

  const isRu = lang === 'ru';
  const prefix = isRu ? '/ru' : '';
  const dispName = getMakerFieldRu(maker, 'name', lang);
  const dispCity = getMakerFieldRu(maker, 'city', lang);
  const dispSpec = getMakerFieldRu(maker, 'specialty', lang);

  const hasCityInName =
    Boolean(dispCity) &&
    (dispName.toLowerCase().includes(dispCity.toLowerCase()) ||
      maker.name.toLowerCase().includes((maker.city || '').toLowerCase()));
  const citySuffix = hasCityInName || !dispCity ? '' : ` (${dispCity})`;

  const title = isRu
    ? `${dispName}${citySuffix} — цены, отзывы, контакты и аналоги`
    : `${dispName}${citySuffix} — ціни, відгуки, контакти та аналоги`;

  const effectivePrice = getEffectiveMakerPrice(maker);
  const priceLabel = effectivePrice.min
    ? effectivePrice.max && effectivePrice.max > effectivePrice.min
      ? isRu
        ? `Цены: ${effectivePrice.min}–${effectivePrice.max} грн. `
        : `Ціни: ${effectivePrice.min}–${effectivePrice.max} грн. `
      : isRu
      ? `Цены от ${effectivePrice.min} грн. `
      : `Ціни від ${effectivePrice.min} грн. `
    : '';

  const phoneDigits = extractPhoneDigits(maker.phone);
  const contactChannelsText = isRu
    ? phoneDigits
      ? 'Прямой сайт, Viber и Telegram без комиссий на CrafoHab.'
      : 'Прямой сайт и Instagram без комиссий на CrafoHab.'
    : phoneDigits
    ? 'Прямий сайт, Viber та Telegram без комісій на CrafoHab.'
    : 'Прямий сайт та Instagram без комісій на CrafoHab.';

  const description = isRu
    ? `${dispSpec}. ${priceLabel}Город: ${dispCity}. ★ ${maker.rating} (${maker.reviewsCount} отзывов). ${contactChannelsText}`
    : `${dispSpec}. ${priceLabel}Місто: ${dispCity}. ★ ${maker.rating} (${maker.reviewsCount} відгуків). ${contactChannelsText}`;

  const url = `${SITE_URL}${prefix}/maysternya/${maker.slug}`;

  const seoTitle = truncateSeo(title, 54);
  const seoDescription = truncateSeo(description, 155);

  return {
    title: seoTitle,
    description: seoDescription,
    alternates: {
      canonical: url,
      languages: buildHreflangAlternates(`/maysternya/${maker.slug}`),
    },
    openGraph: {
      title: `${seoTitle} | ${SITE_NAME}`,
      description: seoDescription,
      url,
      siteName: SITE_NAME,
      locale: isRu ? 'ru_UA' : 'uk_UA',
      type: 'website',
      images: [toAbsoluteUrl(maker.imageUrl)],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${seoTitle} | ${SITE_NAME}`,
      description: seoDescription,
      images: [toAbsoluteUrl(maker.imageUrl)],
    },
  };
}

export default function MakerProfileView({
  maker,
  lang,
}: {
  maker: CraftMaker;
  lang: 'uk' | 'ru';
}) {
  const isRu = lang === 'ru';
  const prefix = isRu ? '/ru' : '';
  const profileUrl = `${SITE_URL}${prefix}/maysternya/${maker.slug}`;

  const dispName = getMakerFieldRu(maker, 'name', lang);
  const dispCity = getMakerFieldRu(maker, 'city', lang);
  const dispSpec = getMakerFieldRu(maker, 'specialty', lang);
  const dispDesc = getMakerFieldRu(maker, 'description', lang);
  const dispAddr = getMakerFieldRu(maker, 'address', lang);
  const dispShip = getMakerFieldRu(maker, 'shippingNote', lang);
  const dispPrice = getEffectiveMakerPrice(maker);
  const dispPriceUnit = getMakerFieldRu(maker, 'priceUnit', lang);

  const makerProducts = PRODUCTS.filter((p) => p.makerId === maker.id);
  const cityHub = CITY_SEO_HUBS.find(
    (c) =>
      (maker.city || '').toLowerCase().includes(c.cityNameUk.toLowerCase()) ||
      (maker.regionCity || '').toLowerCase().includes(c.cityNameUk.toLowerCase())
  );

  const sectionCrumb =
    maker.segment === 'custom-cakes-pastry'
      ? {
          label: isRu ? 'Авторские торты на заказ' : 'Авторські торти на замовлення',
          href: `${prefix}/torty`,
        }
      : maker.segment === 'craft-zefir-pastila'
      ? {
          label: isRu ? 'Крафтовый зефир и букеты' : 'Крафтовий зефір та букети',
          href: `${prefix}/zefir`,
        }
      : {
          label: isRu ? 'Крафтовый шоколад и конфеты' : 'Крафтовий шоколад та цукерки',
          href: `${prefix}/shokolad`,
        };

  const categoryLabels = maker.categories
    .map((slugKey) =>
      isRu
        ? CATEGORY_LABELS_RU[slugKey] || slugKey
        : CATEGORIES.find((c) => c.slug === slugKey)?.shortTitle || slugKey
    )
    .join(', ');

  const originsList = maker.cacaoOrigin.map((o) => localizeProfilePhrase(o, lang));
  const badgesList = maker.badges.map((b) => localizeProfilePhrase(b, lang));
  const originsText =
    originsList.length > 0
      ? originsList.join(', ')
      : isRu
      ? 'натуральные крафтовые ингредиенты без заменителей'
      : 'натуральні крафтові інгредієнти без замінників';

  const phoneDigits = extractPhoneDigits(maker.phone);
  const cleanPhone = maker.phone
    .replace(/\s*\([^0-9)]*\)\s*/g, ' ')
    .split(',')[0]
    .replace(/\s*\([^)]*$/, '')
    .trim();

  const makerFaq: { q: string; a: string }[] = isRu
    ? [
        {
          q: `Как заказать продукцию мастерской «${dispName}»?`,
          a: phoneDigits
            ? `Оформить заказ можно напрямую без комиссии платформы: через официальный сайт мастерской, в Viber или Telegram либо по телефону ${cleanPhone}. Условия доставки: ${dispShip}.`
            : `Оформить заказ можно напрямую без комиссии платформы через официальный сайт или Instagram-страницу мастерской. Условия доставки: ${dispShip}.`,
        },
        {
          q: `Что изготавливает «${dispName}» и из каких ингредиентов?`,
          a: `Основная специализация — ${dispSpec}. Доступные рубрики: ${categoryLabels}. Основа рецептур и сырья: ${originsText}.`,
        },
        {
          q: `Где находится мастерская и какой опыт работы?`,
          a: `Мастерская «${dispName}» работает с ${maker.foundedYear} года (город ${dispCity}${dispAddr && dispAddr !== dispCity ? `, ${dispAddr}` : ''}). Оценка покупателей в каталоге — ★ ${maker.rating} на основе ${maker.reviewsCount} отзывов.`,
        },
      ]
    : [
        {
          q: `Як замовити продукцію майстерні «${dispName}»?`,
          a: phoneDigits
            ? `Оформити замовлення можна напряму без комісії платформи: через офіційний сайт майстерні, у Viber чи Telegram або за телефоном ${cleanPhone}. Умови доставки: ${dispShip}.`
            : `Оформити замовлення можна напряму без комісії платформи через офіційний сайт або Instagram-сторінку майстерні. Умови доставки: ${dispShip}.`,
        },
        {
          q: `Що виготовляє «${dispName}» та з яких інгредієнтів?`,
          a: `Основна спеціалізація — ${dispSpec}. Доступні рубрики: ${categoryLabels}. Основа рецептур та сировини: ${originsText}.`,
        },
        {
          q: `Де знаходиться майстерня та який досвід роботи?`,
          a: `Майстерня «${dispName}» працює з ${maker.foundedYear} року у місті ${dispCity}${dispAddr && dispAddr !== dispCity ? ` (${dispAddr})` : ''}. Оцінка покупців у каталозі — ★ ${maker.rating} на основі ${maker.reviewsCount} відгуків.`,
        },
      ];

  const localizedMakerProducts = isRu
    ? makerProducts.map((product) => ({
        ...product,
        title: localizeProfilePhrase(product.title, lang),
        expertVerdict: localizeProfilePhrase(product.expertVerdict, lang),
        sweetener: localizeProfilePhrase(product.sweetener, lang) as typeof product.sweetener,
      }))
    : makerProducts;

  const jsonLd = generateMakerProfileSchema(maker, localizedMakerProducts, cityHub, makerFaq, lang, {
    name: dispName,
    description: truncateSeo(dispDesc, 155),
    city: dispCity,
    address: dispAddr,
  });

  const directCategoryEntries = maker.categories.map((catSlug) => {
    const catInfo = CATEGORIES.find((c) => c.slug === catSlug);
    const directUrl =
      maker.categoryUrls?.[catSlug] || DISCOVERED_CATEGORY_URLS[maker.id]?.[catSlug] || null;
    return {
      slug: catSlug,
      label: isRu ? CATEGORY_LABELS_RU[catSlug] || catSlug : catInfo?.shortTitle || catSlug,
      emoji: catInfo?.emoji || '🍫',
      directUrl,
    };
  });

  const relatedMakers = MAKERS.filter((m) => m.id !== maker.id)
    .sort((a, b) => {
      const aCity = (a.city || '').toLowerCase() === (maker.city || '').toLowerCase() ? 1 : 0;
      const bCity = (b.city || '').toLowerCase() === (maker.city || '').toLowerCase() ? 1 : 0;
      if (aCity !== bCity) return bCity - aCity;
      const aCat = a.mainCategory === maker.mainCategory ? 1 : 0;
      const bCat = b.mainCategory === maker.mainCategory ? 1 : 0;
      if (aCat !== bCat) return bCat - aCat;
      return b.rating - a.rating;
    })
    .slice(0, 4);

  return (
    <div className="min-h-screen pb-20 sm:pb-0 bg-[#FDF8F1] text-[#1E120D] overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Sticky Header */}
      <SubpageHeader lang={lang} activeNav="makers" ukHref={`/maysternya/${maker.slug}`} ruHref={`/ru/maysternya/${maker.slug}`} maxWidthClass="max-w-6xl" />

      <main
        id="main-content"
        className="mx-auto max-w-6xl px-4 py-6 sm:py-10 sm:px-6 lg:px-8 space-y-10"
      >
        {/* Visual Breadcrumbs */}
        <Breadcrumbs
          items={[
            {
              label: isRu ? 'Крафтовые сладости Украины' : 'Крафтові солодощі України',
              href: prefix || '/',
            },
            {
              label: isRu ? 'Каталог мастерских Украины' : 'Каталог майстерень України',
              href: `${prefix}/maysternya`,
            },
            { label: sectionCrumb.label, href: sectionCrumb.href },
            ...(cityHub
              ? [
                  {
                    label: isRu ? cityHub.cityNameRu : cityHub.cityNameUk,
                    href: `${prefix}/misto/${cityHub.slug}`,
                  },
                ]
              : []),
            { label: dispName },
          ]}
        />

        {/* Hero Maker Profile Card */}
        <section className="rounded-3xl border border-[#EAE1D5] bg-white p-5 sm:p-8 shadow-crisp">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* Image Showcase */}
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-[#EAE1D5] bg-[#FDF3E3] aspect-[4/3]">
              <OptimizedImage
                src={maker.imageUrl}
                alt={dispName}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                fallbackWidth={800}
                quality={80}
                className="object-cover object-center"
              />
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                {maker.isVerified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#1E120D] shadow-sm">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#B87A28]" />
                    <span>{isRu ? 'Проверено в каталоге' : 'Перевірено в каталозі'}</span>
                  </span>
                )}
                {maker.isBeanToBar && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#1E120D]/90 px-2.5 py-1 text-[11px] font-bold text-[#E6BE7A] shadow-sm">
                    <Award className="w-3.5 h-3.5" />
                    <span>Bean-to-Bar</span>
                  </span>
                )}
              </div>
            </div>

            {/* Profile Details */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF3E3] px-3 py-1 text-[#1E120D]">
                    <MapPin className="w-3.5 h-3.5 text-[#B87A28]" />
                    <span>{dispCity}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF3E3] border border-[#D9A24A]/40 px-3 py-1 text-[#8C5A16]">
                    ★ {maker.rating} ({maker.reviewsCount} {isRu ? 'отзывов' : 'відгуків'})
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF3E3]/70 px-3 py-1 text-[#574D46]">
                    <Calendar className="w-3.5 h-3.5 text-[#B87A28]" />
                    <span>
                      {isRu ? `С ${maker.foundedYear} года` : `З ${maker.foundedYear} року`}
                    </span>
                  </span>
                  {dispPrice.min && (
                    <span className="inline-flex items-center rounded-full bg-[#D9A24A]/20 border border-[#D9A24A]/40 px-3 py-1 text-[#8C5A16]">
                      {dispPrice.max && dispPrice.max > dispPrice.min
                        ? `${dispPrice.min}–${dispPrice.max} грн`
                        : isRu
                        ? `от ${dispPrice.min} грн`
                        : `від ${dispPrice.min} грн`}
                      {dispPriceUnit ? ` • ${dispPriceUnit}` : ''}
                    </span>
                  )}
                </div>

                <h1 className="font-serif text-2xl sm:text-4xl font-bold leading-tight">
                  {dispName}
                </h1>

                <p className="text-sm sm:text-base font-semibold text-[#8C5A16]">{dispSpec}</p>
              </div>

              <p className="text-sm leading-relaxed text-[#574D46]">{dispDesc}</p>

              {/* Cacao / Raw Origin & Badges */}
              <div className="flex flex-wrap gap-1.5">
                {originsList.map((origin, idx) => (
                  <span
                    key={`origin-${idx}`}
                    className="rounded-full bg-[#1E120D]/10 border border-[#1E120D]/15 px-3 py-1 text-[11px] font-bold text-[#1E120D]"
                  >
                    🌱 {origin}
                  </span>
                ))}
                {badgesList.map((badge, idx) => (
                  <span
                    key={`badge-${idx}`}
                    className="rounded-full bg-[#D9A24A]/15 border border-[#D9A24A]/30 px-3 py-1 text-[11px] font-bold text-[#8C5A16]"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              {/* Address & Delivery Card */}
              <div className="rounded-2xl bg-[#FDF3E3]/70 border border-[#EAE1D5] p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#B87A28] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#1E120D]">
                      {isRu ? 'Локация мастерской' : 'Локація майстерні'}
                    </div>
                    <div className="text-[#574D46] mt-0.5">{dispAddr || dispCity}</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Truck className="w-4 h-4 text-[#B87A28] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#1E120D]">
                      {isRu ? 'Доставка и заказ' : 'Доставка та замовлення'}
                    </div>
                    <div className="text-[#574D46] mt-0.5">{dispShip}</div>
                  </div>
                </div>
              </div>

              {/* Interactive CTA, Viber & Telegram Quick Order, Copy Link */}
              <MakerProfileActions
                makerId={maker.id}
                makerSlug={maker.slug}
                makerName={dispName}
                city={dispCity}
                mainCategory={maker.mainCategory}
                websiteUrl={maker.websiteUrl}
                instagramUrl={maker.instagramUrl}
                phone={maker.phone}
                imageUrl={maker.imageUrl}
                profileUrl={profileUrl}
                lang={lang}
              />

              <div className="pt-1">
                <a
                  href="#owner-update"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#8C5A16] hover:text-[#B87A28] hover:underline transition"
                >
                  <span>
                    {isRu
                      ? 'Вы владелец этой мастерской? Обновить цены / фото →'
                      : 'Ви власник цієї майстерні? Оновити ціни / фото →'}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Categories & Direct Section Links */}
        <section className="rounded-3xl border border-[#EAE1D5] bg-[#FFFFFF] p-6 space-y-4">
          <h2 className="font-serif text-xl font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#B87A28]" />
            <span>{isRu ? 'Категории продукции мастерской' : 'Категорії продукції майстерні'}</span>
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {directCategoryEntries.map((entry) => (
              <div
                key={entry.slug}
                className="inline-flex items-center rounded-full border border-[#EAE1D5] bg-[#FDF8F1] overflow-hidden text-xs font-bold"
              >
                <Link
                  href={`${prefix}/katalog/${entry.slug}`}
                  className="px-3.5 py-2 hover:bg-[#FDF3E3] transition flex items-center gap-1.5"
                >
                  <span>{entry.emoji}</span>
                  <span>{entry.label}</span>
                </Link>
                {entry.directUrl && (
                  <a
                    href={entry.directUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-l border-[#EAE1D5] bg-[#1E120D] hover:bg-[#B87A28] text-white px-3 py-2 flex items-center gap-1 transition"
                    title={
                      isRu ? `Прямой раздел на сайте ${dispName}` : `Прямий розділ на сайті ${dispName}`
                    }
                  >
                    <span>{isRu ? 'На сайте' : 'На сайті'}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Maker Products with Price per 100g */}
        {makerProducts.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl sm:text-2xl font-bold">
                {isRu
                  ? 'Популярные позиции и сравнение цены за 100 г'
                  : 'Популярні позиції та порівняння ціни за 100 г'}
              </h2>
              <span className="text-xs font-bold text-[#8C5A16]">
                {isRu ? 'Состав продукции' : 'Склад продукції'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {makerProducts.map((product) => {
                const pricePer100g = getPricePer100g(product.priceUah, product.weightGrams);
                const prodTitle = localizeProfilePhrase(product.title, lang);
                const prodVerdict = localizeProfilePhrase(product.expertVerdict, lang);
                const prodSweetener = localizeProfilePhrase(product.sweetener, lang);
                return (
                  <article
                    key={product.id}
                    className="rounded-2xl border border-[#EAE1D5] bg-white overflow-hidden flex flex-col justify-between shadow-crisp hover:shadow-crispHover hover:border-[#D9A24A] transition-all"
                  >
                    <div className="relative h-44 bg-[#FDF3E3]">
                      <OptimizedImage
                        src={product.imageUrl}
                        alt={prodTitle}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        fallbackWidth={480}
                        className="object-cover"
                      />
                      <span className="absolute top-3 right-3 rounded-full bg-[#1E120D]/90 text-[#E6BE7A] px-2.5 py-1 text-[11px] font-extrabold">
                        {pricePer100g} ₴ / 100 г
                      </span>
                    </div>
                    <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                      <div className="space-y-1.5">
                        <h3 className="font-serif text-base font-bold leading-snug">{prodTitle}</h3>
                        <p className="text-xs text-[#574D46] leading-relaxed">{prodVerdict}</p>
                      </div>

                      <div className="pt-2 border-t border-[#EAE1D5] space-y-1.5 text-xs">
                        <div className="flex items-center justify-between font-bold">
                          <span>
                            {isRu ? 'Цена:' : 'Ціна:'} {product.priceUah} ₴ ({product.weightGrams} г)
                          </span>
                          <span className="text-emerald-700">
                            {isRu ? 'Чистота' : 'Чистота'} {product.cleanLabelScore}/100
                          </span>
                        </div>
                        <div className="text-[11px] text-[#574D46]">
                          {isRu ? 'Подсластитель:' : 'Підсолоджувач:'} {prodSweetener}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Factual Workshop Overview & Ordering Conditions */}
        <section className="rounded-3xl border border-[#EAE1D5] bg-[#FFFFFF] p-6 sm:p-7 space-y-4">
          <h2 className="font-serif text-xl sm:text-2xl font-bold">
            {isRu
              ? `О мастерской «${dispName}» и условиях заказа`
              : `Про майстерню «${dispName}» та умови замовлення`}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs sm:text-sm leading-relaxed text-[#574D46]">
            <div className="space-y-2">
              <p>
                <strong className="text-[#1E120D]">
                  {isRu ? 'Опыт и локация:' : 'Досвід і локація:'}
                </strong>{' '}
                {isRu ? 'производство работает с' : 'виробництво працює з'} {maker.foundedYear}{' '}
                {isRu ? 'года' : 'року'} ({dispCity}
                {dispAddr && dispAddr !== dispCity ? `, ${dispAddr}` : ''}).{' '}
                {isRu
                  ? `Средняя оценка покупателей в каталоге — ★ ${maker.rating} (${maker.reviewsCount} отзывов).`
                  : `Середня оцінка покупців у каталозі — ★ ${maker.rating} (${maker.reviewsCount} відгуків).`}
              </p>
              <p>
                <strong className="text-[#1E120D]">
                  {isRu ? 'Направления ассортимента:' : 'Напрями асортименту:'}
                </strong>{' '}
                {categoryLabels}. {isRu ? 'Специализация:' : 'Спеціалізація:'} {dispSpec}.
              </p>
            </div>
            <div className="space-y-2">
              <p>
                <strong className="text-[#1E120D]">
                  {isRu ? 'Сырье и состав:' : 'Сировина та склад:'}
                </strong>{' '}
                {originsText}.
              </p>
              <p>
                <strong className="text-[#1E120D]">
                  {isRu ? 'Доставка и оплата:' : 'Доставка й оплата:'}
                </strong>{' '}
                {dispShip}.{' '}
                {isRu
                  ? 'Контакты указаны напрямую от мастерской с 0% комиссии CrafoHab.'
                  : 'Контакти подані напряму від майстерні з 0% комісії CrafoHab.'}
              </p>
            </div>
          </div>
        </section>

        {/* Semantic FAQ Matching JSON-LD FAQPage */}
        <section className="space-y-3">
          <h2 className="font-serif text-xl sm:text-2xl font-bold">
            {isRu ? `Частые вопросы о «${dispName}»` : `Часті запитання про «${dispName}»`}
          </h2>
          <div className="space-y-2.5">
            {makerFaq.map((faq, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="group rounded-2xl border border-[#EAE1D5] bg-[#FFFFFF] transition"
              >
                <summary className="cursor-pointer list-none px-5 py-4 flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-[#1E120D] [&::-webkit-details-marker]:hidden">
                  <span>{faq.q}</span>
                  <span className="text-[#B87A28] font-bold shrink-0">+</span>
                </summary>
                <div className="px-5 pb-4 text-xs sm:text-sm text-[#574D46] leading-relaxed border-t border-[#EAE1D5]/60 pt-3">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Related Makers & Price Comparison Alternatives */}
        <section className="space-y-4">
          <h2 className="font-serif text-xl sm:text-2xl font-bold">
            {isRu
              ? `Сравнение цен и 4 альтернативы в городе ${dispCity}`
              : `Порівняння цін та 4 альтернативи у місті ${dispCity}`}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedMakers.map((other) => {
              const otherName = getMakerFieldRu(other, 'name', lang);
              const otherCity = getMakerFieldRu(other, 'city', lang);
              const otherSpec = getMakerFieldRu(other, 'specialty', lang);
              const otherPrice = getEffectiveMakerPrice(other);
              return (
                <Link
                  key={other.id}
                  href={`${prefix}/maysternya/${other.slug}`}
                  className="group rounded-2xl border border-[#EAE1D5] bg-[#FFFFFF] hover:border-[#B87A28] hover:shadow-md transition p-4 space-y-2.5 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#574D46] truncate">📍 {otherCity}</span>
                      <span className="font-extrabold text-[#8C5A16] shrink-0">★ {other.rating}</span>
                    </div>
                    <h3 className="font-serif text-sm font-bold leading-snug group-hover:text-[#B87A28] transition line-clamp-2">
                      {otherName}
                    </h3>
                    <p className="text-xs text-[#574D46] line-clamp-2">{otherSpec}</p>
                    {otherPrice.min && (
                      <div className="inline-flex items-center rounded-full bg-[#D9A24A]/15 border border-[#D9A24A]/35 px-2.5 py-0.5 text-[11px] font-extrabold text-[#8C5A16]">
                        {otherPrice.max && otherPrice.max > otherPrice.min
                          ? `${otherPrice.min}–${otherPrice.max} грн`
                          : isRu
                          ? `от ${otherPrice.min} грн`
                          : `від ${otherPrice.min} грн`}
                      </div>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#B87A28] pt-1">
                    <span>{isRu ? 'Открыть профиль' : 'Переглянути профіль'}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Owner Self-Claim / Update CTA & Legal Public Source Note */}
        <MakerProfileOwnerBanner
          makerId={maker.id}
          makerSlug={maker.slug}
          makerName={dispName}
          city={dispCity}
          segment={maker.segment}
          mainCategory={maker.mainCategory}
          websiteUrl={maker.websiteUrl}
          instagramUrl={maker.instagramUrl}
          profileUrl={profileUrl}
          lang={lang}
        />
      </main>

      <BackToTopButton lang={lang} />

      <footer className="mt-8 border-t border-[#EAE1D5] bg-[#FDF3E3] py-6 px-4 text-center text-xs text-[#574D46] space-y-1.5">
        <div className="font-bold text-[#1E120D]">
          {isRu
            ? 'CrafoHab Украина (crafohab.com.ua) — Шоколад • Авторские торты • Крафтовый зефир'
            : 'CrafoHab Україна (crafohab.com.ua) — Шоколад • Авторські торти • Крафтовий зефір'}
        </div>
        <div className="text-[11px] text-[#574D46]">
          <Link href={`${prefix}/privacy`} className="underline hover:text-[#B87A28]">
            {isRu
              ? `Политика конфиденциальности и контакты (${SITE_EMAIL})`
              : 'Політика конфіденційності та контакти'}
          </Link>
        </div>
      </footer>
    </div>
  );
}
