import { CategorySlug } from './chocolateData';

export type MacroSectionId = 'home' | 'chocolate' | 'cakes' | 'zefir';

export interface ProductVariantItem {
  id: string;
  slug: string;
  section: Exclude<MacroSectionId, 'home'>;
  categorySlug: Exclude<CategorySlug, 'all'>;
  emoji: string;
  titleUk: string;
  titleRu: string;
  shortDescUk: string;
  shortDescRu: string;
  detailedAssortmentUk: string;
  detailedAssortmentRu: string;
  ingredientsUk: string;
  ingredientsRu: string;
  shelfLifeUk: string;
  shelfLifeRu: string;
  imageUrl: string;
  preferredMakerIds: string[];
  customDirectUrls?: Record<string, string>;
}

// 7 VARIANTS FOR CHOCOLATE (1 visible + 6 in menu)
export const CHOCOLATE_VARIANTS: ProductVariantItem[] = [
  {
    id: 'choco-bars',
    slug: 'plytky-shokoladu',
    section: 'chocolate',
    categorySlug: 'plytky-shokoladu',
    emoji: '🍫',
    titleUk: 'Плитка шоколаду та батончики',
    titleRu: 'Плитка шоколада и батончики',
    shortDescUk: 'Крафтові плитки шоколаду з горіхами і ягодами, дубайський шоколад із катаїфі, ремісничий bean-to-bar та батончики.',
    shortDescRu: 'Крафтовые плитки шоколада с орехами и ягодами, дубайский шоколад с катаифи, ремесленный bean-to-bar и батончики.',
    detailedAssortmentUk:
      'Крафтові плитки молочного, темного, білого, рубінового та карамельного шоколаду з цільним фундуком, фісташкою, сублімованою малиною, полуницею, а також хрусткий дубайський шоколад з катаїфі та фісташковою пастою і батончики з праліне.',
    detailedAssortmentRu:
      'Крафтовые плитки молочного, темного, белого, рубинового и карамельного шоколада с цельным фундуком, фисташкой, сублимированной малиной, клубникой, а также хрустящий дубайский шоколад с катаифи и фисташковой пастой и батончики с пралине.',
    ingredientsUk: '100% бельгійський кувертюр Barry Callebaut або фермерські какао-боби Fino de Aroma, натуральне какао-масло без пальмової олії.',
    ingredientsRu: '100% бельгийский кувертюр Barry Callebaut или фермерские какао-бобы Fino de Aroma, натуральное какао-масло без пальмового масла.',
    shelfLifeUk: '6–9 місяців при +15...+21 °C',
    shelfLifeRu: '6–9 месяцев при +15...+21 °C',
    imageUrl: '/images/crafo-collage.webp',
    preferredMakerIds: ['crafo-kharkiv', 'sisters-a', 'yandmi', 'chocoblues-odesa'],
  },
  {
    id: 'choco-candies',
    slug: 'tsukerky-ta-tryufeli',
    section: 'chocolate',
    categorySlug: 'korpusni-ta-rozmalovani-tsukerky',
    emoji: '🍬',
    titleUk: 'Цукерки ручної роботи та трюфелі',
    titleRu: 'Конфеты ручной работы и трюфели',
    shortDescUk: 'Подарункові бокси корпусних цукерок з художнім розписом, класичні й сирні трюфелі, праліне.',
    shortDescRu: 'Подарочные боксы корпусных конфет с художественной росписью, классические и сырные трюфели, пралине.',
    detailedAssortmentUk:
      'Набори від 4 до 36 цукерок ручної роботи: корпусні цукерки з фруктово-ягідними ганашами, солоною карамеллю, фісташковим та фундучним праліне, а також трюфелі з витриманими сирами (Дорблю, Пармезан, Горгонзола).',
    detailedAssortmentRu:
      'Наборы от 4 до 36 конфет ручной работы: корпусные конфеты с фруктово-ягодными ганашами, соленой карамелью, фисташковым и фундучным пралине, а также трюфели с выдержанными сырами (Дорблю, Пармезан, Горгонзола).',
    ingredientsUk: 'Бельгійський та французький шоколад Callebaut / Valrhona, вершки, натуральні ягідні пюре, горіхові пасти.',
    ingredientsRu: 'Бельгийский и французский шоколад Callebaut / Valrhona, сливки, натуральные ягодные пюре, ореховые пасты.',
    shelfLifeUk: '4–8 тижнів (найкраще смакують свіжими)',
    shelfLifeRu: '4–8 недель (лучше всего есть свежими)',
    imageUrl: 'https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=1000&q=85',
    preferredMakerIds: ['crafo-kharkiv', 'shoco-lviv', 'laviva-kyiv', 'chocoblues-odesa'],
  },
  {
    id: 'choco-flowers',
    slug: 'shokoladni-kvity',
    section: 'chocolate',
    categorySlug: 'shokoladni-kvity-ta-bukety',
    emoji: '🌹',
    titleUk: 'Шоколадні квіти та букети',
    titleRu: 'Шоколадные цветы и букеты',
    shortDescUk: 'Реалістичні букети з шоколадних троянд, півоній і тюльпанів, які не в’януть.',
    shortDescRu: 'Реалистичные букеты из шоколадных роз, пионов и тюльпанов, которые не вянут.',
    detailedAssortmentUk:
      'Подарункові букети від 7 до 51 квітки у капелюшних коробках та крафтовому папері: троянди, півонії, ромашки та тюльпани з суцільного бельгійського шоколаду. Зберігають форму й вигляд до 6 місяців.',
    detailedAssortmentRu:
      'Подарочные букеты от 7 до 51 цветка в шляпных коробках и крафтовой бумаге: розы, пионы, ромашки и тюльпаны из цельного бельгийского шоколада. Сохраняют форму и вид до 6 месяцев.',
    ingredientsUk: 'Суцільний білий, молочний та полуничний бельгійський шоколад Barry Callebaut, натуральні екстракти квітів.',
    ingredientsRu: 'Сплошной белый, молочный и клубничный бельгийский шоколад Barry Callebaut, натуральные экстракты цветов.',
    shelfLifeUk: '6 місяців при +18...+22 °C',
    shelfLifeRu: '6 месяцев при +18...+22 °C',
    imageUrl: 'https://images.unsplash.com/photo-1516054575922-f0b8eeadec1a?auto=format&fit=crop&w=1000&q=85',
    preferredMakerIds: ['crafo-kharkiv', 'sweetworld-shoude-kharkiv', 'chocoblues-odesa', 'laviva-kyiv'],
  },
  {
    id: 'choco-berries',
    slug: 'yagody-v-shokoladi',
    section: 'chocolate',
    categorySlug: 'malyna-ta-polunytsia-v-shokoladi',
    emoji: '🍓',
    titleUk: 'Малина та полуниця в шоколаді',
    titleRu: 'Малина и клубника в шоколаде',
    shortDescUk: 'Ціла сублімована малина та свіжа відбірна полуниця у бельгійському шоколаді.',
    shortDescRu: 'Целая сублимированная малина и свежая отборная клубника в бельгийском шоколаде.',
    detailedAssortmentUk:
      'Ціла сублімована карпатська малина у товстому шарі темного чи молочного шоколаду (хрумка зовні, ніжна всередині), а також набори свіжої полуниці в шоколаді з мигдалевою крихтою та кокосом.',
    detailedAssortmentRu:
      'Целая сублимированная карпатская малина в толстом слое темного или молочного шоколада (хрустящая снаружи, нежная внутри), а также наборы свежей клубники в шоколаде с миндальной крошкой и кокосом.',
    ingredientsUk: 'Сублімована цільна малина, відбірна полуниця, білий і молочний шоколад Callebaut, горіховий крокант.',
    ingredientsRu: 'Сублимированная цельная малина, отборная клубника, белый и молочный шоколад Callebaut, ореховый крокант.',
    shelfLifeUk: 'Сублімовані ягоди: 6 міс.; свіжа полуниця: 24–48 год',
    shelfLifeRu: 'Сублимированные ягоды: 6 мес.; свежая клубника: 24–48 ч',
    imageUrl: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=1000&q=85',
    preferredMakerIds: ['crafo-kharkiv', 'yandmi', 'berry-bar-kyiv', 'fruitlife-kyiv'],
  },
  {
    id: 'choco-nuts',
    slug: 'gorikhy-v-shokoladi',
    section: 'chocolate',
    categorySlug: 'horikhy-ta-sukhofrukty-v-shokoladi',
    emoji: '🌰',
    titleUk: 'Горіхи та сухофрукти в шоколаді',
    titleRu: 'Орехи и сухофрукты в шоколаде',
    shortDescUk: 'Фундук, мигдаль, кеш’ю, фісташка, чорнослив та курага у ремісничому шоколаді.',
    shortDescRu: 'Фундук, миндаль, кешью, фисташка, чернослив и курага в ремесленном шоколаде.',
    detailedAssortmentUk:
      'Цільний лісовий фундук, каліфорнійський мигдаль і зелена фісташка свіжого обсмаження в товстому шарі шоколаду, а також чорнослив, курага та журавлина в шоколаді.',
    detailedAssortmentRu:
      'Цельный лесной фундук, калифорнийский миндаль и зеленая фисташка свежей обжарки в толстом слое шоколада, а также чернослив, курага и клюква в шоколаде.',
    ingredientsUk: 'Цільні горіхи найвищого сорту (Extra), сухофрукти без цукру, какао-маса та какао-масло.',
    ingredientsRu: 'Цельные орехи высшего сорта (Extra), сухофрукты без сахара, какао-масса и какао-масло.',
    shelfLifeUk: '6–9 місяців у сухому темному місці',
    shelfLifeRu: '6–9 месяцев в сухом темном месте',
    imageUrl: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=1000&q=85',
    preferredMakerIds: ['yandmi', 'crafo-kharkiv', 'una-luna-hoshcha', 'cukorka-lutsk'],
  },
  {
    id: 'choco-sugarfree',
    slug: 'shokolad-bez-tsukru',
    section: 'chocolate',
    categorySlug: 'bez-tsukru-ta-vegan',
    emoji: '🌱',
    titleUk: 'Шоколад без цукру та Vegan',
    titleRu: 'Шоколад без сахара и Vegan',
    shortDescUk: 'Натуральний шоколад і цукерки на меду, стевії, еритритолі, кокосовому нектарі та керобі.',
    shortDescRu: 'Натуральный шоколад и конфеты на меду, стевии, эритритоле, кокосовом нектаре и кэробе.',
    detailedAssortmentUk:
      'Солодощі без рафінованого цукру для кето, веган-раціону та тих, хто обмежує солодке: плитки bean-to-bar 85–100% какао, шоколад на карпатському меду та вироби на еритритолі без глютену й лактози.',
    detailedAssortmentRu:
      'Сладости без рафинированного сахара для кето, веган-рациона и тех, кто ограничивает сладкое: плитки bean-to-bar 85–100% какао, шоколад на карпатском меде и изделия на эритритоле без глютена и лактозы.',
    ingredientsUk: 'Какао-боби Criollo/Trinitario, масло какао cold-pressed, сухе кокосове молоко, еритритол, стевія або мед.',
    ingredientsRu: 'Какао-бобы Criollo/Trinitario, масло какао cold-pressed, сухое кокосовое молоко, эритритол, стевия или мед.',
    shelfLifeUk: '6–12 місяців',
    shelfLifeRu: '6–12 месяцев',
    imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1000&q=85',
    preferredMakerIds: ['sisters-a', 'healthy-choice-kyiv', 'yandmi', 'bogi-cacao-kyiv'],
  },
  {
    id: 'choco-kids',
    slug: 'dytiachi-solodoshchi',
    section: 'chocolate',
    categorySlug: 'solodoshchi-dlia-ditei',
    emoji: '🧸',
    titleUk: 'Шоколадні солодощі для дітей',
    titleRu: 'Шоколадные сладости для детей',
    shortDescUk: 'Дитячі шоколадні фігурки, ведмедики, набори без хімії та штучних барвників.',
    shortDescRu: 'Детские шоколадные фигурки, мишки, наборы без химии и искусственных красителей.',
    detailedAssortmentUk:
      'Об’ємні фігурки звірят, ведмедиків, динозавриків і машинок із молочного шоколаду, шоколадні ложки для гарячого какао та набори цукерок із природними ягідними барвниками замість синтетичних.',
    detailedAssortmentRu:
      'Объемные фигурки зверят, мишек, динозавриков и машинок из молочного шоколада, шоколадные ложки для горячего какао и наборы конфет с природными ягодными красителями вместо синтетических.',
    ingredientsUk: 'Натуральне незбиране молоко, какао-масло, тростинний цукор або кероб без кофеїну, ягідні соки (буряк, шпинат, малина).',
    ingredientsRu: 'Натуральное цельное молоко, какао-масло, тростниковый сахар или кэроб без кофеина, ягодные соки (свекла, шпинат, малина).',
    shelfLifeUk: '4–6 місяців',
    shelfLifeRu: '4–6 месяцев',
    imageUrl: 'https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&w=1000&q=85',
    preferredMakerIds: ['crafo-kharkiv', 'chebakery-kharkiv', 'cukorka-lutsk', 'una-luna-hoshcha'],
  },
];

// 4 VARIANTS FOR CAKES (1 visible + 3 in menu)
export const CAKE_VARIANTS: ProductVariantItem[] = [
  {
    id: 'cakes-custom',
    slug: 'sviatkovi-torty',
    section: 'cakes',
    categorySlug: 'avtorski-torty-ta-deserty',
    emoji: '🎂',
    titleUk: 'Святкові, весільні та мусові торти на замовлення',
    titleRu: 'Праздничные, свадебные и муссовые торты на заказ',
    shortDescUk: 'Дизайнерські мусові торти у шоколадному велюрі, весільні багатоярусні та бісквітні торти.',
    shortDescRu: 'Дизайнерские муссовые торты в шоколадном велюре, свадебные многоярусные и бисквитные торты.',
    detailedAssortmentUk:
      'Святкові торти ручної роботи від 1.5 кг: мусові європейські торти у бельгійському шоколадному велюрі та дзеркальній глазурі, а також весільні багатоярусні торти від 3 до 25 кг із дегустаційними сетами начинок.',
    detailedAssortmentRu:
      'Праздничные торты ручной работы от 1.5 кг: муссовые торты в бельгийском шоколадном велюре и зеркальной глазури, а также свадебные многоярусные торты от 3 до 25 кг с дегустационными сетами начинок.',
    ingredientsUk: 'Натуральні вершки 33%, вершкове масло 82.5%, сир Маскарпоне / Філадельфія, бельгійський шоколад, живе пюре ягід.',
    ingredientsRu: 'Натуральные сливки 33%, сливочное масло 82.5%, сыр Маскарпоне / Филадельфия, бельгийский шоколад, натуральное пюре ягод.',
    shelfLifeUk: '72 години у холодильнику (+2...+6 °C)',
    shelfLifeRu: '72 часа в холодильнике (+2...+6 °C)',
    imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85',
    preferredMakerIds: ['chebakery-kharkiv', 'bakerstreet-kyiv', 'tortiya-kharkiv', 'manzhosova-patisserie'],
    customDirectUrls: {
      'chebakery-kharkiv': 'https://chebakery.com.ua/cake-gallery',
      'bakerstreet-kyiv': 'https://bakerstreet.ua/catalog/torty',
      'tortiya-kharkiv': 'https://torti.kh.ua/torty-na-zamovlennya/',
      'manzhosova-patisserie': 'https://manzhosova.com',
    },
  },
  {
    id: 'cakes-bento',
    slug: 'bento-torty',
    section: 'cakes',
    categorySlug: 'avtorski-torty-ta-deserty',
    emoji: '🍱',
    titleUk: 'Бенто-торти та міні-торти (на 1–3 особи)',
    titleRu: 'Бенто-торты и мини-торты (на 1–3 человека)',
    shortDescUk: 'Стильні міні-тортики 450–600 г у подарунковому боксі зі свічкою та вашим написом.',
    shortDescRu: 'Стильные мини-тортики 450–600 г в подарочном боксе со свечкой и вашей надписью.',
    detailedAssortmentUk:
      'Зручний невеликий подарунок-сюрприз: міні-торт вагою 450–650 г у крафтовому ланч-боксі з дерев’яною ложечкою та свічкою. Майстер нанесе індивідуальний напис або короткий малюнок кремом за вашим запитом.',
    detailedAssortmentRu:
      'Удобный небольшой подарок-сюрприз: мини-торт весом 450–650 г в крафтовом ланч-боксе с деревянной ложечкой и свечкой. Мастер нанесет индивидуальную надпись или простой рисунок кремом по вашему заказу.',
    ingredientsUk: 'Ніжний ванільний або шоколадний бісквіт, крем-чіз на вершках, полунична, вишнева або карамельно-арахісова начинка.',
    ingredientsRu: 'Нежный ванильный или шоколадный бисквит, крем-чиз на сливках, клубничная, вишневая или карамельно-арахисовая начинка.',
    shelfLifeUk: '48–72 години у холодильнику',
    shelfLifeRu: '48–72 часа в холодильнике',
    imageUrl: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=85',
    preferredMakerIds: ['tortonytusa-kharkiv', 'bakerstreet-kyiv', 'tortiya-kharkiv', 'chebakery-kharkiv', 'syndykat-smaku-kharkiv'],
    customDirectUrls: {
      'tortonytusa-kharkiv': 'https://tortonytusa.com.ua/',
      'bakerstreet-kyiv': 'https://bakerstreet.ua/catalog/bento-torti',
      'tortiya-kharkiv': 'https://torti.kh.ua/bento-torty/',
      'chebakery-kharkiv': 'https://chebakery.com.ua/cake-gallery',
      'syndykat-smaku-kharkiv': 'https://www.tortsvkus.com.ua/torty-pid-zamovlennya/',
    },
  },
  {
    id: 'cakes-kids',
    slug: 'dytiachi-torty',
    section: 'cakes',
    categorySlug: 'avtorski-torty-ta-deserty',
    emoji: '🧸',
    titleUk: 'Дитячі святкові торти з натуральним складом',
    titleRu: 'Детские праздничные торты с натуральным составом',
    shortDescUk: 'Яскраві торти на день народження дитини з шоколадними фігурками та безпечним складом.',
    shortDescRu: 'Яркие торты на день рождения ребенка с шоколадными фигурками и безопасным составом.',
    detailedAssortmentUk:
      'Дитячі торти на 1 рік, хрестини та дні народження з їстівними фігурками героїв із бельгійського шоколаду, пряничними топерами, меренгою та натуральними барвниками.',
    detailedAssortmentRu:
      'Детские торты на 1 год, крестины и дни рождения со съедобными фигурками героев из бельгийского шоколада, пряничными топперами, меренгой и натуральными красителями.',
    ingredientsUk: 'Гіпоалергенні начинки, натуральні вершки, йогуртові муси, сезонні ягоди та фрукти без маргарину.',
    ingredientsRu: 'Гипоаллергенные начинки, натуральные сливки, йогуртовые муссы, сезонные ягоды и фрукты без маргарина.',
    shelfLifeUk: '72 години у холодильнику',
    shelfLifeRu: '72 часа в холодильнике',
    imageUrl: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=1000&q=85',
    preferredMakerIds: ['bakerstreet-kyiv', 'tortiya-kharkiv', 'chebakery-kharkiv', 'mamulin-tortyk-kyiv'],
    customDirectUrls: {
      'bakerstreet-kyiv': 'https://bakerstreet.ua/catalog/dityachi-torti',
      'tortiya-kharkiv': 'https://torti.kh.ua/dytiachi-torty/',
      'chebakery-kharkiv': 'https://chebakery.com.ua/cake-gallery',
      'mamulin-tortyk-kyiv': 'https://mamatort.com.ua',
    },
  },
  {
    id: 'cakes-pastry',
    slug: 'makarony-ta-tistechka',
    section: 'cakes',
    categorySlug: 'avtorski-torty-ta-deserty',
    emoji: '🧁',
    titleUk: 'Макарони, мусові тістечка, еклери та кенді-бар',
    titleRu: 'Макароны, муссовые пирожные, эклеры и кэнди-бар',
    shortDescUk: 'Французькі макарони, тістечка шу, еклери, капкейки та порційні десерти у боксах.',
    shortDescRu: 'Французские макароны, пирожные шу, эклеры, капкейки и порционные десерты в боксах.',
    detailedAssortmentUk:
      'Подарункові сети французьких макаронів на мигдальному борошні з ганашем із бельгійського шоколаду та сиру Дорблю, заварні еклери, тістечка шу, капкейки з логотипом або фотодруком для свят і корпоративів.',
    detailedAssortmentRu:
      'Подарочные сеты французских макаронов на миндальной муке с ганашем из бельгийского шоколада и сыра Дорблю, заварные эклеры, пирожные шу, капкейки с логотипом или фотопечатью для праздников и корпоративов.',
    ingredientsUk: 'Мигдальне борошно дрібного помелу, бельгійський шоколад, натуральні фруктові пюре Boiron.',
    ingredientsRu: 'Миндальная мука мелкого помола, бельгийский шоколад, натуральные фруктовые пюре Boiron.',
    shelfLifeUk: 'Від 3 до 7 діб',
    shelfLifeRu: 'От 3 до 7 суток',
    imageUrl: 'https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=1000&q=85',
    preferredMakerIds: ['bakerstreet-kyiv', 'chebakery-kharkiv', 'cupcake-studio', 'manzhosova-patisserie'],
    customDirectUrls: {
      'bakerstreet-kyiv': 'https://bakerstreet.ua/catalog/deserty',
      'chebakery-kharkiv': 'https://chebakery.com.ua/cake-gallery',
      'cupcake-studio': 'https://cupcake.com.ua',
      'manzhosova-patisserie': 'https://manzhosova.com',
    },
  },
];

// 3 VARIANTS FOR ZEFIR (1 visible + 2 in menu)
export const ZEFIR_VARIANTS: ProductVariantItem[] = [
  {
    id: 'zefir-bouquets',
    slug: 'zefirni-bukety',
    section: 'zefir',
    categorySlug: 'kraftovyi-zefir-ta-bukety',
    emoji: '💐',
    titleUk: 'Зефірні букети (півонії, троянди, тюльпани)',
    titleRu: 'Зефирные букеты (пионы, розы, тюльпаны)',
    shortDescUk: 'Їстівні букети з реалістичних зефірних квітів ручної роботи у коробках та кошиках.',
    shortDescRu: 'Съедобные букеты из реалистичных зефирных цветов ручной работы в коробках и корзинах.',
    detailedAssortmentUk:
      'Кожну пелюстку півонії, троянди, гортензії чи тюльпана майстер відсаджує вручну з повітряного ягідно-яблучного зефіру. Букет виглядає як живі квіти й водночас це м’який натуральний десерт.',
    detailedAssortmentRu:
      'Каждый лепесток пиона, розы, гортензии или тюльпана мастер отсаживает вручную из воздушного ягодно-яблочного зефира. Букет выглядит как живые цветы и одновременно является нежным натуральным десертом.',
    ingredientsUk: 'Пюре запечених яблук та свіжих ягід власного виробництва, витяжка з морських водоростей (агар-агар), пастеризований білок.',
    ingredientsRu: 'Пюре запеченных яблок и свежих ягод собственного производства, вытяжка из морских водорослей (агар-агар), пастеризованный белок.',
    shelfLifeUk: '7–14 днів у герметичному пакуванні',
    shelfLifeRu: '7–14 дней в герметичной упаковке',
    imageUrl: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=1000&q=85',
    preferredMakerIds: ['piolli-zefir', 'charivnyi-zefir', 'artzefir-ua', 'zefiroly-dnipro'],
    customDirectUrls: {
      'piolli-zefir': 'https://piolli.com.ua/shop/cat/zefirni-buketi-ta-koshiki',
      'charivnyi-zefir': 'https://www.charivnyi-zefir.com',
      'artzefir-ua': 'https://artzefir.com',
      'zefiroly-dnipro': 'https://zefiroly.com',
    },
  },
  {
    id: 'zefir-chocolate',
    slug: 'zefir-u-shokoladi',
    section: 'zefir',
    categorySlug: 'kraftovyi-zefir-ta-bukety',
    emoji: '🍫',
    titleUk: 'Зефір у бельгійському шоколаді та зефіро-сендвічі',
    titleRu: 'Зефир в бельгийском шоколаде и зефиро-сэндвичи',
    shortDescUk: 'Ніжний ягідний зефір у хрумкому корпусі зі справжнього бельгійського шоколаду Callebaut.',
    shortDescRu: 'Нежный ягодный зефир в хрустящем корпусе из настоящего бельгийского шоколада Callebaut.',
    detailedAssortmentUk:
      'Пухкий домашній зефір із ягідною кислинкою в тонкому корпусі з темного або молочного бельгійського шоколаду Callebaut, а також зефіро-сендвічі на пісочному печиві сабле.',
    detailedAssortmentRu:
      'Воздушный домашний зефир с ягодной кислинкой в тонком корпусе из темного или молочного бельгийского шоколада Callebaut, а также зефиро-сэндвичи на песочном печенье сабле.',
    ingredientsUk: 'Натуральний ягідний зефір на агар-агарі + 100% бельгійський кувертюр Barry Callebaut.',
    ingredientsRu: 'Натуральный ягодный зефир на агар-агаре + 100% бельгийский кувертюр Barry Callebaut.',
    shelfLifeUk: '14–21 день',
    shelfLifeRu: '14–21 день',
    imageUrl: 'https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=1000&q=85',
    preferredMakerIds: ['charivnyi-zefir', 'zefiroly-dnipro', 'glam-zefyr', 'marshmallow-com-ua'],
    customDirectUrls: {
      'charivnyi-zefir': 'https://www.charivnyi-zefir.com',
      'zefiroly-dnipro': 'https://zefiroly.com',
      'glam-zefyr': 'https://zefir.com.ua',
      'marshmallow-com-ua': 'https://marshmallow.com.ua',
    },
  },
  {
    id: 'zefir-boxes',
    slug: 'yagidnyi-zefir-ta-pastyla',
    section: 'zefir',
    categorySlug: 'kraftovyi-zefir-ta-bukety',
    emoji: '🌸',
    titleUk: 'Натуральний ягідний зефір у боксах та пастила',
    titleRu: 'Натуральный ягодный зефир в боксах и пастила',
    shortDescUk: 'Подарункові бокси ягідного зефіру на агар-агарі та натуральна пастила без цукру.',
    shortDescRu: 'Подарочные боксы ягодного зефира на агар-агаре и натуральная пастила без сахара.',
    detailedAssortmentUk:
      'Подарункові коробки класичного крафтового зефіру на 6, 9, 12 та 24 штуки зі смаками смородини, малини, манго-маракуї та обліпихи, а також ягідна пастила без білого цукру.',
    detailedAssortmentRu:
      'Подарочные коробки классического крафтового зефира на 6, 9, 12 и 24 штуки со вкусами смородины, малины, манго-маракуйи и облепихи, а также ягодная пастила без белого сахара.',
    ingredientsUk: '100% натуральне фруктово-ягідне пюре, агар-агар, знижений вміст цукру, без штучних консервантів.',
    ingredientsRu: '100% натуральное фруктово-ягодное пюре, агар-агар, сниженное содержание сахара, без искусственных консервантов.',
    shelfLifeUk: '10–14 днів при кімнатній температурі',
    shelfLifeRu: '10–14 дней при комнатной температуре',
    imageUrl: 'https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?auto=format&fit=crop&w=1000&q=85',
    preferredMakerIds: ['charivnyi-zefir', 'zefiroly-dnipro', 'glam-zefyr', 'ginger-pastila-lviv'],
    customDirectUrls: {
      'charivnyi-zefir': 'https://www.charivnyi-zefir.com',
      'zefiroly-dnipro': 'https://zefiroly.com',
      'glam-zefyr': 'https://zefir.com.ua',
      'ginger-pastila-lviv': 'https://ginger.org.ua',
    },
  },
];

export const ALL_SECTION_VARIANTS: ProductVariantItem[] = [
  ...CHOCOLATE_VARIANTS,
  ...CAKE_VARIANTS,
  ...ZEFIR_VARIANTS,
];

export const SECTION_VARIANTS_MAP: Record<Exclude<MacroSectionId, 'home'>, ProductVariantItem[]> = {
  chocolate: CHOCOLATE_VARIANTS,
  cakes: CAKE_VARIANTS,
  zefir: ZEFIR_VARIANTS,
};
