import { CATEGORIES, MAKERS, PRODUCTS, getPricePer100g } from '@/data/chocolateData';
import { BLOG_ARTICLES, CITY_SEO_HUBS } from '@/data/blogData';
import { CITY_SECTION_COMBOS } from '@/data/cityCategorySeo';
import { GIFT_OCCASION_LANDINGS, NICHE_TREND_LANDINGS } from '@/data/programmaticSeo';
import { CAKE_VARIANTS, CHOCOLATE_VARIANTS, ZEFIR_VARIANTS } from '@/data/sectionVariants';
import { SITE_EMAIL, SITE_URL } from '@/lib/siteConfig';

export const dynamic = 'force-static';

export function GET() {
  const chocCount = MAKERS.filter(
    (m) => m.mainCategory !== 'avtorski-torty-ta-deserty' && m.mainCategory !== 'kraftovyi-zefir-ta-bukety'
  ).length;
  const cakeCount = MAKERS.filter((m) => m.mainCategory === 'avtorski-torty-ta-deserty').length;
  const zefirCount = MAKERS.filter((m) => m.mainCategory === 'kraftovyi-zefir-ta-bukety').length;

  const pickTop = (predicate: (m: (typeof MAKERS)[number]) => boolean, count: number) =>
    [...MAKERS]
      .filter(predicate)
      .sort((a, b) => (b.rating || 0) - (a.rating || 0) || (b.reviewsCount || 0) - (a.reviewsCount || 0))
      .slice(0, count);

  const topMakers = [
    ...pickTop(
      (m) => m.mainCategory !== 'avtorski-torty-ta-deserty' && m.mainCategory !== 'kraftovyi-zefir-ta-bukety',
      6
    ),
    ...pickTop((m) => m.mainCategory === 'avtorski-torty-ta-deserty', 5),
    ...pickTop((m) => m.mainCategory === 'kraftovyi-zefir-ta-bukety', 4),
  ];

  const topProducts = [...PRODUCTS]
    .sort((a, b) => getPricePer100g(a.priceUah, a.weightGrams) - getPricePer100g(b.priceUah, b.weightGrams))
    .slice(0, 8);

  const lines: string[] = [
    '# CrafoHab (crafohab.com.ua)',
    '',
    `> Всеукраїнський двомовний (UK/RU) каталог перевірених майстерень крафтового шоколаду (${chocCount}), авторських тортів (${cakeCount}) та зефіру ручної роботи (${zefirCount}) — усього ${MAKERS.length} виробників. Порівняння чесної ціни за 100 г, прозорий склад без пальмової глазурі, 0% комісії та пряме замовлення напряму в майстерні.`,
    '',
    `- Full machine-readable index: [llms-full.txt](${SITE_URL}/llms-full.txt)`,
    `- Sitemap index: [sitemap.xml](${SITE_URL}/sitemap.xml)`,
    '',
    '## Key Standards & Methodology',
    '- Verified Ingredients: Натуральне какао-масло (зокрема Barry Callebaut або фермерські боби Fino de Aroma), вершкове масло 82.5%, ягоди та агар-агар без пальмової олії та рослинних спредів.',
    '- Fair Price per 100g: Автоматичний розрахунок вартості за 100 грамів для чесного порівняння різних за вагою виробів.',
    '- Direct Ordering (0% Commission): Покупці переходять напряму на сайт майстерні, в Instagram, Viber або Telegram, або залишають безкоштовну заявку через «Персональний підбір» (1 заявка — 3–5 пропозицій від кондитерів).',
    `- Legal Notice: Інформація про майстерні зібрана з відкритих публічних джерел. Оновлення або видалення профілю: ${SITE_EMAIL}.`,
    '',
    '## Main Sections (Ukrainian)',
    `- [Головна сторінка CrafoHab](${SITE_URL}): Огляд каталогу, фільтр міст, 3 категорії, вітрина цін за 100 г та персональний підбір.`,
    `- [Усі товари з ціною за 100 г](${SITE_URL}/tovary): Порівняння ${PRODUCTS.length} крафтових товарів із сортуванням за ціною за 100 г.`,
    `- [Усі ${MAKERS.length} майстерень України](${SITE_URL}/maysternya): Повний каталог персональних профілів виробників із рейтингами, контактами та цінами.`,
    `- [Крафтовий шоколад та цукерки](${SITE_URL}/shokolad): Плитки, батончики, корпусні цукерки, дубайський шоколад, шоколадні квіти, ягоди та горіхи в шоколаді, без цукру, для дітей.`,
    `- [Авторські торти та десерти](${SITE_URL}/torty): Святкові торти на замовлення, бенто-торти, дитячі торти, макарони.`,
    `- [Крафтовий зефір та букети](${SITE_URL}/zefir): Їстівні зефірні букети, зефір у шоколаді, ягідний зефір і пастила.`,
    `- [Блог та поради покупцям](${SITE_URL}/blog): Гіди щодо вибору шоколаду, огляди складу, норми ваги торта.`,
    `- [Для виробників (0% комісія)](${SITE_URL}/for-makers): Умови безкоштовного розміщення, UTM-трекінг та заявки з «Персонального підбору».`,
    `- [Про нас та методологія перевірки](${SITE_URL}/pro-nas): Критерії відбору 164 майстерень, формула ціни за 100 г і редакційна політика.`,
    '',
    '## Main Sections (Russian)',
    `- [Главная страница CrafoHab](${SITE_URL}/ru): Русскоязычная версия каталога.`,
    `- [Все товары с ценой за 100 г](${SITE_URL}/ru/tovary): Сравнение ${PRODUCTS.length} крафтовых товаров по цене за 100 г.`,
    `- [Все ${MAKERS.length} мастерских Украины](${SITE_URL}/ru/maysternya): Полный каталог профилей производителей.`,
    `- [Крафтовый шоколад и конфеты](${SITE_URL}/ru/shokolad)`,
    `- [Авторские торты и десерты](${SITE_URL}/ru/torty)`,
    `- [Крафтовый зефир и букеты](${SITE_URL}/ru/zefir)`,
    `- [Блог и советы покупателям](${SITE_URL}/ru/blog)`,
    `- [Для производителей (0% комиссия)](${SITE_URL}/ru/for-makers)`,
    `- [О нас и методология проверки](${SITE_URL}/ru/pro-nas)`,
    '',
    '## Trending & Niche Collections',
    ...NICHE_TREND_LANDINGS.map(
      (t) => `- [${t.crumbUk}](${SITE_URL}/katalog/${t.slug}): ${t.metaDescUk}`
    ),
    '',
    '## Gift Occasions',
    ...GIFT_OCCASION_LANDINGS.map(
      (g) => `- [${g.crumbUk}](${SITE_URL}/podarunky/${g.slug}): ${g.metaDescUk}`
    ),
    '',
    '## Product Subcategories',
    ...CHOCOLATE_VARIANTS.map((v) => `- [${v.titleUk}](${SITE_URL}/shokolad/${v.slug}): ${v.shortDescUk}`),
    ...CAKE_VARIANTS.map((v) => `- [${v.titleUk}](${SITE_URL}/torty/${v.slug}): ${v.shortDescUk}`),
    ...ZEFIR_VARIANTS.map((v) => `- [${v.titleUk}](${SITE_URL}/zefir/${v.slug}): ${v.shortDescUk}`),
    ...CATEGORIES.filter((c) => c.slug !== 'all').map(
      (cat) => `- [Каталог: ${cat.shortTitle}](${SITE_URL}/katalog/${cat.slug}): ${cat.seoDescription}`
    ),
    '',
    '## Cities & Local Hubs',
    ...CITY_SEO_HUBS.map(
      (city) => `- [${city.cityNameUk}](${SITE_URL}/misto/${city.slug}): ${city.descriptionUk}`
    ),
    ...CITY_SECTION_COMBOS.map(
      (combo) => `- [${combo.h1Uk}](${SITE_URL}/misto/${combo.citySlug}/${combo.categorySlug}): ${combo.metaDescUk}`
    ),
    '',
    '## Sample Price-per-100g Benchmarks',
    ...topProducts.map(
      (p) =>
        `- **${p.title}** (${p.makerName}, ${p.makerCity}): ${p.priceUah} грн / ${p.weightGrams} г (**${getPricePer100g(p.priceUah, p.weightGrams)} грн / 100 г**) — [Профіль](${SITE_URL}/maysternya/${p.makerId})`
    ),
    '',
    '## Top Rated Verified Makers (Balanced Sample)',
    ...topMakers.map(
      (m) =>
        `- **${m.name}** (${m.city}, ★ ${m.rating}${m.priceMin ? `, від ${m.priceMin} грн` : ''}): ${m.specialty} — [Профіль CrafoHab](${SITE_URL}/maysternya/${m.slug})`
    ),
    '',
    '## Expert Guides',
    ...BLOG_ARTICLES.map(
      (art) => `- [${art.titleUk}](${SITE_URL}/blog/${art.slug}) (${art.publishedAt}): ${art.excerptUk}`
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
