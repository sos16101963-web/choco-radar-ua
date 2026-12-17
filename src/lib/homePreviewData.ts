import type { CategorySlug, MakerSegment } from '@/data/chocolateData';
import { DISCOVERED_CATEGORY_URLS } from '@/data/categoryLinks';

export type Lang = 'uk' | 'ru';

export interface BreadcrumbTrailItem {
  labelUk: string;
  labelRu?: string;
  hrefUk?: string;
  hrefRu?: string;
}

export interface MakerRuTranslation {
  name?: string;
  city?: string;
  specialty?: string;
  description?: string;
  address?: string;
  shippingNote?: string;
  priceUnit?: string;
}

export interface CatalogMaker {
  id: string;
  name: string;
  slug: string;
  segment: MakerSegment;
  city: string;
  regionCity: string;
  specialty: string;
  categories: Exclude<CategorySlug, 'all'>[];
  mainCategory: Exclude<CategorySlug, 'all'>;
  rating: number;
  reviewsCount?: number;
  description: string;
  websiteUrl: string;
  categoryUrls?: Partial<Record<Exclude<CategorySlug, 'all'>, string>>;
  instagramHandle?: string;
  phone: string;
  address: string;
  shippingNote: string;
  imageUrl?: string;
  priceMin?: number;
  priceMax?: number;
  priceUnit?: string;
  ru?: MakerRuTranslation;
  hasNovaPoshta?: boolean;
  isSameDay?: boolean;
  isSugarFree?: boolean;
  isUnder1000?: boolean;
}

export interface CatalogCityCount {
  id: string;
  uk: string;
  ru: string;
  count: number;
}

export interface CatalogSummary {
  totalMakersCount: number;
  chocolateMakersCount: number;
  cakeMakersCount: number;
  zefirMakersCount: number;
  popularCities: CatalogCityCount[];
}

export interface OccasionStory {
  id: string;
  uk: string;
  ru: string;
  imageUrl: string;
  hrefUk?: string;
}

export const OCCASION_STORIES: OccasionStory[] = [
  {
    id: 'birthday',
    uk: 'На день народження',
    ru: 'На день рождения',
    imageUrl: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=240&q=80',
    hrefUk: '/podarunky/na-den-narodzhennia',
  },
  {
    id: 'love',
    uk: 'Коханій',
    ru: 'Любимой',
    imageUrl: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=240&q=80',
    hrefUk: '/podarunky/dlia-kohanoyi',
  },
  {
    id: 'mom',
    uk: 'Подарунок мамі',
    ru: 'Подарок маме',
    imageUrl: 'https://images.unsplash.com/photo-1519340333755-56e9c1d04579?auto=format&fit=crop&w=240&q=80',
    hrefUk: '/podarunky/dlia-mamy',
  },
  {
    id: 'dubai',
    uk: 'Дубайський шоколад',
    ru: 'Дубайский шоколад',
    imageUrl: 'https://images.unsplash.com/photo-1614088685112-0a760b71a3c8?auto=format&fit=crop&w=240&q=80',
    hrefUk: '/katalog/dubaiskyi-shokolad',
  },
  {
    id: 'bento',
    uk: 'Бенто-торти',
    ru: 'Бенто-торты',
    imageUrl: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=240&q=80',
    hrefUk: '/torty/bento-torty',
  },
  {
    id: 'nosugar',
    uk: 'Без цукру',
    ru: 'Без сахара',
    imageUrl: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=240&q=80',
    hrefUk: '/katalog/bez-tsukru',
  },
  {
    id: 'corp',
    uk: 'Корпоратив',
    ru: 'Корпоратив',
    imageUrl: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=240&q=80',
    hrefUk: '/podarunky/korporatyvni-podarunky',
  },
];

export interface HomeShowcaseProduct {
  id: string;
  makerId: string;
  section: 'chocolate' | 'cakes' | 'zefir';
  featuredAll?: boolean;
  tags: string[];
  titleUk: string;
  titleRu: string;
  makerNameUk: string;
  makerNameRu: string;
  cityUk: string;
  cityRu: string;
  priceUah: number;
  weightGrams: number;
  pricePer100g: number;
  imageUrl: string;
  categoryHref: string;
}

export const HOME_SHOWCASE_PRODUCTS: HomeShowcaseProduct[] = [
  {
    id: 'p-13',
    makerId: 'crafo-kharkiv',
    section: 'chocolate',
    featuredAll: true,
    tags: ['dubai', 'love', 'corp'],
    titleUk: 'Плитка Callebaut з фундуком і ягодами',
    titleRu: 'Плитка Callebaut с фундуком и ягодами',
    makerNameUk: 'Crafo',
    makerNameRu: 'Crafo',
    cityUk: 'Харків',
    cityRu: 'Харьков',
    priceUah: 110,
    weightGrams: 100,
    pricePer100g: 110,
    imageUrl: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=640&q=80',
    categoryHref: '/shokolad/plytky-shokoladu',
  },
  {
    id: 'p-6',
    makerId: 'cheese-sweets',
    section: 'chocolate',
    featuredAll: true,
    tags: ['love', 'mom', 'corp'],
    titleUk: 'Набір сирних трюфелів (9 шт)',
    titleRu: 'Набор сырных трюфелей (9 шт)',
    makerNameUk: 'Cheese Sweets',
    makerNameRu: 'Cheese Sweets',
    cityUk: 'Дніпро',
    cityRu: 'Днепр',
    priceUah: 520,
    weightGrams: 145,
    pricePer100g: 359,
    imageUrl: '/images/catalog/cheese-truffles.jpg',
    categoryHref: '/shokolad/tsukerky-ta-tryufeli',
  },
  {
    id: 'p-20',
    makerId: 'bakerstreet-kyiv',
    section: 'cakes',
    featuredAll: true,
    tags: ['birthday', 'bento', 'love'],
    titleUk: 'Бенто-торт і набір макаронів',
    titleRu: 'Бенто-торт и набор макаронов',
    makerNameUk: 'BAKERSTREET Bakery',
    makerNameRu: 'BAKERSTREET Bakery',
    cityUk: 'Київ',
    cityRu: 'Киев',
    priceUah: 780,
    weightGrams: 650,
    pricePer100g: 120,
    imageUrl: '/images/catalog/bento-cake-berries.jpg',
    categoryHref: '/torty/bento-torty',
  },
  {
    id: 'p-17',
    makerId: 'piolli-zefir',
    section: 'zefir',
    featuredAll: true,
    tags: ['mom', 'love', 'birthday'],
    titleUk: 'Букет із зефірних півоній і троянд',
    titleRu: 'Букет из зефирных пионов и роз',
    makerNameUk: 'Piolli',
    makerNameRu: 'Piolli',
    cityUk: 'Київ',
    cityRu: 'Киев',
    priceUah: 890,
    weightGrams: 550,
    pricePer100g: 162,
    imageUrl: '/images/catalog/zefir-bouquet-roses.jpg',
    categoryHref: '/zefir/zefirni-bukety',
  },
  {
    id: 'p-7',
    makerId: 'yandmi',
    section: 'chocolate',
    tags: ['nosugar', 'corp'],
    titleUk: 'Горіхи в шоколаді Fino de Aroma',
    titleRu: 'Орехи в шоколаде Fino de Aroma',
    makerNameUk: 'YandMi',
    makerNameRu: 'YandMi',
    cityUk: 'Житомир',
    cityRu: 'Житомир',
    priceUah: 340,
    weightGrams: 180,
    pricePer100g: 189,
    imageUrl: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=640&q=80',
    categoryHref: '/shokolad/horikhy-ta-sukhofrukty',
  },
  {
    id: 'p-1',
    makerId: 'sisters-a',
    section: 'chocolate',
    tags: ['nosugar', 'dubai'],
    titleUk: 'Моносортова плитка Tanzania 72%',
    titleRu: 'Моносортовая плитка Tanzania 72%',
    makerNameUk: 'Sisters A. Chocolate',
    makerNameRu: 'Sisters A. Chocolate',
    cityUk: 'Луцьк',
    cityRu: 'Луцк',
    priceUah: 245,
    weightGrams: 75,
    pricePer100g: 327,
    imageUrl: 'https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?auto=format&fit=crop&w=640&q=80',
    categoryHref: '/shokolad/plytky-shokoladu',
  },
  {
    id: 'p-19',
    makerId: 'chebakery-kharkiv',
    section: 'cakes',
    tags: ['birthday', 'mom'],
    titleUk: 'Мусовий торт «Фундук-Малина»',
    titleRu: 'Муссовый торт «Фундук-Малина»',
    makerNameUk: 'CheBakery',
    makerNameRu: 'CheBakery',
    cityUk: 'Харків',
    cityRu: 'Харьков',
    priceUah: 1350,
    weightGrams: 1200,
    pricePer100g: 112,
    imageUrl: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=640&q=80',
    categoryHref: '/torty',
  },
  {
    id: 'p-18',
    makerId: 'charivnyi-zefir',
    section: 'zefir',
    tags: ['nosugar', 'mom'],
    titleUk: 'Ягідний зефір у шоколаді (9 шт)',
    titleRu: 'Ягодный зефир в шоколаде (9 шт)',
    makerNameUk: 'Чарівний Зефір',
    makerNameRu: 'Чарівний Зефір',
    cityUk: 'Україна',
    cityRu: 'Украина',
    priceUah: 460,
    weightGrams: 360,
    pricePer100g: 128,
    imageUrl: '/images/catalog/zefir-box-berries.jpg',
    categoryHref: '/zefir',
  },
];

export const BLOG_PREVIEW_CARDS = [
  {
    slug: 'shokoladni-kvity-ta-bukety-ukraina-hyd-2027',
    titleUk:
      'Шоколадні квіти та букети ручної роботи в Україні: як обрати справжній бельгійський шоколад і не купити глазур',
    titleRu:
      'Шоколадные цветы и букеты ручной работы в Украине: как выбрать настоящий бельгийский шоколад и не купить глазурь',
    excerptUk:
      'Чому букети з шоколадних троянд та півоній дедалі частіше беруть замість живих квітів, як перевірити склад какао-масла Callebaut і як такі набори доїжджають Новою Поштою.',
    excerptRu:
      'Почему букеты из шоколадных роз и пионов все чаще выбирают вместо живых цветов, как проверить состав какао-масла Callebaut и как такие наборы доезжают Новой Почтой.',
    heroImage: '/images/crafo-large-flowers.webp',
  },
  {
    slug: 'yak-obraty-kraftovu-plytku-shokoladu-ta-batonchyk-reitynh',
    titleUk:
      'Крафтова плитка шоколаду та батончик: як обрати й порівняти виробників в Україні',
    titleRu:
      'Крафтовая плитка шоколада и батончик: как выбрать и сравнить производителей в Украине',
    excerptUk:
      'На що дивитися в складі плитки, чому важливо рахувати ціну за 100 грамів і які українські майстерні роблять шоколад із цільними горіхами й ягодами без замінників.',
    excerptRu:
      'На что смотреть в составе плитки, почему важно считать цену за 100 граммов и какие украинские мастерские делают шоколад с цельными орехами и ягодами без заменителей.',
    heroImage:
      'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=1000&q=80',
  },
  {
    slug: 'dubaiskyi-shokolad-ta-korpusni-tsukerky-ukraina',
    titleUk:
      'Дубайський шоколад, корпусні цукерки та сирні трюфелі: на що дивитися перед покупкою',
    titleRu:
      'Дубайский шоколад, корпусные конфеты и сырные трюфели: на что смотреть перед покупкой',
    excerptUk:
      'З чого складається справжня фісташкова начинка з тістом катаїфі, скільки живуть корпусні цукерки з ганашем і чим цікаві сирні трюфелі з Дорблю й Пармезаном.',
    excerptRu:
      'Из чего делают настоящую фисташковую начинку с тестом катаифи, сколько хранятся корпусные конфеты с ганашем и чем отличаются сырные трюфели с Дорблю и Пармезаном.',
    heroImage:
      'https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=1000&q=80',
  },
  {
    slug: 'bento-tort-na-zamovlennia-vaha-tsina-napys',
    titleUk:
      'Скільки важить бенто-торт (400–600 г): таблиця розмірів, на скільки людей і ціни 2026',
    titleRu:
      'Сколько весит бенто-торт (400–600 г): таблица размеров, на сколько человек и цены 2026',
    excerptUk:
      'Швидка таблиця й калькулятор: 400 г = 1–2 особи (10 см), 500–600 г = 2–4 особи (11–12 см), ціни в Україні 480–850 грн. Де замовити бенто-торт день у день.',
    excerptRu:
      'Таблица и онлайн-калькулятор: 400 г = 1–2 чел. (10 см), 500–600 г = 2–4 чел. (11–12 см), цены 480–850 грн. Где заказать бенто-торт день в день.',
    heroImage:
      'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=80',
  },
] as const;

export interface SeoStatsBanner {
  makersCount: number;
  localCount?: number;
  minPriceUah: number;
  maxPriceUah: number;
  cityLabelUk?: string;
  cityLabelRu?: string;
}

export interface SeoRelatedLinkItem {
  labelUk: string;
  labelRu: string;
  hrefUk: string;
  hrefRu?: string;
}

export interface SeoRelatedLinkGroup {
  titleUk: string;
  titleRu: string;
  items: SeoRelatedLinkItem[];
}

export const CITY_HUB_LINKS = [
  { slug: 'kyiv', cityNameUk: 'Київ', cityNameRu: 'Киев' },
  { slug: 'lviv', cityNameUk: 'Львів', cityNameRu: 'Львов' },
  { slug: 'odesa', cityNameUk: 'Одеса', cityNameRu: 'Одесса' },
  { slug: 'dnipro', cityNameUk: 'Дніпро', cityNameRu: 'Днепр' },
  { slug: 'kharkiv', cityNameUk: 'Харків', cityNameRu: 'Харьков' },
  { slug: 'vinnytsia', cityNameUk: 'Вінниця', cityNameRu: 'Винница' },
  { slug: 'poltava', cityNameUk: 'Полтава', cityNameRu: 'Полтава' },
  { slug: 'zaporizhzhia', cityNameUk: 'Запоріжжя', cityNameRu: 'Запорожье' },
  { slug: 'ivano-frankivsk', cityNameUk: 'Івано-Франківськ', cityNameRu: 'Ивано-Франковск' },
  { slug: 'cherkasy', cityNameUk: 'Черкаси', cityNameRu: 'Черкассы' },
  { slug: 'lutsk-volyn', cityNameUk: 'Луцьк та Волинь', cityNameRu: 'Луцк и Волынь' },
] as const;

export const POPULAR_SEO_SHORTCUTS: {
  labelUk: string;
  labelRu: string;
  hrefUk: string;
  hrefRu?: string;
  emoji: string;
}[] = [
  { labelUk: 'Дубайський шоколад із катаїфі', labelRu: 'Дубайский шоколад с катаифи', hrefUk: '/katalog/dubaiskyi-shokolad', emoji: '💚' },
  { labelUk: 'Бенто-торти Київ', labelRu: 'Бенто-торты Киев', hrefUk: '/misto/kyiv/bento-torty', hrefRu: '/ru/misto/kyiv/bento-torty', emoji: '🍱' },
  { labelUk: 'Бенто-торти Харків', labelRu: 'Бенто-торты Харьков', hrefUk: '/misto/kharkiv/bento-torty', hrefRu: '/ru/misto/kharkiv/bento-torty', emoji: '🍱' },
  { labelUk: 'Шоколадні квіти Харків', labelRu: 'Шоколадные цветы Харьков', hrefUk: '/misto/kharkiv/shokoladni-kvity', hrefRu: '/ru/misto/kharkiv/shokoladni-kvity', emoji: '🌹' },
  { labelUk: 'Шоколадні квіти Київ', labelRu: 'Шоколадные цветы Киев', hrefUk: '/misto/kyiv/shokoladni-kvity', hrefRu: '/ru/misto/kyiv/shokoladni-kvity', emoji: '🌹' },
  { labelUk: 'Зефірні букети Київ', labelRu: 'Зефирные букеты Киев', hrefUk: '/misto/kyiv/zefirni-bukety', hrefRu: '/ru/misto/kyiv/zefirni-bukety', emoji: '💐' },
  { labelUk: 'Зефірні букети Дніпро', labelRu: 'Зефирные букеты Днепр', hrefUk: '/misto/dnipro/zefirni-bukety', hrefRu: '/ru/misto/dnipro/zefirni-bukety', emoji: '💐' },
  { labelUk: 'Сирні трюфелі Дорблю', labelRu: 'Сырные трюфели Дорблю', hrefUk: '/katalog/syrni-tryufeli', emoji: '🧀' },
  { labelUk: 'Шоколад без цукру', labelRu: 'Шоколад без сахара', hrefUk: '/katalog/bez-tsukru', emoji: '🌿' },
  { labelUk: 'Веганський шоколад', labelRu: 'Веганский шоколад', hrefUk: '/katalog/vegan-shokolad', emoji: '🌱' },
  { labelUk: 'Полуниця в шоколаді', labelRu: 'Клубника в шоколаде', hrefUk: '/katalog/polunytsia-v-shokoladi', emoji: '🍓' },
  { labelUk: 'Подарунок мамі', labelRu: 'Подарок маме', hrefUk: '/podarunky/dlia-mamy', hrefRu: '/ru/podarunky/dlia-mamy', emoji: '💝' },
  { labelUk: 'На день народження', labelRu: 'На день рождения', hrefUk: '/podarunky/na-den-narodzhennia', hrefRu: '/ru/podarunky/na-den-narodzhennia', emoji: '🎉' },
  { labelUk: 'Корпоративні подарунки', labelRu: 'Корпоративные подарки', hrefUk: '/podarunky/korporatyvni-podarunky', hrefRu: '/ru/podarunky/korporatyvni-podarunky', emoji: '🏢' },
  { labelUk: 'Дитячі подарунки', labelRu: 'Детские подарки', hrefUk: '/podarunky/dlia-ditei', hrefRu: '/ru/podarunky/dlia-ditei', emoji: '🧸' },
  { labelUk: 'Подарунок коханій', labelRu: 'Подарок любимой', hrefUk: '/podarunky/dlia-kohanoyi', hrefRu: '/ru/podarunky/dlia-kohanoyi', emoji: '❤️' },
];

export function getMakerCategoryUrl(
  maker: Pick<CatalogMaker, 'id' | 'categoryUrls'>,
  cat: CategorySlug
): string | null {
  if (cat === 'all') return null;
  return maker.categoryUrls?.[cat] || DISCOVERED_CATEGORY_URLS[maker.id]?.[cat] || null;
}

export function cleanDisplayName(name: string): string {
  if (!name) return '';
  if (name.includes('CraftChoco') || name.includes('Crafo.Choco')) {
    return 'Crafo — Майстерня крафтового шоколаду';
  }
  return name
    .replace(
      /\s*\([a-z0-9.\-/]+\.(?:com|ua|org|net|in\.ua|kiev\.ua|kh\.ua)(?:\s*\/\s*[a-z0-9.\-/]+\.(?:com|ua|org|net))?\)/gi,
      ''
    )
    .replace(/\s*—\s*№1\s*Лідер.*$/gi, '')
    .trim();
}

export function localizeText(text: string, lang: Lang): string {
  if (lang === 'uk' || !text) return text;
  const adjMap: [string, string][] = [
    ['Харківськ', 'Харьковск'],
    ['харківськ', 'харьковск'],
    ['Київськ', 'Киевск'],
    ['київськ', 'киевск'],
    ['Львівськ', 'Львовск'],
    ['львівськ', 'львовск'],
    ['Одеськ', 'Одесск'],
    ['одеськ', 'одесск'],
    ['Полтавськ', 'Полтавск'],
    ['полтавськ', 'полтавск'],
    ['Вінницьк', 'Винницк'],
    ['вінницьк', 'винницк'],
    ['Дніпровськ', 'Днепровск'],
    ['дніпровськ', 'днепровск'],
    ['Запорізьк', 'Запорожск'],
    ['запорізьк', 'запорожск'],
    ['Черкаськ', 'Черкасск'],
    ['черкаськ', 'черкасск'],
    ['Франківськ', 'Франковск'],
    ['франківськ', 'франковск'],
    ['Тернопільськ', 'Тернопольск'],
    ['тернопільськ', 'тернопольск'],
    ['Чернівецьк', 'Черновицк'],
    ['чернівецьк', 'черновицк'],
    ['Луцьк', 'Луцк'],
    ['луцьк', 'луцк'],
  ];

  let out = text
    .replace(/№1 Лідер категорії Шоколад/g, '№1 Лидер категории Шоколад')
    .replace(
      /Офіційний лідер рейтингу крафтового шоколаду України/g,
      'Официальный лидер рейтинга крафтового шоколада Украины'
    )
    .replace(
      /Харківська майстерня крафтового шоколаду: авторські плитки, корпусні й трюфельні цукерки, букети з шоколадних квітів та подарункові бокси зі 100% бельгійського шоколаду Barry Callebaut\./g,
      'Харьковская мастерская крафтового шоколада: авторские плитки, корпусные и трюфельные конфеты, букеты из шоколадных цветов и подарочные боксы из 100% бельгийского шоколада Barry Callebaut.'
    )
    .replace(
      /Провідна авторська кондитерська Харкова Олени Чечендаєвої: дизайнерські святкові, дитячі та весільні торти, бенто-торти, макарони та корпусні десерти з топових європейських інгредієнтів\./g,
      'Ведущая авторская кондитерская Харькова Елены Чечендаевой: дизайнерские праздничные, детские и свадебные торты, бенто-торты, макароны и корпусные десерты из лучших европейских ингредиентов.'
    )
    .replace(
      /Спеціалізована студія зефірної флористики в центрі Києва\. Кожна квітка створюється вручну з натурального ягідно-фруктового зефіру з пониженим вмістом цукру\./g,
      'Специализированная студия зефирной флористики в центре Киева. Каждый цветок создается вручную из натурального ягодно-фруктового зефира с пониженным содержанием сахара.'
    )
    .replace(
      /Харківський бутік зефірної флористики на Театральному провулку: реалістичні їстівні букети з яблучно-ягідного зефіру без барвників-токсинів та консервантів\./g,
      'Харьковский бутик зефирной флористики в Театральном переулке: реалистичные съедобные букеты из яблочно-ягодного зефира без токсичных красителей и консервантов.'
    )
    .replace(
      /Майстерня зефірної флористики у Харкові та Покотилівці: пишні букети й тематичні набори з домашнього ягідного зефіру зі зниженим вмістом цукру\./g,
      'Мастерская зефирной флористики в Харькове и Покотиловке: пышные букеты и тематические наборы из домашнего ягодного зефира со сниженным содержанием сахара.'
    )
    .replace(
      /Харківська студія зефірних композицій з натурального яблучного й смородинового пюре: ніжні букети та коробки для привітань і подяки\./g,
      'Харьковская студия зефирных композиций из натурального яблочного и смородинового пюре: нежные букеты и коробки для поздравлений и благодарности.'
    )
    .replace(
      /Харківська студія бенто-тортів з двома точками видачі біля метро ХТЗ та Холодна Гора: приймають навіть термінові замовлення на сьогодні з написом або малюнком\./g,
      'Харьковская студия бенто-тортов с двумя точками выдачи возле метро ХТЗ и Холодная Гора: принимают даже срочные заказы на сегодня с надписью или рисунком.'
    )
    .replace(
      /Харківська кондитерська-пекарня з власною студією декору: виготовляють авторські торти будь-якої складності, шоколадний велюр, фігурки ручної роботи та кенді-бари\./g,
      'Харьковская кондитерская-пекарня с собственной студией декора: изготавливают авторские торты любой сложности, шоколадный велюр, фигурки ручной работы и кэнди-бары.'
    )
    .replace(
      /Студія їстівної флористики у Харкові: повітряний ягідний зефір у формі півоній, троянд і гортензій із делікатним пакуванням у слюду\./g,
      'Студия съедобной флористики в Харькове: воздушный ягодный зефир в форме пионов, роз и гортензий с деликатной упаковкой в слюду.'
    )
    .replace(
      /виготовляють преміальні шоколадні плитки ручної роботи/g,
      'изготавливают шоколадные плитки ручной работы'
    )
    .replace(
      /авторські корпусні та трюфельні цукерки/g,
      'авторские корпусные и трюфельные конфеты'
    )
    .replace(
      /реалістичні букети з шоколадних квітів та подарункові бокси зі 100% бельгійського шоколаду/g,
      'реалистичные букеты из шоколадных цветов и подарочные боксы из 100% бельгийского шоколада'
    )
    .replace(/Майстерня крафтового шоколаду/g, 'Мастерская крафтового шоколада')
    .replace(/Бутік зефірних квітів/g, 'Бутик зефирных цветов')
    .replace(/Майстерня зефірної флористики/g, 'Мастерская зефирной флористики')
    .replace(/Студія зефірних квітів/g, 'Студия зефирных цветов')
    .replace(/Студія зефірних букетів/g, 'Студия зефирных букетов')
    .replace(/Зефірні букети та торти/g, 'Зефирные букеты и торты')
    .replace(/Зефірні букети/g, 'Зефирные букеты')
    .replace(/Зефірні квіти/g, 'Зефирные цветы')
    .replace(/Торти та зефірні букети/g, 'Торты и зефирные букеты')
    .replace(/Бенто-торти день у день/g, 'Бенто-торты день в день')
    .replace(/Бенто-торти з написами/g, 'Бенто-торты с надписями')
    .replace(/Бенто-торти та торти/g, 'Бенто-торты и торты')
    .replace(/Бенто-торти та десерти/g, 'Бенто-торты и десерты')
    .replace(/Бенто-торти/g, 'Бенто-торты')
    .replace(/Бенто-тортики/g, 'Бенто-тортики')
    .replace(/Кондитерська Олени Чечендаєвої/g, 'Кондитерская Елены Чечендаевой')
    .replace(/Провідна авторська кондитерська/g, 'Ведущая авторская кондитерская')
    .replace(/Спеціалізована студія/g, 'Специализированная студия')
    .replace(/Кондитерська майстерня/g, 'Кондитерская мастерская')
    .replace(/Кондитерська студія/g, 'Кондитерская студия')
    .replace(/Кондитерський Дім/g, 'Кондитерский Дом')
    .replace(/Кондитерська та бенто-торти/g, 'Кондитерская и бенто-торты')
    .replace(/Кафе-кондитерська/g, 'Кафе-кондитерская')
    .replace(/Пекарня-кондитерська/g, 'Пекарня-кондитерская')
    .replace(/Кондитерська/g, 'Кондитерская')
    .replace(/Майстерня тортів/g, 'Мастерская тортов')
    .replace(/Замовлення через сайт та Instagram/g, 'Заказ через сайт и Instagram')
    .replace(/Замовлення через Instagram Direct/g, 'Заказ через Instagram Direct')
    .replace(/Замовлення через сайт/g, 'Заказ через сайт')
    .replace(/Самовивіз у центрі/g, 'Самовывоз в центре')
    .replace(/Самовивіз за домовленістю/g, 'Самовывоз по договоренности')
    .replace(/Самовивіз/g, 'Самовывоз')
    .replace(/самовивіз за домовленістю/g, 'самовывоз по договоренности')
    .replace(/самовивіз/g, 'самовывоз')
    .replace(/відправка Новою Поштою/g, 'отправка Новой Почтой')
    .replace(/відправка по Україні/g, 'отправка по Украине')
    .replace(/пересилка Новою Поштою/g, 'пересылка Новой Почтой')
    .replace(/доставка таксі по/g, 'доставка такси по')
    .replace(/Доставка Новою Поштою по всій Україні/g, 'Доставка Новой Почтой по всей Украине')
    .replace(/по всій Україні/g, 'по всей Украине')
    .replace(/по Україні/g, 'по Украине')
    .replace(/по місту/g, 'по городу')
    .replace(/Театральний провулок/g, 'Театральный переулок')
    .replace(/Театральному провулку/g, 'Театральном переулке')
    .replace(/Покотилівці/g, 'Покотиловке')
    .replace(/Покотилівка/g, 'Покотиловка')
    .replace(/Київське Шосе/g, 'Киевское Шоссе')
    .replace(/Київському Шосе/g, 'Киевском Шоссе')
    .replace(/на замовлення/g, 'на заказ')
    .replace(/Онлайн-замовлення/g, 'Онлайн-заказ')
    .replace(/підтримка в Telegram/g, 'поддержка в Telegram')
    .replace(/ручної роботи/g, 'ручной работы')
    .replace(/Плитки \+ Цукерки \+ Квіти/g, 'Плитки + Конфеты + Цветы')
    .replace(/Плитка шоколаду, батончик/g, 'Плитка шоколада, батончик')
    .replace(/Плитка шоколаду • Батончик/g, 'Плитка шоколада • Батончик')
    .replace(/Цукерки ручної роботи/g, 'Конфеты ручной работы')
    .replace(/Шоколадні квіти і букети/g, 'Шоколадные цветы и букеты')
    .replace(/Без цукру/g, 'Без сахара')
    .replace(/Для дітей/g, 'Для детей')
    .replace(/Авторські торти/g, 'Авторские торты')
    .replace(/Крафтовий зефір/g, 'Крафтовый зефир')
    .replace(/\s+та\s+/g, ' и ')
    .replace(/\s+й\s+/g, ' и ')
    .replace(/\s+у\s+/g, ' в ')
    .replace(/\s+зі\s+/g, ' со ')
    .replace(/\s+із\s+/g, ' из ');

  for (const [ukStem, ruStem] of adjMap) {
    out = out
      .replace(new RegExp(`${ukStem}ої(?![а-яіїєґ])`, 'g'), `${ruStem}ой`)
      .replace(new RegExp(`${ukStem}ій(?![а-яіїєґ])`, 'g'), `${ruStem}ой`)
      .replace(new RegExp(`${ukStem}ому(?![а-яіїєґ])`, 'g'), `${ruStem}ом`)
      .replace(new RegExp(`${ukStem}а(?![а-яіїєґ])`, 'g'), `${ruStem}ая`)
      .replace(new RegExp(`${ukStem}е(?![а-яіїєґ])`, 'g'), `${ruStem}ое`)
      .replace(new RegExp(`${ukStem}і(?![а-яіїєґ])`, 'g'), `${ruStem}ие`)
      .replace(new RegExp(`${ukStem}их(?![а-яіїєґ])`, 'g'), `${ruStem}их`)
      .replace(new RegExp(`${ukStem}им(?![а-яіїєґ])`, 'g'), `${ruStem}им`)
      .replace(new RegExp(`${ukStem}ий(?![а-яіїєґ])`, 'g'), `${ruStem}ий`);
  }

  return out
    .replace(/Харкова/g, 'Харькова')
    .replace(/Харкові/g, 'Харькове')
    .replace(/Харків(?![а-яіїєґ])/g, 'Харьков')
    .replace(/Києва/g, 'Киева')
    .replace(/Києві/g, 'Киеве')
    .replace(/Київ(?![а-яіїєґ])/g, 'Киев')
    .replace(/Львова/g, 'Львова')
    .replace(/Львові/g, 'Львове')
    .replace(/Львів(?![а-яіїєґ])/g, 'Львов')
    .replace(/Дніпра/g, 'Днепра')
    .replace(/Дніпрі/g, 'Днепре')
    .replace(/Дніпро(?![а-яіїєґ])/g, 'Днепр')
    .replace(/Одеси/g, 'Одессы')
    .replace(/Одесі/g, 'Одессе')
    .replace(/Одеса(?![а-яіїєґ])/g, 'Одесса')
    .replace(/Луцька/g, 'Луцка')
    .replace(/Луцьку/g, 'Луцке')
    .replace(/Луцьк(?![а-яіїєґ])/g, 'Луцк')
    .replace(/Вінниці/g, 'Виннице')
    .replace(/Вінниця(?![а-яіїєґ])/g, 'Винница')
    .replace(/Полтави/g, 'Полтавы')
    .replace(/Полтаві/g, 'Полтаве')
    .replace(/Рівне(?![а-яіїєґ])/g, 'Ровно')
    .replace(/Рівненська/g, 'Ровенская')
    .replace(/Чернівці(?![а-яіїєґ])/g, 'Черновцы')
    .replace(/Чернівецька/g, 'Черновицкая')
    .replace(/Миколаїв(?![а-яіїєґ])/g, 'Николаев')
    .replace(/Миколаївська/g, 'Николаевская')
    .replace(/Хмельницький/g, 'Хмельницкий')
    .replace(/Хмельницька/g, 'Хмельницкая')
    .replace(/Запоріжжя/g, 'Запорожье')
    .replace(/Івано-Франківськ/g, 'Ивано-Франковск')
    .replace(/Кропивницький/g, 'Кропивницкий')
    .replace(/Тернопіль/g, 'Тернополь')
    .replace(/Кременчук/g, 'Кременчуг')
    .replace(/Ніжин/g, 'Нежин')
    .replace(/Обухів/g, 'Обухов')
    .replace(/Закарпатська/g, 'Закарпатская')
    .replace(/Дніпропетровська/g, 'Днепропетровская')
    .replace(/Чернігівська/g, 'Черниговская')
    .replace(/Сумська/g, 'Сумская')
    .replace(/Волинь/g, 'Волынь')
    .replace(/Зміїнець/g, 'Змеинец')
    .replace(/Вся Україна/g, 'Вся Украина')
    .replace(/Україна(?![а-яіїєґ])/g, 'Украина')
    .replace(/України(?![а-яіїєґ])/g, 'Украины')
    .replace(/Україні(?![а-яіїєґ])/g, 'Украине');
}

export function getLocalizedMakerField(
  maker: Pick<CatalogMaker, 'name' | 'city' | 'specialty' | 'description' | 'address' | 'shippingNote' | 'priceUnit' | 'ru'>,
  field: keyof MakerRuTranslation,
  lang: Lang
): string {
  const ukValue = maker[field] || '';
  if (lang === 'uk') return ukValue;
  const ruOverride = maker.ru?.[field];
  if (ruOverride) return ruOverride;
  return localizeText(ukValue, 'ru');
}
