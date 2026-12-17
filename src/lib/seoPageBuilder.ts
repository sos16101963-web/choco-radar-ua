import { Metadata } from 'next';
import { CATEGORIES, CategorySlug, MAKERS } from '@/data/chocolateData';
import { CITY_SECTION_COMBOS } from '@/data/cityCategorySeo';
import { MAKERS_RU } from '@/data/makersRu';
import { CATEGORIES_RU, NICHE_TRENDS_RU } from '@/data/katalogRu';
import {
  buildGeoRelatedLinks,
  computeLandingStats,
  findGeoVariantLanding,
  findGiftLanding,
  findNicheTrendLanding,
  formatSeoStatsBanner,
  GEO_VARIANT_TEMPLATES,
  GIFT_OCCASION_LANDINGS,
  NICHE_TREND_LANDINGS,
  PROGRAMMATIC_CITIES,
} from '@/data/programmaticSeo';
import type { MacroSectionId } from '@/data/sectionVariants';
import { CAKE_VARIANTS, CHOCOLATE_VARIANTS, ZEFIR_VARIANTS } from '@/data/sectionVariants';
import type { PageSeoOverride } from '@/components/ChocoRadarApp';
import { buildHreflangAlternates, SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE, truncateSeo } from '@/lib/siteConfig';
import {
  generateBreadcrumbSchema,
  generateCityCategoryItemListSchema,
  generateFaqSchema,
} from '@/utils/seoSchema';
import type { SeoRelatedLinkGroup } from './homePreviewData';

export interface ResolvedSeoPageData {
  schemas: Record<string, unknown>[];
  initialSection: MacroSectionId;
  initialCategory: CategorySlug;
  initialCity: string;
  initialVariantId?: string;
  initialLang: 'uk' | 'ru';
  seoOverride: PageSeoOverride;
}

function getSectionMeta(categorySlug: 'shokolad' | 'torty' | 'zefir' | MacroSectionId) {
  if (categorySlug === 'torty' || categorySlug === 'cakes') {
    return {
      section: 'cakes' as const,
      defaultCat: 'avtorski-torty-ta-deserty' as CategorySlug,
      labelUk: 'Авторські торти',
      labelRu: 'Авторские торты',
      hrefUk: '/torty',
      hrefRu: '/ru/torty',
    };
  }
  if (categorySlug === 'zefir') {
    return {
      section: 'zefir' as const,
      defaultCat: 'kraftovyi-zefir-ta-bukety' as CategorySlug,
      labelUk: 'Крафтовий зефір',
      labelRu: 'Крафтовый зефир',
      hrefUk: '/zefir',
      hrefRu: '/ru/zefir',
    };
  }
  return {
    section: 'chocolate' as const,
    defaultCat: 'plytky-shokoladu' as CategorySlug,
    labelUk: 'Крафтовий шоколад',
    labelRu: 'Крафтовый шоколад',
    hrefUk: '/shokolad',
    hrefRu: '/ru/shokolad',
  };
}

export function buildGeoSectionMetadata(
  citySlug: string,
  sectionSlug: string,
  lang: 'uk' | 'ru'
): Metadata {
  const ukPath = `/misto/${citySlug}/${sectionSlug}`;
  const canonical = lang === 'ru' ? `${SITE_URL}/ru${ukPath}` : `${SITE_URL}${ukPath}`;
  const locale = lang === 'ru' ? 'ru_UA' : 'uk_UA';

  const combo = CITY_SECTION_COMBOS.find(
    (c) => c.citySlug === citySlug && c.categorySlug === sectionSlug
  );
  if (combo) {
    const title = truncateSeo(lang === 'ru' ? combo.titleRu : combo.titleUk, 54);
    const description = truncateSeo(lang === 'ru' ? combo.metaDescRu : combo.metaDescUk, 155);
    return {
      title,
      description,
      alternates: { canonical, languages: buildHreflangAlternates(ukPath) },
      openGraph: {
        title,
        description,
        url: canonical,
        siteName: SITE_NAME,
        locale,
        type: 'website',
        images: [DEFAULT_OG_IMAGE],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [DEFAULT_OG_IMAGE.url],
      },
    };
  }

  const geoVariant = findGeoVariantLanding(citySlug, sectionSlug);
  if (geoVariant) {
    const title = truncateSeo(lang === 'ru' ? geoVariant.titleRu : geoVariant.titleUk, 54);
    const description = truncateSeo(lang === 'ru' ? geoVariant.metaDescRu : geoVariant.metaDescUk, 155);
    return {
      title,
      description,
      ...(geoVariant.localCount === 0 ? { robots: { index: false, follow: true } } : {}),
      alternates: { canonical, languages: buildHreflangAlternates(ukPath) },
      openGraph: {
        title,
        description,
        url: canonical,
        siteName: SITE_NAME,
        locale,
        type: 'website',
        images: [DEFAULT_OG_IMAGE],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [DEFAULT_OG_IMAGE.url],
      },
    };
  }

  return {};
}

export function buildGeoSectionPageData(
  citySlug: string,
  sectionSlug: string,
  lang: 'uk' | 'ru'
): ResolvedSeoPageData | null {
  const isRu = lang === 'ru';
  const homePrefix = isRu ? `${SITE_URL}/ru` : SITE_URL;
  const combo = CITY_SECTION_COMBOS.find(
    (c) => c.citySlug === citySlug && c.categorySlug === sectionSlug
  );

  if (combo) {
    const cityNeedle = combo.cityNameUk.toLowerCase();
    const matchingMakers = MAKERS.filter((m) => {
      const cityMatch =
        (m.city || '').toLowerCase().includes(cityNeedle) ||
        (m.regionCity || '').toLowerCase().includes(cityNeedle);
      const catMatch =
        combo.categorySlug === 'torty'
          ? m.categories.includes('avtorski-torty-ta-deserty')
          : combo.categorySlug === 'zefir'
          ? m.categories.includes('kraftovyi-zefir-ta-bukety')
          : m.segment === 'bean-to-bar' ||
            m.segment === 'chocolatier-bonbons' ||
            m.segment === 'healthy-vegan' ||
            m.segment === 'flowers-berries-nuts';
      return cityMatch && catMatch;
    }).sort((a, b) => {
      if (combo.categorySlug === 'shokolad') {
        if (a.id === 'crafo-kharkiv') return -1;
        if (b.id === 'crafo-kharkiv') return 1;
      }
      return b.rating - a.rating;
    });

    const secMeta = getSectionMeta(combo.categorySlug);
    const stats = computeLandingStats(
      secMeta.defaultCat as Exclude<CategorySlug, 'all'>,
      combo.cityNameUk
    );

    const cleanNameForSnippet = (raw: string) =>
      raw
        .replace(/\s*\([^)]+\)\s*$/g, '')
        .split(/\s+—\s+/)[0]
        .replace(/^(Кондитерська|Майстерня|Студія|Мастерская|Кондитерская|Студия)\s+/i, '')
        .replace(/[«»]/g, '')
        .trim();

    const topLocal = matchingMakers.slice(0, 4);
    const localNamesUk = topLocal.map((m) => cleanNameForSnippet(m.name)).filter(Boolean);
    const localNamesRu = topLocal
      .map((m) => cleanNameForSnippet(MAKERS_RU[m.id]?.name || m.name))
      .filter(Boolean);

    const sectionLeafUk =
      combo.categorySlug === 'torty'
        ? `Торти на замовлення ${combo.cityNameUk}`
        : combo.categorySlug === 'zefir'
        ? `Крафтовий зефір ${combo.cityNameUk}`
        : `Крафтовий шоколад ${combo.cityNameUk}`;

    const sectionLeafRu =
      combo.categorySlug === 'torty'
        ? `Торты на заказ ${combo.cityNameRu}`
        : combo.categorySlug === 'zefir'
        ? `Крафтовый зефир ${combo.cityNameRu}`
        : `Крафтовый шоколад ${combo.cityNameRu}`;

    const orderedTemplates =
      combo.categorySlug === 'zefir'
        ? [
            ...GEO_VARIANT_TEMPLATES.filter((t) => t.variantSlug === 'zefirni-bukety'),
            ...GEO_VARIANT_TEMPLATES.filter((t) => t.variantSlug !== 'zefirni-bukety'),
          ]
        : GEO_VARIANT_TEMPLATES;

    const cityVariantsLinks: SeoRelatedLinkGroup = {
      titleUk: `Вузькі категорії та подарунки у ${combo.cityNameUk}:`,
      titleRu: `Узкие категории и подарки (${combo.cityNameRu}):`,
      items: orderedTemplates.map((tpl) => ({
        labelUk: `${tpl.shortUk} (${combo.cityNameUk})`,
        labelRu: `${tpl.shortRu} (${combo.cityNameRu})`,
        hrefUk: `/misto/${combo.citySlug}/${tpl.variantSlug}`,
        hrefRu: `/ru/misto/${combo.citySlug}/${tpl.variantSlug}`,
      })),
    };

    const enrichedArticleUk =
      localNamesUk.length > 0
        ? `${combo.seoArticleUk} У каталозі для міста ${combo.cityNameUk} представлено ${matchingMakers.length} перевірених локальних майстерень, зокрема ${localNamesUk.join(', ')}. Усі контакти, Instagram і телефони відкриті напряму без комісії.`
        : combo.seoArticleUk;

    const enrichedArticleRu =
      localNamesRu.length > 0
        ? `${combo.seoArticleRu} В каталоге для города ${combo.cityNameRu} представлено ${matchingMakers.length} проверенных локальных мастерских, среди которых ${localNamesRu.join(', ')}. Все сайты, Instagram и телефоны открыты напрямую с 0% комиссии.`
        : combo.seoArticleRu;

    const categoryWordUk =
      combo.categorySlug === 'torty'
        ? 'авторські та бенто-торти'
        : combo.categorySlug === 'zefir'
        ? 'крафтовий зефір та пастилу'
        : 'крафтовий шоколад і цукерки';
    const categoryWordRu =
      combo.categorySlug === 'torty'
        ? 'авторские и бенто-торты'
        : combo.categorySlug === 'zefir'
        ? 'крафтовый зефир и пастилу'
        : 'крафтовый шоколад и конфеты';

    const dynamicFaqUk: { q: string; a: string }[] = [
      ...combo.faqUk,
      {
        q: `Які перевірені майстерні роблять ${categoryWordUk} ${combo.cityNameInUk}?`,
        a:
          localNamesUk.length > 0
            ? `У місті ${combo.cityNameUk} працюють перевірені студії ${localNamesUk.join(', ')} (усього ${matchingMakers.length} локальних профілів у цьому розділі), а також майстерні з доставкою Новою Поштою по Україні.`
            : `У розділі зібрані перевірені українські виробники з доставкою ${combo.cityNameInUk} Новою Поштою за 1–2 дні.`,
      },
      {
        q: `Які орієнтовні ціни ${combo.cityNameInUk} без націнок посередників?`,
        a: `Напряму від виробників діапазон становить ${stats.minPriceUah}–${stats.maxPriceUah} грн залежно від ваги й оформлення. На CrafoHab діє 0% комісії — ви замовляєте за прайсом самої майстерні.`,
      },
      {
        q: `Чи можна оформити доставку або термінове замовлення ${combo.cityNameInUk}?`,
        a: `Так, більшість студій приймають замовлення за 1–3 дні, а в розділі діє швидкий фільтр «⚡ Терміново / в наявності» для замовлень на сьогодні та «📦 Нова Пошта» для відправок по Україні.`,
      },
    ];

    const dynamicFaqRu: { q: string; a: string }[] = [
      ...combo.faqRu,
      {
        q: `Какие проверенные мастерские делают ${categoryWordRu} ${combo.cityNameInRu}?`,
        a:
          localNamesRu.length > 0
            ? `В городе ${combo.cityNameRu} представлены проверенные студии ${localNamesRu.join(', ')} (всего ${matchingMakers.length} локальных мастерских в этом разделе), а также производители с доставкой Новой Почтой по Украине.`
            : `В разделе собраны проверенные украинские мастерские с доставкой ${combo.cityNameInRu} Новой Почтой за 1–2 дня.`,
      },
      {
        q: `Какие ориентировочные цены ${combo.cityNameInRu} без наценок посредников?`,
        a: `Напрямую от производителей стоимость составляет ${stats.minPriceUah}–${stats.maxPriceUah} грн в зависимости от веса и декора. На CrafoHab действует 0% комиссии — вы платите по прайсу мастерской.`,
      },
      {
        q: `Можно ли оформить доставку или срочный заказ ${combo.cityNameInRu}?`,
        a: `Да, большинство студий работают под заказ за 1–3 дня, а быстрый фильтр «⚡ Срочно / в наличии» помогает сразу найти мастеров с выдачей на сегодня.`,
      },
    ];

    const pageUrl = `${homePrefix}/misto/${combo.citySlug}/${combo.categorySlug}`;
    const schemas = [
      generateCityCategoryItemListSchema(
        isRu ? combo.h1Ru : combo.h1Uk,
        isRu ? combo.cityNameRu : combo.cityNameUk,
        matchingMakers.length > 0 ? matchingMakers : MAKERS.slice(0, 5),
        lang
      ),
      generateFaqSchema(isRu ? dynamicFaqRu : dynamicFaqUk),
      generateBreadcrumbSchema([
        { name: isRu ? 'Крафтовые сладости Украины' : 'Крафтові солодощі України', url: homePrefix },
        {
          name: isRu ? `Крафтовые сладости: ${combo.cityNameRu}` : `Крафтові солодощі: ${combo.cityNameUk}`,
          url: `${homePrefix}/misto/${combo.citySlug}`,
        },
        { name: isRu ? sectionLeafRu : sectionLeafUk, url: pageUrl },
      ]),
    ];

    return {
      schemas,
      initialSection: secMeta.section,
      initialCategory: secMeta.defaultCat,
      initialCity: combo.cityNameUk,
      initialLang: lang,
      seoOverride: {
        h1Uk: combo.h1Uk,
        h1Ru: combo.h1Ru,
        leadUk: combo.leadUk,
        leadRu: combo.leadRu,
        articleTitleUk: combo.h1Uk,
        articleTitleRu: combo.h1Ru,
        articleUk: enrichedArticleUk,
        articleRu: enrichedArticleRu,
        faqUk: dynamicFaqUk,
        faqRu: dynamicFaqRu,
        statsBanner: formatSeoStatsBanner(stats, { uk: combo.cityNameUk, ru: combo.cityNameRu }),
        relatedLinks: [cityVariantsLinks],
        breadcrumbs: [
          {
            labelUk: 'Крафтові солодощі України',
            labelRu: 'Крафтовые сладости Украины',
            hrefUk: '/',
            hrefRu: '/ru',
          },
          {
            labelUk: `Крафтові солодощі: ${combo.cityNameUk}`,
            labelRu: `Крафтовые сладости: ${combo.cityNameRu}`,
            hrefUk: `/misto/${combo.citySlug}`,
            hrefRu: `/ru/misto/${combo.citySlug}`,
          },
          { labelUk: sectionLeafUk, labelRu: sectionLeafRu },
        ],
      },
    };
  }

  const geoVariant = findGeoVariantLanding(citySlug, sectionSlug);
  if (!geoVariant) return null;

  const { city, template } = geoVariant;
  const stats = computeLandingStats(
    template.categorySlug,
    city.regionFilterId,
    template.priceFallbackMin,
    template.priceFallbackMax,
    true
  );
  const pageUrl = `${homePrefix}/misto/${city.slug}/${template.variantSlug}`;

  const schemas = [
    generateCityCategoryItemListSchema(
      isRu ? geoVariant.h1Ru : geoVariant.h1Uk,
      isRu ? city.nameRu : city.nameUk,
      stats.matchingMakers.slice(0, 10),
      lang
    ),
    generateFaqSchema(isRu ? geoVariant.faqRu : geoVariant.faqUk),
    generateBreadcrumbSchema([
      { name: isRu ? 'Крафтовые сладости Украины' : 'Крафтові солодощі України', url: homePrefix },
      {
        name: isRu ? `Крафтовые сладости: ${city.nameRu}` : `Крафтові солодощі: ${city.nameUk}`,
        url: `${homePrefix}/misto/${city.slug}`,
      },
      { name: isRu ? template.shortRu : template.shortUk, url: pageUrl },
    ]),
  ];

  return {
    schemas,
    initialSection: template.section,
    initialCategory: template.categorySlug,
    initialCity: stats.effectiveInitialCity,
    initialVariantId: template.variantId,
    initialLang: lang,
    seoOverride: {
      h1Uk: geoVariant.h1Uk,
      h1Ru: geoVariant.h1Ru,
      leadUk: geoVariant.leadUk,
      leadRu: geoVariant.leadRu,
      articleTitleUk: `${template.labelUk} ${city.inUk}: поради з вибору та доставки`,
      articleTitleRu: `${template.labelRu} ${city.inRu}: советы по выбору и доставке`,
      articleUk: geoVariant.articleUk,
      articleRu: geoVariant.articleRu,
      faqUk: geoVariant.faqUk,
      faqRu: geoVariant.faqRu,
      statsBanner: formatSeoStatsBanner(stats, { uk: city.nameUk, ru: city.nameRu }),
      relatedLinks: buildGeoRelatedLinks(city.slug, template.variantSlug),
      breadcrumbs: [
        {
          labelUk: 'Крафтові солодощі України',
          labelRu: 'Крафтовые сладости Украины',
          hrefUk: '/',
          hrefRu: '/ru',
        },
        {
          labelUk: `Крафтові солодощі: ${city.nameUk}`,
          labelRu: `Крафтовые сладости: ${city.nameRu}`,
          hrefUk: `/misto/${city.slug}`,
          hrefRu: `/ru/misto/${city.slug}`,
        },
        { labelUk: template.shortUk, labelRu: template.shortRu },
      ],
    },
  };
}

export function buildGiftLandingMetadata(slug: string, lang: 'uk' | 'ru'): Metadata {
  const gift = findGiftLanding(slug);
  if (!gift) return {};

  const ukPath = `/podarunky/${gift.slug}`;
  const canonical = lang === 'ru' ? `${SITE_URL}/ru${ukPath}` : `${SITE_URL}${ukPath}`;
  const title = lang === 'ru' ? gift.titleRu : gift.titleUk;
  const description = lang === 'ru' ? gift.metaDescRu : gift.metaDescUk;

  return {
    title: truncateSeo(title, 54),
    description: truncateSeo(description, 155),
    alternates: { canonical, languages: buildHreflangAlternates(ukPath) },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: lang === 'ru' ? 'ru_UA' : 'uk_UA',
      type: 'website',
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export function buildGiftLandingPageData(slug: string, lang: 'uk' | 'ru'): ResolvedSeoPageData | null {
  const gift = findGiftLanding(slug);
  if (!gift) return null;

  const isRu = lang === 'ru';
  const homePrefix = isRu ? `${SITE_URL}/ru` : SITE_URL;
  const secMeta = getSectionMeta(gift.section);
  const stats = computeLandingStats(gift.categorySlug);
  const pageUrl = `${homePrefix}/podarunky/${gift.slug}`;

  const siblingGifts: SeoRelatedLinkGroup = {
    titleUk: 'Інші подарунки та приводи:',
    titleRu: 'Другие подарки и поводы:',
    items: GIFT_OCCASION_LANDINGS.filter((g) => g.slug !== gift.slug)
      .slice(0, 8)
      .map((g) => ({
        labelUk: g.crumbUk,
        labelRu: g.crumbRu,
        hrefUk: `/podarunky/${g.slug}`,
        hrefRu: `/ru/podarunky/${g.slug}`,
      })),
  };

  const cityShortcuts: SeoRelatedLinkGroup = {
    titleUk: 'Замовити з локальною доставкою у містах:',
    titleRu: 'Заказать с локальной доставкой по городам:',
    items: PROGRAMMATIC_CITIES.slice(0, 6).map((c) => ({
      labelUk: c.nameUk,
      labelRu: c.nameRu,
      hrefUk: `/misto/${c.slug}`,
      hrefRu: `/ru/misto/${c.slug}`,
    })),
  };

  const schemas = [
    generateCityCategoryItemListSchema(
      isRu ? gift.h1Ru : gift.h1Uk,
      isRu ? 'Украина' : 'Україна',
      stats.matchingMakers.slice(0, 10),
      lang
    ),
    generateFaqSchema(isRu ? gift.faqRu : gift.faqUk),
    generateBreadcrumbSchema([
      { name: isRu ? 'Крафтовые сладости Украины' : 'Крафтові солодощі України', url: homePrefix },
      { name: isRu ? secMeta.labelRu : secMeta.labelUk, url: isRu ? `${SITE_URL}${secMeta.hrefRu}` : `${SITE_URL}${secMeta.hrefUk}` },
      { name: isRu ? gift.crumbRu : gift.crumbUk, url: pageUrl },
    ]),
  ];

  return {
    schemas,
    initialSection: gift.section,
    initialCategory: gift.categorySlug,
    initialCity: 'all',
    initialVariantId: gift.variantId,
    initialLang: lang,
    seoOverride: {
      h1Uk: gift.h1Uk,
      h1Ru: gift.h1Ru,
      leadUk: gift.leadUk,
      leadRu: gift.leadRu,
      articleTitleUk: `Як обрати ${gift.crumbUk.toLowerCase()}: поради CrafoHab`,
      articleTitleRu: `Как выбрать ${gift.crumbRu.toLowerCase()}: советы CrafoHab`,
      articleUk: gift.articleUk,
      articleRu: gift.articleRu,
      faqUk: gift.faqUk,
      faqRu: gift.faqRu,
      statsBanner: formatSeoStatsBanner(stats),
      relatedLinks: [siblingGifts, cityShortcuts],
      breadcrumbs: [
        {
          labelUk: 'Крафтові солодощі України',
          labelRu: 'Крафтовые сладости Украины',
          hrefUk: '/',
          hrefRu: '/ru',
        },
        {
          labelUk: secMeta.labelUk,
          labelRu: secMeta.labelRu,
          hrefUk: secMeta.hrefUk,
          hrefRu: secMeta.hrefRu,
        },
        { labelUk: gift.crumbUk, labelRu: gift.crumbRu },
      ],
    },
  };
}

export function buildKatalogMetadata(slug: string, lang: 'uk' | 'ru' = 'uk'): Metadata {
  const path = lang === 'ru' ? `/ru/katalog/${slug}` : `/katalog/${slug}`;
  const url = `${SITE_URL}${path}`;
  const languages = buildHreflangAlternates(`/katalog/${slug}`);
  const cat = CATEGORIES.find((c) => c.slug === slug && c.slug !== 'all');
  if (cat) {
    const ru = CATEGORIES_RU[cat.slug];
    const title = lang === 'ru' && ru ? ru.seoH1Ru : cat.seoH1;
    const description = lang === 'ru' && ru ? ru.seoDescriptionRu : cat.seoDescription;
    return {
      title: truncateSeo(title, 54),
      description: truncateSeo(description, 155),
      alternates: { canonical: url, languages },
      openGraph: {
        title,
        description,
        url,
        siteName: SITE_NAME,
        locale: lang === 'ru' ? 'ru_UA' : 'uk_UA',
        type: 'website',
        images: [DEFAULT_OG_IMAGE],
      },
      twitter: {
        card: 'summary_large_image',
        title: truncateSeo(title, 60),
        description: truncateSeo(description, 155),
        images: [DEFAULT_OG_IMAGE.url],
      },
    };
  }

  const trend = findNicheTrendLanding(slug);
  if (trend) {
    const ru = NICHE_TRENDS_RU[trend.slug];
    const title = lang === 'ru' && ru ? ru.titleRu : trend.titleUk;
    const description = lang === 'ru' && ru ? ru.metaDescRu : trend.metaDescUk;
    return {
      title: truncateSeo(title, 54),
      description: truncateSeo(description, 155),
      alternates: { canonical: url, languages },
      openGraph: {
        title,
        description,
        url,
        siteName: SITE_NAME,
        locale: lang === 'ru' ? 'ru_UA' : 'uk_UA',
        type: 'website',
        images: [DEFAULT_OG_IMAGE],
      },
      twitter: {
        card: 'summary_large_image',
        title: truncateSeo(title, 60),
        description: truncateSeo(description, 155),
        images: [DEFAULT_OG_IMAGE.url],
      },
    };
  }

  return {};
}

export function buildKatalogPageData(
  slug: string,
  lang: 'uk' | 'ru' = 'uk'
): ResolvedSeoPageData | null {
  const url = `${SITE_URL}${lang === 'ru' ? '/ru' : ''}/katalog/${slug}`;
  const cat = CATEGORIES.find((c) => c.slug === slug && c.slug !== 'all');

  if (cat) {
    const ru = CATEGORIES_RU[cat.slug];
    const section =
      cat.slug === 'avtorski-torty-ta-deserty'
        ? 'cakes'
        : cat.slug === 'kraftovyi-zefir-ta-bukety'
        ? 'zefir'
        : 'chocolate';
    const secMeta = getSectionMeta(section);
    const stats = computeLandingStats(cat.slug as Exclude<CategorySlug, 'all'>);

    const trendCrossLinks: SeoRelatedLinkGroup = {
      titleUk: 'Спеціалізовані підбірки та тренди:',
      titleRu: 'Специализированные подборки и тренды:',
      items: NICHE_TREND_LANDINGS.slice(0, 6).map((t) => ({
        labelUk: t.crumbUk,
        labelRu: NICHE_TRENDS_RU[t.slug]?.crumbRu || t.crumbUk,
        hrefUk: `/katalog/${t.slug}`,
        hrefRu: `/ru/katalog/${t.slug}`,
      })),
    };

    return {
      schemas: [
        generateBreadcrumbSchema([
          {
            name: lang === 'ru' ? 'Крафтовые сладости Украины' : 'Крафтові солодощі України',
            url: lang === 'ru' ? `${SITE_URL}/ru` : SITE_URL,
          },
          {
            name: lang === 'ru' ? secMeta.labelRu : secMeta.labelUk,
            url: `${SITE_URL}${lang === 'ru' ? secMeta.hrefRu : secMeta.hrefUk}`,
          },
          { name: lang === 'ru' && ru ? ru.shortTitleRu : cat.shortTitle, url },
        ]),
      ],
      initialSection: section,
      initialCategory: cat.slug as CategorySlug,
      initialCity: 'all',
      initialLang: lang,
      seoOverride: {
        h1Uk: cat.seoH1,
        h1Ru: ru?.seoH1Ru,
        leadUk: cat.seoDescription,
        leadRu: ru?.seoDescriptionRu,
        articleTitleUk: cat.titleUk,
        articleTitleRu: ru?.titleRu,
        articleUk: cat.expertGuide,
        articleRu: ru?.expertGuideRu,
        statsBanner: formatSeoStatsBanner(stats),
        relatedLinks: [trendCrossLinks],
        breadcrumbs: [
          {
            labelUk: 'Крафтові солодощі України',
            labelRu: 'Крафтовые сладости Украины',
            hrefUk: '/',
            hrefRu: '/ru',
          },
          {
            labelUk: secMeta.labelUk,
            labelRu: secMeta.labelRu,
            hrefUk: secMeta.hrefUk,
            hrefRu: secMeta.hrefRu,
          },
          { labelUk: cat.shortTitle, labelRu: ru?.shortTitleRu },
        ],
      },
    };
  }

  const trend = findNicheTrendLanding(slug);
  if (!trend) return null;

  const ru = NICHE_TRENDS_RU[trend.slug];
  const secMeta = getSectionMeta(trend.section);
  const stats = computeLandingStats(trend.categorySlug);

  const siblingTrends: SeoRelatedLinkGroup = {
    titleUk: 'Схожі спеціалізовані підбірки:',
    titleRu: 'Похожие специализированные подборки:',
    items: NICHE_TREND_LANDINGS.filter((t) => t.slug !== trend.slug)
      .slice(0, 7)
      .map((t) => ({
        labelUk: t.crumbUk,
        labelRu: NICHE_TRENDS_RU[t.slug]?.crumbRu || t.crumbUk,
        hrefUk: `/katalog/${t.slug}`,
        hrefRu: `/ru/katalog/${t.slug}`,
      })),
  };

  const giftSuggestions: SeoRelatedLinkGroup = {
    titleUk: 'Популярні подарункові набори:',
    titleRu: 'Популярные подарочные наборы:',
    items: GIFT_OCCASION_LANDINGS.slice(0, 5).map((g) => ({
      labelUk: g.crumbUk,
      labelRu: g.crumbRu,
      hrefUk: `/podarunky/${g.slug}`,
      hrefRu: `/ru/podarunky/${g.slug}`,
    })),
  };

  return {
    schemas: [
      generateCityCategoryItemListSchema(
        lang === 'ru' && ru ? ru.h1Ru : trend.h1Uk,
        lang === 'ru' ? 'Украина' : 'Україна',
        stats.matchingMakers.slice(0, 10),
        lang
      ),
      generateFaqSchema(lang === 'ru' && ru ? ru.faqRu : trend.faqUk),
      generateBreadcrumbSchema([
        {
          name: lang === 'ru' ? 'Крафтовые сладости Украины' : 'Крафтові солодощі України',
          url: lang === 'ru' ? `${SITE_URL}/ru` : SITE_URL,
        },
        {
          name: lang === 'ru' ? secMeta.labelRu : secMeta.labelUk,
          url: `${SITE_URL}${lang === 'ru' ? secMeta.hrefRu : secMeta.hrefUk}`,
        },
        { name: lang === 'ru' && ru ? ru.crumbRu : trend.crumbUk, url },
      ]),
    ],
    initialSection: trend.section,
    initialCategory: trend.categorySlug,
    initialCity: 'all',
    initialVariantId: trend.variantId,
    initialLang: lang,
    seoOverride: {
      h1Uk: trend.h1Uk,
      h1Ru: ru?.h1Ru,
      leadUk: trend.leadUk,
      leadRu: ru?.leadRu,
      articleTitleUk: trend.articleTitleUk,
      articleTitleRu: ru?.articleTitleRu,
      articleUk: trend.articleUk,
      articleRu: ru?.articleRu,
      faqUk: trend.faqUk,
      faqRu: ru?.faqRu,
      statsBanner: formatSeoStatsBanner(stats),
      relatedLinks: [siblingTrends, giftSuggestions],
      breadcrumbs: [
        {
          labelUk: 'Крафтові солодощі України',
          labelRu: 'Крафтовые сладости Украины',
          hrefUk: '/',
          hrefRu: '/ru',
        },
        {
          labelUk: secMeta.labelUk,
          labelRu: secMeta.labelRu,
          hrefUk: secMeta.hrefUk,
          hrefRu: secMeta.hrefRu,
        },
        { labelUk: trend.crumbUk, labelRu: ru?.crumbRu },
      ],
    },
  };
}

const TOP5_SECTION_CITY_SLUGS = new Set(['kyiv', 'kharkiv', 'lviv', 'dnipro', 'odesa']);

export function buildMacroSectionHubData(
  section: Exclude<MacroSectionId, 'home'>,
  lang: 'uk' | 'ru'
): {
  schemas: Record<string, unknown>[];
  seoOverride: PageSeoOverride;
} {
  const isRu = lang === 'ru';
  const sectionMakers =
    section === 'cakes'
      ? MAKERS.filter((m) => m.categories.includes('avtorski-torty-ta-deserty'))
      : section === 'zefir'
      ? MAKERS.filter((m) => m.categories.includes('kraftovyi-zefir-ta-bukety'))
      : MAKERS.filter(
          (m) =>
            m.segment === 'bean-to-bar' ||
            m.segment === 'chocolatier-bonbons' ||
            m.segment === 'healthy-vegan' ||
            m.segment === 'flowers-berries-nuts'
        );

  const sectionPath = section === 'cakes' ? '/torty' : section === 'zefir' ? '/zefir' : '/shokolad';
  const sectionUrl = isRu ? `${SITE_URL}/ru${sectionPath}` : `${SITE_URL}${sectionPath}`;
  const homeUrl = isRu ? `${SITE_URL}/ru` : SITE_URL;

  const metaBySection = {
    chocolate: {
      crumbUk: 'Крафтовий шоколад та цукерки',
      crumbRu: 'Крафтовый шоколад и конфеты',
      h1Uk: 'Крафтовий шоколад, плитки та цукерки ручної роботи в Україні',
      h1Ru: 'Крафтовый шоколад, плитки и конфеты ручной работы в Украине',
      leadUk:
        'Обирайте потрібний формат — від плиток bean-to-bar і дубайського шоколаду до корпусних цукерок, шоколадних квітів та виробів без цукру — з чесним порівнянням вартості за 100 г і прямим замовленням.',
      leadRu:
        'Выбирайте нужный формат — от плиток bean-to-bar и дубайского шоколада до корпусных конфет, шоколадных цветов и изделий без сахара — с честным сравнением стоимости за 100 г и прямым заказом.',
      minPriceUah: 150,
      maxPriceUah: 1650,
      articleTitleUk: 'Як обрати справжній крафтовий шоколад і цукерки ручної роботи в Україні',
      articleTitleRu: 'Как выбрать настоящий крафтовый шоколад и конфеты ручной работы в Украине',
      articleUk:
        'Справжній крафтовий шоколад і корпусні цукерки виготовляють із натурального какао-масла або добірних какао-бобів Fino de Aroma та бельгійського кувертюру (Barry Callebaut, Valrhona, Veliche) без пальмової олії та замінників. На сторінках CrafoHab зібрані перевірені шоколатьє й виробництва bean-to-bar з усієї України: ви одразу бачите реальні ціни (від 150 до 1650 грн), фільтри «Без цукру / ПП» і «Нова Пошта», а замовляєте напряму на сайті чи у месенджері без комісій платформи.',
      articleRu:
        'Настоящий крафтовый шоколад и корпусные конфеты готовят из натурального какао-масла или отборных какао-бобов Fino de Aroma и бельгийского кувертюра (Barry Callebaut, Valrhona, Veliche) без пальмового масла и заменителей. На CrafoHab собраны проверенные шоколатье и производства bean-to-bar со всей Украины: вы сразу видите реальные цены (от 150 до 1650 грн), быстрые фильтры «Без сахара / ПП» и «Новая Почта», и заказываете напрямую у мастера с 0% комиссии.',
      faqUk: [
        {
          q: 'Скільки коштує крафтовий шоколад та цукерки ручної роботи?',
          a: 'Плитка ремісничого шоколаду (80–120 г) коштує в середньому 150–340 грн, дубайський шоколад із катаїфі — 240–650 грн, подарункові набори корпусних цукерок та трюфелів — 390–1180 грн, а букети з шоколадних квітів — 490–1650 грн.',
        },
        {
          q: 'Як відрізнити натуральний бельгійський шоколад від кондитерської глазурі?',
          a: 'У справжньому шоколаді на першому місці в складі зазначено какао терте й какао-масло без еквівалентів чи лауринових жирів. Усі майстерні цього розділу проходять ручну перевірку складу на CrafoHab.',
        },
        {
          q: 'Чи доставляють шоколадні набори Новою Поштою по Україні?',
          a: 'Так, понад 90% шоколадних майстерень щодня відправляють плитки, цукерки та шоколадні квіти Новою Поштою по всій Україні в захисному або термопакуванні.',
        },
        {
          q: 'Де замовити дубайський шоколад або солодощі без цукру напряму?',
          a: 'Скористайтеся вибором формату на цій сторінці або міськими розділами для Києва, Харкова, Дніпра, Львова й Одеси та кнопкою «🌿 Без цукру / ПП» у швидких фільтрах.',
        },
      ],
      faqRu: [
        {
          q: 'Сколько стоит крафтовый шоколад и конфеты ручной работы?',
          a: 'Плитка ремесленного шоколада (80–120 г) стоит в среднем 150–340 грн, дубайский шоколад с катаифи — 240–650 грн, подарочные коробки корпусных конфет и трюфелей — 390–1180 грн, а букеты из шоколадных цветов — 490–1650 грн.',
        },
        {
          q: 'Как отличить настоящий бельгийский шоколад от кондитерской глазури?',
          a: 'В натуральном шоколаде в составе указаны тертое какао и какао-масло без пальмовых жиров и эквивалентов. Мастерские каталога CrafoHab проверяются на чистоту рецептуры.',
        },
        {
          q: 'Отправляют ли шоколадные наборы Новой Почтой по Украине?',
          a: 'Да, свыше 90% шоколадных мастерских отправляют плитки, конфеты и шоколадные букеты Новой Почтой по всей Украине в ударопрочной и термоупаковке.',
        },
        {
          q: 'Где заказать дубайский шоколад или шоколад без сахара напрямую?',
          a: 'Выберите нужную рубрику вверху страницы или перейдите в подборку вашего города (Киев, Харьков, Днепр, Львов, Одесса) и используйте быстрый фильтр «🌿 Без сахара / ПП».',
        },
      ],
    },
    cakes: {
      crumbUk: 'Авторські торти на замовлення',
      crumbRu: 'Авторские торты на заказ',
      h1Uk: 'Авторські торти та бенто-торти на замовлення в Україні',
      h1Ru: 'Авторские торты и бенто-торты на заказ в Украине',
      leadUk:
        'Святкові мусові та бісквітні торти, бенто-торти з вашим написом (450–600 г), дитячі десерти та макарони з натуральних вершків 33% без рослинних замінників — напряму від перевірених кондитерських.',
      leadRu:
        'Праздничные муссовые и бисквитные торты, бенто-торты с вашей надписью (450–600 г), детские десерты и макароны из натуральных сливок 33% без заменителей — напрямую от проверенных кондитерских.',
      minPriceUah: 480,
      maxPriceUah: 2600,
      articleTitleUk: 'Ціни, вага та замовлення авторських і бенто-тортів по містах України',
      articleTitleRu: 'Цены, вес и заказ авторских и бенто-тортов по городам Украины',
      articleUk:
        'Для компактного подарунка найчастіше обирають бенто-торт вагою 450–600 г (на 1–4 людини, від 480–850 грн разом із боксом, свічкою та ложечкою), який у багатьох студіях Харкова, Києва, Дніпра, Одеси, Львова чи Вінниці можна замовити день у день. Для днів народжень, дитячих свят і весіль доступні повнорозмірні торти на замовлення вагою від 1,5 кг із прямим розрахунком із кондитером без націнок агрегаторів.',
      articleRu:
        'Для подарка чаще всего заказывают бенто-торт весом 450–600 г (на 1–4 человека, от 480–850 грн с боксом, свечкой и ложечкой), который во многих студиях Харькова, Киева, Днепра, Одессы, Львова и Винницы делают день в день. Для дней рождения, детских праздников и свадеб доступны торты на заказ весом от 1,5 кг с прямым общением с кондитером без комиссии платформ.',
      faqUk: [
        {
          q: 'Скільки коштує бенто-торт і святковий торт на замовлення?',
          a: 'Бенто-торт (450–600 г) коштує 480–850 грн залежно від міста та декору. Повнорозмірні авторські й дитячі торти стартують від 780–1200 грн/кг (орієнтовно 1400–2600 грн за торт 1,5–2 кг).',
        },
        {
          q: 'Чи можна замовити бенто-торт з індивідуальним написом день у день?',
          a: 'Так, у розділі працює швидкий фільтр «⚡ Терміново / в наявності», який одразу показує кондитерські з видачею на сьогодні у Харкові, Києві, Одесі, Вінниці, Дніпрі та Львові.',
        },
        {
          q: 'Як розрахувати вагу торта на певну кількість гостей?',
          a: 'Стандартний розрахунок — 150–200 г на гостя. Для 1–3 людей достатньо бенто-торта 450–600 г, для 6–8 гостей — 1,2–1,5 кг, для 10–15 гостей — 2–2,5 кг.',
        },
        {
          q: 'Як передати побажання одразу кільком кондитерським свого міста?',
          a: 'Натисніть «Сомельє» або залиште запит на індивідуальний торт із містом, датою та бюджетом — вільні студії самі надішлють варіанти декору й ціну.',
        },
      ],
      faqRu: [
        {
          q: 'Сколько стоит бенто-торт и праздничный торт на заказ?',
          a: 'Бенто-торт (450–600 г) стоит 480–850 грн в зависимости от города и рисунка. Полноразмерные авторские и детские торты — от 780–1200 грн/кг (ориентировочно 1400–2600 грн за торт 1,5–2 кг).',
        },
        {
          q: 'Можно ли заказать бенто-торт с индивидуальной надписью день в день?',
          a: 'Да, используйте быстрый фильтр «⚡ Срочно / в наличии» — он покажет кондитерские, которые принимают срочные заказы на сегодня.',
        },
        {
          q: 'Как рассчитать вес торта по количеству гостей?',
          a: 'Ориентируйтесь на 150–200 г на человека. Для 1–3 человек подходит бенто 450–600 г, для 6–8 гостей — 1,2–1,5 кг, для 10–15 гостей — 2–2,5 кг.',
        },
        {
          q: 'Есть ли наценка платформы при заказе через CrafoHab?',
          a: 'Нет, вы переходите напрямую на сайт, в Instagram, Viber или Telegram выбранной кондитерской — комиссия платформы 0%.',
        },
      ],
    },
    zefir: {
      crumbUk: 'Крафтовий зефір та букети',
      crumbRu: 'Крафтовый зефир и букеты',
      h1Uk: 'Крафтовий зефір, зефірні букети та ягідна пастила України',
      h1Ru: 'Крафтовый зефир, зефирные букеты и ягодная пастила Украины',
      leadUk:
        'Натуральні їстівні букети з півоній, троянд і тюльпанів, ягідний зефір на морському агар-агарі та зефір у бельгійському шоколаді напряму від перевірених майстерень України.',
      leadRu:
        'Натуральные съедобные букеты из пионов, роз и тюльпанов, ягодный зефир на морском агар-агаре и зефир в бельгийском шоколаде напрямую от проверенных мастерских Украины.',
      minPriceUah: 380,
      maxPriceUah: 1950,
      articleTitleUk: 'Все про зефірні букети та натуральний зефір ручної роботи',
      articleTitleRu: 'Все о зефирных букетах и натуральном зефире ручной работы',
      articleUk:
        'Крафтовий зефір та зефірні квіти готуються вручну зі свіжого яблучно-ягідного пюре (смородина, малина, полуниця, манго), пастеризованого білка та агар-агару зі зниженим вмістом цукру. На відміну від живих квітів, зефірний букет дарує і візуальний вау-ефект, і натуральний десерт: він зберігає ніжну текстуру 7–14 днів у герметичному пакуванні та без проблем доїжджає Новою Поштою по Україні.',
      articleRu:
        'Крафтовый зефир и зефирные цветы создаются вручную из натурального яблочно-ягодного пюре (смородина, малина, клубника, вишня), пастеризованного белка и морского агар-агара со сниженным содержанием сахара. Такой букет не вянет, хранит свежесть 7–14 дней в герметичной слюде или коробке и надежно доставляется как по городу, так и Новой Почтой по Украине.',
      faqUk: [
        {
          q: 'Скільки коштує зефірний букет і подарункова коробка зефіру?',
          a: 'Невеликі коробки та комплімент-букети стартують від 380–550 грн, стандартні букети середнього діаметра (20–26 см) — 650–1250 грн, пишні преміум-кошики з півоній і троянд — 1300–2200 грн.',
        },
        {
          q: 'Скільки зберігається зефірний букет ручної роботи?',
          a: 'У прозорій герметичній слюді чи закритому боксі крафтовий зефір на агар-агарі залишається м’яким і свіжим від 7 до 14 днів за кімнатної температури.',
        },
        {
          q: 'Чи доїде зефірний букет Новою Поштою в інше місто?',
          a: 'Так, зефір легкий і пружний: майстри фіксують підбукетник у жорсткій коробці, тому посилка безпечно доїжджає Новою Поштою за 1–2 дні.',
        },
        {
          q: 'Де знайти майстра зефірних букетів у своєму місті?',
          a: 'Оберіть своє місто у списку посилань нижче (Харків, Київ, Одеса, Дніпро, Львів, Полтава, Вінниця, Івано-Франківськ, Луцьк, Запоріжжя, Черкаси) та перейдіть до прямих контактів.',
        },
      ],
      faqRu: [
        {
          q: 'Сколько стоит зефирный букет и подарочная коробка зефира?',
          a: 'Мини-коробочки и комплименты стоят от 380–550 грн, классические букеты диаметром 20–26 см — 650–1250 грн, большие шляпные коробки и корзины пионов — 1300–2200 грн.',
        },
        {
          q: 'Сколько дней хранится зефирный букет ручной работы?',
          a: 'В герметичной пленке или коробке натуральный зефир на агар-агаре сохраняет нежную текстуру 7–14 дней при комнатной температуре (без холодильника).',
        },
        {
          q: 'Можно ли отправить зефирный букет Новой Почтой?',
          a: 'Да, зефирные цветы легкие и держат форму, а мастера жестко фиксируют букет внутри транспортировочной коробки — доставка занимает 1–2 дня по Украине.',
        },
        {
          q: 'Как выбрать мастера в своем городе без переплат?',
          a: 'Нажмите на ваш город в списке ниже (Харьков, Киев, Одесса, Днепр, Львов, Полтава, Винница, Ивано-Франковск, Луцк, Запорожье, Черкассы) — цены и контакты мастерских открыты напрямую.',
        },
      ],
    },
  }[section];

  const variants =
    section === 'cakes'
      ? CAKE_VARIANTS
      : section === 'zefir'
      ? ZEFIR_VARIANTS
      : CHOCOLATE_VARIANTS;

  const variantLinks: SeoRelatedLinkGroup = {
    titleUk: 'Підбірки та формати розділу:',
    titleRu: 'Подборки и форматы раздела:',
    items: variants.map((v) => ({
      labelUk: `${v.emoji} ${v.titleUk}`,
      labelRu: `${v.emoji} ${v.titleRu}`,
      hrefUk: `${sectionPath}/${v.slug}`,
      hrefRu: `/ru${sectionPath}/${v.slug}`,
    })),
  };

  const cityLinks: SeoRelatedLinkGroup = {
    titleUk: 'Оберіть своє місто:',
    titleRu: 'Выберите ваш город:',
    items: PROGRAMMATIC_CITIES.map((city) => {
      const subPath =
        section === 'zefir'
          ? 'zefirni-bukety'
          : section === 'cakes'
          ? TOP5_SECTION_CITY_SLUGS.has(city.slug)
            ? 'torty'
            : 'bento-torty'
          : TOP5_SECTION_CITY_SLUGS.has(city.slug)
          ? 'shokolad'
          : 'dubaiskyi-shokolad';
      const suffixUk =
        section === 'zefir'
          ? 'зефірні букети'
          : section === 'cakes'
          ? TOP5_SECTION_CITY_SLUGS.has(city.slug)
            ? 'торти на замовлення'
            : 'бенто-торти'
          : TOP5_SECTION_CITY_SLUGS.has(city.slug)
          ? 'крафтовий шоколад'
          : 'дубайський шоколад';
      const suffixRu =
        section === 'zefir'
          ? 'зефирные букеты'
          : section === 'cakes'
          ? TOP5_SECTION_CITY_SLUGS.has(city.slug)
            ? 'торты на заказ'
            : 'бенто-торты'
          : TOP5_SECTION_CITY_SLUGS.has(city.slug)
          ? 'крафтовый шоколад'
          : 'дубайский шоколад';
      return {
        labelUk: `${city.nameUk} — ${suffixUk}`,
        labelRu: `${city.nameRu} — ${suffixRu}`,
        hrefUk: `/misto/${city.slug}/${subPath}`,
        hrefRu: `/ru/misto/${city.slug}/${subPath}`,
      };
    }),
  };

  const itemListName = isRu ? metaBySection.h1Ru : metaBySection.h1Uk;
  const faqList = isRu ? metaBySection.faqRu : metaBySection.faqUk;

  return {
    schemas: [
      generateCityCategoryItemListSchema(
        itemListName,
        isRu ? 'Украина' : 'Україна',
        sectionMakers.slice(0, 15),
        lang
      ),
      generateFaqSchema(faqList),
      generateBreadcrumbSchema([
        {
          name: isRu ? 'Крафтовые сладости Украины' : 'Крафтові солодощі України',
          url: homeUrl,
        },
        {
          name: isRu ? metaBySection.crumbRu : metaBySection.crumbUk,
          url: sectionUrl,
        },
      ]),
    ],
    seoOverride: {
      h1Uk: metaBySection.h1Uk,
      h1Ru: metaBySection.h1Ru,
      leadUk: metaBySection.leadUk,
      leadRu: metaBySection.leadRu,
      breadcrumbs: [
        {
          labelUk: 'Крафтові солодощі України',
          labelRu: 'Крафтовые сладости Украины',
          hrefUk: '/',
          hrefRu: '/ru',
        },
        {
          labelUk: metaBySection.crumbUk,
          labelRu: metaBySection.crumbRu,
          hrefUk: sectionPath,
          hrefRu: `/ru${sectionPath}`,
        },
      ],
      statsBanner: {
        makersCount: sectionMakers.length,
        minPriceUah: metaBySection.minPriceUah,
        maxPriceUah: metaBySection.maxPriceUah,
      },
      articleTitleUk: metaBySection.articleTitleUk,
      articleTitleRu: metaBySection.articleTitleRu,
      articleUk: metaBySection.articleUk,
      articleRu: metaBySection.articleRu,
      faqUk: metaBySection.faqUk,
      faqRu: metaBySection.faqRu,
      relatedLinks: [variantLinks, cityLinks],
    },
  };
}
