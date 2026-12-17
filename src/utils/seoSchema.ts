import { ChocolateProduct, CraftMaker, getPricePer100g } from '@/data/chocolateData';
import type { BlogArticle } from '@/data/blogData';
import { SITE_EMAIL, SITE_NAME, SITE_URL, toAbsoluteUrl } from '@/lib/siteConfig';

function getValidPhone(phone?: string): string | undefined {
  if (!phone || phone.startsWith('Замовлення')) return undefined;
  return phone;
}

export function generateGlobalEntityGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: 'CrafoHab Україна',
        url: SITE_URL,
        email: SITE_EMAIL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/images/catalog/crafo-single-photo.jpg`,
        },
        description:
          'Каталог перевірених українських майстерень крафтового шоколаду, авторських тортів і зефіру ручної роботи.',
        areaServed: {
          '@type': 'Country',
          name: 'Ukraine',
        },
        sameAs: ['https://crafo.com.ua', 'https://instagram.com/crafo.choco'],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+380954002027',
          email: SITE_EMAIL,
          contactType: 'customer service',
          areaServed: 'UA',
          availableLanguage: ['Ukrainian', 'Russian'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'CrafoHab — Каталог крафтового шоколаду, зефіру та тортів України',
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
        inLanguage: 'uk-UA',
      },
    ],
  };
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    email: SITE_EMAIL,
    logo: `${SITE_URL}/images/catalog/crafo-single-photo.jpg`,
    description:
      'Каталог перевірених українських майстерень крафтового шоколаду, авторських тортів і зефіру ручної роботи.',
    sameAs: ['https://crafo.com.ua', 'https://instagram.com/crafo.choco'],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+380954002027',
      email: SITE_EMAIL,
      contactType: 'customer service',
      areaServed: 'UA',
      availableLanguage: ['Ukrainian', 'Russian'],
    },
  };
}

export function generateLocalBusinessSchema(maker: CraftMaker) {
  const validPhone = getValidPhone(maker.phone);
  return {
    '@context': 'https://schema.org',
    '@type': 'Bakery',
    name: maker.name,
    image: toAbsoluteUrl(maker.imageUrl),
    ...(validPhone ? { telephone: validPhone } : {}),
    url: maker.websiteUrl,
    address: {
      '@type': 'PostalAddress',
      addressLocality: maker.city,
      addressCountry: 'UA',
      streetAddress: maker.address || maker.city,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: maker.rating || 4.95,
      reviewCount: maker.reviewsCount || 48,
      bestRating: 5,
      worstRating: 1,
    },
    priceRange: '₴₴',
  };
}

export function generateMakerProfileSchema(
  maker: CraftMaker,
  makerProducts: ChocolateProduct[],
  cityHub?: { slug: string; cityNameUk: string; cityNameRu?: string },
  faqList?: { q: string; a: string }[],
  lang: 'uk' | 'ru' = 'uk',
  ruOverride?: { name?: string; description?: string; city?: string; address?: string }
) {
  const isRu = lang === 'ru';
  const prefix = isRu ? '/ru' : '';
  const profileUrl = `${SITE_URL}${prefix}/maysternya/${maker.slug}`;
  const validPhone = getValidPhone(maker.phone);
  const sameAs = Array.from(
    new Set([maker.websiteUrl, maker.instagramUrl].filter((v): v is string => Boolean(v)))
  );

  const dispName = isRu && ruOverride?.name ? ruOverride.name : maker.name;
  const dispDesc = isRu && ruOverride?.description ? ruOverride.description : maker.description;
  const dispCity = isRu && ruOverride?.city ? ruOverride.city : maker.city;
  const dispAddr = isRu && ruOverride?.address ? ruOverride.address : maker.address;

  const sectionCrumb =
    maker.segment === 'custom-cakes-pastry'
      ? {
          name: isRu ? 'Авторские торты на заказ' : 'Авторські торти на замовлення',
          url: `${SITE_URL}${prefix}/torty`,
        }
      : maker.segment === 'craft-zefir-pastila'
      ? {
          name: isRu ? 'Крафтовый зефир и букеты' : 'Крафтовий зефір та букети',
          url: `${SITE_URL}${prefix}/zefir`,
        }
      : {
          name: isRu ? 'Крафтовый шоколад и конфеты' : 'Крафтовий шоколад та цукерки',
          url: `${SITE_URL}${prefix}/shokolad`,
        };

  const breadcrumbTrail = [
    {
      name: isRu ? 'Крафтовые сладости Украины' : 'Крафтові солодощі України',
      item: isRu ? `${SITE_URL}/ru` : SITE_URL,
    },
    {
      name: isRu ? 'Каталог мастерских Украины' : 'Каталог майстерень України',
      item: `${SITE_URL}${prefix}/maysternya`,
    },
    { name: sectionCrumb.name, item: sectionCrumb.url },
    ...(cityHub
      ? [
          {
            name: isRu && cityHub.cityNameRu ? cityHub.cityNameRu : cityHub.cityNameUk,
            item: `${SITE_URL}${prefix}/misto/${cityHub.slug}`,
          },
        ]
      : []),
    { name: dispName, item: profileUrl },
  ];

  const graph: Record<string, unknown>[] = [
    {
      '@type': maker.segment === 'custom-cakes-pastry' ? 'Bakery' : 'FoodEstablishment',
      '@id': `${profileUrl}#business`,
      name: dispName,
      description: dispDesc,
      image: [toAbsoluteUrl(maker.imageUrl)],
      url: profileUrl,
      sameAs,
      ...(validPhone ? { telephone: validPhone } : {}),
      address: {
        '@type': 'PostalAddress',
        addressLocality: dispCity,
        streetAddress: dispAddr || dispCity,
        addressCountry: 'UA',
      },
      foundingDate: String(maker.foundedYear),
      areaServed: 'UA',
      priceRange: '₴₴',
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: maker.rating || 4.95,
        reviewCount: maker.reviewsCount || 48,
        bestRating: 5,
        worstRating: 1,
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbTrail.map((entry, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: entry.name,
        item: entry.item,
      })),
    },
  ];

  if (makerProducts.length > 0) {
    graph.push({
      '@type': 'ItemList',
      name: isRu ? `Ассортимент мастерской ${dispName}` : `Асортимент майстерні ${dispName}`,
      numberOfItems: makerProducts.length,
      itemListElement: makerProducts.map((product, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Product',
          name: product.title,
          image: toAbsoluteUrl(product.imageUrl),
          description: isRu
            ? `${product.expertVerdict} Подсластитель: ${product.sweetener}. Цена за 100 г: ${getPricePer100g(product.priceUah, product.weightGrams)} грн.`
            : `${product.expertVerdict} Підсолоджувач: ${product.sweetener}. Ціна за 100 г: ${getPricePer100g(product.priceUah, product.weightGrams)} грн.`,
          brand: {
            '@type': 'Brand',
            name: dispName,
          },
          offers: {
            '@type': 'AggregateOffer',
            priceCurrency: 'UAH',
            lowPrice: product.priceUah,
            highPrice: Math.round(product.priceUah * (product.offersCount > 1 ? 1.35 : 1.15)),
            offerCount: product.offersCount,
            availability: 'https://schema.org/InStock',
          },
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: product.rating,
            reviewCount: product.reviewsCount,
            bestRating: 5,
            worstRating: 1,
          },
        },
      })),
    });
  }

  if (faqList && faqList.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqList.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function generateCityCategoryItemListSchema(
  title: string,
  city: string,
  makers: CraftMaker[],
  lang: 'uk' | 'ru' = 'uk'
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: title,
    description:
      lang === 'ru'
        ? `Лучшие проверенные мастерские (${city}): сравнение, рейтинги и прямой заказ.`
        : `Кращі перевірені майстерні (${city}): порівняння, рейтинги та пряме замовлення.`,
    itemListElement: makers.slice(0, 10).map((m, idx) => {
      const validPhone = getValidPhone(m.phone);
      return {
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'LocalBusiness',
          name: m.name,
          url: `${SITE_URL}/maysternya/${m.slug}`,
          image: toAbsoluteUrl(m.imageUrl),
          ...(validPhone ? { telephone: validPhone } : {}),
          address: {
            '@type': 'PostalAddress',
            addressLocality: m.city,
            addressCountry: 'UA',
          },
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: m.rating || 4.9,
            reviewCount: m.reviewsCount || 35,
            bestRating: 5,
            worstRating: 1,
          },
        },
      };
    }),
  };
}

export function generateFaqSchema(faqList: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqList.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

export function generateBlogArticleSchema(
  article: BlogArticle,
  lang: 'uk' | 'ru' = 'uk',
  categoryCrumb?: { name: string; url: string }
) {
  const isRu = lang === 'ru';
  const articleUrl = isRu
    ? `${SITE_URL}/ru/blog/${article.slug}`
    : `${SITE_URL}/blog/${article.slug}`;
  const blogIndexUrl = isRu ? `${SITE_URL}/ru/blog` : `${SITE_URL}/blog`;
  const homeUrl = isRu ? `${SITE_URL}/ru` : SITE_URL;
  const headline = isRu ? article.titleRu : article.titleUk;
  const description = isRu ? article.excerptRu : article.excerptUk;

  const breadcrumbTrail = [
    {
      name: isRu ? 'Крафтовые сладости Украины' : 'Крафтові солодощі України',
      item: homeUrl,
    },
    {
      name: isRu ? 'Блог о крафтовых сладостях' : 'Блог про крафтові солодощі',
      item: blogIndexUrl,
    },
    ...(categoryCrumb ? [{ name: categoryCrumb.name, item: categoryCrumb.url }] : []),
    { name: headline, item: articleUrl },
  ];

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Article',
      '@id': `${articleUrl}#article`,
      headline,
      description,
      image: [toAbsoluteUrl(article.heroImage)],
      datePublished: article.publishedAt,
      dateModified: article.publishedAt,
      inLanguage: isRu ? 'ru-UA' : 'uk-UA',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': articleUrl,
      },
      author: {
        '@id': `${SITE_URL}/#organization`,
      },
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbTrail.map((entry, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: entry.name,
        item: entry.item,
      })),
    },
  ];

  if (article.faq.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: article.faq.map((f) => ({
        '@type': 'Question',
        name: isRu ? f.qRu : f.qUk,
        acceptedAnswer: {
          '@type': 'Answer',
          text: isRu ? f.aRu : f.aUk,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
