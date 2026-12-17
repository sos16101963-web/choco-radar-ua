import { ChocolateProduct, CraftMaker, getPricePer100g } from '@/data/chocolateData';
import type { BlogArticle } from '@/data/blogData';
import { SITE_EMAIL, SITE_NAME, SITE_URL, toAbsoluteUrl } from '@/lib/siteConfig';

function getValidPhone(phone?: string): string | undefined {
  if (!phone || phone.startsWith('Замовлення')) return undefined;
  const cleaned = phone
    .replace(/\s*\([^0-9)]*\)\s*/g, ' ')
    .split(',')[0]
    .replace(/\s*\([^)]*$/, '')
    .replace(/\s+/g, ' ')
    .trim();
  const digits = cleaned.replace(/[^\d]/g, '');
  if (digits.length < 9) return undefined;
  return cleaned;
}

export function generateGlobalEntityGraph(lang: 'uk' | 'ru' = 'uk') {
  const isRu = lang === 'ru';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: isRu ? 'CrafoHab Украина' : 'CrafoHab Україна',
        url: SITE_URL,
        email: SITE_EMAIL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/icon`,
        },
        description: isRu
          ? 'Каталог проверенных украинских мастерских крафтового шоколада, авторских тортов и зефира ручной работы с честным сравнением цены за 100 г и 0% комиссии.'
          : 'Каталог перевірених українських майстерень крафтового шоколаду, авторських тортів і зефіру ручної роботи з чесним порівнянням ціни за 100 г та 0% комісії.',
        knowsAbout: [
          'Craft chocolate Ukraine',
          'Bean-to-bar chocolate',
          'Custom cakes and bento cakes',
          'Handmade zefir bouquets',
          'Belgian chocolate Callebaut',
          'Dubai pistachio kataifi chocolate',
        ],
        areaServed: {
          '@type': 'Country',
          name: 'Ukraine',
        },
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
        url: isRu ? `${SITE_URL}/ru` : SITE_URL,
        name: isRu
          ? 'CrafoHab — Каталог крафтового шоколада, зефира и тортов Украины'
          : 'CrafoHab — Каталог крафтового шоколаду, зефіру та тортів України',
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
        inLanguage: isRu ? 'ru-UA' : 'uk-UA',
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
    logo: `${SITE_URL}/icon`,
    description:
      'Каталог перевірених українських майстерень крафтового шоколаду, авторських тортів і зефіру ручної роботи.',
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
      ...(maker.rating && maker.reviewsCount && maker.reviewsCount > 0
        ? {
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: maker.rating,
              reviewCount: maker.reviewsCount,
              bestRating: 5,
              worstRating: 1,
            },
          }
        : {}),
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
          offers:
            product.offersCount > 1
              ? {
                  '@type': 'AggregateOffer',
                  priceCurrency: 'UAH',
                  lowPrice: product.priceUah,
                  offerCount: product.offersCount,
                  availability: 'https://schema.org/InStock',
                }
              : {
                  '@type': 'Offer',
                  priceCurrency: 'UAH',
                  price: product.priceUah,
                  availability: 'https://schema.org/InStock',
                  url: profileUrl,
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
          url: `${SITE_URL}${lang === 'ru' ? '/ru' : ''}/maysternya/${m.slug}`,
          image: toAbsoluteUrl(m.imageUrl),
          ...(validPhone ? { telephone: validPhone } : {}),
          address: {
            '@type': 'PostalAddress',
            addressLocality: m.city,
            addressCountry: 'UA',
          },
      ...(m.rating && m.reviewsCount && m.reviewsCount > 0
            ? {
                aggregateRating: {
                  '@type': 'AggregateRating',
                  ratingValue: m.rating,
                  reviewCount: m.reviewsCount,
                  bestRating: 5,
                  worstRating: 1,
                },
              }
            : {}),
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
      dateModified: article.updatedAt || article.publishedAt,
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

export interface ProductSchemaItem {
  id: string;
  titleUk: string;
  titleRu: string;
  makerName: string;
  makerSlug: string;
  priceUah: number;
  weightGrams: number;
  pricePer100g: number;
  imageUrl: string;
}

export function generateProductsCatalogSchema(
  items: ProductSchemaItem[],
  lang: 'uk' | 'ru' = 'uk'
) {
  const isRu = lang === 'ru';
  const pageUrl = isRu ? `${SITE_URL}/ru/tovary` : `${SITE_URL}/tovary`;
  const homeUrl = isRu ? `${SITE_URL}/ru` : SITE_URL;
  const pageName = isRu
    ? 'Все крафтовые товары с честной ценой за 100 г'
    : 'Усі крафтові товари з чесною ціною за 100 г';

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: pageName,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        inLanguage: isRu ? 'ru-UA' : 'uk-UA',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: isRu ? 'Крафтовые сладости Украины' : 'Крафтові солодощі України',
            item: homeUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: isRu ? 'Товары с ценой за 100 г' : 'Товари з ціною за 100 г',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'ItemList',
        name: pageName,
        numberOfItems: items.length,
        itemListElement: items.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Product',
            name: isRu ? item.titleRu : item.titleUk,
            image: toAbsoluteUrl(item.imageUrl),
            brand: { '@type': 'Brand', name: item.makerName },
            weight: {
              '@type': 'QuantitativeValue',
              value: item.weightGrams,
              unitCode: 'GRM',
            },
            offers: {
              '@type': 'Offer',
              priceCurrency: 'UAH',
              price: item.priceUah,
              availability: 'https://schema.org/InStock',
              url: `${SITE_URL}${isRu ? '/ru' : ''}/maysternya/${item.makerSlug}`,
              priceSpecification: {
                '@type': 'UnitPriceSpecification',
                price: item.pricePer100g,
                priceCurrency: 'UAH',
                referenceQuantity: {
                  '@type': 'QuantitativeValue',
                  value: 100,
                  unitCode: 'GRM',
                },
              },
            },
          },
        })),
      },
    ],
  };
}
