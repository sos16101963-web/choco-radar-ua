export type CategorySlug =
  | 'all'
  | 'plytky-shokoladu'
  | 'korpusni-ta-rozmalovani-tsukerky'
  | 'shokoladni-kvity-ta-bukety'
  | 'malyna-ta-polunytsia-v-shokoladi'
  | 'horikhy-ta-sukhofrukty-v-shokoladi'
  | 'bez-tsukru-ta-vegan'
  | 'solodoshchi-dlia-ditei'
  | 'kraftovyi-zefir-ta-bukety'
  | 'avtorski-torty-ta-deserty';

export type MakerSegment =
  | 'bean-to-bar'
  | 'chocolatier-bonbons'
  | 'healthy-vegan'
  | 'flowers-berries-nuts'
  | 'craft-zefir-pastila'
  | 'custom-cakes-pastry';

export interface CategoryInfo {
  slug: CategorySlug;
  titleUk: string;
  shortTitle: string;
  emoji: string;
  seoH1: string;
  seoDescription: string;
  expertGuide: string;
}

export interface CraftMaker {
  id: string;
  name: string;
  slug: string;
  segment: MakerSegment;
  segmentTitle: string;
  city: string;
  regionCity: string;
  foundedYear: number;
  specialty: string;
  categories: Exclude<CategorySlug, 'all'>[]; // What this maker actually produces!
  mainCategory: Exclude<CategorySlug, 'all'>;
  isBeanToBar: boolean;
  isVerified: boolean;
  rating: number;
  reviewsCount: number;
  cacaoOrigin: string[];
  description: string;
  websiteUrl: string;
  categoryUrls?: Partial<Record<Exclude<CategorySlug, 'all'>, string>>;
  instagramHandle?: string;
  instagramUrl?: string;
  phone: string;
  email?: string;
  address: string;
  shippingNote: string;
  badges: string[];
  imageUrl?: string;
  priceMin?: number;
  priceMax?: number;
  priceUnit?: string;
}

export interface ChocolateProduct {
  id: string;
  title: string;
  slug: string;
  makerId: string;
  makerName: string;
  makerCity: string;
  category: Exclude<CategorySlug, 'all'>;
  subType: string;
  priceUah: number;
  weightGrams: number;
  cacaoPercent: number;
  sweetener:
    | 'Тростинний цукор'
    | 'Мед'
    | 'Кокосовий цукор'
    | 'Без цукру (Еритритол/Стевія)'
    | 'Сироп топінамбура'
    | 'Кероб (природна солодкість)'
    | 'Класичний буряковий';
  cacaoType: string;
  isSugarFree: boolean;
  isVegan: boolean;
  isBeanToBar: boolean;
  isHandPainted: boolean;
  isGiftReady: boolean;
  thermoBoxIncluded: boolean;
  rating: number;
  reviewsCount: number;
  cleanLabelScore: number;
  flavorProfile: {
    sweetness: number;
    acidity: number;
    bitterness: number;
    fruityNotes: number;
    nuttyNotes: number;
  };
  tastingNotes: string[];
  expertVerdict: string;
  bestFor: ('gift-her' | 'gift-boss' | 'kids' | 'gourmet-self' | 'corporate')[];
  imageUrl: string;
  offersCount: number;
  productUrl?: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'all',
    titleUk: 'Всі вироби та виробники шоколаду, зефіру і тортів України',
    shortTitle: 'Всі категорії',
    emoji: '✨',
    seoH1: 'Крафтові виробники шоколаду, зефіру та тортів України',
    seoDescription:
      'Каталог перевірених українських майстерень шоколаду, зефіру та тортів на замовлення — із прямими телефонами, адресами й сайтами без посередників.',
    expertGuide:
      'Оберіть потрібний розділ зверху або запустіть підбір подарунка — покажемо перевірених майстрів у вашому місті та прямі контакти для замовлення.',
  },
  {
    slug: 'plytky-shokoladu',
    titleUk: 'Плитка шоколаду, батончик (Авторський та Ремісничий шоколад)',
    shortTitle: 'Плитка шоколаду, батончик',
    emoji: '🍫',
    seoH1: 'Плитка шоколаду та крафтові батончики України',
    seoDescription:
      'Крафтові плитки шоколаду, батончики з горіхами, карамеллю, ягодами та дубайський шоколад від українських майстерень.',
    expertGuide:
      'Звертайте увагу на ціну за 100 г та % какао. Натуральна плитка шоколаду або батончик виготовляється на чистому какао-маслі без пальмової олії.',
  },
  {
    slug: 'korpusni-ta-rozmalovani-tsukerky',
    titleUk: 'Корпусні, розмальовані цукерки, сирні трюфелі та фадж',
    shortTitle: 'Цукерки ручної роботи',
    emoji: '🍬',
    seoH1: 'Цукерки ручної роботи та трюфелі України',
    seoDescription:
      'Розписні корпусні цукерки, сирні трюфелі з дорблю та пармезаном, праліне й фадж від українських шоколатьє.',
    expertGuide:
      'Авторські цукерки створюються з бельгійського, французького або італійського шоколаду з натуральними ягідними пюре, горіховим праліне або витриманими сирами.',
  },
  {
    slug: 'shokoladni-kvity-ta-bukety',
    titleUk: 'Шоколадні квіти, півонії, троянди та подарункові букети',
    shortTitle: 'Шоколадні квіти і букети',
    emoji: '🌹',
    seoH1: 'Шоколадні квіти та букети ручної роботи в Україні',
    seoDescription:
      'Реалістичні букети з шоколадних троянд, півоній і тюльпанів зі справжнього бельгійського шоколаду Callebaut та Veliche з доставкою Новою Поштою.',
    expertGuide:
      'Крафтові шоколадні квіти (Crafo Харків, Ecojoy Ковель, ChocoLady Одеса) відливаються з натурального бельгійського шоколаду без пальмової глазурі й зберігають вигляд до 6 місяців.',
  },
  {
    slug: 'malyna-ta-polunytsia-v-shokoladi',
    titleUk: 'Малина та полуниця в шоколаді (Сублімована та Свіжа)',
    shortTitle: 'Малина і полуниця в шоколаді',
    emoji: '🍓',
    seoH1: 'Малина та полуниця в шоколаді — майстерні України',
    seoDescription:
      'Цільна хрумка сублімована малина в шоколаді з доставкою по всій Україні та подарункові бокси свіжої полуниці в бельгійському шоколаді.',
    expertGuide:
      'Сублімована малина в шоколаді зберігається до 6 місяців і доїжджає Новою Поштою в будь-яке місто. Свіжа полуниця в шоколаді доставляється кур’єром або в термобоксах.',
  },
  {
    slug: 'horikhy-ta-sukhofrukty-v-shokoladi',
    titleUk: 'Горіхи, драже, чорнослив та сухофрукти в шоколаді',
    shortTitle: 'Горіхи та сухофрукти',
    emoji: '🌰',
    seoH1: 'Горіхи та сухофрукти в шоколаді — майстерні України',
    seoDescription:
      'Карамелізований фундук, мигдаль, фісташка, чорнослив з волоським горіхом, курага, інжир та фініки у натуральному шоколаді.',
    expertGuide:
      'Українські крафтові мануфактури використовують сухофрукти без рідкого диму та цільні обсмажені горіхи в товстому шарі шоколаду.',
  },
  {
    slug: 'bez-tsukru-ta-vegan',
    titleUk: 'Без цукру / Vegan / На меду та стевії',
    shortTitle: 'Без цукру',
    emoji: '🌿',
    seoH1: 'Шоколад, батончики та зефір без цукру в Україні',
    seoDescription:
      'Шоколад, батончики, пастила, зефір і цукерки без білого цукру, лактози та глютену: на меду, кокосовому нектарі, еритритолі та стевії.',
    expertGuide:
      'У цій рубриці — шоколад, батончики, зефір і пастила без рафінованого цукру: на меду, стевії, еритритолі або кокосовому нектарі.',
  },
  {
    slug: 'solodoshchi-dlia-ditei',
    titleUk: 'Для дітей (Натуральні ласощі, шоколад на керобі, пастила, фігурки)',
    shortTitle: 'Для дітей',
    emoji: '🧸',
    seoH1: 'Натуральні солодощі та шоколад для дітей в Україні',
    seoDescription:
      'Дитячі солодощі без штучних барвників: шоколад на керобі без кофеїну, ягідна пастила без цукру, шоколадні фігурки, льодяники та святкові торти.',
    expertGuide:
      'Для дітей найкраще підходить шоколад на керобі (без кофеїну і білого цукру), натуральна фруктово-ягідна пастила, зефір на агар-агарі та фігурки з бельгійського шоколаду.',
  },
  {
    slug: 'kraftovyi-zefir-ta-bukety',
    titleUk: 'Крафтовий зефір ручної роботи, зефірні букети та пастила',
    shortTitle: 'Зефір та зефірні букети',
    emoji: '🌸',
    seoH1: 'Крафтовий зефір, зефірні букети та пастила ручної роботи',
    seoDescription:
      'Натуральний ягідно-фруктовий зефір на агар-агарі, букети із зефірних квітів (півонії, троянди, тюльпани), зефір у бельгійському шоколаді та пастила.',
    expertGuide:
      'Крафтовий зефір готується зі свіжого ягідного та яблучного пюре на морському агар-агарі без консервантів і відправляється Новою Поштою по всій Україні.',
  },
  {
    slug: 'avtorski-torty-ta-deserty',
    titleUk: 'Авторські торти на замовлення, бенто-торти, макарони та десерти',
    shortTitle: 'Авторські торти і десерти',
    emoji: '🎂',
    seoH1: 'Авторські торти на замовлення та кондитерські України',
    seoDescription:
      'Перевірені кондитерські майстерні Харкова, Києва, Львова, Дніпра та Одеси: весільні, дитячі та корпоративні торти, мусові десерти, бенто-торти та макарони.',
    expertGuide:
      'Оберіть кондитерську у своєму місті за допомогою фільтра міста або скористайтеся Калькулятором торта й формою індивідуального замовлення.',
  },
];

// База перевірених українських виробників із прямими контактами, телефонами та адресами
export const MAKERS: CraftMaker[] = [
  {
    "id": "crafo-kharkiv",
    "name": "Crafo — Майстерня крафтового шоколаду",
    "slug": "crafo-kharkiv",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Харків",
    "regionCity": "Харків",
    "foundedYear": 2018,
    "specialty": "Плитки шоколаду, авторські цукерки, букети з шоколадних квітів та подарункові набори з бельгійського Callebaut",
    "categories": [
      "plytky-shokoladu",
      "korpusni-ta-rozmalovani-tsukerky",
      "shokoladni-kvity-ta-bukety",
      "horikhy-ta-sukhofrukty-v-shokoladi",
      "malyna-ta-polunytsia-v-shokoladi",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": false,
    "isVerified": true,
    "priceMin": 110,
    "priceMax": 620,
    "rating": 5,
    "reviewsCount": 540,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)"
    ],
    "description": "Харківська майстерня крафтового шоколаду: авторські плитки, корпусні й трюфельні цукерки, букети з шоколадних квітів та подарункові бокси зі 100% бельгійського кувертюру Barry Callebaut. Плитки стартують від 110 грн за 100 г, подарункові букети — від 620 грн. Замовлення відправляють Новою Поштою по всій Україні.",
    "websiteUrl": "https://crafo.com.ua/katalog",
    "categoryUrls": {
      "plytky-shokoladu": "https://crafo.com.ua/podarunky/mystetstvo-u-ploti",
      "korpusni-ta-rozmalovani-tsukerky": "https://crafo.com.ua/podarunky/sviato-bez-povodu",
      "shokoladni-kvity-ta-bukety": "https://crafo.com.ua/podarunky/buket-iakyi-ne-ziviane",
      "horikhy-ta-sukhofrukty-v-shokoladi": "https://crafo.com.ua/podarunky/vse-shcho-tobi-pobazhaiu",
      "malyna-ta-polunytsia-v-shokoladi": "https://crafo.com.ua/podarunky/rozmova-po-dushakh",
      "solodoshchi-dlia-ditei": "https://crafo.com.ua/podarunky/malenki-druzi"
    },
    "instagramHandle": "@craftchoco_kharkiv",
    "instagramUrl": "https://crafo.com.ua",
    "phone": "+38 (096) 253-56-10 (Viber, Telegram)",
    "address": "м. Харків, вул. Лебединська, 1 (р-н стадіону «Металіст»)",
    "shippingNote": "Працюють щодня 09:00–20:00, доставка по Харкову та Новою Поштою по всій Україні",
    "badges": [
      "🏆 №1 Лідер категорії Шоколад",
      "Плитки + Цукерки + Квіти",
      "Callebaut 100%",
      "Свіжий Instagram та Сайт"
    ],
    "imageUrl": "/images/catalog/crafo-single-photo.jpg"
  },
  {
    "id": "sisters-a",
    "name": "Sisters A. Chocolate",
    "slug": "sisters-a-chocolate",
    "segment": "bean-to-bar",
    "segmentTitle": "1. Плитка шоколаду та крафтові батончики",
    "city": "Луцьк",
    "regionCity": "Луцьк / Волинь",
    "foundedYear": 2018,
    "specialty": "Титулований моносортовий шоколад (витримка 72 год у меланжері) та гречаний шоколад",
    "categories": [
      "plytky-shokoladu",
      "bez-tsukru-ta-vegan"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": true,
    "isVerified": true,
    "priceMin": 150,
    "priceMax": 1600,
    "rating": 4.99,
    "reviewsCount": 342,
    "cacaoOrigin": [
      "Танзанія (Kokoa Kamili)",
      "Еквадор",
      "Перу",
      "Мадагаскар"
    ],
    "description": "Луцька bean-to-bar мануфактура, призери Academy of Chocolate Awards у Лондоні (засновниці — сестри Олена та Олександра). Перетирають ароматичні какао-боби Fino de Aroma у кам’яних меланжерах до 72 годин. Міні-плитки стартують від 150 грн, моносортові плитки й дегустаційні набори — 245–1 600 грн. Доставка по Україні.",
    "websiteUrl": "https://sisterschocolate.com",
    "instagramHandle": "@sisters.a.choco",
    "instagramUrl": "https://www.instagram.com/sisters.a.choco/",
    "phone": "+38 (050) 915-33-55",
    "email": "sisters.a.chocolate@gmail.com",
    "address": "м. Луцьк, Волинська обл.",
    "shippingNote": "Доставка Новою Поштою по всій Україні",
    "badges": [
      "Academy of Chocolate London",
      "Плитка шоколаду • Батончик 72 год",
      "Fino de Aroma"
    ],
    "imageUrl": "/images/sisters-a.webp"
  },
  {
    "id": "piolli-zefir",
    "name": "Piolli — Студія зефірних квітів",
    "slug": "piolli-zefir-kyiv",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір ручної роботи, зефірні квіти та пастила",
    "city": "Київ",
    "regionCity": "Київ",
    "foundedYear": 2019,
    "specialty": "Букети з зефірних квітів ручної роботи (півонії, троянди, гортензії, тюльпани) та подарункові капелюшні бокси",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "priceMin": 425,
    "priceMax": 3500,
    "rating": 4.99,
    "reviewsCount": 275,
    "cacaoOrigin": [
      "Яблучне та ягідне пюре власного виробництва",
      "Агар-агар"
    ],
    "description": "Київська студія зефірної флористики: кожну квітку (півонії, троянди, тюльпани, еустоми) відсаджують вручну з натурального ягідно-фруктового зефіру зі зниженим вмістом цукру. Коробочки з квітами коштують від 425 грн, пишні букети — від 1 000 грн. Доступний самовивіз і кур’єрська доставка по Києву (букети Новою Поштою не пересилають).",
    "websiteUrl": "https://piolli.com.ua/shop/cat/zefirni-buketi-ta-koshiki",
    "categoryUrls": {
      "kraftovyi-zefir-ta-bukety": "https://piolli.com.ua/shop/cat/zefirni-buketi-ta-koshiki"
    },
    "phone": "+38 (093) 515-57-94",
    "address": "м. Київ, вул. Назарівська, 19",
    "shippingNote": "Доставка по Києву та відправка Новою Поштою по Україні",
    "badges": [
      "Зефірна флористика №1",
      "Ручна робота",
      "Натуральний склад"
    ],
    "imageUrl": "/images/catalog/zefir-bouquet-tulips.jpg"
  },
  {
    "id": "chebakery-kharkiv",
    "name": "CheBakery — Кондитерська Олени Чечендаєвої",
    "slug": "chebakery-kharkiv",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Харків",
    "regionCity": "Харків",
    "foundedYear": 2016,
    "specialty": "Авторські торти на замовлення, весільні й дитячі торти, бенто-торти, макарони та еклери",
    "categories": [
      "avtorski-torty-ta-deserty",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "priceMin": 990,
    "priceMax": 1500,
    "rating": 4.99,
    "reviewsCount": 430,
    "cacaoOrigin": [
      "Бельгійський Callebaut",
      "Французький Cacao Barry",
      "Натуральні вершки 33%"
    ],
    "description": "Харківська кондитерська Олени Чечендаєвої: бісквітні, шоколадні та мусові торти на замовлення для днів народження, весіль і сімейних свят. Міні-торти на 1 кг коштують 1 250–1 500 грн, стандартні від 2 кг — від 990 до 1 300 грн/кг залежно від начинки. Доступний самовивіз і доставка по Харкову.",
    "websiteUrl": "https://chebakery.com.ua/",
    "categoryUrls": {
      "avtorski-torty-ta-deserty": "https://chebakery.com.ua/minicake",
      "solodoshchi-dlia-ditei": "https://chebakery.com.ua/"
    },
    "phone": "+38 (050) 033-50-00, +38 (093) 207-20-00 (Telegram)",
    "address": "м. Харків",
    "shippingNote": "Дбайлива адресна доставка тортів по Харкову та самовивіз",
    "badges": [
      "Топ кондитерська Харкова",
      "Авторські торти",
      "Бельгійський шоколад"
    ],
    "imageUrl": "/images/catalog/berry-mousse-cake.jpg"
  },
  {
    "id": "yandmi",
    "name": "YandMi",
    "slug": "yandmi-craft",
    "segment": "bean-to-bar",
    "segmentTitle": "1. Плитка шоколаду та крафтові батончики",
    "city": "Житомир / Харків",
    "regionCity": "Харків",
    "foundedYear": 2019,
    "specialty": "Сімейна майстерня: боби Fino de Aroma, цільні горіхи, сухофрукти та малина в шоколаді",
    "categories": [
      "plytky-shokoladu",
      "horikhy-ta-sukhofrukty-v-shokoladi",
      "malyna-ta-polunytsia-v-shokoladi",
      "bez-tsukru-ta-vegan"
    ],
    "mainCategory": "horikhy-ta-sukhofrukty-v-shokoladi",
    "isBeanToBar": true,
    "isVerified": true,
    "priceMin": 230,
    "priceMax": 830,
    "rating": 4.98,
    "reviewsCount": 310,
    "cacaoOrigin": [
      "Колумбія (Fino de Aroma)",
      "Перу"
    ],
    "description": "Українська майстерня авторського шоколаду YandMi: класичні й багатошарові плитки (включно з фісташкою та катаїфі), карамелізовані горіхи, фрукти в шоколаді та подарункові бокси. Плитки стартують від 230 грн, набори — від 710 грн, є подарункові сертифікати. Доставка Новою Поштою по Україні.",
    "websiteUrl": "https://yandmi.com",
    "instagramHandle": "@yandmi_ua",
    "instagramUrl": "https://www.instagram.com/yandmi_ua/",
    "phone": "Онлайн-замовлення на yandmi.com та підтримка в Telegram (Пн–Пт 09:00–18:00)",
    "address": "м. Житомир (засновано в м. Харків)",
    "shippingNote": "Швидка доставка Новою Поштою по Україні",
    "badges": [
      "Fino de Aroma",
      "Горіхи та сухофрукти в шоколаді",
      "Плитка шоколаду • Батончик"
    ],
    "imageUrl": "/images/catalog/artisan-bonbons-box.jpg"
  },
  {
    "id": "ecojoy",
    "name": "Ecojoy — Майстерня шоколадних букетів",
    "slug": "ecojoy-chocolate-florist",
    "segment": "flowers-berries-nuts",
    "segmentTitle": "4. Шоколадні квіти, букети, малина, полуниця та горіхи в шоколаді",
    "city": "Ковель (Волинь) / Вся Україна",
    "regionCity": "Луцьк / Волинь",
    "foundedYear": 2019,
    "specialty": "Букети з шоколадних квітів (півонії, троянди, тюльпани) з бельгійського шоколаду Veliche",
    "categories": [
      "shokoladni-kvity-ta-bukety",
    ],
    "mainCategory": "shokoladni-kvity-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "priceMin": 150,
    "rating": 4.98,
    "reviewsCount": 410,
    "cacaoOrigin": [
      "Бельгія (Veliche Gourmet & Callebaut)"
    ],
    "description": "Майстерня Ecojoy із Ковеля (Волинь) виготовляє шоколадні букети, троянди, півонії, подарункові набори та плитки з натурального шоколаду без глазурі. Плитки стартують від 150 грн, капелюшні коробки й великі композиції — від 740 грн. Замовлення пакують для безпечної пересилки Новою Поштою по всій Україні.",
    "websiteUrl": "https://ecojoy.com.ua/ua/shokoladni-buketi/",
    "categoryUrls": {
      "shokoladni-kvity-ta-bukety": "https://ecojoy.com.ua/ua/shokoladni-buketi/",
    },
    "instagramHandle": "@ecojoy.ua",
    "instagramUrl": "https://www.instagram.com/ecojoy.ua/",
    "phone": "+38 (098) 645-49-86, +38 (067) 366-87-65",
    "email": "info@ecojoy.com.ua",
    "address": "Волинська обл., м. Ковель, вул. Незалежності, 168",
    "shippingNote": "09:00–18:00 без вихідних, ударостійке пакування для Нової Пошти",
    "badges": [
      "Бельгійський шоколад Veliche",
      "Шоколадні букети №1",
      "Гарантія цілісності НП"
    ],
    "imageUrl": "/images/catalog/dubai-chocolate-bar.jpg"
  },
  {
    "id": "charivnyi-zefir",
    "name": "Майстерня «Чарівний Зефір»",
    "slug": "charivnyi-zefir-kyiv",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір ручної роботи, зефірні квіти та пастила",
    "city": "Київ",
    "regionCity": "Київ",
    "foundedYear": 2018,
    "specialty": "Натуральний зефір ручної роботи, зефір у бельгійському шоколаді, зефірні букети та зефіро-сендвічі",
    "categories": [
      "kraftovyi-zefir-ta-bukety",
      "bez-tsukru-ta-vegan",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "priceMin": 200,
    "priceMax": 550,
    "rating": 4.98,
    "reviewsCount": 310,
    "cacaoOrigin": [
      "Натуральне фруктово-ягідне пюре",
      "Агар-агар",
      "Бельгійський Callebaut"
    ],
    "description": "Київська майстерня «Чарівний Зефір» готує натуральний ягідний зефір, зефір у бельгійському шоколаді та квіткові коробочки-букети. Міні-формати зефірних квітів стартують від 200 грн, подарункові коробки — 320–550 грн. Набори надійно фіксують і доставляють по Києву та Новою Поштою по всій Україні.",
    "websiteUrl": "https://www.charivnyi-zefir.com",
    "phone": "+38 (066) 200-51-42",
    "address": "м. Київ, вул. Воскресенська, 14Б (ЖК «Паркові озера»)",
    "shippingNote": "Самовивіз у Києві, кур’єр та відправка Новою Поштою по Україні",
    "badges": [
      "100% натуральне пюре",
      "Зефір у шоколаді",
      "Зефірні букети"
    ],
    "instagramUrl": "https://www.instagram.com/charivnyi_zefir",
    "instagramHandle": "@charivnyi_zefir",
    "imageUrl": "/images/catalog/pastel-zefir-box.jpg"
  },
  {
    "id": "bakerstreet-kyiv",
    "name": "BAKERSTREET Bakery",
    "slug": "bakerstreet-kyiv",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Київ",
    "regionCity": "Київ",
    "foundedYear": 2015,
    "specialty": "Дизайнерські торти на замовлення, мусові торти в шоколадному велюрі, макарони та зефір",
    "categories": [
      "avtorski-torty-ta-deserty",
      "kraftovyi-zefir-ta-bukety",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "priceMin": 500,
    "priceMax": 3700,
    "rating": 4.98,
    "reviewsCount": 520,
    "cacaoOrigin": [
      "Бельгія (Callebaut)",
      "Франція"
    ],
    "description": "Київська кондитерська Baker Street Bakery: бенто-торти (0,5–0,9 кг), авторські бісквітні й святкові торти, а також подарункові набори макаронс. Бенто стартують від 500 грн, повнорозмірні торти на 1,4–2,5 кг — орієнтовно 1 800–3 700 грн. Замовлення приймають безпосередньо на сайті з доставкою по Києву та самовивозом.",
    "websiteUrl": "https://bakerstreet.ua/",
    "categoryUrls": {
      "avtorski-torty-ta-deserty": "https://bakerstreet.ua/catalog/bento-torti",
      "solodoshchi-dlia-ditei": "https://bakerstreet.ua/catalog/dityachi-torti",
      "kraftovyi-zefir-ta-bukety": "https://bakerstreet.ua/"
    },
    "phone": "+38 (067) 409-72-77",
    "address": "м. Київ",
    "shippingNote": "Власна спеціалізована доставка у рефрижераторах по Києву та області",
    "badges": [
      "Преміум торти Києва",
      "Шоколадний велюр та фігурки",
      "Кенді-бари"
    ],
    "imageUrl": "/images/catalog/bento-cake-berries.jpg"
  },
  {
    "id": "chocoblues-odesa",
    "name": "Chocoblues — Майстерня авторського шоколаду",
    "slug": "chocoblues-odesa",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Цукерки ручної роботи, шоколатьє та авторські набори",
    "city": "Одеса / Вся Україна",
    "regionCity": "Одеса / Південь",
    "foundedYear": 2018,
    "specialty": "Авторські корпусні цукерки з художнім розписом, трюфелі, подарункові набори та плитки ручної роботи",
    "categories": [
      "korpusni-ta-rozmalovani-tsukerky",
      "plytky-shokoladu"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "priceMin": 620,
    "rating": 4.97,
    "reviewsCount": 268,
    "cacaoOrigin": [
      "Бельгійський шоколад Callebaut",
      "Французький кувертюр"
    ],
    "description": "Одеська майстерня авторського шоколаду Chocoblues створює подарункові набори корпусних цукерок ручної роботи, трюфелі та шоколадні плитки з натуральними начинками. Набір корпусних цукерок у вітрині CrafoHab коштує 620 грн (220 г). Замовлення приймають онлайн із доставкою по Одесі та Новою Поштою по Україні.",
    "websiteUrl": "https://chocoblues.com.ua/shop/",
    "categoryUrls": {
      "korpusni-ta-rozmalovani-tsukerky": "https://chocoblues.com.ua/shop/",
      "plytky-shokoladu": "https://chocoblues.com.ua/shop/"
    },
    "instagramHandle": "@ChocoBlues",
    "instagramUrl": "https://www.instagram.com/ChocoBlues",
    "phone": "+38 (073) 803-83-46",
    "address": "м. Одеса",
    "shippingNote": "Фірмове подарункове пакування, термобокси для літа, доставка Новою Поштою по всій Україні",
    "badges": [
      "Ручний розпис",
      "Бельгійський кувертюр",
      "Одеса",
      "Корпоративні набори"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "stranger",
    "name": "Stranger Craft Chocolate",
    "slug": "stranger-craft-chocolate",
    "segment": "bean-to-bar",
    "segmentTitle": "1. Плитка шоколаду та крафтові батончики",
    "city": "Полтава / Київ",
    "regionCity": "Київ",
    "foundedYear": 2016,
    "specialty": "Майстерня теруарного моносортового шоколаду (підхід як у мікровиноробстві)",
    "categories": [
      "plytky-shokoladu"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": true,
    "isVerified": true,
    "rating": 4.97,
    "reviewsCount": 156,
    "cacaoOrigin": [
      "Уганда",
      "Індія (Ідуккі)",
      "Перу",
      "В’єтнам"
    ],
    "description": "Заснована у 2016 році Русланом та Тетяною майстерня теруарного моносортового шоколаду. Кожна плитка розкриває смаковий профіль конкретного регіону та врожаю какао-бобів.",
    "websiteUrl": "https://stranger.org.ua",
    "instagramHandle": "@stranger_chocolate",
    "instagramUrl": "https://www.instagram.com/stranger_chocolate/",
    "phone": "+38 (095) 670-12-07",
    "email": "info@stranger.org.ua",
    "address": "м. Полтава",
    "shippingNote": "Доставка Новою Поштою по Україні (Пн–Пт 10:00–18:00)",
    "badges": [
      "Теруарний шоколад",
      "З 2016 року",
      "Плитка шоколаду • Батончик"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "bogi-cacao",
    "name": "Bogi Cacao",
    "slug": "bogi-cacao",
    "segment": "bean-to-bar",
    "segmentTitle": "1. Плитка шоколаду та крафтові батончики",
    "city": "Обухів / Київ",
    "regionCity": "Київ",
    "foundedYear": 2020,
    "specialty": "Ремісничий шоколад і цукерки з какао-бобів Criollo без білого цукру",
    "categories": [
      "plytky-shokoladu",
      "korpusni-ta-rozmalovani-tsukerky",
      "bez-tsukru-ta-vegan"
    ],
    "mainCategory": "bez-tsukru-ta-vegan",
    "isBeanToBar": true,
    "isVerified": true,
    "rating": 4.97,
    "reviewsCount": 215,
    "cacaoOrigin": [
      "Перу (Criollo)",
      "Еквадор"
    ],
    "description": "Крафтова bean-to-bar майстерня Bogi Cacao (Обухів / Київщина) працює з добірними какао-бобами сорту Criollo без замінників какао-масла та штучних добавок. Виготовляє чисті темні плитки, авторські поєднання з горіхами й ягодами та подарункові набори. Актуальні ціни й наявність уточнюйте на офіційному сайті.",
    "websiteUrl": "https://bogicacao.com.ua",
    "instagramHandle": "@bogi.cacao",
    "instagramUrl": "https://www.instagram.com/bogi.cacao/",
    "phone": "+38 (096) 964-68-46, +38 (095) 794-96-06, +38 (068) 865-11-36",
    "email": "bogi.manager@gmail.com",
    "address": "Київська обл., м. Обухів, вул. Київська, 53",
    "shippingNote": "Без вихідних 09:00–21:00, доставка Новою Поштою",
    "badges": [
      "Боби Criollo",
      "Плитка шоколаду • Батончик",
      "Без цукру"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "meetty",
    "name": "Meetty Chocolate",
    "slug": "meetty-chocolate",
    "segment": "bean-to-bar",
    "segmentTitle": "1. Плитка шоколаду та крафтові батончики",
    "city": "Кременчук",
    "regionCity": "Полтава / Суми / Запоріжжя",
    "foundedYear": 2017,
    "specialty": "Крафтовий шоколад bean-to-bar із локальними смаками (білі гриби, гречка, шовковиця, троянда)",
    "categories": [
      "plytky-shokoladu",
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": true,
    "isVerified": true,
    "priceMin": 230,
    "rating": 4.97,
    "reviewsCount": 240,
    "cacaoOrigin": [
      "Венесуела",
      "Колумбія",
      "Еквадор"
    ],
    "description": "Кременчуцька крафтова мануфактура Meetty Chocolate працює у форматі bean-to-bar і експериментує з нестандартними смаками — наприклад, плитки з білими грибами або гречаним чаєм, а також класичний темний, молочний шоколад і драже. Плитки на вітрині стартують від 230 грн (85 г). Відправка по всій Україні.",
    "websiteUrl": "https://meettychocolate.com",
    "instagramHandle": "@meetty_chocolate",
    "instagramUrl": "https://www.instagram.com/meetty_chocolate/",
    "phone": "+38 (067) 139-79-30",
    "email": "meetty@meettychocolate.com",
    "address": "Полтавська обл., м. Кременчук",
    "shippingNote": "Доставка Новою Поштою по всій Україні",
    "badges": [
      "Призер Academy of Chocolate",
      "Локальні смаки України",
      "Плитка шоколаду • Батончик"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "candy-coupe-buffet",
    "name": "CandyBuffet / Candy Coupe",
    "slug": "candy-coupe",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Київ",
    "regionCity": "Київ",
    "foundedYear": 2018,
    "specialty": "Дизайнерські корпусні цукерки з ручним художнім розписом, шоколадні квіти та подарункові бокси",
    "categories": [
      "korpusni-ta-rozmalovani-tsukerky",
      "shokoladni-kvity-ta-bukety",
      "plytky-shokoladu"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "priceMin": 680,
    "rating": 4.97,
    "reviewsCount": 230,
    "cacaoOrigin": [
      "Франція (Valrhona)",
      "Бельгія (Cacao Barry)"
    ],
    "description": "Київська шоколатерія CandyBuffet / Candy Coupe спеціалізується на розписних корпусних цукерках ручної роботи, шоколадних квітах і святкових подарункових наборах. Для розпису використовують темпероване какао-масло, а набори оформлюють у подарункові коробки (від 680 грн у вітрині). Доставка по Києву та Україні.",
    "websiteUrl": "https://candybuffet.kiev.ua",
    "instagramHandle": "@candybuffet_kyiv",
    "instagramUrl": "https://www.instagram.com/candybuffet_kyiv/",
    "phone": "+38 (068) 208-08-28",
    "address": "м. Київ, вул. Ованеса Туманяна, 15А",
    "shippingNote": "Самовивіз у Києві, кур’єр та доставка Новою Поштою",
    "badges": [
      "Ручний художній розпис",
      "Valrhona & Cacao Barry",
      "Київська шоколатерія"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "honey-zavertailo",
    "name": "HONEY & Zavertailo",
    "slug": "honey-zavertailo",
    "segment": "flowers-berries-nuts",
    "segmentTitle": "4. Шоколадні квіти, букети, малина, полуниця та горіхи в шоколаді",
    "city": "Київ",
    "regionCity": "Київ",
    "foundedYear": 2014,
    "specialty": "Дика українська малина-матча-юзу в білому шоколаді, горіхові драже та авторські цукерки",
    "categories": [
      "malyna-ta-polunytsia-v-shokoladi",
      "korpusni-ta-rozmalovani-tsukerky",
      "horikhy-ta-sukhofrukty-v-shokoladi"
    ],
    "mainCategory": "malyna-ta-polunytsia-v-shokoladi",
    "isBeanToBar": false,
    "isVerified": true,
    "priceMin": 1250,
    "priceMax": 6900,
    "rating": 4.97,
    "reviewsCount": 510,
    "cacaoOrigin": [
      "Франція (Valrhona)",
      "Бельгія"
    ],
    "description": "Відома київська кондитерська HONEY: авторські мусові й святкові торти, еклери, тістечка та сезонні колекції. Торти в наявності та під замовлення стартують від 1 250 грн, преміальні 1–2 кг позиції — від 2 200 грн. Працюють кав’ярні в Києві та пряма доставка з офіційного сайту.",
    "websiteUrl": "https://honeykyiv.com",
    "instagramHandle": "@honey_cafe",
    "instagramUrl": "https://www.instagram.com/honey_cafe/",
    "phone": "+38 (067) 127-19-21",
    "address": "м. Київ, вул. Нижній Вал, 19-21 / вул. Ярославів Вал, 20",
    "shippingNote": "Доставка по Києву та відправка шоколадних серій Новою Поштою",
    "badges": [
      "Дика малина-матча",
      "Французький Valrhona",
      "Преміум сегмент"
    ],
    "imageUrl": "/images/catalog/cheese-truffles.jpg"
  },
  {
    "id": "zefiroly-dnipro",
    "name": "Майстерня «ZefirOly»",
    "slug": "zefiroly-dnipro",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір ручної роботи, зефірні квіти та пастила",
    "city": "Дніпро",
    "regionCity": "Дніпро",
    "foundedYear": 2019,
    "specialty": "Крафтовий зефір і фруктово-ягідна пастила ручної роботи (зокрема лінійка без доданого цукру)",
    "categories": [
      "kraftovyi-zefir-ta-bukety",
      "bez-tsukru-ta-vegan",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.97,
    "reviewsCount": 225,
    "cacaoOrigin": [
      "100% натуральні ягоди та фрукти",
      "Без цукру / Еритритол"
    ],
    "description": "Дніпровська майстерня ZefirOly створює зефірні букети, капелюшні коробки та набори натурального ягідного зефіру ручної роботи на агар-агарі. Композиції формують під конкретну дату та бюджет — для подарунків на день народження, 8 Березня чи День матері. Доступний самовивіз у Дніпрі та доставка по Україні.",
    "websiteUrl": "https://zefiroly.com",
    "phone": "+38 (050) 400-05-47",
    "address": "м. Дніпро",
    "shippingNote": "Відправка Новою Поштою по всій Україні",
    "badges": [
      "Зефір без цукру",
      "Натуральна пастила",
      "Для дітей та веганів"
    ],
    "imageUrl": "/images/catalog/zefir-bouquet-peonies.jpg"
  },
  {
    "id": "ginger-pastila-lviv",
    "name": "Крамничка «Джинджер» / Ginger",
    "slug": "ginger-pastila-lviv",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір ручної роботи, зефірні квіти та пастила",
    "city": "Львівська обл. (Новояворівськ)",
    "regionCity": "Львів",
    "foundedYear": 2018,
    "specialty": "Натуральна фруктово-ягідна пастила без цукру, фріпси, горішки з медом та корисні подарункові бокси",
    "categories": [
      "kraftovyi-zefir-ta-bukety",
      "bez-tsukru-ta-vegan",
      "horikhy-ta-sukhofrukty-v-shokoladi",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.97,
    "reviewsCount": 210,
    "cacaoOrigin": [
      "Карпатські ягоди та фрукти",
      "Мед",
      "Суперфуди"
    ],
    "description": "Крафтове виробництво на Львівщині: понад 15 видів фруктово-ягідної пастили без доданого цукру, барвників і консервантів.",
    "websiteUrl": "https://ginger.org.ua",
    "phone": "+38 (050) 239-43-49",
    "address": "Львівська обл., м. Новояворівськ",
    "shippingNote": "Відправка Новою Поштою та Укрпоштою по всій Україні",
    "badges": [
      "0% Цукру",
      "Підходить дітям",
      "Львівський крафт"
    ],
    "imageUrl": "/images/catalog/zefir-bouquet-roses.jpg"
  },
  {
    "id": "manzhosova-patisserie",
    "name": "Manzhosova Patisserie",
    "slug": "manzhosova-patisserie",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Київ, Київська область",
    "regionCity": "Київ",
    "foundedYear": 2020,
    "specialty": "Авторські торти, французькі десерти, весільні торти, корпоративні замовлення",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.97,
    "reviewsCount": 185,
    "cacaoOrigin": [
      "авторські торти",
      "французькі десерти",
      "весільні торти",
      "корпоративні замовлення"
    ],
    "description": "Французька кондитерська Євгенії Манжосової — авторські торти на замовлення в Києві та Україні. Мусові й бісквітні торти з індивідуальним оформленням під подію.",
    "websiteUrl": "https://manzhosova.com",
    "phone": "Замовлення онлайн на сайті",
    "address": "м. Київ, Київська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "авторські торти",
      "французькі десерти",
      "весільні торти",
      "корпоративні замовлення"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "vatsak",
    "name": "Вацак (Vatsak)",
    "slug": "vatsak",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Луцьк, Волинська область",
    "regionCity": "Луцьк / Волинь",
    "foundedYear": 2020,
    "specialty": "Торти на замовлення, авторський дизайн, сертифікована якість",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.97,
    "reviewsCount": 185,
    "cacaoOrigin": [
      "торти на замовлення",
      "авторський дизайн",
      "сертифікована якість"
    ],
    "description": "Торти на замовлення з міжнародними сертифікатами якості. Авторський дизайн, доставка по країні. Великий вибір тортів на будь-яку подію.",
    "websiteUrl": "https://vatsak.com.ua",
    "phone": "Замовлення онлайн на сайті",
    "address": "м. Луцьк, Волинська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "торти на замовлення",
      "авторський дизайн",
      "сертифікована якість"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "stimul",
    "name": "Кондитерська фабрика Stimul",
    "slug": "stimul",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір ручної роботи, зефірні квіти та пастила",
    "city": "Київ, Київська область",
    "regionCity": "Київ",
    "foundedYear": 2020,
    "specialty": "Зефір, зефір зі смаком лохини, грушевий зефір, авторські смаки",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.97,
    "reviewsCount": 185,
    "cacaoOrigin": [
      "зефір",
      "зефір зі смаком лохини",
      "грушевий зефір",
      "авторські смаки"
    ],
    "description": "Виробництво натурального зефіру з авторськими смаками: зефір зі смаком лохини, грушевий, «Смак Перемоги», біло-рожевий, «Інь-Ян». Сучасні рецептури на базі класичної технології.",
    "websiteUrl": "https://stimulsweet.com",
    "phone": "Замовлення онлайн на сайті",
    "address": "м. Київ, Київська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "зефір",
      "зефір зі смаком лохини",
      "грушевий зефір",
      "авторські смаки"
    ],
    "imageUrl": "/images/catalog/zefir-box-berries.jpg"
  },
  {
    "id": "solodenko",
    "name": "ФОП Солоденько (Soloden.ko)",
    "slug": "solodenko",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір ручної роботи, зефірні квіти та пастила",
    "city": "Винники, Львівська область",
    "regionCity": "Львів",
    "foundedYear": 2020,
    "specialty": "Крафтовий зефір, ягідне пюре, фруктовий зефір, класична технологія",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.97,
    "reviewsCount": 185,
    "cacaoOrigin": [
      "крафтовий зефір",
      "ягідне пюре",
      "фруктовий зефір",
      "класична технологія"
    ],
    "description": "Крафтовий зефір за класичною рецептурою на фруктових та ягідних пюре власного приготування — легкий, не приторний, з приємною ягідною кислинкою. Від кондитера Марії Солоденько.",
    "websiteUrl": "https://www.instagram.com/soloden.ko",
    "instagramHandle": "@soloden.ko",
    "instagramUrl": "https://www.instagram.com/soloden.ko",
    "phone": "Direct @soloden.ko",
    "address": "м. Винники, Львівська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "крафтовий зефір",
      "ягідне пюре",
      "фруктовий зефір",
      "класична технологія"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "myzo",
    "name": "MYZO Chocolate",
    "slug": "myzo-chocolate",
    "segment": "bean-to-bar",
    "segmentTitle": "1. Плитка шоколаду та крафтові батончики",
    "city": "Луцький р-н (с. Зміїнець)",
    "regionCity": "Луцьк / Волинь",
    "foundedYear": 2021,
    "specialty": "Прямий імпорт какао-бобів з ферм Коста-Рики: темний, молочний та веганський на вівсяному молоці",
    "categories": [
      "plytky-shokoladu",
      "bez-tsukru-ta-vegan",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": true,
    "isVerified": true,
    "priceMin": 220,
    "rating": 4.96,
    "reviewsCount": 184,
    "cacaoOrigin": [
      "Коста-Рика (регіон Матіна, Criollo & Trinitario)"
    ],
    "description": "Працюють напряму з родинною фермою в Коста-Риці. Роблять чистий темний (70%), молочний (48%) та веганський шоколад на вівсяному молоці з малиною, лавандою та ліщиною.",
    "websiteUrl": "https://myzo.com.ua",
    "instagramHandle": "@myzochocolate_ua",
    "instagramUrl": "https://www.instagram.com/myzochocolate_ua/",
    "phone": "Замовлення онлайн 24/7 через сайт myzo.com.ua та Direct",
    "address": "Волинська обл., Луцький р-н, с. Зміїнець (ТОВ \"Мізо Чоколейт\")",
    "shippingNote": "Відправка Новою Поштою щодня",
    "badges": [
      "Direct Trade Коста-Рика",
      "На вівсяному молоці",
      "Плитка шоколаду • Батончик"
    ],
    "imageUrl": "/images/catalog/cheese-truffles.jpg"
  },
  {
    "id": "wander",
    "name": "Wander Boutique (wander.boutique)",
    "slug": "wander-boutique",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Житомир / Київ",
    "regionCity": "Київ",
    "foundedYear": 2019,
    "specialty": "Майстерня шоколаду, розмальованих корпусних цукерок та горіхового драже",
    "categories": [
      "korpusni-ta-rozmalovani-tsukerky",
      "plytky-shokoladu",
      "horikhy-ta-sukhofrukty-v-shokoladi"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 310,
    "cacaoOrigin": [
      "Бельгія",
      "Франція"
    ],
    "description": "Майстерня авторського шоколаду та розписних корпусних цукерок ручної роботи (виробництво у Житомирі та бутік у ТРЦ Gulliver, Київ).",
    "websiteUrl": "https://wander.boutique",
    "instagramHandle": "@wander.chocolate",
    "instagramUrl": "https://www.instagram.com/wander.chocolate/",
    "phone": "+38 (096) 395-18-38, +38 (098) 675-19-87, +38 (097) 395-47-90",
    "email": "wander.chocolate.boutique@gmail.com",
    "address": "м. Житомир / м. Київ, пл. Спортивна, 1А (ТРЦ Gulliver)",
    "shippingNote": "Доставка по Києву, Житомиру та Новою Поштою по Україні",
    "badges": [
      "Преміум бутік",
      "Дизайнерські цукерки",
      "Ручна робота"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1623660053975-cf75a8be0908?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "cheese-sweets",
    "name": "Cheese Sweets Олега Соловйова",
    "slug": "cheese-sweets",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Дніпро",
    "regionCity": "Дніпро",
    "foundedYear": 2019,
    "specialty": "Авторські цукерки ручної роботи з витриманими сирами (дорблю, пармезан, брі, козячий сир)",
    "categories": [
      "korpusni-ta-rozmalovani-tsukerky"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "priceMin": 520,
    "rating": 4.96,
    "reviewsCount": 276,
    "cacaoOrigin": [
      "Бельгія",
      "Італія"
    ],
    "description": "Крафтовий проєкт Олега Соловйова у Дніпрі: цукерки ручної роботи, що поєднують понад 20 видів справжніх витриманих сирів (дорблю, пармезан, брі, чеддер) з бельгійським шоколадом.",
    "websiteUrl": "https://cheesesweets.com.ua",
    "instagramHandle": "@cheesesweets",
    "instagramUrl": "https://www.instagram.com/cheesesweets/",
    "phone": "+38 (073) 717-00-37",
    "email": "oleh.soloviov.cheesesweets@gmail.com",
    "address": "м. Дніпро, смт Слобожанське",
    "shippingNote": "Відправка в термопакуванні Новою Поштою по Україні",
    "badges": [
      "20+ видів сиру",
      "До вина й сиру",
      "Авторський крафт"
    ],
    "imageUrl": "/images/catalog/dubai-chocolate-bar.jpg"
  },
  {
    "id": "shoco-lviv",
    "name": "SHOco. Chocolaterie",
    "slug": "shoco-lviv",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Львів",
    "regionCity": "Львів",
    "foundedYear": 2017,
    "specialty": "Авторські колекції корпусних цукерок, горіхове драже у тубусах та плитки без цукру",
    "categories": [
      "korpusni-ta-rozmalovani-tsukerky",
      "horikhy-ta-sukhofrukty-v-shokoladi",
      "bez-tsukru-ta-vegan",
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 380,
    "cacaoOrigin": [
      "Франція (Cacao Barry)",
      "Бельгія (Callebaut)"
    ],
    "description": "Сучасна львівська школа шоколатьє: створюють дизайнерські набори корпусних цукерок, горіхи в карамельному шоколаді та лінійки без цукру.",
    "websiteUrl": "https://shoco.ua",
    "instagramHandle": "@shoco.lviv",
    "instagramUrl": "https://www.instagram.com/shoco.lviv/",
    "phone": "+38 (050) 431-50-50",
    "address": "м. Львів, вул. Сахарова, 44 / вул. Курбаса, 3",
    "shippingNote": "Доставка шоколадних наборів та драже Новою Поштою по Україні",
    "badges": [
      "Львівське шоколатьє",
      "Дизайнерські тубуси",
      "Cacao Barry"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1614088685112-0a760b71a3c8?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "shtefanyo",
    "name": "Chocolaterie Valentin & Valentina Shtefanyo",
    "slug": "shtefanyo-uzhhorod",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Ужгород",
    "regionCity": "Черкаси / Захід та Центри",
    "foundedYear": 2010,
    "specialty": "Закарпатські авторські цукерки, грильяж, макарони та шоколадні витвори ручної роботи",
    "categories": [
      "korpusni-ta-rozmalovani-tsukerky",
      "plytky-shokoladu",
      "horikhy-ta-sukhofrukty-v-shokoladi"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 420,
    "cacaoOrigin": [
      "Франція",
      "Бельгія"
    ],
    "description": "Кондитерський дім шоколатьє Валентина та Валентини Штефаньо в Ужгороді — одна з найвідоміших візитівок Закарпаття. В асортименті авторські цукерки, шоколад ручної роботи, фірмові торти («Ужгород» та інші) і десерти. Замовлення та умови доставки по Україні перевіряйте на офіційних ресурсах кондитерського дому.",
    "websiteUrl": "https://www.instagram.com/shtefanyo_valentin/",
    "instagramHandle": "@shtefanyo_valentin",
    "instagramUrl": "https://www.instagram.com/shtefanyo_valentin/",
    "phone": "+38 (050) 905-60-86",
    "address": "м. Ужгород, вул. Духновича, 16 / наб. Незалежності, 8",
    "shippingNote": "Відправка подарункових наборів з Ужгорода Новою Поштою",
    "badges": [
      "Легенда Закарпаття",
      "Шоколатьє міжнародного класу",
      "Авторські цукерки"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "leopol",
    "name": "Leopol' (Львів)",
    "slug": "leopol-chocolate",
    "segment": "healthy-vegan",
    "segmentTitle": "3. Healthy / Vegan / Raw шоколад (Без білого цукру, лактози та глютену)",
    "city": "Львів",
    "regionCity": "Львів",
    "foundedYear": 2018,
    "specialty": "Дитячий та крафтовий шоколад, пасти й батончики на основі какао-бобів та обсмаженого керобу",
    "categories": [
      "bez-tsukru-ta-vegan",
      "plytky-shokoladu",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "bez-tsukru-ta-vegan",
    "isBeanToBar": true,
    "isVerified": true,
    "priceMin": 185,
    "rating": 4.96,
    "reviewsCount": 175,
    "cacaoOrigin": [
      "Іспанський кероб",
      "Перу (Какао-боби)"
    ],
    "description": "Львівський крафтовий бренд. Виготовляють ремісничий шоколад без цукру (зокрема дитячі лінійки на основі керобу без кофеїну та теоброміну), горіхові пасти та цукерки.",
    "websiteUrl": "https://www.instagram.com/leopol_chocolate/",
    "instagramHandle": "@leopol_chocolate",
    "instagramUrl": "https://www.instagram.com/leopol_chocolate/",
    "phone": "Замовлення через @leopol_chocolate та Лавку Традицій",
    "address": "м. Львів",
    "shippingNote": "Доставка Новою Поштою зі Львова по Україні",
    "badges": [
      "На основі керобу",
      "Для дітей",
      "Львівський крафт"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "healthy-choice",
    "name": "Healthy Choice",
    "slug": "healthy-choice-ukraine",
    "segment": "healthy-vegan",
    "segmentTitle": "3. Healthy / Vegan / Raw шоколад (Без білого цукру, лактози та глютену)",
    "city": "Одеса",
    "regionCity": "Одеса / Південь",
    "foundedYear": 2019,
    "specialty": "Корисний шоколад bean-to-bar із бобів Criollo на кокосовому нектарі, батончики та горіхові пасти",
    "categories": [
      "bez-tsukru-ta-vegan",
      "plytky-shokoladu",
      "horikhy-ta-sukhofrukty-v-shokoladi"
    ],
    "mainCategory": "bez-tsukru-ta-vegan",
    "isBeanToBar": true,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 210,
    "cacaoOrigin": [
      "Перу Organic (Criollo)",
      "Еквадор"
    ],
    "description": "Одеська мануфактура, що виготовляє шоколад повного циклу з какао-бобів Criollo на кокосовому нектарі без рафінованого цукру.",
    "websiteUrl": "https://healthychoice.ua",
    "instagramHandle": "@healthy_choice.ua",
    "instagramUrl": "https://www.instagram.com/healthy_choice.ua/",
    "phone": "+38 (066) 289-96-54, +38 (099) 474-48-81",
    "email": "order@healthychoice.ua",
    "address": "м. Одеса, вул. Новосельського, 100",
    "shippingNote": "Доставка Новою Поштою по всій Україні",
    "badges": [
      "Плитка шоколаду • Батончик Одеса",
      "Какао Criollo",
      "Кокосовий цукор"
    ],
    "imageUrl": "/images/catalog/artisan-bonbons-box.jpg"
  },
  {
    "id": "chocobox-kyiv",
    "name": "Chocobox",
    "slug": "chocobox-kyiv",
    "segment": "flowers-berries-nuts",
    "segmentTitle": "4. Шоколадні квіти, букети, малина, полуниця та горіхи в шоколаді",
    "city": "Київ",
    "regionCity": "Київ",
    "foundedYear": 2019,
    "specialty": "Свіжа полуниця в бельгійському шоколаді Callebaut, шоколадні букети та подарункові бокси",
    "categories": [
      "malyna-ta-polunytsia-v-shokoladi",
      "shokoladni-kvity-ta-bukety",
      "korpusni-ta-rozmalovani-tsukerky"
    ],
    "mainCategory": "malyna-ta-polunytsia-v-shokoladi",
    "isBeanToBar": false,
    "isVerified": true,
    "priceMin": 850,
    "rating": 4.96,
    "reviewsCount": 320,
    "cacaoOrigin": [
      "Бельгія (Callebaut Milk, White, Ruby)"
    ],
    "description": "Київська майстерня Chocobox спеціалізується на свіжій полуниці в бельгійському шоколаді ручної роботи, ягідних букетах і романтичних подарункових боксах. На вітрині CrafoHab великий бокс полуниці (460 г) коштує 850 грн. Доставка здійснюється по Києву в день виготовлення або через самовивіз.",
    "websiteUrl": "https://chocobox.com.ua",
    "phone": "+38 (099) 074-33-90",
    "address": "м. Київ, вул. Приозерна, 8-А (м. Оболонь)",
    "shippingNote": "Кур’єрська доставка по Києву та відправка наборів по Україні",
    "badges": [
      "Полуниця в шоколаді",
      "Бельгійський Callebaut",
      "Букети та бокси"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "maslotom",
    "name": "ТОМ / MasloTOM",
    "slug": "maslotom-chocolate",
    "segment": "flowers-berries-nuts",
    "segmentTitle": "4. Шоколадні квіти, букети, малина, полуниця та горіхи в шоколаді",
    "city": "Вінниця",
    "regionCity": "Вінниця / Хмельницький / Житомир",
    "foundedYear": 2015,
    "specialty": "Цільна сублімована малина та полуниця в молочному й темному шоколаді, горіхові пасти",
    "categories": [
      "malyna-ta-polunytsia-v-shokoladi",
      "horikhy-ta-sukhofrukty-v-shokoladi",
      "bez-tsukru-ta-vegan",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "malyna-ta-polunytsia-v-shokoladi",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 640,
    "cacaoOrigin": [
      "Бельгія"
    ],
    "description": "Відомий вінницький виробник, який випускає цільну сублімовану малину та полуницю в справжньому шоколаді у баночках і тубусах, а також горіхові пасти.",
    "websiteUrl": "https://maslotom.com",
    "instagramHandle": "@maslotom",
    "instagramUrl": "https://www.instagram.com/maslotom/",
    "phone": "+38 (067) 430-15-15 (Підтримка на maslotom.com)",
    "address": "м. Вінниця",
    "shippingNote": "Швидка відправка Новою Поштою по всій Україні",
    "badges": [
      "Малина в шоколаді",
      "Вінницьке виробництво",
      "Хіт продажів"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "cukorka-volyn",
    "name": "ТМ «Цукорка» / Волинські солодощі",
    "slug": "cukorka-volyn",
    "segment": "flowers-berries-nuts",
    "segmentTitle": "4. Шоколадні квіти, букети, малина, полуниця та горіхи в шоколаді",
    "city": "Луцьк (с. Полонка)",
    "regionCity": "Луцьк / Волинь",
    "foundedYear": 2012,
    "specialty": "Цукерки ручної роботи з сухофруктів (чорнослив, курага, інжир, диня) з горіхами в шоколаді, грильяж",
    "categories": [
      "horikhy-ta-sukhofrukty-v-shokoladi",
      "korpusni-ta-rozmalovani-tsukerky",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "horikhy-ta-sukhofrukty-v-shokoladi",
    "isBeanToBar": false,
    "isVerified": true,
    "priceMin": 380,
    "rating": 4.96,
    "reviewsCount": 340,
    "cacaoOrigin": [
      "Європа",
      "Україна"
    ],
    "description": "Відомий волинський виробник цукерок ручної роботи з відбірних сухофруктів (чорнослив, курага, фінік, інжир, персик) з волоським горіхом і фундуком у шоколаді.",
    "websiteUrl": "https://cukorka.com.ua",
    "phone": "+38 (095) 116-33-55, +38 (098) 116-33-55 (Viber)",
    "email": "intermag@cukorka.com.ua",
    "address": "Волинська обл., Луцький р-н, с. Полонка, вул. Перемоги, 21А",
    "shippingNote": "Власна фабрика на Волині, доставка Новою Поштою по всій Україні",
    "badges": [
      "Волинські солодощі",
      "Сухофрукти з горіхом у шоколаді",
      "Власне виробництво"
    ],
    "instagramUrl": "https://www.instagram.com/volyn_sweets",
    "instagramHandle": "@volyn_sweets",
    "imageUrl": "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "glam-zefyr",
    "name": "Glam_Zefyr",
    "slug": "glam-zefyr-ukraine",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір ручної роботи, зефірні квіти та пастила",
    "city": "Київ / Вся Україна",
    "regionCity": "Київ",
    "foundedYear": 2017,
    "specialty": "Крафтовий зефір ручної роботи, великі зефірні букети, пташине молоко та горішки зі згущеним молоком",
    "categories": [
      "kraftovyi-zefir-ta-bukety",
      "avtorski-torty-ta-deserty",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 340,
    "cacaoOrigin": [
      "Натуральне ягідне пюре",
      "Агар-агар",
      "Бельгійський шоколад"
    ],
    "description": "Популярна кондитерська майстерня зефіру ручної роботи та зефірних букетів із точкою видачі в Києві та щоденною відправкою по Україні.",
    "websiteUrl": "https://zefir.com.ua",
    "phone": "+38 (095) 167-53-81",
    "email": "zakaz@zefir.com.ua",
    "address": "м. Київ, вул. Олександра Архипенка, 1/12",
    "shippingNote": "Пн–Нд 08:00–22:00, доставка по Києву та Новою Поштою",
    "badges": [
      "Зефірні букети",
      "Пташине молоко",
      "Доставка по Україні"
    ],
    "imageUrl": "/images/catalog/pastel-zefir-box.jpg"
  },
  {
    "id": "artzefir-ua",
    "name": "ARTZEFIR — Майстерня зефірних квітів",
    "slug": "artzefir-ukraine",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір ручної роботи, зефірні квіти та пастила",
    "city": "Кропивницький / Україна",
    "regionCity": "Черкаси / Захід та Центри",
    "foundedYear": 2019,
    "specialty": "Дизайнерські зефірні букети та бокси ручної роботи з натурального фруктового пюре та агар-агару",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 185,
    "cacaoOrigin": [
      "Фруктово-ягідне пюре",
      "Агар-агар"
    ],
    "description": "Авторська майстерня ARTZEFIR створює зефірні квіти (півонії, троянди, тюльпани) та подарункові композиції ручної роботи з натурального ягідного зефіру. Букети й коробки пакують у захисну слюду для збереження ніжної текстури та відправляють Новою Поштою по Україні. Точні ціни й дати уточнюйте в майстра.",
    "websiteUrl": "https://artzefir.com",
    "phone": "+38 (066) 168-60-47 (Viber / Telegram)",
    "address": "м. Кропивницький (відправка по всій Україні)",
    "shippingNote": "Надійне пакування для доставки Новою Поштою",
    "badges": [
      "Зефірна флористика",
      "Ручна робота",
      "Натуральне пюре"
    ],
    "imageUrl": "/images/catalog/zefir-bouquet-peonies.jpg"
  },
  {
    "id": "tortiya-kharkiv",
    "name": "Кондитерська «ТортиЯ»",
    "slug": "tortiya-kharkiv",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Харків",
    "regionCity": "Харків",
    "foundedYear": 2014,
    "specialty": "Святкові, дитячі, весільні та корпоративні торти на замовлення, бенто-торти та тістечка в Харкові",
    "categories": [
      "avtorski-torty-ta-deserty",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 380,
    "cacaoOrigin": [
      "Бельгія",
      "Натуральне вершкове масло та ягоди"
    ],
    "description": "Харківська кондитерська-пекарня з власною студією декору: виготовляють авторські торти будь-якої складності, шоколадний велюр, фігурки ручної роботи та кенді-бари.",
    "websiteUrl": "https://torti.kh.ua",
    "phone": "+38 (095) 148-40-08, +38 (068) 148-40-08, +38 (099) 273-60-34",
    "address": "м. Харків, вул. Полтавський Шлях, 148/2",
    "shippingNote": "Самовивіз та кур’єрська доставка по Харкову",
    "badges": [
      "Харківська кондитерська",
      "Весільні та дитячі торти",
      "Кенді-бар"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "mamulin-tortyk-kyiv",
    "name": "Студія «Мамулін Тортик»",
    "slug": "mamulin-tortyk-kyiv",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Київ",
    "regionCity": "Київ",
    "foundedYear": 2016,
    "specialty": "Домашні авторські торти з натуральних інгредієнтів, бенто-торти, крафтовий зефір та пряники",
    "categories": [
      "avtorski-torty-ta-deserty",
      "kraftovyi-zefir-ta-bukety",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 310,
    "cacaoOrigin": [
      "Бельгійський шоколад",
      "Фермерські вершки"
    ],
    "description": "Київська кондитерська студія натуральних дитячих, весільних і корпоративних тортів, бенто-тортів та домашнього зефіру на агар-агарі.",
    "websiteUrl": "https://mamatort.com.ua",
    "phone": "+38 (067) 407-93-83, +38 (066) 392-55-27 (Viber)",
    "address": "м. Київ",
    "shippingNote": "Доставка по Києву та самовивіз",
    "badges": [
      "Дитячі та весільні торти",
      "Натуральний склад",
      "Торти + Зефір"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "torts-ua-dnipro",
    "name": "Кондитерське ательє «TORTS.UA»",
    "slug": "torts-ua-dnipro",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Дніпро",
    "regionCity": "Дніпро",
    "foundedYear": 2017,
    "specialty": "Авторські мусові та бісквітні торти, бенто-торти, шоколадні десерти та макарони",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 410,
    "cacaoOrigin": [
      "Бельгія",
      "Франція"
    ],
    "description": "Провідний дніпровський виробник сучасних десертів, бенто-тортів та святкових тортів на замовлення з фірмовими кондитерськими у Дніпрі.",
    "websiteUrl": "https://torts.ua",
    "phone": "+38 (067) 630-45-00 (Замовлення на torts.ua)",
    "address": "м. Дніпро, просп. Науки / вул. Незалежності / пр. Б. Хмельницького",
    "shippingNote": "Фірмові магазини та доставка по м. Дніпро",
    "badges": [
      "Бенто-торти та мусові торти",
      "Мережа у Дніпрі",
      "Свіжі десерти"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "spell",
    "name": "Spell Chocolate",
    "slug": "spell-chocolate",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Київ",
    "regionCity": "Київ",
    "foundedYear": 2016,
    "specialty": "Найбільший крафтовий бренд України: плитки з солоною карамеллю і сиром, трюфелі, драже",
    "categories": [
      "plytky-shokoladu",
      "korpusni-ta-rozmalovani-tsukerky",
      "horikhy-ta-sukhofrukty-v-shokoladi"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": false,
    "isVerified": true,
    "priceMin": 219,
    "rating": 4.95,
    "reviewsCount": 890,
    "cacaoOrigin": [
      "Бельгійський кувертюр Callebaut",
      "Колумбія"
    ],
    "description": "Один із найвідоміших українських брендів крафтового шоколаду: авторські плитки з солоною карамеллю, пеканом і ягодами, корпусні цукерки, пасти, драже та святкові подарункові набори. Плитки стартують від ~219 грн, є великі корпоративні та сезонні бокси. Швидке замовлення онлайн із доставкою по всій Україні.",
    "websiteUrl": "https://spellchocolate.com/our-productions/plitki-shokoladu/",
    "categoryUrls": {
      "plytky-shokoladu": "https://spellchocolate.com/our-productions/plitki-shokoladu/",
      "korpusni-ta-rozmalovani-tsukerky": "https://spellchocolate.com/our-productions/seti-cukerok/",
      "horikhy-ta-sukhofrukty-v-shokoladi": "https://spellchocolate.com/our-productions/plitki-shokoladu/z-gorihami",
      "malyna-ta-polunytsia-v-shokoladi": "https://spellchocolate.com/our-productions/plitki-shokoladu/bars-with-berries"
    },
    "instagramHandle": "@spellchocolate",
    "instagramUrl": "https://www.instagram.com/spellchocolate/",
    "phone": "0 800 319 233, +38 (073) 049-02-95, +38 (096) 520-60-99",
    "email": "office@spellchocolate.com",
    "address": "м. Київ",
    "shippingNote": "Безкоштовна гаряча лінія, доставка по всій Україні",
    "badges": [
      "Лідер ринку",
      "Солона карамель",
      "Бельгійський кувертюр"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "laviva",
    "name": "LAVIVA Chocolate",
    "slug": "laviva-chocolate",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Київська обл. (П. Борщагівка)",
    "regionCity": "Київ",
    "foundedYear": 2019,
    "specialty": "Авторські шоколадні плитки, дубайський шоколад з катаїфі, міні-плитки без цукру з гречаним чаєм та цукерки",
    "categories": [
      "plytky-shokoladu",
      "korpusni-ta-rozmalovani-tsukerky",
      "bez-tsukru-ta-vegan"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 265,
    "cacaoOrigin": [
      "Бельгія",
      "Колумбія"
    ],
    "description": "Відомий український виробник крафтових шоколадних виробів: авторські плитки, дубайський шоколад із фісташковою пастою, лінійки без цукру з гречаним чаєм та подарункові набори.",
    "websiteUrl": "https://laviva.com.ua",
    "instagramHandle": "@laviva.chocolate",
    "instagramUrl": "https://laviva.com.ua",
    "phone": "+38 (097) 966-69-66, +38 (096) 118-85-84",
    "email": "laviva.ukr@gmail.com",
    "address": "Київська обл., Бучанський р-н, с. Петропавлівська Борщагівка, пров. Софіївський, 14",
    "shippingNote": "Власне виробництво під Києвом, відправка Новою Поштою щодня",
    "badges": [
      "Дубайський шоколад",
      "Серія з гречаним чаєм",
      "Власна мануфактура"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "nptruffles",
    "name": "NPtruffles",
    "slug": "nptruffles-ukraine",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Київ / Україна",
    "regionCity": "Київ",
    "foundedYear": 2020,
    "specialty": "Крафтові сирні та фруктові трюфелі ручної роботи з бельгійського шоколаду (рокфор, пармезан, манго)",
    "categories": [
      "korpusni-ta-rozmalovani-tsukerky"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 142,
    "cacaoOrigin": [
      "Бельгія (Callebaut)"
    ],
    "description": "Майстерня авторських крафтових трюфелів із бельгійського шоколаду з додаванням французьких та італійських витриманих сирів, ягідних пюре та спецій.",
    "websiteUrl": "https://www.nptruffles.in.ua",
    "phone": "+38 (096) 537-49-49",
    "address": "Україна (доставка Новою Поштою з виробництва)",
    "shippingNote": "Індивідуальний відлив під замовлення, термопакування",
    "badges": [
      "Сирні трюфелі",
      "Ручна робота",
      "Бельгійський шоколад"
    ],
    "imageUrl": "/images/catalog/dubai-chocolate-bar.jpg"
  },
  {
    "id": "nomer-doma",
    "name": "Номер Дому",
    "slug": "nomer-doma",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Київ",
    "regionCity": "Київ",
    "foundedYear": 2016,
    "specialty": "Перша українська майстерня американського фаджу (м’яких шоколадних цукерок) та авторських плиток",
    "categories": [
      "korpusni-ta-rozmalovani-tsukerky",
      "plytky-shokoladu"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 260,
    "cacaoOrigin": [
      "Бельгія",
      "Колумбія"
    ],
    "description": "Крафтова кондитерська Марічки Тимошенко (з 2016 року), що спеціалізується на американському вершково-шоколадному фаджі та авторському шоколаді з блакитним сиром, ягодами та горіхами.",
    "websiteUrl": "https://nomerdomu.com.ua",
    "instagramHandle": "@nomerdomu",
    "instagramUrl": "https://www.instagram.com/nomerdomu/",
    "phone": "+38 (073) 470-31-62",
    "email": "order@nomerdomu.com.ua",
    "address": "м. Київ",
    "shippingNote": "Відправка Новою Поштою по всій Україні",
    "badges": [
      "Американський Фадж №1",
      "З 2016 року",
      "Авторські смаки"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "una-luna",
    "name": "Una Luna / Пригощайся",
    "slug": "una-luna",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Гоща (Рівненська обл.) / Київ",
    "regionCity": "Київ",
    "foundedYear": 2019,
    "specialty": "Крафтові трюфелі Una Luna та сухофрукти в італійському шоколаді з горіховими й лікерними ганашами",
    "categories": [
      "korpusni-ta-rozmalovani-tsukerky",
      "horikhy-ta-sukhofrukty-v-shokoladi"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 395,
    "cacaoOrigin": [
      "Італія",
      "Бельгія"
    ],
    "description": "Лінійка цукерок ручної роботи Una Luna та сухофруктів у шоколаді від української мануфактури «Пригощайся». Поєднує горіхи, ягоди, фруктові начинки й шоколад у подарункових коробках та вагових форматах. Актуальний каталог, ціни й умови доставки по Україні доступні напряму на сайті виробника.",
    "websiteUrl": "https://gzpt.com.ua",
    "instagramHandle": "@prygoshchaysya",
    "instagramUrl": "https://www.instagram.com/prygoshchaysya/",
    "phone": "+38 (073) 200-37-57",
    "address": "Рівненська обл., смт Гоща, вул. Рівненська, 19 (та фірмові магазини в Києві й Рівному)",
    "shippingNote": "Доставка Новою Поштою по всій Україні",
    "badges": [
      "Італійський шоколад",
      "Сухофрукти та трюфелі",
      "Власна фабрика"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "vilni",
    "name": "Вільні / Vilni",
    "slug": "vilni-sweets",
    "segment": "healthy-vegan",
    "segmentTitle": "3. Healthy / Vegan / Raw шоколад (Без білого цукру, лактози та глютену)",
    "city": "Київ",
    "regionCity": "Київ",
    "foundedYear": 2020,
    "specialty": "Крафтовий шоколад, трюфелі та цукерки без білого цукру, лактози та глютену",
    "categories": [
      "bez-tsukru-ta-vegan",
      "korpusni-ta-rozmalovani-tsukerky",
      "plytky-shokoladu",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "bez-tsukru-ta-vegan",
    "isBeanToBar": true,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 180,
    "cacaoOrigin": [
      "Перу",
      "Колумбія"
    ],
    "description": "Український крафтовий виробник корисних солодощів: шоколад, трюфелі та цукерки на основі натурального какао-масла, меду й активованих горіхів без білого цукру, лактози та глютену.",
    "websiteUrl": "https://www.instagram.com/v.i.l.n.i/",
    "instagramHandle": "@v.i.l.n.i",
    "instagramUrl": "https://www.instagram.com/v.i.l.n.i/",
    "phone": "Замовлення у Direct @v.i.l.n.i та мережі Лавка Традицій",
    "address": "м. Київ",
    "shippingNote": "Доставка Новою Поштою по Україні",
    "badges": [
      "Без білого цукру",
      "Без лактози та глютену",
      "Активовані горіхи"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "zhuzhu-shop",
    "name": "ЖуЖу Shop",
    "slug": "zhuzhu-shop",
    "segment": "healthy-vegan",
    "segmentTitle": "3. Healthy / Vegan / Raw шоколад (Без білого цукру, лактози та глютену)",
    "city": "Ніжин (Чернігівська обл.)",
    "regionCity": "Черкаси / Захід та Центри",
    "foundedYear": 2018,
    "specialty": "Сімейна майстерня натурального шоколаду, цукерок і паст на власному меду без білого цукру",
    "categories": [
      "bez-tsukru-ta-vegan",
      "plytky-shokoladu",
      "korpusni-ta-rozmalovani-tsukerky",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "bez-tsukru-ta-vegan",
    "isBeanToBar": true,
    "isVerified": true,
    "priceMin": 195,
    "rating": 4.95,
    "reviewsCount": 148,
    "cacaoOrigin": [
      "Венесуела",
      "Колумбія"
    ],
    "description": "Сімейне виробництво натуральних солодощів із Ніжина: авторський шоколад на меду, цукерки та горіхові пасти без додавання рафінованого цукру.",
    "websiteUrl": "https://djujushop.com.ua",
    "instagramHandle": "@djujushop",
    "instagramUrl": "https://www.instagram.com/djujushop/",
    "phone": "+38 (093) 722-93-09, +38 (096) 256-19-14",
    "email": "djujushop@gmail.com",
    "address": "Чернігівська обл., м. Ніжин, вул. Шевченка, 64",
    "shippingNote": "Відправка Новою Поштою та Укрпоштою по всій Україні",
    "badges": [
      "Шоколад на меду",
      "Сімейне виробництво",
      "0% Рафінованого цукру"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1623660053975-cf75a8be0908?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "frutado",
    "name": "FRUTADO",
    "slug": "frutado-ukraine",
    "segment": "flowers-berries-nuts",
    "segmentTitle": "4. Шоколадні квіти, букети, малина, полуниця та горіхи в шоколаді",
    "city": "Київ",
    "regionCity": "Київ",
    "foundedYear": 2020,
    "specialty": "Набори свіжої полуниці та ягід у чорному, молочному й білому шоколаді з горіхами",
    "categories": [
      "malyna-ta-polunytsia-v-shokoladi",
      "shokoladni-kvity-ta-bukety"
    ],
    "mainCategory": "malyna-ta-polunytsia-v-shokoladi",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 190,
    "cacaoOrigin": [
      "Бельгія (Callebaut)"
    ],
    "description": "Студія FRUTADO створює подарункові бокси зі свіжої полуниці в шоколаді, доповнені сублімованою малиною, фісташкою, мигдалем та іншими натуральними топінгами. Ягоди покривають шоколадом перед видачею, щоб зберегти свіжість — зручно для побачень, 14 лютого й днів народження. Умови доставки та ціни уточнюйте у студії.",
    "websiteUrl": "https://frutado.com.ua",
    "phone": "+38 (096) 26-11-770, +38 (066) 51-99-911",
    "address": "м. Київ",
    "shippingNote": "Швидка кур’єрська доставка у термобоксах",
    "badges": [
      "Бокси полуниці в шоколаді",
      "Ручна робота",
      "Свіжа ягода"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "panfruit",
    "name": "Panfruit Ukraine",
    "slug": "panfruit-ukraine",
    "segment": "flowers-berries-nuts",
    "segmentTitle": "4. Шоколадні квіти, букети, малина, полуниця та горіхи в шоколаді",
    "city": "Київ",
    "regionCity": "Київ",
    "foundedYear": 2019,
    "specialty": "Власне сублімування ягід: цільна малина, полуниця, вишня та лохина в бельгійському шоколаді",
    "categories": [
      "malyna-ta-polunytsia-v-shokoladi",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "malyna-ta-polunytsia-v-shokoladi",
    "isBeanToBar": false,
    "isVerified": true,
    "priceMin": 360,
    "rating": 4.95,
    "reviewsCount": 230,
    "cacaoOrigin": [
      "Бельгія (Callebaut)"
    ],
    "description": "Український виробник сублімованих ягід і фруктів повного циклу: покривають добірну цільну малину та полуницю бельгійським білим, молочним та темним шоколадом.",
    "websiteUrl": "https://panfruit.ua",
    "instagramHandle": "@panfruit.ua",
    "instagramUrl": "https://www.instagram.com/panfruit.ua/",
    "phone": "+38 (097) 900-50-40 (Замовлення на panfruit.ua)",
    "address": "м. Київ",
    "shippingNote": "Зберігається до 6 місяців, відправка Новою Поштою щодня",
    "badges": [
      "Власна сублімація ягід",
      "Малина та полуниця в шоколаді",
      "Callebaut"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "golden-fruit-zakarpattia",
    "name": "Golden Fruit — Закарпатські сухофрукти в шоколаді",
    "slug": "golden-fruit-bushtyno",
    "segment": "flowers-berries-nuts",
    "segmentTitle": "4. Шоколадні квіти, букети, малина, полуниця та горіхи в шоколаді",
    "city": "Буштино (Закарпатська обл.)",
    "regionCity": "Черкаси / Захід та Центри",
    "foundedYear": 2015,
    "specialty": "Карпатський чорнослив, курага та горіхи в шоколаді ручної роботи без консервантів",
    "categories": [
      "horikhy-ta-sukhofrukty-v-shokoladi"
    ],
    "mainCategory": "horikhy-ta-sukhofrukty-v-shokoladi",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 150,
    "cacaoOrigin": [
      "Італія",
      "Європа"
    ],
    "description": "Закарпатське крафтове виробництво Golden Fruit готує цукерки з добірного чорносливу з волоським горіхом, кураги та інших сухофруктів у шоколаді. Класичні поєднання без зайвої хімії зручно брати додому, у дорогу або як сувенірний набір. Доставка здійснюється Новою Поштою по Україні; ціни уточнюйте у виробника.",
    "websiteUrl": "https://www.facebook.com/LtdGoldenFruit",
    "phone": "+38 (068) 974-92-94, +38 (050) 679-88-58",
    "address": "Закарпатська обл., Тячівський р-н, смт Буштино, вул. Торгова, 3",
    "shippingNote": "Пряма відправка із Закарпаття Новою Поштою",
    "badges": [
      "Еко-продукт Закарпаття",
      "Чорнослив з горіхом",
      "Ручна робота"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "eclat-yumberry",
    "name": "Eclat Atelier & Yumberryum",
    "slug": "eclat-yumberryum",
    "segment": "flowers-berries-nuts",
    "segmentTitle": "4. Шоколадні квіти, букети, малина, полуниця та горіхи в шоколаді",
    "city": "Київ",
    "regionCity": "Київ",
    "foundedYear": 2020,
    "specialty": "Королівські фініки в шоколаді з фісташкою і пеканом, апельсини в шоколаді та медіанти",
    "categories": [
      "horikhy-ta-sukhofrukty-v-shokoladi",
      "malyna-ta-polunytsia-v-shokoladi"
    ],
    "mainCategory": "horikhy-ta-sukhofrukty-v-shokoladi",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 190,
    "cacaoOrigin": [
      "Бельгія (Callebaut & Cacao Barry)"
    ],
    "description": "Крафтові майстерні, що спеціалізуються на королівських фініках у бельгійському шоколаді з горіховими пастами та карамелізованих цитрусах у шоколаді.",
    "websiteUrl": "https://www.instagram.com/eclatatelier.ua/",
    "instagramHandle": "@eclatatelier.ua / @yumberryum",
    "instagramUrl": "https://www.instagram.com/yumberryum/",
    "phone": "Замовлення через Instagram Direct @eclatatelier.ua та @yumberryum",
    "address": "м. Київ",
    "shippingNote": "Доставка Новою Поштою по Україні та кур’єром по Києву",
    "badges": [
      "Фініки в шоколаді",
      "Бельгійський Callebaut",
      "Подарункові бокси"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1614088685112-0a760b71a3c8?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "syndykat-smaku-kharkiv",
    "name": "Майстерня тортів «Синдикат Смаку»",
    "slug": "syndykat-smaku-kharkiv",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Харків",
    "regionCity": "Харків",
    "foundedYear": 2015,
    "specialty": "Авторські торти з шоколадним декором, термінове виготовлення тортів, капкейки та трайфли",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 290,
    "cacaoOrigin": [
      "Бельгійський кувертюр",
      "Натуральні начинки"
    ],
    "description": "Майстерня авторських тортів у Харкові: понад 18 шоколадних, ягідних і карамельних начинок, термінові замовлення та власна доставка.",
    "websiteUrl": "https://tortsvkus.com.ua",
    "phone": "+38 (067) 575-25-80",
    "address": "м. Харків",
    "shippingNote": "Адресна доставка по Харкову та області",
    "badges": [
      "18+ авторських начинок",
      "Термінові замовлення",
      "Шоколадний декор"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "sweets-kharkiv",
    "name": "SWEETS | Солодощі & Подарунки",
    "slug": "sweets-net-ua-kharkiv",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та подарункові набори",
    "city": "Харків",
    "regionCity": "Харків",
    "foundedYear": 2017,
    "specialty": "Оригінальні шоколадні подарункові набори, цукерки, драже та авторські солодкі бокси",
    "categories": [
      "korpusni-ta-rozmalovani-tsukerky",
      "plytky-shokoladu",
      "horikhy-ta-sukhofrukty-v-shokoladi",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.94,
    "reviewsCount": 290,
    "cacaoOrigin": [
      "Бельгія",
      "Європа"
    ],
    "description": "Харківська студія та магазин шоколадних подарунків у ТРЦ «Французький бульвар». Складають подарункові бокси, шоколадні набори, цукерки та горіхове драже з доставкою по Україні.",
    "websiteUrl": "https://sweets.net.ua/ua/g83328965-shokolad-ruchnoj-raboty",
    "categoryUrls": {
      "korpusni-ta-rozmalovani-tsukerky": "https://sweets.net.ua/ua/g17002299-shokoladnye-nabory",
      "plytky-shokoladu": "https://sweets.net.ua/ua/g83328965-shokolad-ruchnoj-raboty",
      "horikhy-ta-sukhofrukty-v-shokoladi": "https://sweets.net.ua/ua/g86589895-orehi-suhofrukty-shokolade",
      "solodoshchi-dlia-ditei": "https://sweets.net.ua/ua/g17002072-vkusnaya-pomosch"
    },
    "instagramHandle": "@sweets_kharkiv",
    "instagramUrl": "https://sweets.net.ua",
    "phone": "+38 (093) 370-00-00",
    "address": "м. Харків, вул. Академіка Павлова, 44Б (ТРЦ «Французький бульвар»)",
    "shippingNote": "Самовивіз у Харкові та щоденна відправка Новою Поштою по Україні",
    "badges": [
      "Подарункові бокси Харків",
      "ТРЦ Французький бульвар",
      "Доставка по Україні"
    ],
    "imageUrl": "/images/catalog/artisan-bonbons-box.jpg",
    "priceMin": 590
  },
  {
    "id": "limar-kharkiv",
    "name": "Limar Chocolate",
    "slug": "limar-chocolate",
    "segment": "bean-to-bar",
    "segmentTitle": "1. Плитка шоколаду та крафтові батончики",
    "city": "Харків",
    "regionCity": "Харків",
    "foundedYear": 2018,
    "specialty": "Ремісничий шоколад bean-to-bar із бобів Criollo з локальними додатками та горіхами",
    "categories": [
      "plytky-shokoladu",
      "horikhy-ta-sukhofrukty-v-shokoladi"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": true,
    "isVerified": true,
    "rating": 4.94,
    "reviewsCount": 138,
    "cacaoOrigin": [
      "Перу (Criollo)",
      "Еквадор",
      "Венесуела"
    ],
    "description": "Харківська майстерня ремісничого шоколаду з какао-бобів Criollo з додаванням маку, шовковиці, кави та цільних горіхів.",
    "websiteUrl": "https://www.instagram.com/limar_chocolate/",
    "instagramHandle": "@limar_chocolate",
    "instagramUrl": "https://www.instagram.com/limar_chocolate/",
    "phone": "+38 (096) 926-07-77",
    "address": "м. Харків",
    "shippingNote": "Відправка з Харкова Новою Поштою",
    "badges": [
      "Плитка шоколаду • Батончик Харків",
      "Боби Criollo",
      "Натуральний склад"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "igors-craft",
    "name": "Igor's Craft Chocolate",
    "slug": "igors-craft-chocolate",
    "segment": "bean-to-bar",
    "segmentTitle": "1. Плитка шоколаду та крафтові батончики",
    "city": "Київ",
    "regionCity": "Київ",
    "foundedYear": 2020,
    "specialty": "Крафтовий шоколад із бобів Criollo з шафраном, чорною сіллю та кунжутною тахіні",
    "categories": [
      "plytky-shokoladu"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": true,
    "isVerified": true,
    "rating": 4.94,
    "reviewsCount": 118,
    "cacaoOrigin": [
      "Перу (Criollo)",
      "Венесуела"
    ],
    "description": "Авторське виробництво шоколаду з рідкісних какао-бобів Criollo з шафраном, чорною вулканічною сіллю, тахіні та фісташкою.",
    "websiteUrl": "https://www.instagram.com/igors_craft_chocolate/",
    "instagramHandle": "@igors_craft_chocolate",
    "instagramUrl": "https://www.instagram.com/igors_craft_chocolate/",
    "phone": "Замовлення через Instagram Direct та партнерські мережі Києва",
    "address": "м. Київ",
    "shippingNote": "Доставка Новою Поштою по Україні",
    "badges": [
      "Боби Criollo",
      "З шафраном та тахіні",
      "Плитка шоколаду • Батончик"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1623660053975-cf75a8be0908?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "choconel-lutsk",
    "name": "Choconel / Чоконель",
    "slug": "choconel-lutsk",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Луцьк",
    "regionCity": "Луцьк / Волинь",
    "foundedYear": 2017,
    "specialty": "Майстерня авторських шоколадних плиток, фігурок та подарункових наборів",
    "categories": [
      "plytky-shokoladu",
      "shokoladni-kvity-ta-bukety",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.94,
    "reviewsCount": 175,
    "cacaoOrigin": [
      "Бельгія"
    ],
    "description": "Волинська ательє-майстерня крафтового шоколаду в центрі Луцька: авторські шоколадні плитки, фігурний шоколад та святкові подарункові бокси.",
    "websiteUrl": "https://choconel.com.ua",
    "phone": "+38 (067) 332-27-08",
    "email": "choconel.atelier@gmail.com",
    "address": "м. Луцьк, вул. Винниченка, 23",
    "shippingNote": "Фірмова крамниця у Луцьку та доставка Новою Поштою",
    "badges": [
      "Луцьке шоколадне ательє",
      "Плитки та шоколадні набори",
      "Ручна робота"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "berry-bar-zt",
    "name": "Berry Bar",
    "slug": "berry-bar-zhytomyr",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Житомир",
    "regionCity": "Вінниця / Хмельницький / Житомир",
    "foundedYear": 2019,
    "specialty": "Крафтові шоколадні плитки з ягодами, корпусні цукерки ручної роботи та корпоративні набори",
    "categories": [
      "plytky-shokoladu",
      "korpusni-ta-rozmalovani-tsukerky",
      "malyna-ta-polunytsia-v-shokoladi"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.94,
    "reviewsCount": 165,
    "cacaoOrigin": [
      "Бельгія (Callebaut)"
    ],
    "description": "Житомирська майстерня крафтових шоколадних плиток із сублімованими ягодами й горіхами, цукерок ручної роботи та подарункових боксів.",
    "websiteUrl": "https://berrybar.com.ua",
    "phone": "+38 (063) 847-33-85",
    "email": "berrybarzt@gmail.com",
    "address": "м. Житомир",
    "shippingNote": "Доставка Новою Поштою по всій Україні",
    "badges": [
      "Ягідні шоколадні плитки",
      "Подарункові набори",
      "Ручна робота"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "fruitlife",
    "name": "FruitLife",
    "slug": "fruitlife-ukraine",
    "segment": "flowers-berries-nuts",
    "segmentTitle": "4. Шоколадні квіти, букети, малина, полуниця та горіхи в шоколаді",
    "city": "Київ / Харків / Одеса",
    "regionCity": "Харків",
    "foundedYear": 2016,
    "specialty": "Букети з полуниці в бельгійському та італійському шоколаді, фрукти в шоколаді",
    "categories": [
      "malyna-ta-polunytsia-v-shokoladi",
      "shokoladni-kvity-ta-bukety"
    ],
    "mainCategory": "malyna-ta-polunytsia-v-shokoladi",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.94,
    "reviewsCount": 275,
    "cacaoOrigin": [
      "Бельгія",
      "Італія"
    ],
    "description": "Всеукраїнський сервіс подарункових боксів та букетів зі свіжої полуниці й фруктів у справжньому шоколаді з представництвами в Києві, Харкові та Одесі.",
    "websiteUrl": "https://fruitlife.com.ua",
    "phone": "+38 (066) 635-01-01",
    "address": "м. Київ / м. Харків / м. Одеса",
    "shippingNote": "Доставка день-у-день у Києві, Харкові та Одесі",
    "badges": [
      "Полуниця в шоколаді",
      "Київ • Харків • Одеса",
      "Ягідні букети"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "choconut-lviv",
    "name": "КФ «Шоконат» / Choconut",
    "slug": "choconut-lviv",
    "segment": "flowers-berries-nuts",
    "segmentTitle": "4. Шоколадні квіти, букети, малина, полуниця та горіхи в шоколаді",
    "city": "Львів",
    "regionCity": "Львів",
    "foundedYear": 2015,
    "specialty": "Львівське виробництво горіхів, мигдалю, фундука та сухофруктів у шоколаді, подарункові набори",
    "categories": [
      "horikhy-ta-sukhofrukty-v-shokoladi",
      "korpusni-ta-rozmalovani-tsukerky"
    ],
    "mainCategory": "horikhy-ta-sukhofrukty-v-shokoladi",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.94,
    "reviewsCount": 210,
    "cacaoOrigin": [
      "Бельгія",
      "Італія"
    ],
    "description": "Львівська кондитерська фабрика «Шоконат», що спеціалізується на міксах благородних горіхів (мигдаль, фундук, кеш’ю) та фруктів у справжньому шоколаді.",
    "websiteUrl": "https://choconut.com.ua",
    "phone": "+38 (095) 689-44-62 (Viber)",
    "email": "choconut.ua@gmail.com",
    "address": "м. Львів, вул. Гайдучка, 5",
    "shippingNote": "Доставка зі Львова по всій Україні (роздріб та опт)",
    "badges": [
      "Львівська фабрика",
      "Горіхи в шоколаді",
      "Подарункові серії"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "shoude-kharkiv",
    "name": "SHOUD'E / Кондитерська фабрика «Солодкий Світ»",
    "slug": "shoude-sweetworld-kharkiv",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Харків",
    "regionCity": "Харків",
    "foundedYear": 2007,
    "specialty": "Шоколадна майстерня: крафтові плитки з ягодами, цукерки ручної роботи, фігурний шоколад, горіхи в шоколаді",
    "categories": [
      "plytky-shokoladu",
      "korpusni-ta-rozmalovani-tsukerky",
      "horikhy-ta-sukhofrukty-v-shokoladi",
      "malyna-ta-polunytsia-v-shokoladi",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.93,
    "reviewsCount": 540,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)"
    ],
    "description": "Відомий харківський виробник натурального шоколаду ручної роботи без пальмової олії. Мають власне виробництво та фірмові шоколадні майстерні у центрі Харкова.",
    "websiteUrl": "https://sweetworld.com.ua",
    "instagramHandle": "@shoude.ua",
    "instagramUrl": "https://sweetworld.com.ua",
    "phone": "+38 (050) 325-09-62, +38 (050) 300-31-44, +38 (050) 401-01-53",
    "email": "info@sladkiymir.com.ua",
    "address": "м. Харків, вул. Ясенева, 6 (виробництво) / вул. Сумська, 45 / вул. Кооперативна, 6/8",
    "shippingNote": "Фірмові магазини у Харкові та доставка по всій Україні",
    "badges": [
      "Харківська фабрика",
      "Стандарт ISO 22000",
      "Плитки та цукерки"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "aimant",
    "name": "Aimant",
    "slug": "aimant-chocolate",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Київ",
    "regionCity": "Київ",
    "foundedYear": 2020,
    "specialty": "Авторський бельгійський шоколад, конструктор шоколадних плиток та подарункові набори",
    "categories": [
      "plytky-shokoladu",
      "korpusni-ta-rozmalovani-tsukerky",
      "malyna-ta-polunytsia-v-shokoladi"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.93,
    "reviewsCount": 215,
    "cacaoOrigin": [
      "Бельгія (Callebaut)"
    ],
    "description": "Популярний український бренд авторського шоколаду з широкою лінійкою смаків, ягід у шоколаді та онлайн-конструктором персоналізованих шоколадних подарунків.",
    "websiteUrl": "https://www.aimant.ua",
    "instagramHandle": "@aimant.ua",
    "instagramUrl": "https://www.instagram.com/aimant.ua/",
    "phone": "+38 (093) 620-07-03 (Telegram), +38 (099) 375-15-50 (Viber)",
    "address": "м. Київ",
    "shippingNote": "Доставка по Києву та Новою Поштою по всій Україні",
    "badges": [
      "Бельгійський шоколад",
      "Конструктор плиток",
      "Учасник Всі.Свої"
    ],
    "imageUrl": "/images/catalog/artisan-bonbons-box.jpg"
  },
  {
    "id": "afrodiziak",
    "name": "Afrodiziak Chocolate",
    "slug": "afrodiziak-chocolate",
    "segment": "healthy-vegan",
    "segmentTitle": "3. Healthy / Vegan / Raw шоколад (Без білого цукру, лактози та глютену)",
    "city": "Полтава",
    "regionCity": "Полтава / Суми / Запоріжжя",
    "foundedYear": 2020,
    "specialty": "Майстерня натурального шоколаду та цукерок без білого цукру зі спеціями та ягодами",
    "categories": [
      "bez-tsukru-ta-vegan",
      "plytky-shokoladu",
      "korpusni-ta-rozmalovani-tsukerky"
    ],
    "mainCategory": "bez-tsukru-ta-vegan",
    "isBeanToBar": true,
    "isVerified": true,
    "rating": 4.93,
    "reviewsCount": 112,
    "cacaoOrigin": [
      "Колумбія",
      "Перу"
    ],
    "description": "Полтавська майстерня Afrodiziak Chocolate створює натуральний авторський шоколад і цукерки без білого рафінованого цукру. Продукція орієнтована на поціновувачів чистого складу та корисних солодощів — підходить для подарунків і щоденного раціону. Актуальні підсолоджувачі, вагу плиток і ціни уточнюйте напряму в майстерні.",
    "websiteUrl": "https://afrodiziak-chocolate.com.ua",
    "instagramHandle": "@afrodiziak.chocolate",
    "instagramUrl": "https://www.instagram.com/afrodiziak.chocolate/",
    "phone": "+38 (066) 377-02-34",
    "address": "м. Полтава",
    "shippingNote": "Доставка Новою Поштою по всій Україні",
    "badges": [
      "Без білого цукру",
      "Натуральні спеції",
      "Ручна робота"
    ],
    "imageUrl": "/images/catalog/cheese-truffles.jpg"
  },
  {
    "id": "chocolady",
    "name": "ChocoLady",
    "slug": "chocolady-ukraine",
    "segment": "flowers-berries-nuts",
    "segmentTitle": "4. Шоколадні квіти, букети, малина, полуниця та горіхи в шоколаді",
    "city": "Одеса",
    "regionCity": "Одеса / Південь",
    "foundedYear": 2018,
    "specialty": "Шоколадні квіти, подарункові букети з троянд, фігурні шоколадні набори та плитки",
    "categories": [
      "shokoladni-kvity-ta-bukety",
      "korpusni-ta-rozmalovani-tsukerky",
      "plytky-shokoladu",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "shokoladni-kvity-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.93,
    "reviewsCount": 290,
    "cacaoOrigin": [
      "Бельгія",
      "Італія"
    ],
    "description": "Одеська майстерня та інтернет-магазин шоколадних букетів, квіткових композицій із шоколадних троянд та подарункових фігурних наборів.",
    "websiteUrl": "https://www.chocolady.com.ua",
    "phone": "+38 (063) 028-23-54, +38 (050) 051-65-49",
    "email": "odessa@chocolady.com.ua",
    "address": "м. Одеса, вул. Преображенська, 2",
    "shippingNote": "Доставка Новою Поштою по всій Україні (10:00–18:00)",
    "badges": [
      "Шоколадні троянди й букети",
      "Подарункові бокси",
      "Доставка по Україні"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1614088685112-0a760b71a3c8?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "asal-ukraine",
    "name": "ТМ «ASAL»",
    "slug": "asal-sweets-ukraine",
    "segment": "flowers-berries-nuts",
    "segmentTitle": "4. Шоколадні квіти, букети, малина, полуниця та горіхи в шоколаді",
    "city": "Дніпро / Україна",
    "regionCity": "Дніпро",
    "foundedYear": 2016,
    "specialty": "Цукерки з сухофруктів, чорнослив, курага, фінік та диня з фундуком і волоським горіхом у шоколаді",
    "categories": [
      "horikhy-ta-sukhofrukty-v-shokoladi"
    ],
    "mainCategory": "horikhy-ta-sukhofrukty-v-shokoladi",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.93,
    "reviewsCount": 195,
    "cacaoOrigin": [
      "Європа"
    ],
    "description": "Український виробник ТМ «ASAL» виготовляє натуральні фруктово-горіхові цукерки в шоколаді без консервантів і штучних добавок. Асортимент підходить для щоденного перекусу до кави, дитячих солодощів та подарункових асорті. Актуальні фасування, прайс і умови доставки по Україні уточнюйте напряму у виробника.",
    "websiteUrl": "https://asal.com.ua",
    "phone": "+38 (095) 635-96-73 (роздріб), +38 (093) 225-79-90 (опт)",
    "address": "Україна (відправка зі складу виробника)",
    "shippingNote": "Роздріб та гуртові поставки Новою Поштою",
    "badges": [
      "Фрукти з горіхом у шоколаді",
      "Від виробника",
      "Роздріб та Опт"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "khorek-kharkiv",
    "name": "KHorek Chocolate",
    "slug": "khorek-chocolate-kharkiv",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Харків",
    "regionCity": "Харків",
    "foundedYear": 2019,
    "specialty": "Крафтовий шоколад, міні-шоколадки, подарункові набори та цукерки ручної роботи",
    "categories": [
      "plytky-shokoladu",
      "korpusni-ta-rozmalovani-tsukerky"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 125,
    "cacaoOrigin": [
      "Бельгія"
    ],
    "description": "Харківська майстерня KHorek Chocolate (район Олексіївки) робить крафтовий шоколад, плитки та подарункові набори ручної роботи під замовлення. Зручний варіант для подарунків близьким і колегам у Харкові (самовивіз або доставка по місту), а також із відправкою Новою Поштою. Наявність і ціни уточнюйте в майстра.",
    "websiteUrl": "https://khorekchocolate.com.ua",
    "phone": "+38 (050) 927-14-07",
    "address": "м. Харків, вул. Ахсарова, 1В",
    "shippingNote": "Доставка по Харкову та Україні Новою Поштою",
    "badges": [
      "Харківський крафт",
      "Подарункові набори",
      "Ручна робота"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1623660053975-cf75a8be0908?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "cacao-chocolates",
    "name": "Cacao & Chocolates",
    "slug": "cacao-chocolates-ua",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Київ",
    "regionCity": "Київ",
    "foundedYear": 2019,
    "specialty": "Інтернет-майстерня авторських цукерок, праліне та шоколаду ручної роботи",
    "categories": [
      "korpusni-ta-rozmalovani-tsukerky",
      "plytky-shokoladu"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 130,
    "cacaoOrigin": [
      "Бельгія",
      "Франція"
    ],
    "description": "Виробництво свіжих авторських цукерок ручної роботи, праліне, трюфелів та плиткового шоколаду з доставкою по Україні.",
    "websiteUrl": "https://cacao-chocolates.com.ua",
    "phone": "+38 (063) 423-06-10 (Viber / Telegram)",
    "email": "cacao.chocolate.ua@gmail.com",
    "address": "м. Київ",
    "shippingNote": "Доставка Новою Поштою по Україні",
    "badges": [
      "Авторське праліне",
      "Свіжий відлив",
      "Ручна робота"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "lviv-workshop",
    "name": "Львівська майстерня шоколаду",
    "slug": "lviv-chocolate-workshop",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Львів / Київ / Харків / Одеса / Дніпро",
    "regionCity": "Харків",
    "foundedYear": 2009,
    "specialty": "Піонери ручної роботи в Україні: понад 60 видів трюфелів, праліне, тафель та фігурок",
    "categories": [
      "korpusni-ta-rozmalovani-tsukerky",
      "plytky-shokoladu",
      "horikhy-ta-sukhofrukty-v-shokoladi",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "priceMin": 50,
    "rating": 4.92,
    "reviewsCount": 1450,
    "cacaoOrigin": [
      "Бельгія",
      "Гана",
      "Еквадор"
    ],
    "description": "Найбільша українська мережа шоколаду ручної роботи з корінням у Львові: понад 60 видів цукерок із марципаном, праліне й трюфелем, шоколадні фігурки, плитки та майстер-класи. Цукерки поштучно стартують від 50 грн, невеликі фігурки — від 130 грн. Працюють кав’ярні-крамниці по країні та інтернет-магазин.",
    "websiteUrl": "https://www.chocolate.lviv.ua",
    "instagramHandle": "@lvivhandmadechocolate",
    "instagramUrl": "https://www.instagram.com/lvivhandmadechocolate/",
    "phone": "0 800 50 8338, +38 (050) 372-98-97",
    "email": "e-shop@chocolate.lviv.ua",
    "address": "м. Львів, вул. Сербська, 3 (та 30+ майстерень по Україні)",
    "shippingNote": "Доставка Новою Поштою та самовивіз у міських майстернях",
    "badges": [
      "З 2009 року",
      "60+ видів цукерок",
      "Всеукраїнська мережа"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "yaro-sunfill",
    "name": "Sunfill & YARO",
    "slug": "yaro-sunfill",
    "segment": "healthy-vegan",
    "segmentTitle": "3. Healthy / Vegan / Raw шоколад (Без білого цукру, лактози та глютену)",
    "city": "Київ",
    "regionCity": "Київ",
    "foundedYear": 2017,
    "specialty": "Виробники корисних солодощів, raw-шоколаду на керобі та цукерок без цукру і глютену",
    "categories": [
      "bez-tsukru-ta-vegan",
      "korpusni-ta-rozmalovani-tsukerky",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "bez-tsukru-ta-vegan",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 490,
    "cacaoOrigin": [
      "Перу Organic",
      "Кероб"
    ],
    "description": "Відомі українські бренди корисних plant-based солодощів: виготовляють raw-шоколад на керобі, горіхово-фруктові цукерки в шоколаді та батончики без білого цукру й глютену.",
    "websiteUrl": "https://sunfill.ua",
    "instagramHandle": "@sunfill.ua / @yaro.ua",
    "instagramUrl": "https://www.instagram.com/yaro.ua/",
    "phone": "+38 (093) 779-96-51, +38 (093) 731-99-01, +38 (093) 041-94-48",
    "email": "sunfill.info@gmail.com",
    "address": "м. Київ",
    "shippingNote": "Доставка по всій Україні",
    "badges": [
      "100% Plant-Based",
      "Raw шоколад і цукерки",
      "Без цукру і глютену"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "amelia-dnipro",
    "name": "ТМ «Amelia»",
    "slug": "amelia-sweet-dnipro",
    "segment": "flowers-berries-nuts",
    "segmentTitle": "4. Шоколадні квіти, букети, малина, полуниця та горіхи в шоколаді",
    "city": "Дніпро",
    "regionCity": "Дніпро",
    "foundedYear": 2014,
    "specialty": "Виробник цукерок «Чорнослив та курага з горіхом у шоколаді», грильяжних та фруктових цукерок",
    "categories": [
      "horikhy-ta-sukhofrukty-v-shokoladi",
      "korpusni-ta-rozmalovani-tsukerky"
    ],
    "mainCategory": "horikhy-ta-sukhofrukty-v-shokoladi",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 185,
    "cacaoOrigin": [
      "Європа"
    ],
    "description": "Дніпровська кондитерська мануфактура ТМ «Amelia» виготовляє натуральні цукерки із сухофруктів і горіхів у шоколаді (чорнослив, курага, фініки, горіхове асорті). Продукція добре підходить як для роздрібних подарункових наборів, так і для корпоративних замовлень. Актуальний прайс і доставку по Україні уточнюйте напряму.",
    "websiteUrl": "https://ameliasweet.com.ua",
    "phone": "Замовлення через сайт ameliasweet.com.ua",
    "email": "info@ameliasweet.com.ua",
    "address": "м. Дніпро, вул. Новомосковська, 1",
    "shippingNote": "Відправка з Дніпра по всій Україні",
    "badges": [
      "Чорнослив у шоколаді",
      "Виробництво Дніпро",
      "Натуральні сухофрукти"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "craftchocolate-ua",
    "name": "Craft Chocolate",
    "slug": "craftchocolate-com-ua",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Київ / Україна",
    "regionCity": "Київ",
    "foundedYear": 2019,
    "specialty": "Майстерня натурального шоколаду ручної роботи: трюфелі, плитки, горіхи й сухофрукти в шоколаді",
    "categories": [
      "plytky-shokoladu",
      "korpusni-ta-rozmalovani-tsukerky",
      "horikhy-ta-sukhofrukty-v-shokoladi",
      "bez-tsukru-ta-vegan"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 145,
    "cacaoOrigin": [
      "Бельгія",
      "Колумбія"
    ],
    "description": "Інтернет-майстерня крафтового шоколаду ручної роботи малими партіями: трюфелі, авторські плитки, горіхи в шоколаді та веганська лінійка без пальмової олії.",
    "websiteUrl": "https://www.craftchocolate.com.ua",
    "phone": "Замовлення через кошик на сайті craftchocolate.com.ua",
    "address": "Україна (доставка Новою Поштою)",
    "shippingNote": "Відправка по всій Україні",
    "badges": [
      "Малі крафтові партії",
      "Без пальмової олії",
      "Трюфелі та плитки"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?auto=format&fit=crop&w=1000&q=85",
    "instagramUrl": "https://www.instagram.com/stranger_craft_chocolate",
    "instagramHandle": "@stranger_craft_chocolate"
  },
  {
    "id": "cupcake-studio",
    "name": "Cupcake Studio",
    "slug": "cupcake-studio",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Київ, Київська область",
    "regionCity": "Київ",
    "foundedYear": 2020,
    "specialty": "Торти, капкейки, макаруни, арт-дизайн",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "торти",
      "капкейки",
      "макаруни",
      "арт-дизайн"
    ],
    "description": "Арт-кондитерська власного виробництва. Виготовляють на замовлення торти, капкейки та макаруни. Власне виробництво, доставка по Києву та регіону.",
    "websiteUrl": "https://cupcake.com.ua",
    "phone": "+380 (44) 333 65 25",
    "address": "м. Київ, Київська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "торти",
      "капкейки",
      "макаруни",
      "арт-дизайн"
    ],
    "imageUrl": "/images/catalog/berry-mousse-cake.jpg"
  },
  {
    "id": "sweet-chef",
    "name": "Sweet Chef",
    "slug": "sweet-chef",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Київ, Київська область",
    "regionCity": "Київ",
    "foundedYear": 2020,
    "specialty": "Торти на замовлення, доставка по Києву, святкові торти",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "торти на замовлення",
      "доставка по Києву",
      "святкові торти"
    ],
    "description": "Торти на замовлення з доставкою по Києву. Приймають замовлення за 24–72 години. Знаходяться в районі Позняки. Великий вибір дизайнів та начинок на будь-яку подію.",
    "websiteUrl": "https://sweetchef.com.ua",
    "phone": "Замовлення онлайн на сайті",
    "address": "м. Київ, Київська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "торти на замовлення",
      "доставка по Києву",
      "святкові торти"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "bellissimo-khm",
    "name": "Bellissimo Art Cake (Хмельницький)",
    "slug": "bellissimo-khm",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Хмельницький, Хмельницька область",
    "regionCity": "Хмельницький",
    "foundedYear": 2020,
    "specialty": "Торти на замовлення, складні торти, Хмельницький",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "торти на замовлення",
      "складні торти",
      "Хмельницький"
    ],
    "description": "Торти на замовлення у Хмельницькому від сміливого кондитера Софії Рожко. Складні торти на «ти». Вул. Петра Болбочана 3/1, Дубово. Телефон 0967185725.",
    "websiteUrl": "https://www.instagram.com/bellissimo_art_cake",
    "instagramHandle": "@bellissimo_art_cake",
    "instagramUrl": "https://www.instagram.com/bellissimo_art_cake",
    "phone": "+380 96 718 5725",
    "address": "м. Хмельницький, Хмельницька область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "торти на замовлення",
      "складні торти",
      "Хмельницький"
    ],
    "imageUrl": "/images/catalog/bento-cake-berries.jpg"
  },
  {
    "id": "cacaogold",
    "name": "CacaoGold",
    "slug": "cacaogold",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Київ, Київська область",
    "regionCity": "Київ",
    "foundedYear": 2020,
    "specialty": "Темний шоколад 73%, какао з Африки, натуральний склад",
    "categories": [
      "plytky-shokoladu"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "темний шоколад 73%",
      "какао з Африки",
      "натуральний склад"
    ],
    "description": "Крафтовий чорний шоколад 73% з какао-бобів Західної Африки. Склад: какао терте, какао масло, цукор. Свіжообсмажені боби, без замінників. Високий вміст какао-продуктів.",
    "websiteUrl": "https://cacaogold.com.ua",
    "phone": "Замовлення онлайн на сайті",
    "address": "м. Київ, Київська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "темний шоколад 73%",
      "какао з Африки",
      "натуральний склад"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "choco-confetto",
    "name": "Choco Confetto (Юля)",
    "slug": "choco-confetto",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Київ, Київська область",
    "regionCity": "Київ",
    "foundedYear": 2020,
    "specialty": "Шоколад ручної роботи, бельгійський шоколад, натуральні солодощі",
    "categories": [
      "korpusni-ta-rozmalovani-tsukerky"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "шоколад ручної роботи",
      "бельгійський шоколад",
      "натуральні солодощі"
    ],
    "description": "Шоколад ручної роботи від Юлі з бельгійського шоколаду — плитки, цукерки та набори під замовлення. Прийом замовлень через Instagram Direct та Viber.",
    "websiteUrl": "https://www.instagram.com/choco_confetto",
    "instagramHandle": "@choco_confetto",
    "instagramUrl": "https://www.instagram.com/choco_confetto",
    "phone": "+380 63 763 9422",
    "address": "м. Київ, Київська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "шоколад ручної роботи",
      "бельгійський шоколад",
      "натуральні солодощі"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1614088685112-0a760b71a3c8?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "choco-hit-khm",
    "name": "Choco Hit (Хмельницький)",
    "slug": "choco-hit-khm",
    "segment": "healthy-vegan",
    "segmentTitle": "3. Healthy / Vegan / Raw шоколад (Без білого цукру, лактози та глютену)",
    "city": "Хмельницький, Хмельницька область",
    "regionCity": "Вінниця / Хмельницький / Житомир",
    "foundedYear": 2020,
    "specialty": "Шоколад з написом, індивідуальний дизайн, бельгійський, без цукру, Хмельницький",
    "categories": [
      "bez-tsukru-ta-vegan"
    ],
    "mainCategory": "bez-tsukru-ta-vegan",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "шоколад з написом",
      "індивідуальний дизайн",
      "бельгійський",
      "без цукру"
    ],
    "description": "Шоколад ручної роботи з написом у Хмельницькому. Індивідуальний дизайн. Бельгійський шоколад або крафтовий без цукру — на вибір. Телефон 0983311258.",
    "websiteUrl": "https://www.instagram.com/choco.hit",
    "instagramHandle": "@choco.hit",
    "instagramUrl": "https://www.instagram.com/choco.hit",
    "phone": "+380 98 331 1258",
    "address": "м. Хмельницький, Хмельницька область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "шоколад з написом",
      "індивідуальний дизайн",
      "бельгійський",
      "без цукру"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "choco-milars-kharkiv",
    "name": "Choco Milars (Харків)",
    "slug": "choco-milars-kharkiv",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Харків, Харківська область",
    "regionCity": "Харків",
    "foundedYear": 2020,
    "specialty": "Італійський шоколад, шоколадні фігурки, торти, Харків",
    "categories": [
      "korpusni-ta-rozmalovani-tsukerky",
      "avtorski-torty-ta-deserty",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "італійський шоколад",
      "фігурки",
      "торти",
      "Харків"
    ],
    "description": "Світ насолоди від Наталі — авторські торти, шоколадні квіти та фігурки з італійського шоколаду в Харкові, відправка Новою Поштою по Україні.",
    "websiteUrl": "https://www.instagram.com/choco_milars",
    "instagramHandle": "choco_milars",
    "instagramUrl": "https://www.instagram.com/choco_milars",
    "phone": "+380 99 194 8262",
    "address": "м. Харків, Харківська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "італійський шоколад",
      "фігурки",
      "торти",
      "Харків"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "chocolado-rivne",
    "name": "Chocolado (Рівне)",
    "slug": "chocolado-rivne",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Рівне, Рівненська область",
    "regionCity": "Черкаси / Захід та Центри",
    "foundedYear": 2020,
    "specialty": "Шоколадні вироби, ручна робота, Рівне, доставка НП",
    "categories": [
      "korpusni-ta-rozmalovani-tsukerky"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "шоколадні вироби",
      "ручна робота",
      "Рівне",
      "доставка НП"
    ],
    "description": "Магазин-майстерня CHOCOLADO у Рівному (вул. Відінська, 33). Шоколадні вироби та шоколад ручної роботи. Доставка Новою Поштою. Графік: Пн-Пт 10:00-18:00, Сб-Нд 10:00-17:00.",
    "websiteUrl": "https://www.instagram.com/chocolado_lyuda_poberezhna",
    "instagramHandle": "@chocolado_lyuda_poberezhna",
    "instagramUrl": "https://www.instagram.com/chocolado_lyuda_poberezhna",
    "phone": "+380 96 882 4520",
    "address": "м. Рівне, Рівненська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "шоколадні вироби",
      "ручна робота",
      "Рівне",
      "доставка НП"
    ],
    "imageUrl": "/images/catalog/dubai-chocolate-bar.jpg"
  },
  {
    "id": "desserty-mo-khm",
    "name": "Desserty Mo (Хмельницький)",
    "slug": "desserty-mo-khm",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Хмельницький, Хмельницька область",
    "regionCity": "Хмельницький",
    "foundedYear": 2020,
    "specialty": "Торти, десерти, Хмельницький",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "торти",
      "десерти",
      "Хмельницький"
    ],
    "description": "Тортики та весь солодкий світ у Хмельницькому від Юлі. Торти, десерти на замовлення. Телефон 097 118 06 39 для замовлень.",
    "websiteUrl": "https://www.instagram.com/desserty_mo",
    "instagramHandle": "@desserty_mo",
    "instagramUrl": "https://www.instagram.com/desserty_mo",
    "phone": "+380 97 118 0639",
    "address": "м. Хмельницький, Хмельницька область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "торти",
      "десерти",
      "Хмельницький"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "fino-chocolate-bar",
    "name": "FINO Chocolate Bar",
    "slug": "fino-chocolate-bar",
    "segment": "bean-to-bar",
    "segmentTitle": "1. Плитка шоколаду та крафтові батончики",
    "city": "Львів, Львівська область",
    "regionCity": "Львів",
    "foundedYear": 2020,
    "specialty": "Шоколад bean-to-bar, кав'ярня третьої хвилі, власне виробництво, Львів",
    "categories": [
      "plytky-shokoladu"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": true,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "bean-to-bar",
      "кав'ярня третьої хвилі",
      "власне виробництво",
      "Львів"
    ],
    "description": "Кав'ярня третьої хвилі у Львові з власним цехом шоколаду за склом. Графік 8:00–21:00. Кава свіжого обсмаження та ремісничі плитки власного виробництва.",
    "websiteUrl": "https://www.instagram.com/fino.chocolate.bar",
    "instagramHandle": "@fino.chocolate.bar",
    "instagramUrl": "https://www.instagram.com/fino.chocolate.bar",
    "phone": "+380 68 845 2808",
    "address": "м. Львів, Львівська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "Плитка шоколаду • Батончик",
      "кав'ярня третьої хвилі",
      "власне виробництво",
      "Львів"
    ],
    "imageUrl": "/images/catalog/artisan-bonbons-box.jpg"
  },
  {
    "id": "grand-konditer-cherkasy",
    "name": "Grand Konditer (Черкаси)",
    "slug": "grand-konditer-cherkasy",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Черкаси, Черкаська область",
    "regionCity": "Черкаси / Захід та Центри",
    "foundedYear": 2020,
    "specialty": "Торти, капкейки, трайфли, співпраця з кав'ярнями, Черкаси",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "торти",
      "капкейки",
      "трайфли",
      "співпраця з кав'ярнями"
    ],
    "description": "Торти, капкейки та трайфли у Черкасах. Задоволення в кожному шматочку. Готова до співпраці з кав'ярнями. Телефон 0986642506 для замовлень.",
    "websiteUrl": "https://www.instagram.com/grand_konditer",
    "instagramHandle": "@grand_konditer",
    "instagramUrl": "https://www.instagram.com/grand_konditer",
    "phone": "+380 98 664 2506",
    "address": "м. Черкаси, Черкаська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "торти",
      "капкейки",
      "трайфли",
      "співпраця з кав'ярнями"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "irina-solodkamriya-khm",
    "name": "Irina Solodkamriya (Хмельницький)",
    "slug": "irina-solodkamriya-khm",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір ручної роботи, зефірні квіти та пастила",
    "city": "Хмельницький, Хмельницька область",
    "regionCity": "Вінниця / Хмельницький / Житомир",
    "foundedYear": 2020,
    "specialty": "Домашня випічка, солодощі, Хмельницький",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "домашня випічка",
      "солодощі",
      "Хмельницький"
    ],
    "description": "Домашня випічка та солодощі у Хмельницькому від Ірини Шевчук. Зроблю життя солодким. Телефон 0976304978. Домашні солодощі ручної роботи.",
    "websiteUrl": "https://www.instagram.com/irina_solodkamriya",
    "instagramHandle": "@irina_solodkamriya",
    "instagramUrl": "https://www.instagram.com/irina_solodkamriya",
    "phone": "+380 97 630 4978",
    "address": "м. Хмельницький, Хмельницька область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "домашня випічка",
      "солодощі",
      "Хмельницький"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1516054575922-f0b8eeadec1a?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "its-craft",
    "name": "It's Craft (Це Крафт)",
    "slug": "its-craft",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Львів, Львівська область",
    "regionCity": "Львів",
    "foundedYear": 2020,
    "specialty": "Крафтовий шоколад, цукерки, кураторські добірки, подарунки",
    "categories": [
      "plytky-shokoladu",
      "korpusni-ta-rozmalovani-tsukerky"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "крафтовий шоколад",
      "цукерки",
      "кураторські добірки",
      "подарунки"
    ],
    "description": "Інтернет-магазин крафтових смаколиків, що об'єднує крафтовий шоколад з різних куточків України — Львів, Закарпаття та інші регіони. Кураторська добірка найкращих крафтових брендів: білий, темний, молочний шоколад з авторськими смаками.",
    "websiteUrl": "https://itscraft.com.ua",
    "phone": "Замовлення онлайн на сайті",
    "address": "м. Львів, Львівська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "крафтовий шоколад",
      "цукерки",
      "кураторські добірки",
      "подарунки"
    ],
    "imageUrl": "/images/catalog/cheese-truffles.jpg"
  },
  {
    "id": "kombinat-bakery",
    "name": "Kombinat Bakery",
    "slug": "kombinat-bakery",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Київ, Київська область",
    "regionCity": "Київ",
    "foundedYear": 2020,
    "specialty": "Торти, десерти, святкові замовлення, корпоративні торти",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "торти",
      "десерти",
      "святкові замовлення",
      "корпоративні торти"
    ],
    "description": "Багатий вибір тортів та десертів на будь-який смак та для будь-якої події. Особливість пропозиції — саме торти різноманітних форматів і дизайнів. Замовлення кондитерських виробів у Києві.",
    "websiteUrl": "https://kmbnt.com.ua",
    "phone": "Замовлення онлайн на сайті",
    "address": "м. Київ, Київська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "торти",
      "десерти",
      "святкові замовлення",
      "корпоративні торти"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "le-zefir-cherkasy",
    "name": "Le Zefir (Черкаси)",
    "slug": "le-zefir-cherkasy",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір ручної роботи, зефірні квіти та пастила",
    "city": "Черкаси, Черкаська область",
    "regionCity": "Черкаси / Захід та Центри",
    "foundedYear": 2020,
    "specialty": "Зефірні квіти, букети, Черкаси",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "зефірні квіти",
      "букети",
      "Черкаси"
    ],
    "description": "Зефірні квіти та букети у Черкасах. Створюю квіти для особливих моментів. Доставка, замовлення через Direct або Viber 0973264623.",
    "websiteUrl": "https://www.instagram.com/le_zefir_che",
    "instagramHandle": "@le_zefir_che",
    "instagramUrl": "https://www.instagram.com/le_zefir_che",
    "phone": "+380 97 326 4623",
    "address": "м. Черкаси, Черкаська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "зефірні квіти",
      "букети",
      "Черкаси"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1571506165871-ee72a35bc9d4?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "marshmallow-com-ua",
    "name": "Marshmallow.com.ua",
    "slug": "marshmallow-com-ua",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір ручної роботи, зефірні квіти та пастила",
    "city": "Київ, Київська область",
    "regionCity": "Київ",
    "foundedYear": 2020,
    "specialty": "Маршмелоу, натуральні солодощі, подарункові набори, корпоративні замовлення",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "маршмелоу",
      "натуральні солодощі",
      "подарункові набори",
      "корпоративні замовлення"
    ],
    "description": "Власне виробництво натуральних солодощів: маршмелоу, десерти та кава. Корпоративні замовлення, подарункові набори. Кав'ярня в Києві щодня з 9:00 до 21:00.",
    "websiteUrl": "https://marshmallow.com.ua",
    "instagramHandle": "@marshmallow.com.ua",
    "instagramUrl": "https://www.instagram.com/marshmallow.com.ua",
    "phone": "Direct @marshmallow.com.ua",
    "address": "м. Київ, Київська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "маршмелоу",
      "натуральні солодощі",
      "подарункові набори",
      "корпоративні замовлення"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "millennium-chocolate",
    "name": "Millennium Chocolate",
    "slug": "millennium-chocolate",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Дніпро, Дніпропетровська область",
    "regionCity": "Дніпро",
    "foundedYear": 2020,
    "specialty": "Крафтові цукерки, подарункові набори, персональні набори",
    "categories": [
      "korpusni-ta-rozmalovani-tsukerky"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "крафтові цукерки",
      "подарункові набори",
      "персональні набори"
    ],
    "description": "Дніпровська кондитерська майстерня з понад 25-річною історією. Крафтова колекція цукерок — ручна робота, добірні інгредієнти, персональні набори. Онлайн-магазин з доставкою.",
    "websiteUrl": "https://millennium-chocolate.com",
    "phone": "Замовлення онлайн на сайті",
    "address": "м. Дніпро, Дніпропетровська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "крафтові цукерки",
      "подарункові набори",
      "персональні набори"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "mon-cheri-vinnytsia",
    "name": "Mon Cheri (Вінниця)",
    "slug": "mon-cheri-vinnytsia",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Вінниця, Вінницька область",
    "regionCity": "Вінниця",
    "foundedYear": 2020,
    "specialty": "Торти, кенді-бари, десерти, Вінниця",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "торти",
      "кенді-бари",
      "десерти",
      "Вінниця"
    ],
    "description": "Торти, кенді-бари та десерти у Вінниці (пл. Калічанська, 4). Коли смак стає почуттям. Графік 8:00-20:00. Телефон для замовлень 0967529157.",
    "websiteUrl": "https://www.instagram.com/mon_cheri_vn",
    "instagramHandle": "@mon_cheri_vn",
    "instagramUrl": "https://www.instagram.com/mon_cheri_vn",
    "phone": "+380 96 752 9157",
    "address": "м. Вінниця, Вінницька область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "торти",
      "кенді-бари",
      "десерти",
      "Вінниця"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "mon-plaisir-mykolaiv",
    "name": "Mon Plaisir (Миколаїв)",
    "slug": "mon-plaisir-mykolaiv",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Миколаїв, Миколаївська область",
    "regionCity": "Одеса / Південь",
    "foundedYear": 2020,
    "specialty": "Макарон, моті, чізкейки, торти, кенді-бари, Миколаїв",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "макарон",
      "моті",
      "чізкейки",
      "торти"
    ],
    "description": "Макарон, моті, чізкейки, павлова, торти та кенді-бари у Миколаєві від Насті. Співпраця із закладами. Телефон 0954499558 для замовлень.",
    "websiteUrl": "https://www.instagram.com/mon_plaisir_mykolaiv",
    "instagramHandle": "@mon_plaisir_mykolaiv",
    "instagramUrl": "https://www.instagram.com/mon_plaisir_mykolaiv",
    "phone": "+380 95 449 9558",
    "address": "м. Миколаїв, Миколаївська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "макарон",
      "моті",
      "чізкейки",
      "торти"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "my-taste-lviv",
    "name": "My Taste Lviv",
    "slug": "my-taste-lviv",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Львів, Львівська область",
    "regionCity": "Львів",
    "foundedYear": 2020,
    "specialty": "Шоколадні подарунки, бельгійський шоколад, корпоративні замовлення, Львів",
    "categories": [
      "korpusni-ta-rozmalovani-tsukerky"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "шоколадні подарунки",
      "бельгійський шоколад",
      "корпоративні замовлення",
      "Львів"
    ],
    "description": "Шоколадні подарунки з бельгійського шоколаду у Львові. Корпоративні та індивідуальні замовлення, доставка по місту й Новою Поштою.",
    "websiteUrl": "https://www.instagram.com/my_taste_lviv",
    "instagramHandle": "@my_taste_lviv",
    "instagramUrl": "https://www.instagram.com/my_taste_lviv",
    "phone": "+380 97 644 4225",
    "address": "м. Львів, Львівська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "шоколадні подарунки",
      "бельгійський шоколад",
      "корпоративні замовлення",
      "Львів"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "np-kharkiv",
    "name": "NP Kharkiv (торти)",
    "slug": "np-kharkiv",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Харків, Харківська область",
    "regionCity": "Харків",
    "foundedYear": 2020,
    "specialty": "Торти на замовлення, авторські, Харків, досвід 7+ років",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "торти на замовлення",
      "авторські",
      "Харків",
      "досвід 7+ років"
    ],
    "description": "Смачні та яскраві торти у Харкові. Досвід понад 7 років, видача замовлень з 9:00-23:00 (вул. Квіткінська, 26). Авторські торти на замовлення.",
    "websiteUrl": "https://www.instagram.com/np.kh.ua",
    "instagramHandle": "@np.kh.ua",
    "instagramUrl": "https://www.instagram.com/np.kh.ua",
    "phone": "+380 99 293 0912",
    "address": "м. Харків, Харківська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "торти на замовлення",
      "авторські",
      "Харків",
      "досвід 7+ років"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "nata-chocolate-mk-mykolaiv",
    "name": "Nata Chocolate (Миколаїв)",
    "slug": "nata-chocolate-mk-mykolaiv",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Миколаїв, Миколаївська область",
    "regionCity": "Одеса / Південь",
    "foundedYear": 2020,
    "specialty": "Шоколад ручної роботи, авторські дизайни, Миколаїв",
    "categories": [
      "korpusni-ta-rozmalovani-tsukerky"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "шоколад ручної роботи",
      "авторські дизайни",
      "Миколаїв"
    ],
    "description": "Шоколад ручної роботи у Миколаєві від Наталі та Максима Рубльових. Найкрасивіші та найсмачніші шоколадні вироби. Термін виготовлення 5-10 днів. Телефон 0633424981.",
    "websiteUrl": "https://www.instagram.com/nata_chocolate_mk",
    "instagramHandle": "@nata_chocolate_mk",
    "instagramUrl": "https://www.instagram.com/nata_chocolate_mk",
    "phone": "+380 63 342 4981",
    "address": "м. Миколаїв, Миколаївська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "шоколад ручної роботи",
      "авторські дизайни",
      "Миколаїв"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "pure-taste",
    "name": "Pure Taste",
    "slug": "pure-taste",
    "segment": "bean-to-bar",
    "segmentTitle": "1. Плитка шоколаду та крафтові батончики",
    "city": "Київ, Київська область",
    "regionCity": "Київ",
    "foundedYear": 2020,
    "specialty": "Шоколад bean-to-bar, моносортові плитки, темний шоколад",
    "categories": [
      "plytky-shokoladu"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": true,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "bean-to-bar",
      "одиночне походження",
      "темний шоколад"
    ],
    "description": "Шоколад повного циклу з окремих сортів какао-бобів. Як у каві чи вині, кожен регіон походження дає свої смакові відтінки — Pure Taste розкриває їх у плитках без зайвих домішок.",
    "websiteUrl": "https://pure-taste.com.ua",
    "phone": "Замовлення онлайн на сайті",
    "address": "м. Київ, Київська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "Плитка шоколаду • Батончик",
      "одиночне походження",
      "темний шоколад"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "sweet-compliment-cherkasy",
    "name": "Sweet Compliment (Черкаси)",
    "slug": "sweet-compliment-cherkasy",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір ручної роботи, зефірні квіти та пастила",
    "city": "Черкаси, Черкаська область",
    "regionCity": "Черкаси / Захід та Центри",
    "foundedYear": 2020,
    "specialty": "Зефірні букети, зефірна флористика, Черкаси",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "зефірні букети",
      "зефірна флористика",
      "Черкаси"
    ],
    "description": "Зефірна флористика від Іри у Черкасах. Зефірні букети ручної роботи. Доставка по Україні. Телефон 0938567375 для замовлень.",
    "websiteUrl": "https://www.instagram.com/sweet_compliment_ck",
    "instagramHandle": "@sweet_compliment_ck",
    "instagramUrl": "https://www.instagram.com/sweet_compliment_ck",
    "phone": "+380 93 856 7375",
    "address": "м. Черкаси, Черкаська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "зефірні букети",
      "зефірна флористика",
      "Черкаси"
    ],
    "imageUrl": "/images/catalog/zefir-bouquet-tulips.jpg"
  },
  {
    "id": "sweetmarket-cherkasy",
    "name": "Sweetmarket (Черкаси)",
    "slug": "sweetmarket-cherkasy",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Черкаси, Черкаська область",
    "regionCity": "Черкаси / Захід та Центри",
    "foundedYear": 2020,
    "specialty": "Шоколад ручної роботи, бельгійський, італійський, Черкаси",
    "categories": [
      "korpusni-ta-rozmalovani-tsukerky"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "шоколад ручної роботи",
      "бельгійський",
      "італійський",
      "Черкаси"
    ],
    "description": "Шоколадки ручної роботи у Черкасах. Якісна та свіжа продукція. Бельгійський та італійський шоколад. Безкоштовна доставка від 1000 грн. Телефон 0501534804.",
    "websiteUrl": "https://www.instagram.com/sweetmarket.ua",
    "instagramHandle": "@sweetmarket.ua",
    "instagramUrl": "https://www.instagram.com/sweetmarket.ua",
    "phone": "+380 50 153 4804",
    "address": "м. Черкаси, Черкаська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "шоколад ручної роботи",
      "бельгійський",
      "італійський",
      "Черкаси"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "zefir-irinka-khm",
    "name": "Zefir Irinka (Хмельницький)",
    "slug": "zefir-irinka-khm",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір ручної роботи, зефірні квіти та пастила",
    "city": "Хмельницький, Хмельницька область",
    "regionCity": "Вінниця / Хмельницький / Житомир",
    "foundedYear": 2020,
    "specialty": "Зефірні квіти, солодкі букети, Хмельницький",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "зефірні квіти",
      "солодкі букети",
      "Хмельницький"
    ],
    "description": "Зефірні квіти та солодкі букети від Ірини у Хмельницькому. Для тих, хто втомився від банальних подарунків. 500+ задоволених замовників. НП по Україні. Телефон 0999832278.",
    "websiteUrl": "https://www.instagram.com/zefir_irinka",
    "instagramHandle": "@zefir_irinka",
    "instagramUrl": "https://www.instagram.com/zefir_irinka",
    "phone": "+380 99 983 2278",
    "address": "м. Хмельницький, Хмельницька область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "зефірні квіти",
      "солодкі букети",
      "Хмельницький"
    ],
    "imageUrl": "/images/catalog/pastel-zefir-box.jpg"
  },
  {
    "id": "zefiriya-bouquet-sumy",
    "name": "Zefiriya Bouquet (Суми)",
    "slug": "zefiriya-bouquet-sumy",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір ручної роботи, зефірні квіти та пастила",
    "city": "Суми, Сумська область",
    "regionCity": "Суми",
    "foundedYear": 2020,
    "specialty": "Зефірні букети, їстівні букети, відправка НП, Суми",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "зефірні букети",
      "їстівні букети",
      "відправка НП",
      "Суми"
    ],
    "description": "Зефірні букети у Сумах від Каріни. Їстівні букети ручної роботи. Відправка Новою Поштою по всій Україні. Телефон +380997289515 (Viber/Telegram).",
    "websiteUrl": "https://www.instagram.com/zefiriya.bouquet",
    "instagramHandle": "@zefiriya.bouquet",
    "instagramUrl": "https://www.instagram.com/zefiriya.bouquet",
    "phone": "+380 99 728 9515",
    "address": "м. Суми, Сумська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "зефірні букети",
      "їстівні букети",
      "відправка НП",
      "Суми"
    ],
    "imageUrl": "/images/catalog/zefir-bouquet-peonies.jpg"
  },
  {
    "id": "zefirka-gift-cherkasy",
    "name": "Zefirka Gift (Черкаси)",
    "slug": "zefirka-gift-cherkasy",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір ручної роботи, зефірні квіти та пастила",
    "city": "Черкаси, Черкаська область",
    "regionCity": "Черкаси / Захід та Центри",
    "foundedYear": 2020,
    "specialty": "Зефірні букети, доставка, Черкаси, 5 років досвіду",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "зефірні букети",
      "доставка",
      "Черкаси",
      "5 років досвіду"
    ],
    "description": "Зефірні букети у Черкасах від Наталії. 5 років на ринку. «Той самий букет» — мене рекомендують подругам. Доставка Черкаси та Україна. Телефон 096 2645747.",
    "websiteUrl": "https://www.instagram.com/zefirka.gift",
    "instagramHandle": "@zefirka.gift",
    "instagramUrl": "https://www.instagram.com/zefirka.gift",
    "phone": "+380 96 264 5747",
    "address": "м. Черкаси, Черкаська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "зефірні букети",
      "доставка",
      "Черкаси",
      "5 років досвіду"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "ineo-chocolate",
    "name": "ineo Chocolate",
    "slug": "ineo-chocolate",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Київ, Київська область",
    "regionCity": "Київ",
    "foundedYear": 2020,
    "specialty": "Темний шоколад 70%, білий шоколад, фундук, вишня, крісп",
    "categories": [
      "plytky-shokoladu"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "темний шоколад 70%",
      "білий шоколад",
      "фундук",
      "вишня"
    ],
    "description": "Крафтовий шоколад: чорний 70% з фундуком та вишнею, білий 32% з кріспом та смородиною. Авторські поєднання смаків, натуральні інгредієнти, ручна робота.",
    "websiteUrl": "https://ineo.ltd/chocolate",
    "phone": "Замовлення онлайн на сайті",
    "address": "м. Київ, Київська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "темний шоколад 70%",
      "білий шоколад",
      "фундук",
      "вишня"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "albinka-lysenko-cherkasy",
    "name": "Альбіна Лисенко (Черкаси)",
    "slug": "albinka-lysenko-cherkasy",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір ручної роботи, зефірні квіти та пастила",
    "city": "Черкаси, Черкаська область",
    "regionCity": "Черкаси / Захід та Центри",
    "foundedYear": 2020,
    "specialty": "Зефірні букети, торти, майстер-класи, Черкаси",
    "categories": [
      "kraftovyi-zefir-ta-bukety",
      "shokoladni-kvity-ta-bukety",
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "зефірні букети",
      "торти",
      "майстер-класи",
      "Черкаси"
    ],
    "description": "Чарівниця смаколиків Альбіна — зефірні букети та торти у Черкасах. Проводжу майстер-класи в школах. Доставка зефірних букетів по всій Україні. Телефон 0978205077.",
    "websiteUrl": "https://www.instagram.com/albinka_lysenko",
    "instagramHandle": "@albinka_lysenko",
    "instagramUrl": "https://www.instagram.com/albinka_lysenko",
    "phone": "+380 97 820 5077",
    "address": "м. Черкаси, Черкаська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "зефірні букети",
      "торти",
      "майстер-класи",
      "Черкаси"
    ],
    "imageUrl": "/images/catalog/zefir-bouquet-roses.jpg"
  },
  {
    "id": "dimanikiforenko-dnipro",
    "name": "Дима Нікіфоренко (Дніпро)",
    "slug": "dimanikiforenko-dnipro",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Дніпро, Дніпропетровська область",
    "regionCity": "Дніпро",
    "foundedYear": 2020,
    "specialty": "3D торти, дитячі та фігурні торти на замовлення, Дніпро",
    "categories": [
      "avtorski-torty-ta-deserty",
      "solodoshchi-dlia-ditei"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "3D торти",
      "дитячі торти",
      "фігурні торти",
      "Дніпро"
    ],
    "description": "Об'ємні 3D торти у Дніпрі на день народження, дитячі й сімейні свята з фігурним декором. Телефони: 098 983 0603, 063 711 9099.",
    "websiteUrl": "https://www.instagram.com/dimanikiforenko_ua",
    "instagramHandle": "@dimanikiforenko_ua",
    "instagramUrl": "https://www.instagram.com/dimanikiforenko_ua",
    "phone": "+380 98 983 0603",
    "address": "м. Дніпро, Дніпропетровська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "3D торти",
      "дитячі торти",
      "на замовлення",
      "Дніпро"
    ],
    "imageUrl": "/images/catalog/bento-cake-minimal.jpg"
  },
  {
    "id": "dobroizh-sumy",
    "name": "ДоброЇж (Суми)",
    "slug": "dobroizh-sumy",
    "segment": "healthy-vegan",
    "segmentTitle": "3. Healthy / Vegan / Raw шоколад (Без білого цукру, лактози та глютену)",
    "city": "Суми, Сумська область",
    "regionCity": "Полтава / Суми / Запоріжжя",
    "foundedYear": 2020,
    "specialty": "Солодощі без цукру, батончики, жива халва, корисні, Суми",
    "categories": [
      "bez-tsukru-ta-vegan",
      "plytky-shokoladu"
    ],
    "mainCategory": "bez-tsukru-ta-vegan",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "солодощі без цукру",
      "батончики",
      "жива халва",
      "корисні"
    ],
    "description": "Корисні солодощі без цукру, ГМО та консервантів від виробника із Сум: горіхово-фруктові батончики та жива халва. Телефон: +380503071225.",
    "websiteUrl": "https://dobroizh.com.ua",
    "instagramHandle": "@dobroizh",
    "instagramUrl": "https://www.instagram.com/dobroizh",
    "phone": "+380 50 307 1225",
    "address": "м. Суми, Сумська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "солодощі без цукру",
      "батончики",
      "жива халва",
      "корисні"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1623660053975-cf75a8be0908?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "vash-conditer-timoshenko-mykolaiv",
    "name": "Кондитер Тимофієнко (Миколаїв)",
    "slug": "vash-conditer-timoshenko-mykolaiv",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Миколаїв, Миколаївська область",
    "regionCity": "Одеса / Південь",
    "foundedYear": 2020,
    "specialty": "Авторські торти, десерти, натуральні інгредієнти, Миколаїв",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "авторські торти",
      "десерти",
      "натуральні інгредієнти",
      "Миколаїв"
    ],
    "description": "Авторські торти та десерти у Миколаєві від Оксани Тимофієнко. Натуральні інгредієнти, без хімії. Самовивіз та доставка. Телефон 0675742507.",
    "websiteUrl": "https://www.instagram.com/vash_conditer_timoshenko",
    "instagramHandle": "@vash_conditer_timoshenko",
    "instagramUrl": "https://www.instagram.com/vash_conditer_timoshenko",
    "phone": "+380 67 574 2507",
    "address": "м. Миколаїв, Миколаївська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "авторські торти",
      "десерти",
      "натуральні інгредієнти",
      "Миколаїв"
    ],
    "imageUrl": "/images/catalog/berry-mousse-cake.jpg"
  },
  {
    "id": "korytsia-mykolaiv",
    "name": "Кориція (Миколаїв)",
    "slug": "korytsia-mykolaiv",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Миколаїв, Миколаївська область",
    "regionCity": "Одеса / Південь",
    "foundedYear": 2020,
    "specialty": "Торти, капкейки, чізкейки, домашня випічка, Миколаїв",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "торти",
      "капкейки",
      "чізкейки",
      "домашня випічка"
    ],
    "description": "Домашня кондитерська «Кориця» у Миколаєві від Оксани. Тортики, капкейки, десерти, чізкейки, смачна домашня випічка. Телефон 0962438641.",
    "websiteUrl": "https://www.instagram.com/_korytsia_",
    "instagramHandle": "@_korytsia_",
    "instagramUrl": "https://www.instagram.com/_korytsia_",
    "phone": "+380 96 243 8641",
    "address": "м. Миколаїв, Миколаївська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "торти",
      "капкейки",
      "чізкейки",
      "домашня випічка"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "larisa-bilovol-sumy",
    "name": "Лариса Біловол (Суми)",
    "slug": "larisa-bilovol-sumy",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Суми, Сумська область",
    "regionCity": "Суми",
    "foundedYear": 2020,
    "specialty": "Авторські торти на замовлення, Суми",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "авторські торти на замовлення",
      "Суми"
    ],
    "description": "Авторські торти на замовлення у Сумах від Лариси Біловол. Смачно, стильно, з любов'ю. Viber/Telegram 066 060 68 27, замовлення через direct або телефон.",
    "websiteUrl": "https://www.instagram.com/larisa_bilovol_bakery",
    "instagramHandle": "@larisa_bilovol_bakery",
    "instagramUrl": "https://www.instagram.com/larisa_bilovol_bakery",
    "phone": "+380 66 060 6827",
    "address": "м. Суми, Сумська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "авторські торти на замовлення",
      "Суми"
    ],
    "imageUrl": "/images/catalog/bento-cake-berries.jpg"
  },
  {
    "id": "lviv-chocolate-sumy",
    "name": "Львівська Майстерня Шоколаду (Суми)",
    "slug": "lviv-chocolate-sumy",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Суми, Сумська область",
    "regionCity": "Полтава / Суми / Запоріжжя",
    "foundedYear": 2020,
    "specialty": "Шоколад ручної роботи, цукерки, гарячий шоколад, Суми",
    "categories": [
      "korpusni-ta-rozmalovani-tsukerky"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "шоколад ручної роботи",
      "цукерки",
      "гарячий шоколад",
      "Суми"
    ],
    "description": "Філія Львівської майстерні шоколаду у Сумах (пл. Покровська, 8). Шоколад ручної роботи, цукерки, гарячий шоколад. Графік Пн-Нд 09:00-20:00. Телефон +38 099 161 8963.",
    "websiteUrl": "https://www.instagram.com/lviv.chocolate.sumy",
    "instagramHandle": "@lviv.chocolate.sumy",
    "instagramUrl": "https://www.instagram.com/lviv.chocolate.sumy",
    "phone": "+380 99 161 8963",
    "address": "м. Суми, Сумська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "шоколад ручної роботи",
      "цукерки",
      "гарячий шоколад",
      "Суми"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "lviv-chocolate-cherkasy",
    "name": "Львівська Майстерня Шоколаду (Черкаси)",
    "slug": "lviv-chocolate-cherkasy",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, авторські плитки, цукерки та шоколадні квіти",
    "city": "Черкаси, Черкаська область",
    "regionCity": "Черкаси / Захід та Центри",
    "foundedYear": 2020,
    "specialty": "Шоколад, цукерки, гарячий шоколад, майстер-класи, Черкаси",
    "categories": [
      "korpusni-ta-rozmalovani-tsukerky",
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "шоколад",
      "цукерки",
      "гарячий шоколад",
      "майстер-класи"
    ],
    "description": "Філія Львівської майстерні шоколаду у Черкасах. Кава та гарячий шоколад, цукерки, шоколад, тортики. Майстер-класи. Графік Пн-Сб 9:00-20:00, Нд 10:00-20:00.",
    "websiteUrl": "https://www.instagram.com/lvivchocolate_cherkasy",
    "instagramHandle": "@lvivchocolate_cherkasy",
    "instagramUrl": "https://www.instagram.com/lvivchocolate_cherkasy",
    "phone": "+380 67 473 6982",
    "address": "м. Черкаси, Черкаська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "шоколад",
      "цукерки",
      "гарячий шоколад",
      "майстер-класи"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1614088685112-0a760b71a3c8?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "natasha-shtofa-odesa",
    "name": "Наташа Штофа (Одеса)",
    "slug": "natasha-shtofa-odesa",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Одеса, Одеська область",
    "regionCity": "Одеса / Південь",
    "foundedYear": 2020,
    "specialty": "Весільні торти, макаруни, авторський дизайн, Одесa",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "весільні торти",
      "макаруни",
      "авторський дизайн",
      "Одесa"
    ],
    "description": "Весільні торти та макаруни в Одесі від Наташі Штофи. Особливі торти на замовлення до будь-якої події. Авторський дизайн, телефон +3806795196 66.",
    "websiteUrl": "https://www.instagram.com/natasha_shtofa",
    "instagramHandle": "@natasha_shtofa",
    "instagramUrl": "https://www.instagram.com/natasha_shtofa",
    "phone": "+380 67 951 9666",
    "address": "м. Одеса, Одеська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "весільні торти",
      "макаруни",
      "авторський дизайн",
      "Одесa"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "alexandrova-odesa",
    "name": "Юлія Александрова (Одеса)",
    "slug": "alexandrova-odesa",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Одеса, Одеська область",
    "regionCity": "Одеса / Південь",
    "foundedYear": 2020,
    "specialty": "Авторські торти, індивідуальний дизайн, Одесa, з 2014",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 95,
    "cacaoOrigin": [
      "авторські торти",
      "індивідуальний дизайн",
      "Одесa",
      "з 2014"
    ],
    "description": "Авторські торти з індивідуальним дизайном в Одесі (селище Котовського). Створюю торти з 2014 року, ФОП. Замовлення через Direct.",
    "websiteUrl": "https://www.instagram.com/alexandrova.juliya",
    "instagramHandle": "@alexandrova.juliya",
    "instagramUrl": "https://www.instagram.com/alexandrova.juliya",
    "phone": "+380 67 681 7229",
    "address": "м. Одеса, Одеська область",
    "shippingNote": "Доставка по місту та Новою Поштою по Україні",
    "badges": [
      "авторські торти",
      "індивідуальний дизайн",
      "Одесa",
      "з 2014"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "shokoladno-kharkiv",
    "name": "ТМ «Шоколадно»",
    "slug": "tm-shokoladno-kharkiv",
    "segment": "flowers-berries-nuts",
    "segmentTitle": "4. Шоколадні квіти, букети, малина, полуниця та горіхи в шоколаді",
    "city": "Харків",
    "regionCity": "Харків",
    "foundedYear": 2016,
    "specialty": "Виробництво цукерок із сухофруктів та горіхів у шоколаді, подарункові набори",
    "categories": [
      "horikhy-ta-sukhofrukty-v-shokoladi",
      "korpusni-ta-rozmalovani-tsukerky"
    ],
    "mainCategory": "horikhy-ta-sukhofrukty-v-shokoladi",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.91,
    "reviewsCount": 160,
    "cacaoOrigin": [
      "Європа",
      "Україна"
    ],
    "description": "Харківський виробник ТМ «Шоколадно» спеціалізується на шоколадній продукції та цукерках із натуральних сухофруктів і цільних горіхів у шоколаді. Формати зручні як для домашнього чаювання, так і для великих подарункових коробок. Свіжі ціни та оптові умови можна уточнити напряму через контакти в профілі.",
    "websiteUrl": "https://shokoladno.com.ua",
    "phone": "+38 (097) 20-80-500, +38 (050) 98-108-98",
    "email": "tm.shokoladno@gmail.com",
    "address": "м. Харків, вул. Каштанова, 29",
    "shippingNote": "Роздріб та опт по всій Україні",
    "badges": [
      "Сухофрукти в шоколаді",
      "Харківський виробник",
      "Опт і роздріб"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "lms-zaporizhzhia",
    "name": "«Львівська майстерня шоколаду» (Запоріжжя)",
    "slug": "lviv-chocolate-zaporizhzhia",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, трюфелі та цукерки ручної роботи",
    "city": "Запоріжжя",
    "regionCity": "Запоріжжя",
    "foundedYear": 2015,
    "specialty": "Крафтові плитки шоколаду, понад 40 видів авторських цукерок ручної роботи, шоколадні набори",
    "categories": [
      "plytky-shokoladu",
      "korpusni-ta-rozmalovani-tsukerky",
      "shokoladni-kvity-ta-bukety"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 310,
    "cacaoOrigin": [
      "Бельгія",
      "Україна"
    ],
    "description": "Фірмова кав'ярня-крамниця шоколаду ручної роботи в центрі Запоріжжя на проспекті Соборному. Великий вибір корпусних цукерок, драже та подарункових наборів.",
    "websiteUrl": "https://chocolate.lviv.ua",
    "phone": "+38 (063) 948-70-70",
    "address": "м. Запоріжжя, просп. Соборний, 171",
    "shippingNote": "Самовивіз у центрі Запоріжжя та доставка Новою Поштою",
    "badges": [
      "Цукерки ручної роботи",
      "Пр. Соборний, 171",
      "Перевірена якість"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "superpechenushka-zp",
    "name": "Кондитерська-пекарня «Суперпеченюшка»",
    "slug": "superpechenushka-zaporizhzhia",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти, десерти та кенді-бари",
    "city": "Запоріжжя",
    "regionCity": "Запоріжжя",
    "foundedYear": 2014,
    "specialty": "Святкові авторські торти на замовлення, бенто-торти, мусові десерти, чізкейки",
    "categories": [
      "avtorski-torty-ta-deserty",
      "korpusni-ta-rozmalovani-tsukerky"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.88,
    "reviewsCount": 240,
    "cacaoOrigin": [
      "Бельгія",
      "Франція"
    ],
    "description": "Популярна запорізька кондитерська з фірмовими магазинами на пр. Соборному та вул. Європейській. Виготовлення святкових тортів на замовлення з натуральних інгредієнтів.",
    "websiteUrl": "https://www.instagram.com/spechenushka_centerzp/",
    "instagramHandle": "spechenushka_centerzp",
    "instagramUrl": "https://www.instagram.com/spechenushka_centerzp/",
    "phone": "+38 (068) 884-17-17",
    "email": "superpechenie@gmail.com",
    "address": "м. Запоріжжя, просп. Соборний, 153 / вул. Європейська, 16",
    "shippingNote": "Самовивіз у магазинах Запоріжжя та кур'єрська доставка",
    "badges": [
      "Торти на замовлення",
      "Власне виробництво",
      "Свіжі інгредієнти"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "charivna-zefirnya-zp",
    "name": "Майстерня «Чарівна Зефірня»",
    "slug": "charivna-zefirnya-zaporizhzhia",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Запоріжжя",
    "regionCity": "Запоріжжя",
    "foundedYear": 2021,
    "specialty": "Зефірна флористика, їстівні квіти та букети з натурального зефіру, подарункові бокси",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 115,
    "cacaoOrigin": [
      "Україна"
    ],
    "description": "Запорізька крафтова студія зефірної флористики. Ефектні їстівні букети троянд, півоній та гортензій із натурального фруктово-ягідного зефіру.",
    "websiteUrl": "https://www.instagram.com/charivna_zefirnya/",
    "instagramHandle": "charivna_zefirnya",
    "instagramUrl": "https://www.instagram.com/charivna_zefirnya/",
    "phone": "+38 (063) 968-80-64",
    "address": "м. Запоріжжя (самовивіз за домовленістю)",
    "shippingNote": "Самовивіз у Запоріжжі та доставка Новою Поштою по Україні",
    "badges": [
      "Зефірні квіти",
      "100% натуральні ягоди",
      "Авторський дизайн"
    ],
    "imageUrl": "/images/catalog/zefir-bouquet-peonies.jpg"
  },
  {
    "id": "lms-chernivtsi",
    "name": "«Львівська майстерня шоколаду» (Чернівці)",
    "slug": "lviv-chocolate-chernivtsi",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, трюфелі та цукерки ручної роботи",
    "city": "Чернівці",
    "regionCity": "Чернівці",
    "foundedYear": 2013,
    "specialty": "Крафтові плитки шоколаду, понад 40 видів шоколадних цукерок ручної роботи, майстер-класи",
    "categories": [
      "plytky-shokoladu",
      "korpusni-ta-rozmalovani-tsukerky",
      "shokoladni-kvity-ta-bukety"
    ],
    "mainCategory": "korpusni-ta-rozmalovani-tsukerky",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.94,
    "reviewsCount": 280,
    "cacaoOrigin": [
      "Бельгія",
      "Україна"
    ],
    "description": "Популярна шоколадна кав'ярня-крамниця на головній пішохідній вулиці Чернівців. Авторські цукерки ручної роботи, гарячий шоколад, подарункові набори та майстер-класи.",
    "websiteUrl": "https://chocolate.lviv.ua",
    "phone": "+38 (050) 329-27-14",
    "address": "м. Чернівці, вул. Ольги Кобилянської, 25",
    "shippingNote": "Самовивіз у центрі Чернівців та доставка по Україні",
    "badges": [
      "Вул. О. Кобилянської, 25",
      "Цукерки ручної роботи",
      "Культове місце"
    ],
    "imageUrl": "/images/catalog/cheese-truffles.jpg"
  },
  {
    "id": "kavusia-chernivtsi",
    "name": "Кондитерська-пекарня «Кавуся»",
    "slug": "kavusia-chernivtsi",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти, десерти та кенді-бари",
    "city": "Чернівці",
    "regionCity": "Чернівці",
    "foundedYear": 2019,
    "specialty": "Авторські торти на замовлення, бенто-торти, десерти власного виробництва, кенді-бари",
    "categories": [
      "avtorski-torty-ta-deserty",
      "korpusni-ta-rozmalovani-tsukerky"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.91,
    "reviewsCount": 165,
    "cacaoOrigin": [
      "Бельгія",
      "Франція"
    ],
    "description": "Чернівецька кондитерська-пекарня свіжої випічки та авторських десертів. Виготовлення святкових тортів на замовлення, еклерів та макаронів виключно з натуральних інгредієнтів.",
    "websiteUrl": "https://www.instagram.com/kavusia_kavusia/",
    "instagramHandle": "kavusia_kavusia",
    "instagramUrl": "https://www.instagram.com/kavusia_kavusia/",
    "phone": "+38 (066) 151-95-01",
    "address": "м. Чернівці, вул. Ентузіастів, 5/7",
    "shippingNote": "Самовивіз у Чернівцях та кур'єрська доставка",
    "badges": [
      "Торти на замовлення",
      "Власна випічка",
      "Натуральні вершки"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "zefirna-smakota-cv",
    "name": "Майстерня «Zefirna Smakota CV»",
    "slug": "zefirna-smakota-chernivtsi",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Чернівці",
    "regionCity": "Чернівці",
    "foundedYear": 2021,
    "specialty": "Крафтовий ягідний зефір, зефірні квіти, солодкі букети та подарункові бокси на замовлення",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.93,
    "reviewsCount": 98,
    "cacaoOrigin": [
      "Україна"
    ],
    "description": "Чернівецька майстерня натурального зефіру та зефірної флористики: букети квітів із ягідного пюре та агар-агару.",
    "websiteUrl": "https://www.instagram.com/zefirna_smakota_cv/",
    "instagramHandle": "zefirna_smakota_cv",
    "instagramUrl": "https://www.instagram.com/zefirna_smakota_cv/",
    "phone": "+38 (095) 831-29-67",
    "address": "м. Чернівці (самовивіз за домовленістю)",
    "shippingNote": "Самовивіз у Чернівцях та відправка Новою Поштою",
    "badges": [
      "Зефірна флористика",
      "Буковина крафт",
      "Натуральний агар-агар"
    ],
    "imageUrl": "/images/catalog/zefir-bouquet-peonies.jpg"
  },
  {
    "id": "delikacia-frankivsk",
    "name": "Кондитерська майстерня «Delikacia»",
    "slug": "delikacia-ivano-frankivsk",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти, десерти та кенді-бари",
    "city": "Івано-Франківськ",
    "regionCity": "Івано-Франківськ",
    "foundedYear": 2017,
    "specialty": "Авторські кондитерські десерти, святкові торти, ніжні тістечка та макаронс",
    "categories": [
      "avtorski-torty-ta-deserty",
      "korpusni-ta-rozmalovani-tsukerky"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.98,
    "reviewsCount": 310,
    "cacaoOrigin": [
      "Франція",
      "Бельгія"
    ],
    "description": "Знакова івано-франківська кондитерська майстерня мережі 23.ресторани на стометрівці. Найніжніші торти, свіжа випічка та авторські десерти європейського рівня.",
    "websiteUrl": "https://23restorany.ua/delikacia",
    "phone": "+38 (068) 117-60-70",
    "instagramHandle": "delikacia",
    "instagramUrl": "https://www.instagram.com/delikacia/",
    "address": "м. Івано-Франківськ, вул. Незалежності, 20",
    "shippingNote": "Самовивіз та швидка кур'єрська доставка по Франківську",
    "badges": [
      "Культове місце Франківська",
      "Авторські торти",
      "Тільки свіжі інгредієнти"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "lms-frankivsk",
    "name": "«Львівська майстерня шоколаду» (Івано-Франківськ)",
    "slug": "lms-ivano-frankivsk",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, трюфелі та цукерки ручної роботи",
    "city": "Івано-Франківськ",
    "regionCity": "Івано-Франківськ",
    "foundedYear": 2012,
    "specialty": "Крафтові плитки шоколаду, понад 40 видів цукерок ручної роботи, шоколадні фігури",
    "categories": [
      "plytky-shokoladu",
      "korpusni-ta-rozmalovani-tsukerky",
      "shokoladni-kvity-ta-bukety"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.91,
    "reviewsCount": 245,
    "cacaoOrigin": [
      "Кот-д'Івуар",
      "Гана",
      "Бельгія"
    ],
    "description": "Локальна майстерня-крамниця «Львівська майстерня шоколаду» в Івано-Франківську: цукерки ручної роботи, праліне, трюфелі, драже, фігурки та авторські шоколадні плитки. Можна обрати готовий подарунковий набір на місці або замовити онлайн із доставкою по місту й Україні. Ціни й наявність уточнюйте в закладі.",
    "websiteUrl": "https://chocolate.lviv.ua",
    "phone": "+38 (098) 608-57-09, (0342) 72-44-40",
    "address": "м. Івано-Франківськ, вул. Л. Бачинського, 2",
    "shippingNote": "Доставка по Франківську та Україні",
    "badges": [
      "Шоколатьє з досвідом",
      "Цукерки ручної роботи",
      "Справжній шоколад"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "zefirka-studio-frankivsk",
    "name": "Кондитерська-студія «Зефірка» (Івано-Франківськ)",
    "slug": "zefirka-studio-ivano-frankivsk",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Івано-Франківськ",
    "regionCity": "Івано-Франківськ",
    "foundedYear": 2020,
    "specialty": "Натуральний зефір із ягідного пюре, зефірні квіти, святкові букети та солодощі без цукру",
    "categories": [
      "kraftovyi-zefir-ta-bukety",
      "bez-tsukru-ta-vegan"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 134,
    "cacaoOrigin": [
      "Україна"
    ],
    "description": "Франківська студія зефірних букетів та натурального ягідного зефіру на соках карпатських ягід без штучних консервантів.",
    "websiteUrl": "https://www.instagram.com/zefirka.if/",
    "instagramHandle": "zefirka.if",
    "instagramUrl": "https://www.instagram.com/zefirka.if/",
    "phone": "+38 (066) 791-35-12",
    "address": "м. Івано-Франківськ, вул. Пасічна, 15Б",
    "shippingNote": "Доставка по Івано-Франківську та відправка по Україні",
    "badges": [
      "Вул. Пасічна, 15Б",
      "Зефірні букети",
      "Без цукру та глютену"
    ],
    "imageUrl": "/images/catalog/pastel-zefir-box.jpg"
  },
  {
    "id": "tera-pastry-ternopil",
    "name": "ПрАТ «Кондитерська фабрика “ТерА”»",
    "slug": "tera-pastry-ternopil",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти, десерти та кенді-бари",
    "city": "Тернопіль",
    "regionCity": "Тернопіль",
    "foundedYear": 1996,
    "specialty": "Фірмові та авторські торти, тістечка, класичний натуральний зефір, шоколадні цукерки",
    "categories": [
      "avtorski-torty-ta-deserty",
      "kraftovyi-zefir-ta-bukety",
      "korpusni-ta-rozmalovani-tsukerky"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.89,
    "reviewsCount": 290,
    "cacaoOrigin": [
      "Бельгія",
      "Україна"
    ],
    "description": "Відома тернопільська кондитерська фабрика та фірмовий магазин-кав'ярня на вул. Пирогова. Традиційні перевірені рецепти, свіжі торти та класичні десерти найвищої якості.",
    "websiteUrl": "https://tera.ua",
    "phone": "+38 (097) 097-91-79, +38 (0352) 52-66-16",
    "email": "sales@tera.ua",
    "address": "м. Тернопіль, вул. Пирогова, 11",
    "shippingNote": "Самовивіз у Тернополі та фірмова доставка",
    "badges": [
      "Перевірено роками (з 1996)",
      "Свіжі десерти",
      "Вул. Пирогова, 11"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "lms-ternopil",
    "name": "«Львівська майстерня шоколаду» (Тернопіль)",
    "slug": "lms-ternopil",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, трюфелі та цукерки ручної роботи",
    "city": "Тернопіль",
    "regionCity": "Тернопіль",
    "foundedYear": 2014,
    "specialty": "Крафтові шоколадні плитки, авторські трюфелі та набори цукерок ручної роботи",
    "categories": [
      "plytky-shokoladu",
      "korpusni-ta-rozmalovani-tsukerky",
      "shokoladni-kvity-ta-bukety"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.93,
    "reviewsCount": 198,
    "cacaoOrigin": [
      "Бельгія",
      "Еквадор"
    ],
    "description": "Шоколадна майстерня у центрі Тернополя на вул. Кульчицької: шоколадні подарунки ручної роботи, гарячий шоколад і майстер-класи.",
    "websiteUrl": "https://chocolate.lviv.ua",
    "phone": "+38 (096) 720-43-75, +38 (067) 277-17-71",
    "address": "м. Тернопіль, вул. Олени Кульчицької, 2а",
    "shippingNote": "Самовивіз у Тернополі та доставка Новою Поштою",
    "badges": [
      "Шоколатьє Тернополя",
      "Вул. О. Кульчицької, 2а",
      "Подарункові набори"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "tuta-bakery-ternopil",
    "name": "Майстерня «Tuta Bakery • Зефірні квіти»",
    "slug": "tuta-bakery-ternopil",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Тернопіль",
    "regionCity": "Тернопіль",
    "foundedYear": 2021,
    "specialty": "Зефірна флористика, святкові букети з ягідного зефіру ручної роботи, подарункові бокси",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 110,
    "cacaoOrigin": [
      "Україна"
    ],
    "description": "Тернопільська майстерня зефірної флористики: квіткові композиції та букети із ягідного зефіру зі зниженою кількістю цукру.",
    "websiteUrl": "https://www.instagram.com/tuta_bakery/",
    "instagramHandle": "tuta_bakery",
    "instagramUrl": "https://www.instagram.com/tuta_bakery/",
    "phone": "+38 (068) 246-71-64",
    "address": "м. Тернопіль (район Новий Світ / самовивіз)",
    "shippingNote": "Доставка по Тернополю та експрес-доставка по Україні",
    "badges": [
      "Зефірні букети Тернопіль",
      "100% натурально",
      "Ручна робота"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1571506165871-ee72a35bc9d4?auto=format&fit=crop&w=1000&q=85"
  },
  {
    "id": "befleur-kharkiv",
    "name": "BeFleur — Бутік зефірних квітів (Харків)",
    "slug": "befleur-kharkiv",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Харків",
    "regionCity": "Харків",
    "foundedYear": 2021,
    "specialty": "Зефірні букети у капелюшних коробках, кошики з зефірних півоній та троянд ручної роботи",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.97,
    "reviewsCount": 148,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Харківський бутік зефірної флористики на Театральному провулку: реалістичні їстівні букети з яблучно-ягідного зефіру без барвників-токсинів та консервантів.",
    "websiteUrl": "https://befleur.com.ua/",
    "instagramHandle": "befleur_boutique",
    "instagramUrl": "https://www.instagram.com/befleur_boutique/",
    "phone": "Замовлення через сайт та Instagram",
    "address": "м. Харків, Театральний провулок",
    "shippingNote": "Самовивіз у центрі Харкова, доставка по місту та відправка по Україні",
    "badges": [
      "Бутік у центрі Харкова",
      "Натуральний агар-агар",
      "Капелюшні коробки"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1571506165871-ee72a35bc9d4?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 550,
    "priceMax": 2400,
    "priceUnit": "букет"
  },
  {
    "id": "lavrik-zefir-kharkiv",
    "name": "Lavrik.Zefir — Майстерня зефірної флористики (Харків)",
    "slug": "lavrik-zefir-kharkiv",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Харків",
    "regionCity": "Харків",
    "foundedYear": 2020,
    "specialty": "Святкові зефірні букети, тюльпани й хризантеми із зефіру, подарункові бокси на замовлення",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 164,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Майстерня зефірної флористики у Харкові та Покотилівці: пишні букети й тематичні набори з домашнього ягідного зефіру зі зниженим вмістом цукру.",
    "websiteUrl": "https://lavrik-zefir.com/",
    "instagramHandle": "lavrik.zefir",
    "instagramUrl": "https://www.instagram.com/lavrik.zefir/",
    "phone": "+380 66 916 56 18",
    "address": "м. Харків / смт Покотилівка",
    "shippingNote": "Самовивіз, доставка таксі по Харкову та відправка Новою Поштою",
    "badges": [
      "Майстерня в Харкові",
      "Знижений вміст цукру",
      "Швидке замовлення"
    ],
    "imageUrl": "/images/catalog/zefir-box-berries.jpg",
    "priceMin": 500,
    "priceMax": 2200,
    "priceUnit": "букет"
  },
  {
    "id": "onelovezefir-kharkiv",
    "name": "OneLoveZefir — Зефірні букети (Харків)",
    "slug": "onelovezefir-kharkiv",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Харків",
    "regionCity": "Харків",
    "foundedYear": 2021,
    "specialty": "Авторські зефірні букети та подарункові набори квітів ручної роботи Ірини Дмитришиної",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 96,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Харківська студія зефірних композицій з натурального яблучного й смородинового пюре: ніжні букети та коробки для привітань і подяки.",
    "websiteUrl": "https://www.instagram.com/onelovezefir.kh/",
    "instagramHandle": "onelovezefir.kh",
    "instagramUrl": "https://www.instagram.com/onelovezefir.kh/",
    "phone": "Замовлення через Instagram Direct",
    "address": "м. Харків (самовивіз за домовленістю)",
    "shippingNote": "Самовивіз у Харкові, доставка по місту та пересилка Новою Поштою",
    "badges": [
      "Харків зефірні букети",
      "Свіже ягідне пюре",
      "Ручна відсадка"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1516054575922-f0b8eeadec1a?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 480,
    "priceMax": 1950,
    "priceUnit": "букет"
  },
  {
    "id": "the-zefiro-kharkiv",
    "name": "The Zefiro — Студія зефірних букетів (Харків)",
    "slug": "the-zefiro-kharkiv",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Харків",
    "regionCity": "Харків",
    "foundedYear": 2021,
    "specialty": "Естетичні монобукети та мікси зефірних квітів у дизайнерському пакуванні",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.94,
    "reviewsCount": 88,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Студія їстівної флористики у Харкові: повітряний ягідний зефір у формі півоній, троянд і гортензій із делікатним пакуванням у слюду.",
    "websiteUrl": "https://www.instagram.com/the_zefiro/",
    "instagramHandle": "the_zefiro",
    "instagramUrl": "https://www.instagram.com/the_zefiro/",
    "phone": "Замовлення через Instagram Direct",
    "address": "м. Харків (самовивіз за домовленістю)",
    "shippingNote": "Самовивіз і доставка по Харкову, подарункове пакування у прозору слюду",
    "badges": [
      "Сучасна флористика",
      "Ніжна текстура",
      "Подарункова слюда"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 500,
    "priceMax": 2100,
    "priceUnit": "букет"
  },
  {
    "id": "tort-np-kharkiv",
    "name": "Tort.NP — Торти та зефірні букети (Харків)",
    "slug": "tort-np-kharkiv",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Харків",
    "regionCity": "Харків",
    "foundedYear": 2020,
    "specialty": "Зефірні букети, святкові торти та порційні десерти на замовлення у Харкові",
    "categories": [
      "kraftovyi-zefir-ta-bukety",
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 112,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Харківська кондитерська майстерня з об’ємними букетами із зефірних квітів, авторськими тортами та десертними подарунками під подію.",
    "websiteUrl": "https://www.instagram.com/tort.np/",
    "instagramHandle": "tort.np",
    "instagramUrl": "https://www.instagram.com/tort.np/",
    "phone": "Замовлення через Instagram Direct",
    "address": "м. Харків (самовивіз за домовленістю)",
    "shippingNote": "Самовивіз у Харкові та кур’єрська доставка по місту",
    "badges": [
      "Букети та торти",
      "Харків на замовлення",
      "Ягідні начинки"
    ],
    "imageUrl": "/images/catalog/zefir-bouquet-roses.jpg",
    "priceMin": 520,
    "priceMax": 2300,
    "priceUnit": "букет"
  },
  {
    "id": "zefirka-kharkiv",
    "name": "Zefirka Kharkiv — Крафтовий зефір (Харків)",
    "slug": "zefirka-kharkiv",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Харків",
    "regionCity": "Харків",
    "foundedYear": 2021,
    "specialty": "Зефірні букети, коробочки з зефірними квітами та класичний ягідний зефір на агарі",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.93,
    "reviewsCount": 79,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Харківський онлайн-каталог домашнього зефіру та їстівних букетів із натурального фруктового пюре — зручно обирати розмір і палітру на сайті.",
    "websiteUrl": "https://zefirka.kharkiv.ua/",
    "phone": "Замовлення через сайт",
    "address": "м. Харків (доставка та самовивіз)",
    "shippingNote": "Доставка по Харкову та відправка Новою Поштою по Україні",
    "badges": [
      "Онлайн-каталог",
      "Свіжа випічка та зефір",
      "Подарункові коробки"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 460,
    "priceMax": 1850,
    "priceUnit": "букет"
  },
  {
    "id": "lizefir-odesa",
    "name": "LiZefir — Студія зефірної флористики (Одеса)",
    "slug": "lizefir-odesa",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Одеса",
    "regionCity": "Одеса / Південь",
    "foundedYear": 2020,
    "specialty": "Зефірні букети на замовлення, капелюшні коробки та квіткові композиції з яблучного пюре",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 132,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Одеська студія зефірної флористики з відкритим каталогом цін і діаметрів букетів: півонії, троянди, тюльпани та подарункові набори до будь-якого свята.",
    "websiteUrl": "https://lizefir.pp.ua/",
    "phone": "+380 (95) 557-82-90",
    "address": "м. Одеса, вул. Владислава Бувалкіна, 44/6",
    "shippingNote": "Самовивіз в Одесі, доставка по районах міста та Нова Пошта по Україні",
    "badges": [
      "Одеса самовивіз",
      "Каталог із цінами",
      "Ягідне пюре"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 550,
    "priceMax": 2500,
    "priceUnit": "букет"
  },
  {
    "id": "mari-flora-odesa",
    "name": "Mari Flora — Майстерня зефірних букетів (Одеса)",
    "slug": "mari-flora-odesa",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Одеса",
    "regionCity": "Одеса / Південь",
    "foundedYear": 2021,
    "specialty": "Ароматні зефірні букети у пастельних тонах, кошики квітів та міні-бокси вчителям і колегам",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.97,
    "reviewsCount": 119,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Одеська майстерня Mari Flora створює витончені букети із зефірних квітів із натуральним полуничним, яблучним та цитрусовим смаком.",
    "websiteUrl": "https://mariflora.com.ua/",
    "instagramHandle": "_mari.flora_od",
    "instagramUrl": "https://www.instagram.com/_mari.flora_od/",
    "phone": "+380 (99) 657-82-56",
    "email": "mariifllora@gmail.com",
    "address": "м. Одеса (самовивіз та кур’єрська доставка)",
    "shippingNote": "Доставка по Одесі та відправка Новою Поштою по Україні",
    "badges": [
      "Одеса зефірні квіти",
      "Свіжі партії щодня",
      "Власний сайт"
    ],
    "imageUrl": "/images/catalog/zefir-bouquet-tulips.jpg",
    "priceMin": 500,
    "priceMax": 2300,
    "priceUnit": "букет"
  },
  {
    "id": "art-prezent-lviv",
    "name": "АртСтудія Prezent — Зефірні букети (Львів)",
    "slug": "art-prezent-lviv",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Львів",
    "regionCity": "Львів",
    "foundedYear": 2019,
    "specialty": "Подарункові зефірні букети, корпоративні компліменти та їстівна флористика у Львові",
    "categories": [
      "kraftovyi-zefir-ta-bukety",
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 178,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Львівська студія подарункової флористики на вул. Джерельній: готові та індивідуальні зефірні букети й композиції в коробках для родинних і корпоративних подій.",
    "websiteUrl": "https://art-prezent.com.ua/",
    "phone": "+380 (96) 882-59-14",
    "address": "м. Львів, вул. Джерельна, 38, оф. 103",
    "shippingNote": "Самовивіз у Львові (вул. Джерельна, 38), доставка по місту та Нова Пошта",
    "badges": [
      "Студія у Львові",
      "Самовивіз у центрі",
      "Корпоративні тиражі"
    ],
    "imageUrl": "/images/catalog/zefir-bouquet-tulips.jpg",
    "priceMin": 580,
    "priceMax": 2800,
    "priceUnit": "букет"
  },
  {
    "id": "zefir-flowers-mariana-lviv",
    "name": "Zefir Flowers by Mariana (Львів)",
    "slug": "zefir-flowers-mariana-lviv",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Львів",
    "regionCity": "Львів",
    "foundedYear": 2021,
    "specialty": "Ніжні букети із зефірних півоній та садових троянд, святкові набори ручної роботи",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 94,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Авторська майстерня Мар’яни у Львові: реалістичні зефірні квіти з мінімальним вмістом цукру на базі домашнього яблучного та ягідного пюре.",
    "websiteUrl": "https://www.instagram.com/zefir.flowers_by_mariana/",
    "instagramHandle": "zefir.flowers_by_mariana",
    "instagramUrl": "https://www.instagram.com/zefir.flowers_by_mariana/",
    "phone": "Замовлення через Instagram Direct",
    "address": "м. Львів (самовивіз та доставка по місту)",
    "shippingNote": "Самовивіз у Львові, доставка таксі по місту та відправка по Україні",
    "badges": [
      "Львів ручна робота",
      "Півонії та троянди",
      "Без зайвого цукру"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 520,
    "priceMax": 2200,
    "priceUnit": "букет"
  },
  {
    "id": "natalie-zefir-dnipro",
    "name": "Natalie Zefir — Зефірні букети (Дніпро)",
    "slug": "natalie-zefir-dnipro",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Дніпро",
    "regionCity": "Дніпро",
    "foundedYear": 2021,
    "specialty": "Зефірні букети у коробках та крафті, набори зефірних квітів із фруктовим пюре",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 86,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Майстерня зефірної флористики на лівому березі Дніпра (просп. Слобожанський): свіжі букети під замовлення на день народження, весілля чи подяку.",
    "websiteUrl": "https://www.instagram.com/natalie_zefir/",
    "instagramHandle": "natalie_zefir",
    "instagramUrl": "https://www.instagram.com/natalie_zefir/",
    "phone": "Замовлення через Instagram Direct",
    "address": "м. Дніпро, просп. Слобожанський",
    "shippingNote": "Самовивіз на просп. Слобожанському, доставка по Дніпру та Нова Пошта",
    "badges": [
      "Дніпро лівий берег",
      "Агар-агар",
      "Святкові композиції"
    ],
    "imageUrl": "/images/catalog/zefir-box-berries.jpg",
    "priceMin": 500,
    "priceMax": 2100,
    "priceUnit": "букет"
  },
  {
    "id": "astelia-flowers-dnipro",
    "name": "Astelia Flowers — Зефірна флористика (Дніпро)",
    "slug": "astelia-flowers-dnipro",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Дніпро",
    "regionCity": "Дніпро",
    "foundedYear": 2022,
    "specialty": "Сучасні зефірні букети та компактні подарункові коробочки для привітань у Дніпрі",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.93,
    "reviewsCount": 64,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Дніпровська студія Astelia Flowers виготовляє пишні й мініатюрні зефірні букети у пастельних відтінках із натуральним ягідним смаком.",
    "websiteUrl": "https://www.instagram.com/astelia_flowerss/",
    "instagramHandle": "astelia_flowerss",
    "instagramUrl": "https://www.instagram.com/astelia_flowerss/",
    "phone": "Замовлення через Instagram Direct",
    "address": "м. Дніпро (самовивіз за домовленістю)",
    "shippingNote": "Доставка по Дніпру та відправка Новою Поштою у подарунковому пакуванні",
    "badges": [
      "Зефірні букети Дніпро",
      "Пастельні палітри",
      "Подарункові бокси"
    ],
    "imageUrl": "/images/catalog/zefir-bouquet-roses.jpg",
    "priceMin": 480,
    "priceMax": 1900,
    "priceUnit": "букет"
  },
  {
    "id": "lale-zefir-poltava",
    "name": "Майстерня зефірних букетів «Lale» (Полтава)",
    "slug": "lale-zefir-poltava",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Полтава",
    "regionCity": "Полтава",
    "foundedYear": 2021,
    "specialty": "Кошики й букети із зефірних тюльпанів, бузку та півоній на замовлення",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.97,
    "reviewsCount": 141,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Полтавська майстерня Lale створює великі кошики та витончені букети із домашнього зефіру з виразними ботанічними пелюстками й свіжим ягідним ароматом.",
    "websiteUrl": "https://www.instagram.com/lale_zefir/",
    "instagramHandle": "lale_zefir",
    "instagramUrl": "https://www.instagram.com/lale_zefir/",
    "phone": "+38 (066) 808-29-12",
    "address": "м. Полтава / с. Розсошенці, вул. Перспективна, 2а",
    "shippingNote": "Самовивіз у Полтаві / Розсошенцях, доставка по місту та Нова Пошта",
    "badges": [
      "Полтава та Розсошенці",
      "Великі кошики",
      "Свіжа відсадка"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 500,
    "priceMax": 2400,
    "priceUnit": "букет"
  },
  {
    "id": "maryna-saltus-zefir-poltava",
    "name": "Maryna Saltus Zefir (Полтава)",
    "slug": "maryna-saltus-zefir-poltava",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Полтава",
    "regionCity": "Полтава",
    "foundedYear": 2021,
    "specialty": "Зефірні букети в капелюшних коробках і набори ягідного зефіру ручної роботи",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 74,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Полтавська майстриня Марина Салтус: авторські зефірні композиції з натуральних ягід без штучних загусників, ідеально до родинних свят і випускних.",
    "websiteUrl": "https://www.instagram.com/maryna_saltus.zefir/",
    "instagramHandle": "maryna_saltus.zefir",
    "instagramUrl": "https://www.instagram.com/maryna_saltus.zefir/",
    "phone": "+38 (050) 014-31-97",
    "address": "м. Полтава (самовивіз за домовленістю)",
    "shippingNote": "Самовивіз і доставка по Полтаві, відправка боксів Новою Поштою",
    "badges": [
      "Полтава ручна робота",
      "Капелюшні коробки",
      "Без замінників"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 480,
    "priceMax": 2000,
    "priceUnit": "букет"
  },
  {
    "id": "natalia-kozhevnyk-poltava",
    "name": "Natalia Kozhevnyk — Зефірні букети (Полтава)",
    "slug": "natalia-kozhevnyk-poltava",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Полтава",
    "regionCity": "Полтава",
    "foundedYear": 2020,
    "specialty": "Подарункові букети із зефірних троянд і хризантем, набори до свят у Полтаві",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.94,
    "reviewsCount": 82,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Майстерня Наталії Кожевник у Полтаві: легкі та помірно солодкі букети із яблучно-ягідного зефіру в крафті й коробках із прозорою слюдою.",
    "websiteUrl": "https://www.instagram.com/natalia_kozhevnyk/",
    "instagramHandle": "natalia_kozhevnyk",
    "instagramUrl": "https://www.instagram.com/natalia_kozhevnyk/",
    "phone": "+38 (095) 350-80-46",
    "address": "м. Полтава (самовивіз та доставка по місту)",
    "shippingNote": "Самовивіз у Полтаві, адресна доставка та відправка по Україні",
    "badges": [
      "Полтава букети",
      "Помірна солодкість",
      "Подарункова слюда"
    ],
    "imageUrl": "/images/catalog/zefir-bouquet-tulips.jpg",
    "priceMin": 450,
    "priceMax": 1950,
    "priceUnit": "букет"
  },
  {
    "id": "zefirni-kvity-tetyana-vinnytsia",
    "name": "Zefirni Kvity Tetyana (Вінниця)",
    "slug": "zefirni-kvity-tetyana-vinnytsia",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Вінниця",
    "regionCity": "Вінниця",
    "foundedYear": 2021,
    "specialty": "Зефірні букети у капелюшних коробках та квіткові компліменти на замовлення у Вінниці",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 71,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Вінницька майстерня авторської зефірної флористики: повітряні букети з троянд і півоній із натурального яблучного й ягідного пюре.",
    "websiteUrl": "https://www.instagram.com/zefirnikviti_tetyana/",
    "instagramHandle": "zefirnikviti_tetyana",
    "instagramUrl": "https://www.instagram.com/zefirnikviti_tetyana/",
    "phone": "Замовлення через Instagram Direct",
    "address": "м. Вінниця (самовивіз та доставка)",
    "shippingNote": "Самовивіз у Вінниці, доставка по місту та відправка Новою Поштою",
    "badges": [
      "Зефірні квіти Вінниця",
      "Натуральне пюре",
      "Святкові коробки"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1571506165871-ee72a35bc9d4?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 470,
    "priceMax": 1900,
    "priceUnit": "букет"
  },
  {
    "id": "zefirlove-if",
    "name": "Zefi.rlove — Зефірні букети (Івано-Франківськ)",
    "slug": "zefirlove-if",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Івано-Франківськ",
    "regionCity": "Івано-Франківськ",
    "foundedYear": 2021,
    "specialty": "Ніжні зефірні букети та подарункові набори квітів ручної роботи на Прикарпатті",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 91,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Франківська майстерня Zefi.rlove готує букети й бокси з реалістичними зефірними півоніями та ранункулюсами із карпатських ягід і яблук.",
    "websiteUrl": "https://www.instagram.com/zefi.rlove/",
    "instagramHandle": "zefi.rlove",
    "instagramUrl": "https://www.instagram.com/zefi.rlove/",
    "phone": "Замовлення через Instagram Direct",
    "address": "м. Івано-Франківськ (самовивіз за домовленістю)",
    "shippingNote": "Самовивіз в Івано-Франківську, доставка по місту та Нова Пошта",
    "badges": [
      "Івано-Франківськ",
      "Натуральний склад",
      "Весняні та святкові бокси"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1516054575922-f0b8eeadec1a?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 500,
    "priceMax": 2150,
    "priceUnit": "букет"
  },
  {
    "id": "sweet-bloom-if",
    "name": "Sweet Bloom IF — Зефірна флористика (Івано-Франківськ)",
    "slug": "sweet-bloom-if",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Івано-Франківськ",
    "regionCity": "Івано-Франківськ",
    "foundedYear": 2022,
    "specialty": "Подарункові букети із зефіру та квіткові коробочки для привітань в Івано-Франківську",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.93,
    "reviewsCount": 58,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Локальна студія зефірної флористики в Івано-Франківську: компактні та великі букети у пастельному пакуванні під індивідуальну палітру.",
    "websiteUrl": "https://www.instagram.com/sweet_bloom_if/",
    "instagramHandle": "sweet_bloom_if",
    "instagramUrl": "https://www.instagram.com/sweet_bloom_if/",
    "phone": "Замовлення через Instagram Direct",
    "address": "м. Івано-Франківськ (самовивіз та доставка)",
    "shippingNote": "Доставка по Івано-Франківську та відправка подарункових боксів по Україні",
    "badges": [
      "Франківськ флористика",
      "Індивідуальна палітра",
      "Свіжа відсадка"
    ],
    "imageUrl": "/images/catalog/zefir-box-berries.jpg",
    "priceMin": 480,
    "priceMax": 1900,
    "priceUnit": "букет"
  },
  {
    "id": "sweets-in-bloom-lutsk",
    "name": "Sweets in Bloom — Зефірні квіти (Луцьк)",
    "slug": "sweets-in-bloom-lutsk",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Луцьк",
    "regionCity": "Луцьк / Волинь",
    "foundedYear": 2021,
    "specialty": "Зефірні букети у коробках та крафті, подарункові набори квітів на агарі в Луцьку",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.97,
    "reviewsCount": 124,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Луцька майстерня Sweets in Bloom із власним сайтом-вітриною: букети й капелюшні коробки із зефірних квітів, які виготовляються під дату вручення.",
    "websiteUrl": "https://sweetsinbloom.store/",
    "instagramHandle": "sweets_in_bloom_",
    "instagramUrl": "https://www.instagram.com/sweets_in_bloom_/",
    "phone": "+380 (63) 645-45-01",
    "address": "м. Луцьк (самовивіз та доставка)",
    "shippingNote": "Самовивіз у Луцьку, доставка по місту та відправка Новою Поштою по Україні",
    "badges": [
      "Луцьк та Волинь",
      "Власний сайт-каталог",
      "Свіжий зефір на агарі"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1516054575922-f0b8eeadec1a?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 500,
    "priceMax": 2300,
    "priceUnit": "букет"
  },
  {
    "id": "zefirna-estetyka-lutsk",
    "name": "Zefirna Estetyka (Луцьк)",
    "slug": "zefirna-estetyka-lutsk",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Луцьк",
    "regionCity": "Луцьк / Волинь",
    "foundedYear": 2021,
    "specialty": "Авторські зефірні букети, тюльпани й півонії зі зниженою кількістю цукру",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.94,
    "reviewsCount": 67,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Студія їстівної флористики у Луцьку: акуратні монобукети та мікси зефірних квітів у коробках із натурального фруктово-ягідного пюре.",
    "websiteUrl": "https://www.instagram.com/zefirna.estetyka/",
    "instagramHandle": "zefirna.estetyka",
    "instagramUrl": "https://www.instagram.com/zefirna.estetyka/",
    "phone": "Замовлення через Instagram Direct",
    "address": "м. Луцьк (самовивіз за домовленістю)",
    "shippingNote": "Самовивіз у Луцьку, адресна доставка по місту та Нова Пошта",
    "badges": [
      "Луцьк ручна робота",
      "Знижений цукор",
      "Подарункові коробки"
    ],
    "imageUrl": "/images/catalog/pastel-zefir-box.jpg",
    "priceMin": 470,
    "priceMax": 1950,
    "priceUnit": "букет"
  },
  {
    "id": "tsezefir-lutsk",
    "name": "TseZefir — Букети із зефіру (Луцьк)",
    "slug": "tsezefir-lutsk",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Луцьк",
    "regionCity": "Луцьк / Волинь",
    "foundedYear": 2022,
    "specialty": "Святкові зефірні букети та компактні подарункові набори квітів у Луцьку",
    "categories": [
      "kraftovyi-zefir-ta-bukety"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 52,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Луцька майстерня TseZefir створює яскраві та пастельні букети із домашнього ягідного зефіру на натуральному агар-агарі.",
    "websiteUrl": "https://www.instagram.com/tsezefir/",
    "instagramHandle": "tsezefir",
    "instagramUrl": "https://www.instagram.com/tsezefir/",
    "phone": "Замовлення через Instagram Direct",
    "address": "м. Луцьк (самовивіз та доставка по місту)",
    "shippingNote": "Самовивіз у Луцьку, доставка таксі по місту та відправка по Україні",
    "badges": [
      "Букети у Луцьку",
      "Натуральний агар",
      "Без консервантів"
    ],
    "imageUrl": "/images/catalog/zefir-box-berries.jpg",
    "priceMin": 450,
    "priceMax": 1800,
    "priceUnit": "букет"
  },
  {
    "id": "tortello-kyiv",
    "name": "Tortello — Зефірні букети та торти (Київ)",
    "slug": "tortello-kyiv",
    "segment": "craft-zefir-pastila",
    "segmentTitle": "5. Крафтовий зефір, пастила та суфле",
    "city": "Київ",
    "regionCity": "Київ",
    "foundedYear": 2019,
    "specialty": "Зефірні букети, подарункові коробки із зефірних квітів та святкові торти на замовлення у Києві",
    "categories": [
      "kraftovyi-zefir-ta-bukety",
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "kraftovyi-zefir-ta-bukety",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 185,
    "cacaoOrigin": [
      "Україна (натуральне ягідне пюре та агар-агар)"
    ],
    "description": "Київська кондитерська студія Tortello спеціалізується на їстівних букетах із домашнього зефіру та авторських тортах із прозорим прайсом і доставкою по столиці.",
    "websiteUrl": "https://tortello.com.ua/",
    "phone": "Замовлення через сайт",
    "address": "м. Київ (доставка та самовивіз)",
    "shippingNote": "Адресна доставка по Києву та самовивіз за попереднім замовленням",
    "badges": [
      "Київ доставка",
      "Зефірні букети і торти",
      "Власний сайт"
    ],
    "imageUrl": "/images/catalog/zefir-bouquet-roses.jpg",
    "priceMin": 650,
    "priceMax": 2700,
    "priceUnit": "букет"
  },
  {
    "id": "tortonytusa-kharkiv",
    "name": "Кондитерська «Тортонутися» — Бенто-торти (Харків)",
    "slug": "tortonytusa-kharkiv",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Харків",
    "regionCity": "Харків",
    "foundedYear": 2020,
    "specialty": "Бенто-торти на замовлення день у день, бенто-бокси з капкейками та індивідуальні написи",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.97,
    "reviewsCount": 214,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Україна (натуральні вершки 33% та ягідне пюре)"
    ],
    "description": "Харківська студія бенто-тортів з двома точками видачі біля метро ХТЗ та Холодна Гора: приймають навіть термінові замовлення на сьогодні з написом або малюнком.",
    "websiteUrl": "https://tortonytusa.com.ua/",
    "instagramHandle": "tortonytusa",
    "instagramUrl": "https://www.instagram.com/tortonytusa/",
    "phone": "+38 (066) 004-62-41",
    "address": "м. Харків, пр. Архітектора Альошина, 5 / вул. Полтавський Шлях, 144А",
    "shippingNote": "Самовивіз у Харкові та швидка доставка таксі по місту",
    "badges": [
      "Бенто день у день",
      "Дві точки в Харкові",
      "Бенто-бокси з капкейками"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 520,
    "priceMax": 1650,
    "priceUnit": "бенто-торт / торт"
  },
  {
    "id": "vanilla-fairy-dnipro",
    "name": "Кондитерська «Ванільна Фея» — Бенто-торти (Дніпро)",
    "slug": "vanilla-fairy-dnipro",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Дніпро",
    "regionCity": "Дніпро",
    "foundedYear": 2019,
    "specialty": "Бенто-торти з індивідуальним дизайном, святкові торти та авторські начинки у Дніпрі",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 148,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Україна (натуральні вершки 33% та ягідне пюре)"
    ],
    "description": "Приватна кондитерська майстерня у Дніпрі з відкритим онлайн-каталогом начинок (снікерс, полуниця-ваніль, вишня-шоколад) та швидким оформленням бенто-тортів.",
    "websiteUrl": "https://konditer.dp.ua/",
    "instagramHandle": "vanilla_fairy",
    "instagramUrl": "https://www.instagram.com/vanilla_fairy/",
    "phone": "Замовлення через сайт та Instagram",
    "address": "м. Дніпро (самовивіз та доставка по місту)",
    "shippingNote": "Самовивіз у Дніпрі та адресна доставка в ланч-боксі",
    "badges": [
      "Дніпро на замовлення",
      "Свіжі ягідні начинки",
      "Сайт та Instagram"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 520,
    "priceMax": 2100,
    "priceUnit": "бенто-торт / торт"
  },
  {
    "id": "cafe-1920-dnipro",
    "name": "19|20 Cafe — Кондитерська та бенто-торти (Дніпро)",
    "slug": "cafe-1920-dnipro",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Дніпро",
    "regionCity": "Дніпро",
    "foundedYear": 2020,
    "specialty": "Бенто-торти на натуральних вершках, тістечка та святкові десерти у центрі Дніпра",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.94,
    "reviewsCount": 132,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Україна (натуральні вершки 33% та ягідне пюре)"
    ],
    "description": "Кафе-кондитерська на вул. Барикадній у центрі Дніпра: збирають бенто-тортики з обраним бісквітом і кремом для подарунків і камерних святкувань.",
    "websiteUrl": "https://1920.cafe/",
    "phone": "Замовлення через сайт",
    "address": "м. Дніпро, вул. Барикадна, 11А",
    "shippingNote": "Самовивіз у центрі Дніпра та доставка по місту",
    "badges": [
      "Центр Дніпра",
      "Вибір начинок онлайн",
      "Натуральний крем-чіз"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 550,
    "priceMax": 1900,
    "priceUnit": "бенто-торт / торт"
  },
  {
    "id": "vashtortgotov-odesa",
    "name": "«Ваш Торт Готов» — Бенто-торти та торти (Одеса)",
    "slug": "vashtortgotov-odesa",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Одеса",
    "regionCity": "Одеса",
    "foundedYear": 2020,
    "specialty": "Кастомні бенто-торти з написами й фотодруком, весільні та святкові торти в Одесі",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 186,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Україна (натуральні вершки 33% та ягідне пюре)"
    ],
    "description": "Одеська кондитерська студія з акцентом на бенто-торти: велика бібліотека дизайнів, свіжі ягідні конфі та швидкий самовивіз або доставка таксі по місту.",
    "websiteUrl": "https://vashtortgotov.com/",
    "instagramHandle": "vashtortgotov",
    "instagramUrl": "https://www.instagram.com/vashtortgotov/",
    "phone": "Замовлення через сайт та Instagram",
    "address": "м. Одеса, вул. Махачкалинська, 3 (самовивіз та доставка)",
    "shippingNote": "Самовивіз в Одесі та доставка авто по районах міста",
    "badges": [
      "Фірмові бенто Одеси",
      "Сотні варіантів декору",
      "Швидке замовлення"
    ],
    "imageUrl": "/images/catalog/bento-cake-berries.jpg",
    "priceMin": 540,
    "priceMax": 2400,
    "priceUnit": "бенто-торт / торт"
  },
  {
    "id": "cakedim-odesa",
    "name": "CakeDim — Бенто-торти та торти (Одеса)",
    "slug": "cakedim-odesa",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Одеса",
    "regionCity": "Одеса",
    "foundedYear": 2021,
    "specialty": "Термінові бенто-торти на Таїрова, дитячі та класичні бісквітні торти в Одесі",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 109,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Україна (натуральні вершки 33% та ягідне пюре)"
    ],
    "description": "Кондитерська в одеському районі Таїрова: виготовляють міні-торти з написами, дитячі торти та капкейки з можливістю термінового оформлення на день замовлення.",
    "websiteUrl": "https://cakesdim.od.ua/",
    "phone": "Замовлення через сайт",
    "address": "м. Одеса, район Таїрова (самовивіз та доставка)",
    "shippingNote": "Самовивіз на Таїрова та кур’єрська доставка по Одесі",
    "badges": [
      "Одеса Таїрова",
      "Терміново на сьогодні",
      "Святкові торти"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 500,
    "priceMax": 2200,
    "priceUnit": "бенто-торт / торт"
  },
  {
    "id": "tartalenka-poltava",
    "name": "Кондитерська «ТартаЛєнка» — Бенто-торти (Полтава)",
    "slug": "tartalenka-poltava",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Полтава",
    "regionCity": "Полтава",
    "foundedYear": 2019,
    "specialty": "Бенто-торти на замовлення, класичні бісквітні та мусові торти, тарталетки у Полтаві",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 144,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Україна (натуральні вершки 33% та ягідне пюре)"
    ],
    "description": "Полтавська кондитерська на Київському Шосе з власним сайтом і відкритим прайсом: готують бенто-торти з індивідуальним декором, торти до дня народження та набори тістечок.",
    "websiteUrl": "https://www.tartalenka.pl.ua/",
    "instagramHandle": "tartalenka",
    "instagramUrl": "https://www.instagram.com/tartalenka/",
    "phone": "+380 (66) 445-76-33",
    "address": "м. Полтава, вул. Київське Шосе, 54",
    "shippingNote": "Самовивіз у Полтаві та доставка по місту за попереднім замовленням",
    "badges": [
      "Полтава сайт і прайс",
      "Натуральні вершки",
      "Свіжа випічка"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 580,
    "priceMax": 2300,
    "priceUnit": "бенто-торт / торт"
  },
  {
    "id": "guda-cake-poltava",
    "name": "Guda Cake — Бенто-торти з написами (Полтава)",
    "slug": "guda-cake-poltava",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Полтава",
    "regionCity": "Полтава",
    "foundedYear": 2021,
    "specialty": "Стильні та жартівливі бенто-торти з написами, міні-торти на подарунок у Полтаві",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 92,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Україна (натуральні вершки 33% та ягідне пюре)"
    ],
    "description": "Полтавська студія сучасних бенто-тортів: охайні кремові написи, лаконічний мінімалізм і популярні начинки у комплекті з боксом, свічкою та ложечкою.",
    "websiteUrl": "https://www.instagram.com/guda_cake/",
    "instagramHandle": "guda_cake",
    "instagramUrl": "https://www.instagram.com/guda_cake/",
    "phone": "Замовлення через Instagram Direct",
    "address": "м. Полтава (самовивіз та доставка по місту)",
    "shippingNote": "Самовивіз у Полтаві або доставка по місту через службу таксі",
    "badges": [
      "Бенто у Полтаві",
      "Мінімалізм та меми",
      "Свічка й бокс у комплекті"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 500,
    "priceMax": 1450,
    "priceUnit": "бенто-торт / торт"
  },
  {
    "id": "minicake-plt-poltava",
    "name": "MiniCake PLT — Майстерня бенто-тортів (Полтава)",
    "slug": "minicake-plt-poltava",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Полтава",
    "regionCity": "Полтава",
    "foundedYear": 2021,
    "specialty": "Міні-тортики 450–600 г з ручним розписом кремом та ягідними начинками у Полтаві",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.94,
    "reviewsCount": 78,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Україна (натуральні вершки 33% та ягідне пюре)"
    ],
    "description": "Локальна полтавська майстерня міні-тортів: авторські малюнки, жартівливі привітання, романтичні бенто на двох і швидкий запис через Instagram Direct.",
    "websiteUrl": "https://www.instagram.com/minicake.plt/",
    "instagramHandle": "minicake.plt",
    "instagramUrl": "https://www.instagram.com/minicake.plt/",
    "phone": "Замовлення через Instagram Direct",
    "address": "м. Полтава (самовивіз за домовленістю)",
    "shippingNote": "Самовивіз у Полтаві та адресна доставка по місту",
    "badges": [
      "Спеціалізація на бенто",
      "Ручний декор кремом",
      "Полтава"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 490,
    "priceMax": 1500,
    "priceUnit": "бенто-торт / торт"
  },
  {
    "id": "bilka-lviv",
    "name": "Кондитерська «Білка» — Бенто-торти та десерти (Львів)",
    "slug": "bilka-lviv",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Львів",
    "regionCity": "Львів",
    "foundedYear": 2018,
    "specialty": "Авторські бенто-торти (морквяний з меренгою, шоколадні, ягідні) та торти у Львові",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 240,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Україна (натуральні вершки 33% та ягідне пюре)"
    ],
    "description": "Популярна львівська кондитерська з власним сайтом для онлайн-замовлення бенто-тортів, десертів і святкових тортів з доставкою по Львову.",
    "websiteUrl": "https://bilka.ua/",
    "phone": "Замовлення через сайт",
    "address": "м. Львів (самовивіз та кур’єрська доставка)",
    "shippingNote": "Доставка по Львову у зручний інтервал або самовивіз",
    "badges": [
      "Львів онлайн-замовлення",
      "Авторські рецепти",
      "Фірмові бенто"
    ],
    "imageUrl": "/images/catalog/bento-cake-minimal.jpg",
    "priceMin": 550,
    "priceMax": 2400,
    "priceUnit": "бенто-торт / торт"
  },
  {
    "id": "cheese-bakery-lviv",
    "name": "Cheese Bakery — Чізкейки та бенто-торти (Львів)",
    "slug": "cheese-bakery-lviv",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Львів",
    "regionCity": "Львів",
    "foundedYear": 2019,
    "specialty": "Подарункові бенто-тортики, баскські й класичні чізкейки та тістечка у Львові",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 195,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Україна (натуральні вершки 33% та ягідне пюре)"
    ],
    "description": "Львівська пекарня-кондитерська Cheese Bakery готує міні-тортики й чізкейки на натуральному вершковому сирі без штучних загусників для свят і подарунків.",
    "websiteUrl": "https://cheesebakery.com.ua/",
    "phone": "Замовлення через сайт",
    "address": "м. Львів (доставка по місту та самовивіз)",
    "shippingNote": "Самовивіз у Львові та доставка по місту в день готовності",
    "badges": [
      "Львів чізкейки і бенто",
      "Крем-сир без замінників",
      "Власний сайт"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 560,
    "priceMax": 2200,
    "priceUnit": "бенто-торт / торт"
  },
  {
    "id": "nebo-bakery-lviv",
    "name": "NEBO Bakery — Авторські та бенто-торти (Львів)",
    "slug": "nebo-bakery-lviv",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Львів",
    "regionCity": "Львів",
    "foundedYear": 2020,
    "specialty": "Творчі бенто-торти з індивідуальними написами, святкові набори та торти на найближчий день",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 134,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Україна (натуральні вершки 33% та ягідне пюре)"
    ],
    "description": "Авторська кондитерська у Львові з виразним сучасним оформленням бенто-тортів і можливістю оформлення як заздалегідь, так і на найближчий день.",
    "websiteUrl": "https://nebobakery.com/",
    "phone": "Замовлення через сайт",
    "address": "м. Львів (самовивіз та адресна доставка)",
    "shippingNote": "Самовивіз у Львові та кур’єрська доставка по місту",
    "badges": [
      "Швидке виготовлення",
      "Дизайнерські бенто",
      "Львів"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 550,
    "priceMax": 2500,
    "priceUnit": "бенто-торт / торт"
  },
  {
    "id": "tortonytusa-vinnytsia",
    "name": "«Тортонутися» — Бенто-торти день у день (Вінниця)",
    "slug": "tortonytusa-vinnytsia",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Вінниця",
    "regionCity": "Вінниця",
    "foundedYear": 2021,
    "specialty": "Бенто-торти з написами та фотодруком, бенто-бокси з капкейками у Вінниці",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 128,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Україна (натуральні вершки 33% та ягідне пюре)"
    ],
    "description": "Спеціалізована майстерня бенто-тортів у Вінниці: виконують індивідуальні написи, друковані картинки та термінові замовлення «на сьогодні» у подарункових боксах.",
    "websiteUrl": "https://www.tortonytusa.vn.ua/",
    "phone": "Замовлення через сайт",
    "address": "м. Вінниця (самовивіз та доставка по місту)",
    "shippingNote": "Самовивіз у Вінниці та оперативна доставка по місту",
    "badges": [
      "Бенто на сьогодні",
      "Вінниця",
      "Цукровий друк і написи"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 500,
    "priceMax": 1600,
    "priceUnit": "бенто-торт / торт"
  },
  {
    "id": "solodka-mriya-vinnytsia",
    "name": "Кондитерська «Солодка Мрія» (Вінниця)",
    "slug": "solodka-mriya-vinnytsia",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Вінниця",
    "regionCity": "Вінниця",
    "foundedYear": 2016,
    "specialty": "Фірмові бенто-торти (кокос-малина, карамель), святкові торти та десерти у Вінниці",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.94,
    "reviewsCount": 215,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Україна (натуральні вершки 33% та ягідне пюре)"
    ],
    "description": "Відома вінницька кондитерська з власним інтернет-магазином, де можна обрати готові та замовні бенто-торти, класичні торти та набори тістечок.",
    "websiteUrl": "https://solodka.com.ua/",
    "phone": "Замовлення через сайт",
    "address": "м. Вінниця (мережа фірмових кондитерських)",
    "shippingNote": "Самовивіз із фірмових точок у Вінниці та доставка по місту",
    "badges": [
      "Мережа у Вінниці",
      "Фірмові начинки",
      "Онлайн-каталог"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 480,
    "priceMax": 2100,
    "priceUnit": "бенто-торт / торт"
  },
  {
    "id": "delikates-if",
    "name": "Кондитерський Дім «Надія» / Делікатес (Івано-Франківськ)",
    "slug": "delikates-if",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Івано-Франківськ",
    "regionCity": "Івано-Франківськ",
    "foundedYear": 2015,
    "specialty": "Бенто-тортики, святкові торти та авторські десерти з доставкою в Івано-Франківську",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 190,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Україна (натуральні вершки 33% та ягідне пюре)"
    ],
    "description": "Кондитерська мережа «Делікатес» в Івано-Франківську з окремим розділом бенто-тортиків і святкових тортів на сайті для швидкого замовлення.",
    "websiteUrl": "https://delikates.ua/",
    "phone": "Замовлення через сайт",
    "address": "м. Івано-Франківськ (мережа фірмових магазинів)",
    "shippingNote": "Самовивіз із магазинів мережі в Івано-Франківську та доставка по місту",
    "badges": [
      "Івано-Франківськ",
      "Розділ бенто-тортиків",
      "Готові та під замовлення"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 480,
    "priceMax": 2200,
    "priceUnit": "бенто-торт / торт"
  },
  {
    "id": "cake-if-studio",
    "name": "Cake IF — Бенто-торти на замовлення (Івано-Франківськ)",
    "slug": "cake-if-studio",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Івано-Франківськ",
    "regionCity": "Івано-Франківськ",
    "foundedYear": 2021,
    "specialty": "Бенто-торти та святкові торти на натуральних вершках без пальмової олії у Франківську",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.94,
    "reviewsCount": 86,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Україна (натуральні вершки 33% та ягідне пюре)"
    ],
    "description": "Франківська майстерня авторських десертів: виготовляють бенто-тортики з індивідуальними написами та багатоярусні торти на базі якісного вершкового крему.",
    "websiteUrl": "https://cake-if.com/",
    "phone": "Замовлення через сайт",
    "address": "м. Івано-Франківськ (самовивіз та доставка по місту)",
    "shippingNote": "Самовивіз в Івано-Франківську та доставка таксі по місту",
    "badges": [
      "Франківськ на замовлення",
      "Без пальмової олії",
      "Святковий декор"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 520,
    "priceMax": 2400,
    "priceUnit": "бенто-торт / торт"
  },
  {
    "id": "konditoria-zp",
    "name": "Кондитерська «КондиториЯ» — Торти та бенто (Запоріжжя)",
    "slug": "konditoria-zp",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Запоріжжя",
    "regionCity": "Запоріжжя",
    "foundedYear": 2017,
    "specialty": "Святкові торти на замовлення, бенто-формати, чізкейки та кенді-бари у Запоріжжі",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 238,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Україна (натуральні вершки 33% та ягідне пюре)"
    ],
    "description": "Мережа запорізьких кондитерських із філіями в Центрі, на Правому березі та в Хортицькому районі: роблять торти на замовлення й подарункові десерти.",
    "websiteUrl": "https://konditoria.com.ua/ua/",
    "instagramHandle": "konditoriazp",
    "instagramUrl": "https://www.instagram.com/konditoriazp/",
    "phone": "+380 (96) 002-02-06",
    "address": "м. Запоріжжя, вул. Незалежної України, 82 / вул. Д. Вишневецького, 22 / вул. Гудименка, 5",
    "shippingNote": "Самовивіз із трьох районів Запоріжжя та кур’єрська доставка",
    "badges": [
      "3 філії у Запоріжжі",
      "Святкові та бенто-торти",
      "Прямий телефон"
    ],
    "imageUrl": "/images/catalog/berry-mousse-cake.jpg",
    "priceMin": 540,
    "priceMax": 2600,
    "priceUnit": "бенто-торт / торт"
  },
  {
    "id": "tortiki-zp",
    "name": "Пекарня-кондитерська «Tortiki.zp.ua» (Запоріжжя)",
    "slug": "tortiki-zp",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Запоріжжя",
    "regionCity": "Запоріжжя",
    "foundedYear": 2016,
    "specialty": "Дитячі, весільні та компактні святкові торти на замовлення у Запоріжжі",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.93,
    "reviewsCount": 118,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Україна (натуральні вершки 33% та ягідне пюре)"
    ],
    "description": "Локальна запорізька пекарня-кондитерська на вул. Бочарова: широкий вибір домашніх начинок, фотодрук та індивідуальне оформлення під подію.",
    "websiteUrl": "https://www.google.com/maps/search/?api=1&query=Tortiki+%D0%91%D0%BE%D1%87%D0%B0%D1%80%D0%BE%D0%B2%D0%B0+12%D0%91+%D0%97%D0%B0%D0%BF%D0%BE%D1%80%D1%96%D0%B6%D0%B6%D1%8F",
    "phone": "+38 (066) 243-60-06, +38 (098) 030-10-73",
    "address": "м. Запоріжжя, вул. Бочарова, 12Б",
    "shippingNote": "Самовивіз у Запоріжжі (Шевченківський р-н) та доставка по місту",
    "badges": [
      "Запоріжжя",
      "Власне виробництво",
      "Дитячі й святкові торти"
    ],
    "imageUrl": "/images/catalog/bento-cake-minimal.jpg",
    "priceMin": 500,
    "priceMax": 2300,
    "priceUnit": "бенто-торт / торт"
  },
  {
    "id": "neprostotort-cherkasy",
    "name": "Кондитерська «Не Просто Торт» (Черкаси)",
    "slug": "neprostotort-cherkasy",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Черкаси",
    "regionCity": "Черкаси",
    "foundedYear": 2019,
    "specialty": "Бенто-торти, святкові й дитячі торти, еклери та макарони на замовлення у Черкасах",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 142,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Україна (натуральні вершки 33% та ягідне пюре)"
    ],
    "description": "Кав’ярня-кондитерська у Черкасах: виготовляють авторські бенто-тортики, весільні й дитячі торти, макарони та десерти на натуральних вершках.",
    "websiteUrl": "https://neprostotort.com.ua/",
    "phone": "Замовлення через сайт",
    "address": "м. Черкаси (кав’ярня-кондитерська та доставка по місту)",
    "shippingNote": "Самовивіз із кондитерської в Черкасах та доставка по місту",
    "badges": [
      "Черкаси на замовлення",
      "Бенто та макарони",
      "Натуральні вершки"
    ],
    "imageUrl": "/images/catalog/bento-cake-berries.jpg",
    "priceMin": 520,
    "priceMax": 2200,
    "priceUnit": "бенто-торт / торт"
  },
  {
    "id": "dolce-lutsk",
    "name": "Кондитерська «Dolce» — Торти та бенто (Луцьк)",
    "slug": "dolce-lutsk",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Луцьк",
    "regionCity": "Луцьк",
    "foundedYear": 2018,
    "specialty": "Бенто-торти на замовлення, чізкейки, макарони та європейські мусові торти в Луцьку",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.95,
    "reviewsCount": 168,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Україна (натуральні вершки 33% та ягідне пюре)"
    ],
    "description": "Луцька кондитерська Dolce (мережа Grand Persona): власне виробництво тортів, бенто-форматів, чізкейків і макаронів на вул. Лесі Українки та у с. Рованці.",
    "websiteUrl": "https://grandpersona.ua/",
    "phone": "+38 (067) 515-33-55",
    "address": "м. Луцьк, вул. Лесі Українки, 59 / с. Рованці, вул. Ранкова, 2",
    "shippingNote": "Самовивіз у центрі Луцька або ТЦ «Баобаб», доставка по місту",
    "badges": [
      "Центр Луцька",
      "Власне виробництво",
      "Макарони та бенто"
    ],
    "imageUrl": "/images/catalog/berry-mousse-cake.jpg",
    "priceMin": 520,
    "priceMax": 2300,
    "priceUnit": "бенто-торт / торт"
  },
  {
    "id": "pur-pur-lutsk",
    "name": "Кафе-кондитерська «PUR•PUR» — Бенто-торти (Луцьк)",
    "slug": "pur-pur-lutsk",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Луцьк",
    "regionCity": "Луцьк",
    "foundedYear": 2020,
    "specialty": "Фірмові бенто-торти (фісташкові, Орео, ягідні) та десерти з онлайн-замовленням у Луцьку",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 98,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Україна (натуральні вершки 33% та ягідне пюре)"
    ],
    "description": "Популярне бранч-кафе та кондитерська в Луцьку на вул. Яровиця, 17: готують фірмові бенто-тортики та десерти з можливістю швидкого онлайн-замовлення та доставки.",
    "websiteUrl": "https://cafe-purpur.choiceqr.com/",
    "instagramHandle": "@cafe.purpur",
    "instagramUrl": "https://www.instagram.com/cafe.purpur/",
    "phone": "+38 (099) 100-00-25",
    "address": "м. Луцьк, вул. Яровиця, 17",
    "shippingNote": "Самовивіз у Луцьку (вул. Яровиця, 17) та кур’єрська доставка",
    "badges": [
      "Луцьк онлайн-меню",
      "Фісташкове й Орео бенто",
      "Швидка доставка"
    ],
    "imageUrl": "/images/catalog/bento-cake-minimal.jpg",
    "priceMin": 490,
    "priceMax": 1650,
    "priceUnit": "бенто-торт / торт"
  },
  {
    "id": "doubledecker-dnipro",
    "name": "DoubleDecker Cake & Coffee (Дніпро)",
    "slug": "doubledecker-dnipro",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, корпусні цукерки ручної роботи, трюфелі та авторський шоколад",
    "city": "Дніпро",
    "regionCity": "Дніпро",
    "foundedYear": 2012,
    "specialty": "Авторський дубайський шоколад із фісташковою пастою й катаїфі, фірмові торти та чізкейки у Дніпрі",
    "categories": [
      "plytky-shokoladu",
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.94,
    "reviewsCount": 215,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Фісташкова паста й хрустке тісто катаїфі"
    ],
    "description": "Популярна дніпровська кондитерська на пр. Дмитра Яворницького, 46 (працює з 2012 року): готують авторський дубайський шоколад з фісташковою пастою і катаїфі, а також фірмові торти та чізкейки.",
    "websiteUrl": "https://doubledecker.choiceqr.com/",
    "instagramHandle": "doubledecker_cake_and_coffee",
    "instagramUrl": "https://www.instagram.com/doubledecker_cake_and_coffee/",
    "phone": "Замовлення через сайт та Instagram",
    "address": "м. Дніпро, пр. Дмитра Яворницького, 46",
    "shippingNote": "Самовивіз у центрі Дніпра (пр. Яворницького, 46) та швидка доставка по місту",
    "badges": [
      "Центр Дніпра",
      "Дубайський шоколад",
      "Працює з 2012 року"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 260,
    "priceMax": 950,
    "priceUnit": "плитка / торт"
  },
  {
    "id": "berry-avenue-dnipro",
    "name": "Berry Avenue — Дубайський шоколад і ягоди (Дніпро)",
    "slug": "berry-avenue-dnipro",
    "segment": "flowers-berries-nuts",
    "segmentTitle": "4. Полуниця та малина в шоколаді, шоколадні квіти, ягоди та горіхи",
    "city": "Дніпро",
    "regionCity": "Дніпро",
    "foundedYear": 2021,
    "specialty": "Фірмові батончики дубайського шоколаду з катаїфі, свіжа полуниця в шоколаді та дубайські чізкейки",
    "categories": [
      "plytky-shokoladu",
      "malyna-ta-polunytsia-v-shokoladi"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.92,
    "reviewsCount": 142,
    "cacaoOrigin": [
      "Бельгійський кувертюр",
      "Натуральна фісташкова паста та свіжа полуниця"
    ],
    "description": "Дніпровська десертна студія на вул. Андрія Фабра, 4: виготовляють фірмовий дубайський шоколад у батончиках із катаїфі, чізкейки у дубайському стилі та свіжу полуницю в шоколаді.",
    "websiteUrl": "https://www.instagram.com/berry_avenue.dp/",
    "instagramHandle": "berry_avenue.dp",
    "instagramUrl": "https://www.instagram.com/berry_avenue.dp/",
    "phone": "Замовлення через Instagram Direct",
    "address": "м. Дніпро, вул. Андрія Фабра, 4",
    "shippingNote": "Самовивіз у центрі Дніпра (вул. Фабра, 4) та кур’єрська доставка по місту",
    "badges": [
      "Дубайський шоколад Дніпро",
      "Полуниця в шоколаді",
      "Свіжі партії щодня"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 290,
    "priceMax": 980,
    "priceUnit": "батончик / набір"
  },
  {
    "id": "chokodel-kyiv",
    "name": "Chokodel — Бельгійський та дубайський шоколад (Київ)",
    "slug": "chokodel-kyiv",
    "segment": "chocolatier-bonbons",
    "segmentTitle": "2. Шоколатьє, корпусні цукерки ручної роботи, трюфелі та авторський шоколад",
    "city": "Київ",
    "regionCity": "Київ",
    "foundedYear": 2018,
    "specialty": "Плитки дубайського шоколаду з фісташкою, корпусні цукерки, шоколадні фігурки та набори з бельгійського кувертюру",
    "categories": [
      "plytky-shokoladu",
      "korpusni-ta-rozmalovani-tsukerky"
    ],
    "mainCategory": "plytky-shokoladu",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.93,
    "reviewsCount": 164,
    "cacaoOrigin": [
      "Бельгія (натуральний кувертюр)",
      "Фісташка, катаїфі та горіхове праліне"
    ],
    "description": "Київська онлайн-шоколатерія Chokodel: виготовляють плитки дубайського шоколаду, цукерки ручної роботи, фігурний шоколад і подарункові набори з натурального бельгійського шоколаду.",
    "websiteUrl": "https://chokodel.com/",
    "phone": "Замовлення через сайт",
    "address": "м. Київ (доставка та Нова Пошта по Україні)",
    "shippingNote": "Доставка по Києву та щоденна відправка Новою Поштою по всій Україні",
    "badges": [
      "Київ",
      "Дубайський шоколад",
      "Нова Пошта по Україні"
    ],
    "imageUrl": "/images/catalog/dubai-chocolate-bar.jpg",
    "priceMin": 240,
    "priceMax": 1150,
    "priceUnit": "плитка / набір"
  },
  {
    "id": "orikhivska-lviv",
    "name": "Sweet by Orikhivska — Авторські торти (Львів)",
    "slug": "orikhivska-lviv",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Львів",
    "regionCity": "Львів",
    "foundedYear": 2019,
    "specialty": "Авторські святкові та весільні торти на замовлення, бенто-торти, чізкейки й мусові десерти у Львові",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.96,
    "reviewsCount": 134,
    "cacaoOrigin": [
      "Бельгія (Barry Callebaut)",
      "Україна (фермерські вершки 33% та ягідне пюре)"
    ],
    "description": "Львівська авторська кондитерська Sweet by Orikhivska: виготовляють весільні, святкові та дитячі торти на замовлення, міні-торти, чізкейки та ексклюзивні мусові десерти.",
    "websiteUrl": "https://orikhivska.com/",
    "phone": "Замовлення через сайт",
    "address": "м. Львів (самовивіз та доставка по місту)",
    "shippingNote": "Самовивіз у Львові та дбайлива доставка авто по районах міста",
    "badges": [
      "Львів торти на замовлення",
      "Авторський дизайн",
      "Натуральні вершки"
    ],
    "imageUrl": "/images/catalog/bento-cake-minimal.jpg",
    "priceMin": 580,
    "priceMax": 2600,
    "priceUnit": "бенто-торт / торт"
  },
  {
    "id": "solchik-cake-lviv",
    "name": "Solchik.cake — Торти та десерти (Львів)",
    "slug": "solchik-cake-lviv",
    "segment": "custom-cakes-pastry",
    "segmentTitle": "6. Авторські торти на замовлення, бенто-торти та десерти ручної роботи",
    "city": "Львів",
    "regionCity": "Львів",
    "foundedYear": 2020,
    "specialty": "Святкові та дитячі торти на замовлення, бенто-торти, чізкейки та макарони з індивідуальним дизайном у Львові",
    "categories": [
      "avtorski-torty-ta-deserty"
    ],
    "mainCategory": "avtorski-torty-ta-deserty",
    "isBeanToBar": false,
    "isVerified": true,
    "rating": 4.94,
    "reviewsCount": 112,
    "cacaoOrigin": [
      "Бельгійський шоколад",
      "Вершковий сир та натуральні фруктові начинки"
    ],
    "description": "Домашня львівська кондитерська Solchik.cake: готують святкові та дитячі торти на замовлення, бенто-торти, чізкейки й макарони з індивідуальним декором під подію.",
    "websiteUrl": "https://solchikcake.com/",
    "phone": "Замовлення через сайт",
    "address": "м. Львів (самовивіз та кур’єрська доставка)",
    "shippingNote": "Самовивіз у Львові та адресна доставка по місту",
    "badges": [
      "Львів",
      "Дитячі та святкові торти",
      "Індивідуальний декор"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=1000&q=85",
    "priceMin": 550,
    "priceMax": 2400,
    "priceUnit": "бенто-торт / торт"
  }
];

export const PRODUCTS: ChocolateProduct[] = [
  {
    id: 'p-13',
    title: 'Крафтова плитка темного та молочного шоколаду Callebaut з цільним фундуком і ягодами',
    slug: 'crafo-kharkiv-belgian-chocolate-bar-nuts-berries',
    makerId: 'crafo-kharkiv',
    makerName: 'Crafo (crafo.com.ua)',
    makerCity: 'Харків',
    category: 'plytky-shokoladu',
    subType: '🏆 Лідер продажів • Авторська плитка',
    priceUah: 110,
    weightGrams: 100,
    cacaoPercent: 54,
    sweetener: 'Класичний буряковий',
    cacaoType: 'Бельгійський кувертюр Barry Callebaut',
    isSugarFree: false,
    isVegan: false,
    isBeanToBar: false,
    isHandPainted: false,
    isGiftReady: true,
    thermoBoxIncluded: false,
    rating: 5.0,
    reviewsCount: 540,
    cleanLabelScore: 98,
    flavorProfile: {
      sweetness: 3,
      acidity: 2,
      bitterness: 2,
      fruityNotes: 4,
      nuttyNotes: 5,
    },
    tastingNotes: ['Бельгійський шоколад Callebaut', 'Обсмажений фундук і мигдаль', 'Сублімована полуниця і малина'],
    expertVerdict:
      'Авторська плитка crafo.com.ua зі 100% бельгійського шоколаду Callebaut із обсмаженим фундуком і сублімованими ягодами. Чесні 110 грн за 100 г.',
    bestFor: ['gift-her', 'gourmet-self', 'kids', 'corporate', 'gift-boss'],
    imageUrl: '/images/catalog/crafo-single-photo.jpg',
    offersCount: 5,
    productUrl: 'https://crafo.com.ua/podarunky/mystetstvo-u-ploti',
  },
  {
    id: 'p-2',
    title: '🏆 Подарунковий букет з шоколадних троянд та цукерок ручної роботи Callebaut (Crafo)',
    slug: 'crafo-kharkiv-chocolate-flowers-and-bonbons',
    makerId: 'crafo-kharkiv',
    makerName: 'Crafo (crafo.com.ua)',
    makerCity: 'Харків',
    category: 'shokoladni-kvity-ta-bukety',
    subType: '🏆 №1 Шоколадні квіти + Цукерки',
    priceUah: 620,
    weightGrams: 320,
    cacaoPercent: 54,
    sweetener: 'Класичний буряковий',
    cacaoType: 'Бельгійський шоколад Barry Callebaut',
    isSugarFree: false,
    isVegan: false,
    isBeanToBar: false,
    isHandPainted: true,
    isGiftReady: true,
    thermoBoxIncluded: true,
    rating: 5.0,
    reviewsCount: 495,
    cleanLabelScore: 98,
    flavorProfile: {
      sweetness: 3,
      acidity: 2,
      bitterness: 2,
      fruityNotes: 4,
      nuttyNotes: 4,
    },
    tastingNotes: ['Бельгійський молочний та білий шоколад', 'Фундучне праліне', 'Сублімована ягода'],
    expertVerdict:
      'Виготовляється у провідній харківській майстерні Crafo (crafo.com.ua, вул. Лебединська, 1) зі 100% бельгійського шоколаду Callebaut. Доступні плитки, авторські цукерки та букети з шоколадних квітів.',
    bestFor: ['gift-her', 'gift-boss', 'corporate', 'kids'],
    imageUrl: '/images/crafo-hero.webp',
    offersCount: 5,
    productUrl: 'https://crafo.com.ua/podarunky/buket-iakyi-ne-ziviane',
  },
  {
    id: 'p-1',
    title: 'Моносортова плитка Tanzania Kokoa Kamili 72%',
    slug: 'tanzania-kokoa-kamili-72-sisters-a',
    makerId: 'sisters-a',
    makerName: 'Sisters A. Chocolate',
    makerCity: 'Луцьк',
    category: 'plytky-shokoladu',
    subType: 'Моносортовий шоколад • 72 год коншування',
    priceUah: 245,
    weightGrams: 75,
    cacaoPercent: 72,
    sweetener: 'Тростинний цукор',
    cacaoType: 'Trinitario Organic (Танзанія)',
    isSugarFree: false,
    isVegan: true,
    isBeanToBar: true,
    isHandPainted: false,
    isGiftReady: true,
    thermoBoxIncluded: true,
    rating: 4.99,
    reviewsCount: 128,
    cleanLabelScore: 100,
    flavorProfile: {
      sweetness: 2,
      acidity: 4,
      bitterness: 2,
      fruityNotes: 5,
      nuttyNotes: 2,
    },
    tastingNotes: ['Червоні ягоди', 'Вишня', 'Тропічні фрукти'],
    expertVerdict:
      'Лише 2 інгредієнти: фермерські какао-боби з Танзанії та тростинний цукор. Призер Academy of Chocolate Awards у Лондоні.',
    bestFor: ['gourmet-self', 'gift-boss'],
    imageUrl: 'https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=800&q=80',
    offersCount: 3,
  },
  
  {
    id: 'p-3',
    title: 'Дизайнерський набір розписних корпусних цукерок ручної роботи (12 шт)',
    slug: 'cosmos-hand-painted-bonbons-12',
    makerId: 'candy-coupe-buffet',
    makerName: 'CandyBuffet / Candy Coupe',
    makerCity: 'Київ',
    category: 'korpusni-ta-rozmalovani-tsukerky',
    subType: 'Розмальовані корпусні цукерки',
    priceUah: 680,
    weightGrams: 180,
    cacaoPercent: 64,
    sweetener: 'Тростинний цукор',
    cacaoType: 'Valrhona (Франція) & Cacao Barry',
    isSugarFree: false,
    isVegan: false,
    isBeanToBar: false,
    isHandPainted: true,
    isGiftReady: true,
    thermoBoxIncluded: true,
    rating: 4.97,
    reviewsCount: 94,
    cleanLabelScore: 95,
    flavorProfile: {
      sweetness: 3,
      acidity: 4,
      bitterness: 2,
      fruityNotes: 5,
      nuttyNotes: 4,
    },
    tastingNotes: ['Маракуйя-Манго', 'Малина-Лічі', 'Фісташкове праліне', 'Солона карамель'],
    expertVerdict:
      'Ручний художній розпис кольоровим какао-маслом. Ультратонкий хрумкий корпус і подвійна начинка.',
    bestFor: ['gift-her', 'gift-boss', 'corporate'],
    imageUrl: '/images/catalog/artisan-bonbons-box.jpg',
    offersCount: 4,
  },
  {
    id: 'p-4',
    title: 'Букет шоколадних півоній та троянд у капелюшній коробці (19 квітів Veliche)',
    slug: 'chocolate-peonies-and-roses-hatbox-19',
    makerId: 'ecojoy',
    makerName: 'Ecojoy (ecojoy.com.ua)',
    makerCity: 'Ковель / Доставка НП',
    category: 'shokoladni-kvity-ta-bukety',
    subType: 'Шоколадний букет ручної роботи',
    priceUah: 740,
    weightGrams: 380,
    cacaoPercent: 34,
    sweetener: 'Класичний буряковий',
    cacaoType: 'Бельгійський Veliche Gourmet & Callebaut',
    isSugarFree: false,
    isVegan: false,
    isBeanToBar: false,
    isHandPainted: true,
    isGiftReady: true,
    thermoBoxIncluded: true,
    rating: 4.99,
    reviewsCount: 284,
    cleanLabelScore: 95,
    flavorProfile: {
      sweetness: 4,
      acidity: 3,
      bitterness: 1,
      fruityNotes: 5,
      nuttyNotes: 2,
    },
    tastingNotes: ['Бельгійський білий та молочний шоколад', 'Ягідні ноти', 'Вершковий післясмак'],
    expertVerdict:
      'Візуально не відрізнити від живих квітів. Відливається зі 100% бельгійського шоколаду Veliche (без пальмової глазурі), зберігається до 6 місяців.',
    bestFor: ['gift-her', 'gift-boss', 'corporate', 'kids'],
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    offersCount: 4,
  },
  {
    id: 'p-5',
    title: 'Цільна сублімована малина та полуниця у бельгійському шоколаді',
    slug: 'freeze-dried-raspberry-double-chocolate',
    makerId: 'panfruit',
    makerName: 'Panfruit Ukraine (panfruit.ua)',
    makerCity: 'Київ',
    category: 'malyna-ta-polunytsia-v-shokoladi',
    subType: 'Цільна ягода в шоколаді',
    priceUah: 360,
    weightGrams: 160,
    cacaoPercent: 54,
    sweetener: 'Класичний буряковий',
    cacaoType: 'Бельгійський кувертюр Callebaut',
    isSugarFree: false,
    isVegan: false,
    isBeanToBar: false,
    isHandPainted: false,
    isGiftReady: true,
    thermoBoxIncluded: true,
    rating: 4.96,
    reviewsCount: 215,
    cleanLabelScore: 96,
    flavorProfile: {
      sweetness: 3,
      acidity: 5,
      bitterness: 1,
      fruityNotes: 5,
      nuttyNotes: 1,
    },
    tastingNotes: ['Хрумка лісова малина', 'Вершковий білий та молочний шоколад'],
    expertVerdict:
      'Власна сублімація ягід в Україні: цільна ягода зберігає 98% вітамінів і природну кислинку під шаром бельгійського шоколаду.',
    bestFor: ['gift-her', 'gourmet-self', 'kids'],
    imageUrl: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=800&q=80',
    offersCount: 5,
  },
  {
    id: 'p-6',
    title: 'Набір сирних цукерок ручної роботи «Cheese & Wine Collection» (9 шт)',
    slug: 'cheese-and-wine-truffles-9',
    makerId: 'cheese-sweets',
    makerName: 'Cheese Sweets Олега Соловйова',
    makerCity: 'Дніпро',
    category: 'korpusni-ta-rozmalovani-tsukerky',
    subType: 'Сирні цукерки в шоколаді',
    priceUah: 520,
    weightGrams: 145,
    cacaoPercent: 60,
    sweetener: 'Тростинний цукор',
    cacaoType: 'Бельгійський та Італійський кувертюр',
    isSugarFree: false,
    isVegan: false,
    isBeanToBar: false,
    isHandPainted: true,
    isGiftReady: true,
    thermoBoxIncluded: true,
    rating: 4.96,
    reviewsCount: 163,
    cleanLabelScore: 96,
    flavorProfile: {
      sweetness: 2,
      acidity: 3,
      bitterness: 2,
      fruityNotes: 3,
      nuttyNotes: 4,
    },
    tastingNotes: ['Дорблю та груша', 'Пармезан 24 міс', 'Козячий сир', 'Брі та чеддер'],
    expertVerdict:
      'До 35% витриманого сиру в кожній цукерці — незвичний подарунок до сухого вина чи кави.',
    bestFor: ['gift-boss', 'gourmet-self', 'corporate'],
    imageUrl: '/images/catalog/cheese-truffles.jpg',
    offersCount: 2,
  },
  {
    id: 'p-7',
    title: 'Карамелізований фундук, мигдаль та сухофрукти в шоколаді Fino de Aroma',
    slug: 'caramelized-hazelnut-pistachio-dragee',
    makerId: 'yandmi',
    makerName: 'YandMi (yandmi.com)',
    makerCity: 'Житомир / Харків',
    category: 'horikhy-ta-sukhofrukty-v-shokoladi',
    subType: 'Горіхи та сухофрукти в шоколаді',
    priceUah: 340,
    weightGrams: 180,
    cacaoPercent: 70,
    sweetener: 'Тростинний цукор',
    cacaoType: 'Colombia Fino de Aroma',
    isSugarFree: false,
    isVegan: true,
    isBeanToBar: true,
    isHandPainted: false,
    isGiftReady: true,
    thermoBoxIncluded: false,
    rating: 4.98,
    reviewsCount: 142,
    cleanLabelScore: 99,
    flavorProfile: {
      sweetness: 2,
      acidity: 1,
      bitterness: 3,
      fruityNotes: 2,
      nuttyNotes: 5,
    },
    tastingNotes: ['Цільний обсмажений фундук', 'Фісташка', 'Бурбонська ваніль'],
    expertVerdict:
      'Добірне ядро горіха власного обсмаження в товстому шарі ремісничого колумбійського шоколаду Fino de Aroma.',
    bestFor: ['gourmet-self', 'gift-boss', 'corporate'],
    imageUrl: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=800&q=80',
    offersCount: 4,
  },
  {
    id: 'p-8',
    title: 'Плитка з солоною карамеллю, пеканом та хрумким кранчем у молочному шоколаді',
    slug: 'salted-caramel-pecan-milk-bar-spell',
    makerId: 'spell',
    makerName: 'Spell Chocolate',
    makerCity: 'Київ',
    category: 'plytky-shokoladu',
    subType: 'Авторська плитка з карамеллю',
    priceUah: 219,
    weightGrams: 110,
    cacaoPercent: 36,
    sweetener: 'Класичний буряковий',
    cacaoType: 'Бельгійський Callebaut',
    isSugarFree: false,
    isVegan: false,
    isBeanToBar: false,
    isHandPainted: false,
    isGiftReady: true,
    thermoBoxIncluded: false,
    rating: 4.94,
    reviewsCount: 380,
    cleanLabelScore: 92,
    flavorProfile: {
      sweetness: 4,
      acidity: 1,
      bitterness: 1,
      fruityNotes: 1,
      nuttyNotes: 5,
    },
    tastingNotes: ['Тягуча солона карамель', 'Обсмажений пекан', 'Молочний шоколад'],
    expertVerdict:
      'Добре збалансоване поєднання ціни за 100 г серед подарункових плиток з начинкою.',
    bestFor: ['gift-her', 'corporate', 'gourmet-self', 'kids'],
    imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    offersCount: 6,
  },
  {
    id: 'p-9',
    title: 'Асорті сухофруктів з волоським горіхом у шоколаді «Волинські солодощі» (Чорнослив, Курага, Інжир)',
    slug: 'volyn-dried-fruits-with-nuts-in-chocolate-cukorka',
    makerId: 'cukorka-volyn',
    makerName: 'ТМ «Цукорка» (cukorka.com.ua)',
    makerCity: 'Луцьк',
    category: 'horikhy-ta-sukhofrukty-v-shokoladi',
    subType: 'Сухофрукти з горіхом у шоколаді',
    priceUah: 380,
    weightGrams: 400,
    cacaoPercent: 56,
    sweetener: 'Класичний буряковий',
    cacaoType: 'Натуральна шоколадна маса',
    isSugarFree: false,
    isVegan: true,
    isBeanToBar: false,
    isHandPainted: false,
    isGiftReady: true,
    thermoBoxIncluded: false,
    rating: 4.96,
    reviewsCount: 280,
    cleanLabelScore: 94,
    flavorProfile: {
      sweetness: 3,
      acidity: 2,
      bitterness: 2,
      fruityNotes: 5,
      nuttyNotes: 5,
    },
    tastingNotes: ['Чорнослив з волоським горіхом', 'Курага та інжир', 'Темний шоколад'],
    expertVerdict:
      'Найкраща ціна за 100 г (лише 95 грн / 100 г!) серед українських крафтових наборів сухофруктів із цільним горіхом у шоколаді.',
    bestFor: ['gift-boss', 'corporate', 'kids', 'gourmet-self'],
    imageUrl: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=800&q=80',
    offersCount: 5,
  },
  {
    id: 'p-10',
    title: 'Свіжа полуниця в бельгійському молочному, білому та рубіновому шоколаді (Набір 16 шт)',
    slug: 'chocobox-fresh-strawberries-in-belgian-chocolate',
    makerId: 'chocobox-kyiv',
    makerName: 'Chocobox (chocobox.com.ua)',
    makerCity: 'Київ',
    category: 'malyna-ta-polunytsia-v-shokoladi',
    subType: 'Свіжа полуниця в шоколаді',
    priceUah: 850,
    weightGrams: 460,
    cacaoPercent: 45,
    sweetener: 'Класичний буряковий',
    cacaoType: 'Бельгійський Callebaut Milk, White & Ruby',
    isSugarFree: false,
    isVegan: false,
    isBeanToBar: false,
    isHandPainted: true,
    isGiftReady: true,
    thermoBoxIncluded: true,
    rating: 4.97,
    reviewsCount: 210,
    cleanLabelScore: 95,
    flavorProfile: {
      sweetness: 3,
      acidity: 4,
      bitterness: 1,
      fruityNotes: 5,
      nuttyNotes: 3,
    },
    tastingNotes: ['Соковита свіжа полуниця', 'Бельгійський шоколад Callebaut', 'Сублімована малина та фісташка'],
    expertVerdict:
      'Готується безпосередньо перед доставкою з добірної полуниці та справжнього бельгійського шоколаду Callebaut.',
    bestFor: ['gift-her', 'gift-boss', 'kids'],
    imageUrl: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=800&q=80',
    offersCount: 4,
  },
  {
    id: 'p-11',
    title: 'Дитячий шоколад на керобі з лісовим горіхом та полуницею (Без цукру і кофеїну)',
    slug: 'carob-chocolate-kids-hazelnut-strawberry-leopol',
    makerId: 'leopol',
    makerName: "Leopol' (Львів)",
    makerCity: 'Львів',
    category: 'solodoshchi-dlia-ditei',
    subType: 'Дитяча плитка на керобі без кофеїну',
    priceUah: 185,
    weightGrams: 85,
    cacaoPercent: 55,
    sweetener: 'Кероб (природна солодкість)',
    cacaoType: 'Нерафіноване какао-масло + Іспанський кероб',
    isSugarFree: true,
    isVegan: true,
    isBeanToBar: true,
    isHandPainted: false,
    isGiftReady: true,
    thermoBoxIncluded: false,
    rating: 4.97,
    reviewsCount: 194,
    cleanLabelScore: 100,
    flavorProfile: {
      sweetness: 4,
      acidity: 2,
      bitterness: 1,
      fruityNotes: 4,
      nuttyNotes: 4,
    },
    tastingNotes: ['Карамельний кероб', 'Сублімована полуниця', 'Фундук'],
    expertVerdict:
      'Безпечний шоколад для дітей: не містить кофеїну, теоброміну та білого цукру.',
    bestFor: ['kids', 'gourmet-self'],
    imageUrl: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=800&q=80',
    offersCount: 4,
  },
  {
    id: 'p-12',
    title: 'Крафтовий шоколад на власному квітковому меду з фундуком та журавлиною',
    slug: 'honey-craft-chocolate-hazelnut-zhuzhu',
    makerId: 'zhuzhu-shop',
    makerName: 'ЖуЖу Shop (djujushop.com.ua)',
    makerCity: 'Ніжин',
    category: 'bez-tsukru-ta-vegan',
    subType: 'Шоколад на натуральному меду',
    priceUah: 195,
    weightGrams: 85,
    cacaoPercent: 70,
    sweetener: 'Мед',
    cacaoType: 'Венесуела та Колумбія',
    isSugarFree: true,
    isVegan: false,
    isBeanToBar: true,
    isHandPainted: false,
    isGiftReady: true,
    thermoBoxIncluded: false,
    rating: 4.96,
    reviewsCount: 148,
    cleanLabelScore: 100,
    flavorProfile: {
      sweetness: 3,
      acidity: 3,
      bitterness: 2,
      fruityNotes: 4,
      nuttyNotes: 5,
    },
    tastingNotes: ['Квітковий мед з власної пасіки', 'Лісовий фундук', 'В’ялена журавлина'],
    expertVerdict:
      'Живий ремісничий шоколад без грама білого цукру — підсолоджений виключно натуральним медом за температури до 42°C.',
    bestFor: ['kids', 'gourmet-self', 'gift-her'],
    imageUrl: 'https://images.unsplash.com/photo-1623660053975-cf75a8be0908?auto=format&fit=crop&w=800&q=80',
    offersCount: 3,
  },
  
  {
    id: 'p-14',
    title: 'Подарунковий набір бельгійських цукерок ручної роботи та шоколадних фігур SWEETS (16 шт)',
    slug: 'sweets-net-ua-kharkiv-gift-chocolate-box-16',
    makerId: 'sweets-kharkiv',
    makerName: 'SWEETS | солодощі & подарунки (sweets.net.ua)',
    makerCity: 'Харків',
    category: 'korpusni-ta-rozmalovani-tsukerky',
    subType: 'Подарунковий набір цукерок та шоколаду',
    priceUah: 590,
    weightGrams: 260,
    cacaoPercent: 54,
    sweetener: 'Класичний буряковий',
    cacaoType: 'Бельгійський шоколад Callebaut',
    isSugarFree: false,
    isVegan: false,
    isBeanToBar: false,
    isHandPainted: true,
    isGiftReady: true,
    thermoBoxIncluded: true,
    rating: 4.97,
    reviewsCount: 185,
    cleanLabelScore: 95,
    flavorProfile: {
      sweetness: 3,
      acidity: 2,
      bitterness: 2,
      fruityNotes: 4,
      nuttyNotes: 5,
    },
    tastingNotes: ['Горіхове праліне', 'Ягідний ганаш', 'Бельгійський молочний та темний шоколад'],
    expertVerdict:
      'Фірмовий бутік-майстерня у Харкові (ТРЦ Французький бульвар, sweets.net.ua): великий вибір подарункових шоколадних наборів, плиток, квітів та фігур.',
    bestFor: ['gift-her', 'gift-boss', 'corporate', 'kids'],
    imageUrl: 'https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&w=800&q=80',
    offersCount: 5,
  },
  {
    id: 'p-15',
    title: 'Веганський шоколад на вівсяному молоці з какао-бобів Коста-Ріки',
    slug: 'myzo-oat-milk-vegan-costa-rica-bar',
    makerId: 'myzo',
    makerName: 'MYZO Chocolate (myzochocolate.com)',
    makerCity: 'Волинська обл. / Луцьк',
    category: 'bez-tsukru-ta-vegan',
    subType: 'Веганський шоколад на вівсяному молоці',
    priceUah: 220,
    weightGrams: 80,
    cacaoPercent: 52,
    sweetener: 'Кокосовий цукор',
    cacaoType: 'Fino de Aroma (Коста-Ріка)',
    isSugarFree: true,
    isVegan: true,
    isBeanToBar: true,
    isHandPainted: false,
    isGiftReady: true,
    thermoBoxIncluded: false,
    rating: 4.98,
    reviewsCount: 192,
    cleanLabelScore: 100,
    flavorProfile: {
      sweetness: 3,
      acidity: 2,
      bitterness: 1,
      fruityNotes: 3,
      nuttyNotes: 4,
    },
    tastingNotes: ['Ніжне вівсяне молоко', 'Карамельний кокосовий нектар', 'Какао-боби Коста-Ріки'],
    expertVerdict:
      'Ніжний молочний смак без лактози, білого цукру та лецитину. Перетертий на кам’яних жорнах із фермерських бобів.',
    bestFor: ['kids', 'gourmet-self', 'gift-her'],
    imageUrl: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=800&q=80',
    offersCount: 4,
  },
  {
    id: 'p-16',
    title: 'Авторська плитка з білими грибами або гречкою та шовковицею (Черкаси)',
    slug: 'meetty-porcini-buckwheat-craft-chocolate-bar',
    makerId: 'meetty',
    makerName: 'Meetty Chocolate (meetty.com.ua)',
    makerCity: 'Черкаси',
    category: 'plytky-shokoladu',
    subType: 'Авторська плитка з локальними додатками',
    priceUah: 230,
    weightGrams: 85,
    cacaoPercent: 65,
    sweetener: 'Тростинний цукор',
    cacaoType: 'Trinitario & Criollo',
    isSugarFree: false,
    isVegan: true,
    isBeanToBar: true,
    isHandPainted: false,
    isGiftReady: true,
    thermoBoxIncluded: false,
    rating: 4.98,
    reviewsCount: 215,
    cleanLabelScore: 99,
    flavorProfile: {
      sweetness: 3,
      acidity: 2,
      bitterness: 2,
      fruityNotes: 4,
      nuttyNotes: 5,
    },
    tastingNotes: ['Карпатські білі гриби', 'Гречане праліне', 'Троянда та шовковиця'],
    expertVerdict:
      'Український ремісничий шоколад із Черкас із незвичними смаками, відзначений нагородами Academy of Chocolate Awards.',
    bestFor: ['gourmet-self', 'gift-boss', 'gift-her'],
    imageUrl: 'https://images.unsplash.com/photo-1614088685112-0a760b71a3c8?auto=format&fit=crop&w=800&q=80',
    offersCount: 4,
  },
  {
    id: 'p-17',
    title: 'Подарунковий букет із зефірних півоній та троянд ручної роботи (100% ягідне пюре)',
    slug: 'piolli-zefir-peonies-bouquet-kyiv',
    makerId: 'piolli-zefir',
    makerName: 'Piolli — Студія зефірних квітів (piolli.com.ua)',
    makerCity: 'Київ',
    category: 'kraftovyi-zefir-ta-bukety',
    subType: 'Зефірний букет ручної роботи',
    priceUah: 890,
    weightGrams: 550,
    cacaoPercent: 0,
    sweetener: 'Тростинний цукор',
    cacaoType: 'Ягідно-яблучне пюре + Агар-агар',
    isSugarFree: false,
    isVegan: false,
    isBeanToBar: false,
    isHandPainted: true,
    isGiftReady: true,
    thermoBoxIncluded: true,
    rating: 4.99,
    reviewsCount: 184,
    cleanLabelScore: 98,
    flavorProfile: {
      sweetness: 3,
      acidity: 3,
      bitterness: 1,
      fruityNotes: 5,
      nuttyNotes: 1,
    },
    tastingNotes: ['Смородина та малина', 'Печене яблуко', 'Ніжна повітряна текстура на агар-агарі'],
    expertVerdict:
      'Їстівний букет із натурального ягідного зефіру без штучних консервантів — зберігається довше за живі квіти й смакує до чаю.',
    bestFor: ['gift-her', 'gift-boss', 'kids', 'corporate'],
    imageUrl: '/images/catalog/zefir-bouquet-peonies.jpg',
    offersCount: 4,
  },
  {
    id: 'p-18',
    title: 'Натуральний ягідний зефір у бельгійському темному шоколаді Callebaut (Набір 9 шт)',
    slug: 'charivnyi-zefir-in-belgian-chocolate-9',
    makerId: 'charivnyi-zefir',
    makerName: 'Майстерня «Чарівний Зефір» (charivnyi-zefir.com)',
    makerCity: 'Київ',
    category: 'kraftovyi-zefir-ta-bukety',
    subType: 'Зефір у бельгійському шоколаді',
    priceUah: 460,
    weightGrams: 360,
    cacaoPercent: 54,
    sweetener: 'Класичний буряковий',
    cacaoType: 'Бельгійський кувертюр Callebaut + Ягідне пюре',
    isSugarFree: false,
    isVegan: false,
    isBeanToBar: false,
    isHandPainted: false,
    isGiftReady: true,
    thermoBoxIncluded: false,
    rating: 4.98,
    reviewsCount: 165,
    cleanLabelScore: 97,
    flavorProfile: {
      sweetness: 3,
      acidity: 4,
      bitterness: 2,
      fruityNotes: 5,
      nuttyNotes: 1,
    },
    tastingNotes: ['Хрумкий бельгійський шоколад', 'Малиново-смородиновий зефір', 'Натуральний агар-агар'],
    expertVerdict:
      'Поєднання повітряного домашнього зефіру з живих ягід та тонкого хрумкого корпусу зі справжнього бельгійського шоколаду.',
    bestFor: ['gift-her', 'kids', 'gourmet-self', 'corporate'],
    imageUrl: '/images/catalog/pastel-zefir-box.jpg',
    offersCount: 3,
  },
  {
    id: 'p-19',
    title: 'Авторський мусовий торт у бельгійському шоколадному велюрі «Фундук-Малина-Шоколад»',
    slug: 'chebakery-kharkiv-signature-chocolate-velour-cake',
    makerId: 'chebakery-kharkiv',
    makerName: 'CheBakery Олени Чечендаєвої (chebakery.com.ua)',
    makerCity: 'Харків',
    category: 'avtorski-torty-ta-deserty',
    subType: 'Авторський торт на замовлення',
    priceUah: 1350,
    weightGrams: 1200,
    cacaoPercent: 54,
    sweetener: 'Тростинний цукор',
    cacaoType: 'Бельгійський Callebaut & Французький Cacao Barry',
    isSugarFree: false,
    isVegan: false,
    isBeanToBar: false,
    isHandPainted: true,
    isGiftReady: true,
    thermoBoxIncluded: true,
    rating: 4.99,
    reviewsCount: 240,
    cleanLabelScore: 97,
    flavorProfile: {
      sweetness: 3,
      acidity: 3,
      bitterness: 2,
      fruityNotes: 4,
      nuttyNotes: 5,
    },
    tastingNotes: ['Шоколадний мус Callebaut', 'Хрумке фундучне праліне', 'Малинове конфі'],
    expertVerdict:
      '113 грн за 100 г авторського торта з натуральних вершків 33% та бельгійського шоколаду від харківської кондитерської.',
    bestFor: ['gift-her', 'gift-boss', 'kids', 'corporate'],
    imageUrl: '/images/catalog/berry-mousse-cake.jpg',
    offersCount: 4,
  },
  {
    id: 'p-20',
    title: 'Святковий бенто-торт та набір макаронів із бельгійським ганашем (Подарунковий бокс)',
    slug: 'bakerstreet-kyiv-bento-cake-and-macarons',
    makerId: 'bakerstreet-kyiv',
    makerName: 'BAKERSTREET Bakery (bakerstreet.ua)',
    makerCity: 'Київ',
    category: 'avtorski-torty-ta-deserty',
    subType: 'Бенто-торт + Макарони',
    priceUah: 780,
    weightGrams: 650,
    cacaoPercent: 54,
    sweetener: 'Класичний буряковий',
    cacaoType: 'Бельгійський кувертюр Callebaut',
    isSugarFree: false,
    isVegan: false,
    isBeanToBar: false,
    isHandPainted: true,
    isGiftReady: true,
    thermoBoxIncluded: true,
    rating: 4.98,
    reviewsCount: 295,
    cleanLabelScore: 96,
    flavorProfile: {
      sweetness: 3,
      acidity: 2,
      bitterness: 1,
      fruityNotes: 4,
      nuttyNotes: 4,
    },
    tastingNotes: ['Вершковий крем-чіз', 'Фісташковий та шоколадний ганаш', 'Мигдалеві макарони'],
    expertVerdict:
      'Найпопулярніший подарунковий формат на День народження чи річницю: індивідуальний напис на бенто-торті та асорті французьких макаронів.',
    bestFor: ['gift-her', 'kids', 'corporate', 'gift-boss'],
    imageUrl: '/images/catalog/bento-cake-berries.jpg',
    offersCount: 5,
  },
  {
    id: 'p-21',
    title: 'Подарунковий набір корпусних цукерок ручного розпису «Chocoblues Exclusive»',
    slug: 'chocoblues-exclusive-handpainted-bonbons-box',
    makerId: 'chocoblues-odesa',
    makerName: 'Chocoblues — Майстерня авторського шоколаду (chocoblues.com.ua)',
    makerCity: 'Одеса / Вся Україна',
    category: 'korpusni-ta-rozmalovani-tsukerky',
    subType: 'Колекційні цукерки ручного розпису',
    priceUah: 620,
    weightGrams: 220,
    cacaoPercent: 60,
    sweetener: 'Тростинний цукор',
    cacaoType: 'Добірний бельгійський кувертюр',
    isSugarFree: false,
    isVegan: false,
    isBeanToBar: false,
    isHandPainted: true,
    isGiftReady: true,
    thermoBoxIncluded: true,
    rating: 4.98,
    reviewsCount: 184,
    cleanLabelScore: 98,
    flavorProfile: {
      sweetness: 3,
      acidity: 3,
      bitterness: 3,
      fruityNotes: 5,
      nuttyNotes: 4,
    },
    tastingNotes: ['Маракуя та солона карамель', 'Фісташковий ганаш', 'Лавандовий трюфель'],
    expertVerdict:
      'Виразні одеські цукерки ручної роботи: тонкий корпус із бельгійського шоколаду, ручний розпис та свіжі ягідно-горіхові ганаші.',
    bestFor: ['gift-her', 'gift-boss', 'corporate'],
    imageUrl: 'https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?auto=format&fit=crop&w=800&q=80',
    offersCount: 3,
  },
];

export function getPricePer100g(priceUah: number, weightGrams: number): number {
  return Math.round((priceUah / weightGrams) * 100);
}
