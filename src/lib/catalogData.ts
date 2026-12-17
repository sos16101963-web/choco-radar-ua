import { CraftMaker, MAKERS, PRODUCTS, getPricePer100g } from '@/data/chocolateData';
import { MAKERS_RU } from '@/data/makersRu';
import type { MacroSectionId } from '@/data/sectionVariants';
import {
  cleanDisplayName,
  localizeText,
  type CatalogCityCount,
  type CatalogMaker,
  type CatalogSummary,
} from './homePreviewData';
import type { CatalogProductItem } from '@/components/ProductsCatalogClient';

const RAW_CITIES: { id: string; uk: string; ru: string }[] = [
  { id: 'all', uk: 'Вся Україна', ru: 'Вся Украина' },
  { id: 'Київ', uk: 'Київ', ru: 'Киев' },
  { id: 'Львів', uk: 'Львів', ru: 'Львов' },
  { id: 'Одеса', uk: 'Одеса', ru: 'Одесса' },
  { id: 'Дніпро', uk: 'Дніпро', ru: 'Днепр' },
  { id: 'Харків', uk: 'Харків', ru: 'Харьков' },
  { id: 'Запоріжжя', uk: 'Запоріжжя', ru: 'Запорожье' },
  { id: 'Івано-Франківськ', uk: 'Івано-Франківськ', ru: 'Ивано-Франковск' },
  { id: 'Чернівці', uk: 'Чернівці', ru: 'Черновцы' },
  { id: 'Тернопіль', uk: 'Тернопіль', ru: 'Тернополь' },
  { id: 'Вінниця', uk: 'Вінниця', ru: 'Винница' },
  { id: 'Полтава', uk: 'Полтава', ru: 'Полтава' },
  { id: 'Луцьк', uk: 'Луцьк', ru: 'Луцк' },
  { id: 'Черкаси', uk: 'Черкаси', ru: 'Черкассы' },
  { id: 'Хмельницький', uk: 'Хмельницький', ru: 'Хмельницкий' },
  { id: 'Рівне', uk: 'Рівне', ru: 'Ровно' },
  { id: 'Житомир', uk: 'Житомир', ru: 'Житомир' },
  { id: 'Чернігів', uk: 'Чернігів', ru: 'Чернигов' },
  { id: 'Суми', uk: 'Суми', ru: 'Сумы' },
  { id: 'Кропивницький', uk: 'Кропивницький', ru: 'Кропивницкий' },
  { id: 'Миколаїв', uk: 'Миколаїв', ru: 'Николаев' },
  { id: 'Ужгород', uk: 'Ужгород', ru: 'Ужгород' },
  { id: 'Кременчук', uk: 'Кременчук', ru: 'Кременчуг' },
  { id: 'Ковель', uk: 'Ковель', ru: 'Ковель' },
];

function isCityMatch(m: CraftMaker, cityId: string): boolean {
  if (cityId === 'all') return true;
  const needle = cityId.toLowerCase();
  const c = (m.city || '').toLowerCase();
  const r = (m.regionCity || '').toLowerCase();
  return c.includes(needle) || r.includes(needle);
}

const productPricesByMaker = new Map<string, { min: number; max: number }>();
for (const p of PRODUCTS) {
  if (typeof p.priceUah !== 'number' || p.priceUah <= 0) continue;
  const existing = productPricesByMaker.get(p.makerId);
  if (!existing) {
    productPricesByMaker.set(p.makerId, { min: p.priceUah, max: p.priceUah });
  } else {
    if (p.priceUah < existing.min) existing.min = p.priceUah;
    if (p.priceUah > existing.max) existing.max = p.priceUah;
  }
}

export function toCatalogMaker(m: CraftMaker): CatalogMaker {
  const productPrice = productPricesByMaker.get(m.id);
  const effectivePriceMin =
    typeof m.priceMin === 'number' ? m.priceMin : productPrice?.min;
  const effectivePriceMax =
    typeof m.priceMax === 'number'
      ? m.priceMax
      : productPrice && productPrice.max > (effectivePriceMin ?? 0)
      ? productPrice.max
      : undefined;

  const textBlob = [
    m.name,
    m.specialty,
    m.description,
    m.shippingNote,
    m.address,
    ...(m.badges || []),
    ...(m.cacaoOrigin || []),
  ]
    .join(' ')
    .toLowerCase();

  const hasNovaPoshta =
    /нов(ою|а)\s*пошт|\bнп\b|по\s+всій\s+україні|по\s+україні|відправка\s+по\s+україні|доставка\s+по\s+україні/i.test(
      textBlob
    );
  const isSameDay =
    /день\s+у\s+день|на\s+сьогодні|термінов|сьогодні|у\s+наявності|в\s+наявності|експрес|за\s+1\s+день|24\s*год|фірмов\w*\s+магазин|бутік|кав['’]ярн|точк[аи]\s+видачі|точками\s+видачі|шоурум/i.test(
      textBlob
    );
  const isSugarFree =
    m.segment === 'healthy-vegan' ||
    m.categories.includes('bez-tsukru-ta-vegan') ||
    /без\s+цукру|зниженим\s+вмістом\s+цукру|пониженим\s+вмістом\s+цукру|веган|vegan|sugar[- ]?free|стеві|еритрит|кероб|\braw\b|діабет/i.test(
      textBlob
    );
  const isUnder1000 =
    typeof effectivePriceMin === 'number'
      ? effectivePriceMin <= 1000
      : m.segment !== 'custom-cakes-pastry' ||
        /бенто|макарон|тістечк|капкейк|трайфл|еклер|чізкейк|тарт|моті|зефір|цукерк|плитк/i.test(
          textBlob
        );

  return {
    id: m.id,
    name: m.name,
    slug: m.slug,
    segment: m.segment,
    city: m.city,
    regionCity: m.regionCity,
    specialty: m.specialty,
    categories: m.categories,
    mainCategory: m.mainCategory,
    rating: m.rating,
    reviewsCount: m.reviewsCount,
    description: m.description,
    websiteUrl: m.websiteUrl,
    ...(m.categoryUrls ? { categoryUrls: m.categoryUrls } : {}),
    ...(m.instagramHandle ? { instagramHandle: m.instagramHandle } : {}),
    phone: m.phone,
    address: m.address,
    shippingNote: m.shippingNote,
    ...(m.imageUrl ? { imageUrl: m.imageUrl } : {}),
    ...(typeof effectivePriceMin === 'number' ? { priceMin: effectivePriceMin } : {}),
    ...(typeof effectivePriceMax === 'number' ? { priceMax: effectivePriceMax } : {}),
    ...(m.priceUnit ? { priceUnit: m.priceUnit } : {}),
    ...(MAKERS_RU[m.id] ? { ru: MAKERS_RU[m.id] } : {}),
    hasNovaPoshta,
    isSameDay,
    isSugarFree,
    isUnder1000,
  };
}

let cachedSummary: CatalogSummary | null = null;

export function getCatalogSummary(): CatalogSummary {
  if (cachedSummary) return cachedSummary;

  const chocolateMakersCount = MAKERS.filter(
    (m) =>
      m.segment === 'bean-to-bar' ||
      m.segment === 'chocolatier-bonbons' ||
      m.segment === 'healthy-vegan' ||
      m.segment === 'flowers-berries-nuts'
  ).length;

  const cakeMakersCount = MAKERS.filter((m) =>
    m.categories.includes('avtorski-torty-ta-deserty')
  ).length;

  const zefirMakersCount = MAKERS.filter((m) =>
    m.categories.includes('kraftovyi-zefir-ta-bukety')
  ).length;

  const popularCities: CatalogCityCount[] = RAW_CITIES.map((city) => ({
    ...city,
    count:
      city.id === 'all'
        ? MAKERS.length
        : MAKERS.filter((m) => isCityMatch(m, city.id)).length,
  }));

  cachedSummary = {
    totalMakersCount: MAKERS.length,
    chocolateMakersCount,
    cakeMakersCount,
    zefirMakersCount,
    popularCities,
  };

  return cachedSummary;
}

export function getMakersForSection(section: MacroSectionId): CatalogMaker[] {
  if (section === 'cakes') {
    return MAKERS.filter((m) => m.categories.includes('avtorski-torty-ta-deserty')).map(
      toCatalogMaker
    );
  }
  if (section === 'zefir') {
    return MAKERS.filter((m) => m.categories.includes('kraftovyi-zefir-ta-bukety')).map(
      toCatalogMaker
    );
  }
  if (section === 'chocolate') {
    return MAKERS.filter(
      (m) =>
        m.segment === 'bean-to-bar' ||
        m.segment === 'chocolatier-bonbons' ||
        m.segment === 'healthy-vegan' ||
        m.segment === 'flowers-berries-nuts' ||
        m.categories.some(
          (cat) => cat !== 'avtorski-torty-ta-deserty' && cat !== 'kraftovyi-zefir-ta-bukety'
        )
    ).map(toCatalogMaker);
  }
  return MAKERS.map(toCatalogMaker);
}

export function getMappedProducts(): CatalogProductItem[] {
  const makerSlugById = new Map(MAKERS.map((m) => [m.id, m.slug]));
  return PRODUCTS.map((p) => {
    const section: 'chocolate' | 'cakes' | 'zefir' =
      p.category === 'avtorski-torty-ta-deserty'
        ? 'cakes'
        : p.category === 'kraftovyi-zefir-ta-bukety'
        ? 'zefir'
        : 'chocolate';
    const cleanTitle = p.title.replace(/^🏆\s*/, '').trim();
    return {
      id: p.id,
      titleUk: cleanTitle,
      titleRu: localizeText(cleanTitle, 'ru'),
      makerName: cleanDisplayName(p.makerName),
      makerSlug: makerSlugById.get(p.makerId) || p.makerId,
      cityUk: p.makerCity,
      cityRu: localizeText(p.makerCity, 'ru'),
      section,
      priceUah: p.priceUah,
      weightGrams: p.weightGrams,
      pricePer100g: getPricePer100g(p.priceUah, p.weightGrams),
      rating: p.rating,
      isSugarFree: Boolean(p.isSugarFree),
      isVegan: Boolean(p.isVegan),
      imageUrl: p.imageUrl,
      cacaoType: p.cacaoType,
    };
  });
}
