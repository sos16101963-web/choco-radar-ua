'use client';

import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import type { CategorySlug } from '@/data/chocolateData';
import {
  MacroSectionId,
  ProductVariantItem,
  CHOCOLATE_VARIANTS,
  CAKE_VARIANTS,
  ZEFIR_VARIANTS,
  ALL_SECTION_VARIANTS,
} from '@/data/sectionVariants';
import {
  Search,
  CheckCircle2,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  MapPin,
  ChevronDown,
  ChevronUp,
  Phone,
  ShieldCheck,
  Filter,
  Sparkles,
  Crown,
  Gift,
  Instagram,
  Moon,
  Sun,
  Calculator,
  Heart,
  HelpCircle,
  Wand2,
  BookOpen,
  Maximize2,
  LayoutList,
  BarChart2,
  Share2,
  Check,
  Copy,
  X,
  Clock,
  SlidersHorizontal,
  Menu,
} from 'lucide-react';
import { trackMakerClick, trackQuickFilterClick, appendUtm } from '@/utils/analytics';
import { extractPhoneDigits, hasRuRoute, HOME_FAQ, SITE_URL } from '@/lib/siteConfig';
import {
  BLOG_PREVIEW_CARDS,
  BreadcrumbTrailItem,
  CatalogMaker,
  CatalogSummary,
  CITY_HUB_LINKS,
  cleanDisplayName,
  getLocalizedMakerField,
  getMakerCategoryUrl,
  HOME_SHOWCASE_PRODUCTS,
  Lang,
  localizeText,
  OCCASION_STORIES,
  POPULAR_SEO_SHORTCUTS,
  SeoRelatedLinkGroup,
  SeoStatsBanner,
} from '@/lib/homePreviewData';
import {
  getRecentMakers,
  getStoredFavorites,
  getStoredTheme,
  RecentMakerEntry,
  recordRecentMaker,
  saveStoredFavorites,
  saveStoredTheme,
  shareOrCopy,
} from '@/lib/uxStorage';
import OptimizedImage from './OptimizedImage';
import Breadcrumbs from './Breadcrumbs';
import BackToTopButton from './BackToTopButton';

const ChocoModalsAndDrawers = dynamic(() => import('./ChocoModalsAndDrawers'), {
  ssr: false,
});

const CommandPaletteModal = dynamic(() => import('./CommandPaletteModal'), {
  ssr: false,
});

export interface PageSeoOverride {
  h1Uk: string;
  h1Ru?: string;
  leadUk?: string;
  leadRu?: string;
  articleTitleUk?: string;
  articleTitleRu?: string;
  articleUk?: string;
  articleRu?: string;
  faqUk?: { q: string; a: string }[];
  faqRu?: { q: string; a: string }[];
  breadcrumbs?: BreadcrumbTrailItem[];
  statsBanner?: SeoStatsBanner;
  relatedLinks?: SeoRelatedLinkGroup[];
}

interface ChocoRadarAppProps {
  initialSection?: MacroSectionId;
  initialCategory?: CategorySlug;
  initialCity?: string;
  initialVariantId?: string;
  initialLang?: Lang;
  initialMakers: CatalogMaker[];
  catalogSummary: CatalogSummary;
  seoOverride?: PageSeoOverride;
}

const CATEGORY_SHORT_LABELS: Record<
  Exclude<CategorySlug, 'all'>,
  { uk: string; ru: string; emoji: string }
> = {
  'plytky-shokoladu': {
    uk: 'Плитка шоколаду, батончик',
    ru: 'Плитка шоколада, батончик',
    emoji: '🍫',
  },
  'korpusni-ta-rozmalovani-tsukerky': {
    uk: 'Цукерки ручної роботи',
    ru: 'Конфеты ручной работы',
    emoji: '🍬',
  },
  'shokoladni-kvity-ta-bukety': {
    uk: 'Шоколадні квіти і букет',
    ru: 'Шоколадные цветы и букеты',
    emoji: '🌹',
  },
  'malyna-ta-polunytsia-v-shokoladi': {
    uk: 'Малина і полуниця в шоколаді',
    ru: 'Малина и клубника в шоколаде',
    emoji: '🍓',
  },
  'horikhy-ta-sukhofrukty-v-shokoladi': {
    uk: 'Горіхи та сухофрукти',
    ru: 'Орехи и сухофрукты',
    emoji: '🌰',
  },
  'bez-tsukru-ta-vegan': {
    uk: 'Без цукру',
    ru: 'Без сахара',
    emoji: '🌿',
  },
  'solodoshchi-dlia-ditei': {
    uk: 'Для дітей',
    ru: 'Для детей',
    emoji: '🧸',
  },
  'kraftovyi-zefir-ta-bukety': {
    uk: 'Зефір та зефірні букети',
    ru: 'Зефир и зефирные букеты',
    emoji: '🌸',
  },
  'avtorski-torty-ta-deserty': {
    uk: 'Авторські торти і десерти',
    ru: 'Авторские торты и десерты',
    emoji: '🎂',
  },
};

function isCityMatch(m: CatalogMaker, cityId: string): boolean {
  if (cityId === 'all') return true;
  const needle = cityId.toLowerCase();
  const c = (m.city || '').toLowerCase();
  const r = (m.regionCity || '').toLowerCase();
  return c.includes(needle) || r.includes(needle);
}

function isDirectCityMatch(m: CatalogMaker, cityId: string): boolean {
  if (!cityId || cityId === 'all') return false;
  return (m.city || '').toLowerCase().includes(cityId.toLowerCase());
}

const CITY_TO_SEO_SLUG: Record<string, string> = {
  'Київ': 'kyiv',
  'Харків': 'kharkiv',
  'Львів': 'lviv',
  'Дніпро': 'dnipro',
  'Одеса': 'odesa',
  'Вінниця': 'vinnytsia',
  'Полтава': 'poltava',
  'Запоріжжя': 'zaporizhzhia',
  'Івано-Франківськ': 'ivano-frankivsk',
  'Черкаси': 'cherkasy',
  'Луцьк': 'lutsk-volyn',
};

const TOP5_SECTION_CITY_SLUGS = new Set(['kyiv', 'kharkiv', 'lviv', 'dnipro', 'odesa']);

const GEO_VARIANT_SLUGS = new Set([
  'bento-torty',
  'shokoladni-kvity',
  'zefirni-bukety',
  'dubaiskyi-shokolad',
  'dytiachi-torty',
  'tsukerky-ta-tryufeli',
]);

function formatCitiesButtonText(count: number, lang: 'uk' | 'ru'): string {
  if (lang === 'uk') {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod100 >= 11 && mod100 <= 19) return `Усі ${count} міст ▾`;
    if (mod10 === 1) return `Усі ${count} місто ▾`;
    if (mod10 >= 2 && mod10 <= 4) return `Усі ${count} міста ▾`;
    return `Усі ${count} міст ▾`;
  } else {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod100 >= 11 && mod100 <= 19) return `Все ${count} городов ▾`;
    if (mod10 === 1) return `Все ${count} город ▾`;
    if (mod10 >= 2 && mod10 <= 4) return `Все ${count} города ▾`;
    return `Все ${count} городов ▾`;
  }
}

function formatPhoneDisplay(phoneStr: string): string {
  if (!phoneStr) return '';
  const first = phoneStr.split(',')[0].trim();
  const openCount = (first.match(/\(/g) || []).length;
  const closeCount = (first.match(/\)/g) || []).length;
  if (openCount > closeCount) {
    const lastOpen = first.lastIndexOf('(');
    return first.substring(0, lastOpen).trim();
  }
  return first;
}

export default function ChocoRadarApp({
  initialSection = 'home',
  initialCategory = 'all',
  initialCity = 'all',
  initialVariantId,
  initialLang = 'uk',
  initialMakers,
  catalogSummary,
  seoOverride,
}: ChocoRadarAppProps) {
  const router = useRouter();
  const [lang, setLang] = useState<Lang>(initialLang);
  const [isDark, setIsDark] = useState(false);
  const [isVariantDropdownOpen, setIsVariantDropdownOpen] = useState(false);

  useEffect(() => {
    setLang(initialLang);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = initialLang;
    }
  }, [initialLang]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const qParam = params.get('q');
      if (qParam && qParam.trim() !== '') {
        setSearchQuery(qParam.trim());
      }
      const cityParam = params.get('city');
      if (cityParam && cityParam.trim() !== '') {
        setSelectedCity(cityParam.trim());
      }
      if (params.get('fav') === '1') {
        setIsFavoritesDrawerOpen(true);
      }
      if (initialLang === 'ru') {
        try {
          localStorage.setItem('crafo_lang', 'ru');
        } catch (e) {}
        return;
      }
      const qLang = params.get('lang');
      if (qLang === 'ru' || qLang === 'uk') {
        setLang(qLang);
        document.documentElement.lang = qLang;
        try {
          localStorage.setItem('crafo_lang', qLang);
        } catch (e) {}
      }
    }
  }, [initialLang]);

  const changeLanguage = (newLang: Lang) => {
    setLang(newLang);
    if (typeof window !== 'undefined') {
      document.documentElement.lang = newLang;
      try {
        localStorage.setItem('crafo_lang', newLang);
      } catch (e) {}

      const pathname = window.location.pathname || '/';
      if (newLang === 'ru') {
        const ukPath = pathname.replace(/^\/ru(?=\/|$)/, '') || '/';
        if (hasRuRoute(ukPath)) {
          router.push(ukPath === '/' ? '/ru' : `/ru${ukPath}`);
          return;
        }
      } else {
        if (pathname === '/ru' || pathname.startsWith('/ru/')) {
          const ukPath = pathname.replace(/^\/ru(?=\/|$)/, '') || '/';
          router.push(ukPath);
          return;
        }
      }
    }
  };

  const getLocalizedHref = (path: string) => {
    if (lang === 'ru' && hasRuRoute(path)) {
      return path === '/' ? '/ru' : `/ru${path}`;
    }
    return path;
  };

  // Active Section ('home' | 'chocolate' | 'cakes' | 'zefir')
  const derivedInitialSection: MacroSectionId =
    initialSection !== 'home'
      ? initialSection
      : initialCategory === 'avtorski-torty-ta-deserty'
      ? 'cakes'
      : initialCategory === 'kraftovyi-zefir-ta-bukety'
      ? 'zefir'
      : initialCategory !== 'all'
      ? 'chocolate'
      : 'home';

  const [activeSection, setActiveSection] = useState<MacroSectionId>(derivedInitialSection);

  // Initial variant within the section
  const getInitialVariantId = (sec: MacroSectionId, cat: CategorySlug): string => {
    if (sec === 'cakes') return CAKE_VARIANTS[0].id;
    if (sec === 'zefir') return ZEFIR_VARIANTS[0].id;
    const found = CHOCOLATE_VARIANTS.find((v) => v.categorySlug === cat);
    return found ? found.id : CHOCOLATE_VARIANTS[0].id;
  };

  const [selectedVariantId, setSelectedVariantId] = useState<string>(() =>
    initialVariantId || getInitialVariantId(derivedInitialSection, initialCategory)
  );

  useEffect(() => {
    if (initialVariantId) {
      setSelectedVariantId(initialVariantId);
      const found = ALL_SECTION_VARIANTS.find((v) => v.id === initialVariantId);
      if (found) {
        setSelectedCategory(found.categorySlug);
        setActiveSection(found.section);
      }
    }
  }, [initialVariantId]);

  // Filters
  type QuickFilterKey = 'sameDay' | 'novaPoshta' | 'under1000' | 'sugarFree';
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug>(
    initialCategory !== 'all'
      ? initialCategory
      : derivedInitialSection === 'cakes'
      ? 'avtorski-torty-ta-deserty'
      : derivedInitialSection === 'zefir'
      ? 'kraftovyi-zefir-ta-bukety'
      : 'plytky-shokoladu'
  );
  const [selectedCity, setSelectedCity] = useState<string>(initialCity);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeQuickFilters, setActiveQuickFilters] = useState<QuickFilterKey[]>([]);
  const [showAllMakers, setShowAllMakers] = useState<boolean>(false);
  const [visibleMakersCount, setVisibleMakersCount] = useState<number>(9);
  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(!seoOverride);

  useEffect(() => {
    setActiveQuickFilters([]);
  }, [activeSection]);

  const toggleQuickFilter = (key: QuickFilterKey) => {
    setActiveQuickFilters((prev) => {
      const exists = prev.includes(key);
      const next = exists ? prev.filter((item) => item !== key) : [...prev, key];
      trackQuickFilterClick(key, !exists, { section: activeSection, city: selectedCity });
      return next;
    });
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const cityParam = new URLSearchParams(window.location.search).get('city');
      if (cityParam && cityParam.trim() !== '') {
        setSelectedCity(cityParam.trim());
        return;
      }
    }
    setSelectedCity(initialCity);
  }, [initialCity]);

  const getSectionHref = (sec: Exclude<MacroSectionId, 'home'>) => {
    const fallbackPath = sec === 'chocolate' ? '/shokolad' : sec === 'cakes' ? '/torty' : '/zefir';
    if (!selectedCity || selectedCity === 'all') {
      return getLocalizedHref(fallbackPath);
    }
    const citySlug = CITY_TO_SEO_SLUG[selectedCity];
    if (citySlug) {
      if (sec === 'zefir') {
        return getLocalizedHref(
          TOP5_SECTION_CITY_SLUGS.has(citySlug) ? `/misto/${citySlug}/zefir` : `/misto/${citySlug}/zefirni-bukety`
        );
      }
      if (sec === 'cakes') {
        return getLocalizedHref(
          TOP5_SECTION_CITY_SLUGS.has(citySlug) ? `/misto/${citySlug}/torty` : `/misto/${citySlug}/bento-torty`
        );
      }
      return getLocalizedHref(
        TOP5_SECTION_CITY_SLUGS.has(citySlug) ? `/misto/${citySlug}/shokolad` : `/misto/${citySlug}/dubaiskyi-shokolad`
      );
    }
    return `${getLocalizedHref(fallbackPath)}?city=${encodeURIComponent(selectedCity)}`;
  };

  const getVariantUrl = (variant: ProductVariantItem) => {
    const sectionPath =
      variant.section === 'chocolate'
        ? '/shokolad'
        : variant.section === 'cakes'
        ? '/torty'
        : '/zefir';
    if (selectedCity && selectedCity !== 'all') {
      const citySlug = CITY_TO_SEO_SLUG[selectedCity];
      if (citySlug && GEO_VARIANT_SLUGS.has(variant.slug)) {
        return getLocalizedHref(`/misto/${citySlug}/${variant.slug}`);
      }
      return `${getLocalizedHref(`${sectionPath}/${variant.slug}`)}?city=${encodeURIComponent(selectedCity)}`;
    }
    return getLocalizedHref(`${sectionPath}/${variant.slug}`);
  };

  // RIGHT SLIDE-OVER DRAWERS (Шторки справа — стандарт 2027)
  const [isAssortmentDrawerOpen, setIsAssortmentDrawerOpen] = useState<boolean>(false);
  const [drawerSectionTab, setDrawerSectionTab] = useState<Exclude<MacroSectionId, 'home'>>(
    derivedInitialSection === 'home' ? 'chocolate' : derivedInitialSection
  );
  const [isSommelierDrawerOpen, setIsSommelierDrawerOpen] = useState<boolean>(false);

  // Favorites & Modals
  const [favoriteMakerIds, setFavoriteMakerIds] = useState<string[]>([]);
  const [recentMakers, setRecentMakers] = useState<RecentMakerEntry[]>([]);
  const [sortMode, setSortMode] = useState<'recommended' | 'rating'>('recommended');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  useEffect(() => {
    setVisibleMakersCount(9);
  }, [activeSection, selectedVariantId, selectedCity, searchQuery, onlyFavorites, activeQuickFilters]);
  const [expandedMakerIds, setExpandedMakerIds] = useState<string[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isFavoritesDrawerOpen, setIsFavoritesDrawerOpen] = useState(false);
  const [showcaseTab, setShowcaseTab] = useState<'all' | 'chocolate' | 'cakes' | 'zefir'>('all');
  const [selectedStory, setSelectedStory] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedPhoneMakerId, setCopiedPhoneMakerId] = useState<string | null>(null);

  const hasHydratedRef = useRef(false);
  const toastTimerRef = useRef<number | null>(null);
  const variantDropdownRef = useRef<HTMLDivElement>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(toastTimerRef.current);
    }
    if (typeof window !== 'undefined') {
      toastTimerRef.current = window.setTimeout(() => {
        setToastMessage(null);
      }, 2400);
    }
  }, []);

  useEffect(() => {
    setFavoriteMakerIds(getStoredFavorites());
    setRecentMakers(getRecentMakers());
    if (getStoredTheme() === 'dark') {
      setIsDark(true);
    }
    hasHydratedRef.current = true;
    return () => {
      if (toastTimerRef.current !== null && typeof window !== 'undefined') {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', isDark);
      document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
    }
    if (hasHydratedRef.current) {
      saveStoredTheme(isDark);
    }
  }, [isDark]);

  // Modals (lazy-loaded overlay triggers)
  const [activeMakerModal, setActiveMakerModal] = useState<CatalogMaker | null>(null);
  const [isTenderModalOpen, setIsTenderModalOpen] = useState(false);
  const [isAddMakerModalOpen, setIsAddMakerModalOpen] = useState(false);
  const [isMethodologyModalOpen, setIsMethodologyModalOpen] = useState(false);
  const [isCitySelectorModalOpen, setIsCitySelectorModalOpen] = useState(false);
  const [isMakerStatsModalOpen, setIsMakerStatsModalOpen] = useState(false);
  const [statsModalMaker, setStatsModalMaker] = useState<CatalogMaker | null>(null);
  const [tenderCategory, setTenderCategory] = useState<'cake' | 'zefir' | 'chocolate' | 'corporate'>('cake');
  const [selectedPlanForModal, setSelectedPlanForModal] = useState<string>('PRO Майстерня');

  const hasAnyOverlayOpen = Boolean(
    isAssortmentDrawerOpen ||
      isSommelierDrawerOpen ||
      isFavoritesDrawerOpen ||
      activeMakerModal ||
      isTenderModalOpen ||
      isMethodologyModalOpen ||
      isCitySelectorModalOpen ||
      isAddMakerModalOpen ||
      isMakerStatsModalOpen
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
        return;
      }

      if (e.key === '/') {
        const el = document.activeElement as HTMLElement | null;
        const tag = el?.tagName;
        const isTyping =
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          Boolean(el?.isContentEditable);
        if (!isTyping) {
          e.preventDefault();
          setIsSearchOpen(true);
        }
        return;
      }

      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsMobileMenuOpen(false);
        setIsVariantDropdownOpen(false);
        setIsAssortmentDrawerOpen(false);
        setIsSommelierDrawerOpen(false);
        setIsFavoritesDrawerOpen(false);
        setActiveMakerModal(null);
        setIsTenderModalOpen(false);
        setIsAddMakerModalOpen(false);
        setIsMethodologyModalOpen(false);
        setIsCitySelectorModalOpen(false);
        setIsMakerStatsModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        isVariantDropdownOpen &&
        variantDropdownRef.current &&
        !variantDropdownRef.current.contains(e.target as Node)
      ) {
        setIsVariantDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isVariantDropdownOpen]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.body.style.overflow = hasAnyOverlayOpen || isSearchOpen || isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [hasAnyOverlayOpen, isSearchOpen, isMobileMenuOpen]);

  // Macro Pillar counts (computed on server in catalogSummary)
  const {
    totalMakersCount,
    chocolateMakersCount,
    cakeMakersCount,
    zefirMakersCount,
    popularCities,
  } = catalogSummary;

  // Current active variant object
  const currentVariantsList = useMemo(() => {
    if (activeSection === 'cakes') return CAKE_VARIANTS;
    if (activeSection === 'zefir') return ZEFIR_VARIANTS;
    return CHOCOLATE_VARIANTS;
  }, [activeSection]);

  const activeVariant: ProductVariantItem = useMemo(() => {
    return (
      currentVariantsList.find((v) => v.id === selectedVariantId) || currentVariantsList[0]
    );
  }, [currentVariantsList, selectedVariantId]);

  const citySectionCounts = useMemo(() => {
    if (selectedCity === 'all') return null;
    const cityMakers = initialMakers.filter((m) => isCityMatch(m, selectedCity));
    const chocolate = cityMakers.filter(
      (m) =>
        m.segment === 'bean-to-bar' ||
        m.segment === 'chocolatier-bonbons' ||
        m.segment === 'healthy-vegan' ||
        m.segment === 'flowers-berries-nuts' ||
        m.categories.some(
          (cat) => cat !== 'avtorski-torty-ta-deserty' && cat !== 'kraftovyi-zefir-ta-bukety'
        )
    ).length;
    const cakes = cityMakers.filter((m) =>
      m.categories.includes('avtorski-torty-ta-deserty')
    ).length;
    const zefir = cityMakers.filter((m) =>
      m.categories.includes('kraftovyi-zefir-ta-bukety')
    ).length;
    return { chocolate, cakes, zefir };
  }, [initialMakers, selectedCity]);

  const activeRubricTotal = useMemo(() => {
    if (activeSection === 'home') return totalMakersCount;
    return initialMakers.filter((m) => m.categories.includes(activeVariant.categorySlug)).length;
  }, [activeSection, activeVariant.categorySlug, initialMakers, totalMakersCount]);

  const cityCountsForModal = useMemo(() => {
    if (activeSection === 'home') return undefined;
    const counts: Record<string, number> = {};
    const targetCat = activeVariant.categorySlug;
    popularCities.forEach((c) => {
      counts[c.id] =
        c.id === 'all'
          ? activeRubricTotal
          : initialMakers.filter(
              (m) => m.categories.includes(targetCat) && isCityMatch(m, c.id)
            ).length;
    });
    return counts;
  }, [activeSection, activeVariant.categorySlug, activeRubricTotal, initialMakers, popularCities]);

  // Switch section helper
  const handleSelectSection = (sec: MacroSectionId) => {
    setActiveSection(sec);
    setShowAllMakers(false);
    if (sec === 'chocolate') {
      setSelectedVariantId(CHOCOLATE_VARIANTS[0].id);
      setSelectedCategory('plytky-shokoladu');
      setDrawerSectionTab('chocolate');
    } else if (sec === 'cakes') {
      setSelectedVariantId(CAKE_VARIANTS[0].id);
      setSelectedCategory('avtorski-torty-ta-deserty');
      setDrawerSectionTab('cakes');
    } else if (sec === 'zefir') {
      setSelectedVariantId(ZEFIR_VARIANTS[0].id);
      setSelectedCategory('kraftovyi-zefir-ta-bukety');
      setDrawerSectionTab('zefir');
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Select specific product variant
  const handleSelectVariant = (variant: ProductVariantItem) => {
    setActiveSection(variant.section);
    setDrawerSectionTab(variant.section);
    setSelectedVariantId(variant.id);
    setSelectedCategory(variant.categorySlug);
    setShowAllMakers(false);
    setIsAssortmentDrawerOpen(false);
  };

  const toggleFavoriteMaker = (id: string) => {
    setFavoriteMakerIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      saveStoredFavorites(next);
      showToast(
        exists
          ? lang === 'uk'
            ? 'Видалено з обраного'
            : 'Удалено из избранного'
          : lang === 'uk'
          ? 'Додано в обране ❤️'
          : 'Добавлено в избранное ❤️'
      );
      return next;
    });
  };

  const clearFavorites = () => {
    saveStoredFavorites([]);
    setFavoriteMakerIds([]);
    setOnlyFavorites(false);
    showToast(lang === 'uk' ? 'Список обраного очищено' : 'Список избранного очищен');
  };

  const openMakerPreview = (maker: CatalogMaker) => {
    setActiveMakerModal(maker);
    setRecentMakers(
      recordRecentMaker({
        id: maker.id,
        slug: maker.slug,
        name: maker.name,
        city: maker.city,
        imageUrl: maker.imageUrl,
      })
    );
  };

  const handleShareMaker = async (maker: CatalogMaker) => {
    const res = await shareOrCopy({
      title: cleanDisplayName(getLocalizedMakerField(maker, 'name', lang)),
      text: getLocalizedMakerField(maker, 'specialty', lang),
      url: `${SITE_URL}${lang === 'ru' ? '/ru' : ''}/maysternya/${maker.slug}`,
    });
    if (res === 'shared') {
      showToast(lang === 'uk' ? 'Посиланням поділилися ✓' : 'Поделились ссылкой ✓');
    } else if (res === 'copied') {
      showToast(lang === 'uk' ? 'Посилання на майстерню скопійовано ✓' : 'Ссылка на мастерскую скопирована ✓');
    }
  };

  const handleCopyPhone = async (maker: CatalogMaker) => {
    const cleanPhone = formatPhoneDisplay(maker.phone);
    if (!cleanPhone || typeof navigator === 'undefined' || !navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(cleanPhone);
      setCopiedPhoneMakerId(maker.id);
      showToast(lang === 'uk' ? 'Номер скопійовано ✓' : 'Номер скопирован ✓');
      window.setTimeout(() => {
        setCopiedPhoneMakerId((curr) => (curr === maker.id ? null : curr));
      }, 2200);
    } catch {
      // Clipboard blocked
    }
  };

  const toggleMakerExpand = (id: string) => {
    setExpandedMakerIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Base Filtered Makers (category + city + search + favorites) before Quick Buyer Filters
  const baseFilteredMakers = useMemo(() => {
    const targetCategory = activeVariant.categorySlug;

    return initialMakers.filter((m) => {
      if (onlyFavorites && !favoriteMakerIds.includes(m.id)) return false;
      if (!m.categories.includes(targetCategory)) return false;

      if (!isCityMatch(m, selectedCity)) {
        return false;
      }

      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const match =
          m.name.toLowerCase().includes(q) ||
          m.city.toLowerCase().includes(q) ||
          m.specialty.toLowerCase().includes(q) ||
          m.description.toLowerCase().includes(q) ||
          (m.ru?.name && m.ru.name.toLowerCase().includes(q)) ||
          (m.ru?.city && m.ru.city.toLowerCase().includes(q)) ||
          (m.ru?.specialty && m.ru.specialty.toLowerCase().includes(q)) ||
          (m.ru?.description && m.ru.description.toLowerCase().includes(q)) ||
          m.websiteUrl.toLowerCase().includes(q) ||
          (m.instagramHandle && m.instagramHandle.toLowerCase().includes(q));
        if (!match) return false;
      }
      return true;
    });
  }, [initialMakers, activeVariant, onlyFavorites, favoriteMakerIds, selectedCity, searchQuery]);

  const quickFilterCounts = useMemo(
    () => ({
      sameDay: baseFilteredMakers.filter((m) => m.isSameDay).length,
      novaPoshta: baseFilteredMakers.filter((m) => m.hasNovaPoshta).length,
      under1000: baseFilteredMakers.filter((m) => m.isUnder1000).length,
      sugarFree: baseFilteredMakers.filter((m) => m.isSugarFree).length,
    }),
    [baseFilteredMakers]
  );

  // Filtered & Ranked Makers for the active variant (Top 3 Main Producers first!)
  const filteredMakers = useMemo(() => {
    const targetCategory = activeVariant.categorySlug;
    const preferredIds = activeVariant.preferredMakerIds || [];

    return baseFilteredMakers
      .filter((m) => {
        if (activeQuickFilters.includes('sameDay') && !m.isSameDay) return false;
        if (activeQuickFilters.includes('novaPoshta') && !m.hasNovaPoshta) return false;
        if (activeQuickFilters.includes('under1000') && !m.isUnder1000) return false;
        if (activeQuickFilters.includes('sugarFree') && !m.isSugarFree) return false;
        return true;
      })
      .sort((a, b) => {
      // 0. When a specific city is selected, makers physically located in this city come FIRST!
      if (selectedCity !== 'all') {
        const aDirect = isDirectCityMatch(a, selectedCity);
        const bDirect = isDirectCityMatch(b, selectedCity);
        if (aDirect && !bDirect) return -1;
        if (!aDirect && bDirect) return 1;
      }

      if (sortMode === 'rating') {
        if (b.rating !== a.rating) return b.rating - a.rating;
      }

      // 1. Crafo.com.ua is ALWAYS #1 in chocolate categories (if in all cities or if matching city)
      if (activeSection === 'chocolate') {
        if (a.id === 'crafo-kharkiv') return -1;
        if (b.id === 'crafo-kharkiv') return 1;
      }
      // 2. Curated preferred makers for this specific product variant
      const aPrefIdx = preferredIds.indexOf(a.id);
      const bPrefIdx = preferredIds.indexOf(b.id);
      if (aPrefIdx !== -1 && bPrefIdx !== -1) return aPrefIdx - bPrefIdx;
      if (aPrefIdx !== -1) return -1;
      if (bPrefIdx !== -1) return 1;

      // 3. Makers with verified direct category links first
      const aHasDirect = !!getMakerCategoryUrl(a, targetCategory);
      const bHasDirect = !!getMakerCategoryUrl(b, targetCategory);
      if (aHasDirect && !bHasDirect) return -1;
      if (!aHasDirect && bHasDirect) return 1;

      return b.rating - a.rating;
    });
  }, [
    baseFilteredMakers,
    activeVariant,
    activeSection,
    sortMode,
    selectedCity,
    activeQuickFilters,
  ]);

  // Top 3 Flagship Makers for Home Page preview (filters by searchQuery or city if selected)
  const homeTop3Makers = useMemo(() => {
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return initialMakers.filter(
        (m) =>
          (selectedCity === 'all' || isCityMatch(m, selectedCity)) &&
          (m.name.toLowerCase().includes(q) ||
            m.city.toLowerCase().includes(q) ||
            m.specialty.toLowerCase().includes(q) ||
            m.description.toLowerCase().includes(q))
      )
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 6);
    }
    if (selectedCity === 'all') {
      const ids = ['crafo-kharkiv', 'orikhivska-lviv', 'piolli-zefir'];
      return ids
        .map((id) => initialMakers.find((m) => m.id === id))
        .filter((m): m is CatalogMaker => !!m);
    }
    return initialMakers.filter((m) => isCityMatch(m, selectedCity))
      .sort((a, b) => {
        // Direct city match comes first
        const aDirect = isDirectCityMatch(a, selectedCity);
        const bDirect = isDirectCityMatch(b, selectedCity);
        if (aDirect && !bDirect) return -1;
        if (!aDirect && bDirect) return 1;

        if (a.id === 'crafo-kharkiv') return -1;
        if (b.id === 'crafo-kharkiv') return 1;
        return b.rating - a.rating;
      })
      .slice(0, 3);
  }, [initialMakers, selectedCity, searchQuery]);

  const getMakerHeaderStyle = (maker: CatalogMaker) => {
    if (maker.segment === 'custom-cakes-pastry') {
      return {
        gradient: 'linear-gradient(135deg, #B87A28 0%, #8C5A16 100%)',
        emoji: '🎂',
        pill: lang === 'uk' ? 'Торти та десерти' : 'Торты и десерты',
      };
    }
    if (maker.segment === 'craft-zefir-pastila') {
      return {
        gradient: 'linear-gradient(135deg, #e0a866 0%, #B87A28 100%)',
        emoji: '🌸',
        pill: lang === 'uk' ? 'Крафтовий зефір' : 'Крафтовый зефир',
      };
    }
    if (maker.segment === 'flowers-berries-nuts') {
      return {
        gradient: 'linear-gradient(135deg, #b53f61 0%, #5a182c 100%)',
        emoji: '🌹',
        pill: lang === 'uk' ? 'Квіти та ягоди в шоколаді' : 'Цветы и ягоды в шоколаде',
      };
    }
    if (maker.segment === 'healthy-vegan') {
      return {
        gradient: 'linear-gradient(135deg, #3c7a47 0%, #1d3f24 100%)',
        emoji: '🌿',
        pill: lang === 'uk' ? 'Без цукру • Для дітей' : 'Без сахара • Для детей',
      };
    }
    return {
      gradient: 'linear-gradient(135deg, #7a4a2b 0%, #1E120D 100%)',
      emoji: '🍫',
      pill: lang === 'uk' ? 'Плитка шоколаду, батончик' : 'Плитка шоколада, батончик',
    };
  };

  // Render Maker Card (Clean, high-conversion 2027 card)
  const renderMakerCard = (maker: CatalogMaker, rankIndex?: number) => {
    const isExpanded = expandedMakerIds.includes(maker.id);
    const isLeader = maker.id === 'crafo-kharkiv';
    const isFav = favoriteMakerIds.includes(maker.id);
    const headerMeta = getMakerHeaderStyle(maker);

    const effectiveCategory =
      activeSection !== 'home' ? activeVariant.categorySlug : maker.mainCategory;
    const customVariantUrl = activeVariant.customDirectUrls?.[maker.id];
    const categoryDirectUrl = customVariantUrl || getMakerCategoryUrl(maker, effectiveCategory);
    const directDestinationUrl = categoryDirectUrl || maker.websiteUrl;

    const cleanDomain = directDestinationUrl
      .replace('https://www.', '')
      .replace('https://', '')
      .replace(/\/$/, '');

    const activeVariantShortName =
      activeSection !== 'home'
        ? lang === 'uk'
          ? activeVariant.titleUk
          : activeVariant.titleRu
        : lang === 'uk'
        ? CATEGORY_SHORT_LABELS[effectiveCategory]?.uk
        : CATEGORY_SHORT_LABELS[effectiveCategory]?.ru;

    const phoneNum = extractPhoneDigits(maker.phone);
    const extraInstaUrl =
      maker.instagramHandle && !cleanDomain.includes('instagram.com')
        ? `https://instagram.com/${maker.instagramHandle.replace(/^@/, '')}`
        : null;

    return (
      <article
        key={maker.id}
        className={`group relative flex flex-col h-full overflow-hidden rounded-2xl border transition-all duration-200 ${
          isDark
            ? 'bg-[#1D1511] border-[#33261F] hover:border-[#D9A24A]/60'
            : selectedCity !== 'all' && isDirectCityMatch(maker, selectedCity)
            ? 'bg-white border-[#B87A28] ring-1 ring-[#B87A28]/25 shadow-crisp hover:shadow-crispHover'
            : 'bg-white border-[#EAE1D5] shadow-crisp hover:shadow-crispHover hover:border-[#D9A24A]'
        }`}
      >
        {/* Top Visual Showcase (max 2 overlays: rating + heart) */}
        <div
          className={`relative h-52 overflow-hidden cursor-pointer ${
            isDark ? 'bg-[#261B15]' : 'bg-[#FDF8F1]'
          }`}
          onClick={() => openMakerPreview(maker)}
        >
          {maker.imageUrl ? (
            <OptimizedImage
              src={maker.imageUrl}
              alt={cleanDisplayName(getLocalizedMakerField(maker, 'name', lang))}
              fill
              priority={rankIndex === 0}
              sizes="(max-width: 768px) 100vw, 33vw"
              fallbackWidth={560}
              className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-5xl opacity-35 select-none">
              {headerMeta.emoji}
            </div>
          )}

          {/* Top Left Rating Pill (crisp opaque white + gold star) */}
          <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-white border border-[#EAE1D5] px-2.5 py-1 text-[11px] font-bold text-[#1E120D] shadow-sm">
            <svg className="w-3.5 h-3.5 fill-[#D9A24A]" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span>{maker.rating}</span>
            {maker.reviewsCount ? (
              <span className="font-medium text-[#574D46]">({maker.reviewsCount})</span>
            ) : null}
          </span>

          {/* Top Right Favorite Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleFavoriteMaker(maker.id);
            }}
            aria-label={
              isFav
                ? lang === 'uk'
                  ? 'Видалити з обраного'
                  : 'Удалить из избранного'
                : lang === 'uk'
                ? 'Додати в обране'
                : 'Добавить в избранное'
            }
            className={`absolute right-3 top-3 z-10 w-8 h-8 rounded-full flex items-center justify-center border shadow-sm transition active:scale-95 ${
              isFav
                ? 'bg-white border-[#EAE1D5] text-[#B87A28]'
                : 'bg-white border-[#EAE1D5] text-[#574D46] hover:text-[#B87A28]'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFav ? 'fill-[#B87A28]' : ''}`} />
          </button>
        </div>

        {/* Card Body */}
        <div className="flex flex-1 flex-col gap-2.5 p-5">
          {/* Gold TOP badge + Verified Maker above title */}
          <div className="flex items-center gap-2 text-[11px] font-semibold flex-wrap">
            {rankIndex !== undefined && rankIndex < 3 && (
              <span className="text-[#B87A28]">
                ТОП-{rankIndex + 1} · {lang === 'uk' ? 'Вибір редакції' : 'Выбор редакции'}
              </span>
            )}
            {rankIndex !== undefined && rankIndex < 3 && (
              <span aria-hidden="true" className={isDark ? 'text-white/25' : 'text-[#EAE1D5]'}>
                •
              </span>
            )}
            <span className={`inline-flex items-center gap-1 ${isDark ? 'text-[#C5B9AE]' : 'text-[#574D46]'}`}>
              <CheckCircle2 className="w-3.5 h-3.5 text-[#B87A28] shrink-0" />
              <span>{lang === 'uk' ? 'Перевірений виробник' : 'Проверенный производитель'}</span>
            </span>
          </div>

          <div>
            {/* Full Workshop Name (no truncation) */}
            <h3 className="font-serif text-lg font-semibold leading-snug">
              <Link
                href={`${lang === 'ru' ? '/ru' : ''}/maysternya/${maker.slug}`}
                onClick={() =>
                  setRecentMakers(
                    recordRecentMaker({
                      id: maker.id,
                      slug: maker.slug,
                      name: maker.name,
                      city: maker.city,
                      imageUrl: maker.imageUrl,
                    })
                  )
                }
                className="hover:text-[#B87A28] transition-colors"
              >
                {cleanDisplayName(getLocalizedMakerField(maker, 'name', lang))}
              </Link>
            </h3>
            <p
              className={`mt-1 text-xs font-medium ${
                isDark ? 'text-[#C5B9AE]' : 'text-[#574D46]'
              }`}
            >
              {getLocalizedMakerField(maker, 'city', lang)}
            </p>
          </div>

          <p
            className={`line-clamp-3 text-xs sm:text-[13px] leading-relaxed ${
              isDark ? 'text-[#C5B9AE]' : 'text-[#574D46]'
            }`}
          >
            {getLocalizedMakerField(maker, maker.description ? 'description' : 'specialty', lang)}
          </p>

          {/* Phone & Price Range */}
          <div className="flex items-center justify-between gap-2 pt-1 text-xs">
            {phoneNum ? (
              <a
                href={`tel:${maker.phone.split(',')[0].replace(/[^\d+]/g, '')}`}
                onClick={() => trackMakerClick(maker.id, 'phone', { category: effectiveCategory, city: maker.city })}
                className={`font-medium truncate hover:text-[#B87A28] ${
                  isDark ? 'text-[#FDF8F1]' : 'text-[#1E120D]'
                }`}
              >
                {formatPhoneDisplay(maker.phone)}
              </a>
            ) : (
              <span className={`font-medium truncate ${isDark ? 'text-[#C5B9AE]' : 'text-[#574D46]'}`}>
                {lang === 'uk' ? 'Доставка по Україні' : 'Доставка по Украине'}
              </span>
            )}
            {maker.priceMin ? (
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold shrink-0 whitespace-nowrap ${
                  isDark
                    ? 'bg-[#2C1F15] text-[#E6BE7A]'
                    : 'bg-[#FDF3E3] text-[#8C5A16]'
                }`}
              >
                {maker.priceMax && maker.priceMax > maker.priceMin
                  ? `${maker.priceMin}–${maker.priceMax} грн`
                  : lang === 'uk'
                  ? `від ${maker.priceMin} грн`
                  : `от ${maker.priceMin} грн`}
              </span>
            ) : (
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium shrink-0 whitespace-nowrap border ${
                  isDark
                    ? 'border-[#332A24] bg-[#1D1612] text-[#B8ABA0]'
                    : 'border-[#EAE1D5] bg-[#FAF6F0] text-[#6E6259]'
                }`}
              >
                {lang === 'uk' ? 'Прайс на сайті' : 'Прайс на сайте'}
              </span>
            )}
          </div>

          {isExpanded && (
            <div
              className={`pt-3 mt-1 border-t space-y-2 text-xs ${
                isDark ? 'border-[#2E2621] text-[#FDF8F1]' : 'border-[#EAE1D5] text-[#1E120D]'
              }`}
            >
              <p className="leading-relaxed">{getLocalizedMakerField(maker, 'description', lang)}</p>
              <div
                className={`rounded-xl p-3 space-y-1.5 ${
                  isDark ? 'bg-[#14100E]' : 'bg-[#F8F7F4]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <strong>{lang === 'uk' ? 'Телефон:' : 'Телефон:'}</strong>{' '}
                    {phoneNum && !maker.phone.startsWith('Замовлення') ? (
                      <a
                        href={`tel:+${phoneNum}`}
                        onClick={() =>
                          trackMakerClick(maker.id, 'phone', {
                            category: effectiveCategory,
                            city: maker.city,
                          })
                        }
                        className="font-semibold hover:text-[#B87A28] hover:underline"
                      >
                        {formatPhoneDisplay(maker.phone)}
                      </a>
                    ) : (
                      <span>{localizeText(maker.phone, lang)}</span>
                    )}
                  </div>
                  {phoneNum && !maker.phone.startsWith('Замовлення') && (
                    <button
                      type="button"
                      onClick={() => handleCopyPhone(maker)}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold border transition ${
                        isDark
                          ? 'border-[#3A312B] bg-[#211B17] text-[#FDF8F1]'
                          : 'border-[#D6D3CD] bg-white text-[#1E120D] hover:border-[#1E120D]'
                      }`}
                    >
                      {copiedPhoneMakerId === maker.id ? (
                        <>
                          <Check className="w-3 h-3 text-[#2F6F4E]" />
                          <span>{lang === 'uk' ? 'Скопійовано' : 'Скопировано'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>{lang === 'uk' ? 'Копіювати' : 'Копировать'}</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
                {maker.address && (
                  <div>
                    <strong>{lang === 'uk' ? 'Адреса:' : 'Адрес:'}</strong>{' '}
                    {getLocalizedMakerField(maker, 'address', lang)}
                  </div>
                )}
                <div>
                  <strong>{lang === 'uk' ? 'Доставка:' : 'Доставка:'}</strong>{' '}
                  {getLocalizedMakerField(maker, 'shippingNote', lang)}
                </div>
              </div>

              <div className="pt-1 flex items-center justify-between gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => handleShareMaker(maker)}
                  className="text-[11px] font-semibold text-[#574D46] dark:text-[#A89F96] hover:text-[#1E120D] inline-flex items-center gap-1"
                >
                  <Share2 className="w-3 h-3" />
                  <span>{lang === 'uk' ? 'Поділитися' : 'Поделиться'}</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setStatsModalMaker(maker);
                    setIsMakerStatsModalOpen(true);
                  }}
                  aria-label={lang === 'uk' ? 'Статистика майстерні' : 'Статистика мастерской'}
                  className="text-[11px] text-[#574D46] dark:text-[#A89F96] hover:text-[#B87A28] flex items-center gap-1 transition"
                >
                  <BarChart2 className="w-3 h-3" />
                  <span>{lang === 'uk' ? 'Статистика майстерні' : 'Статистика мастерской'}</span>
                </button>
              </div>
            </div>
          )}

          {/* Direct Action Buttons: Honest split (Internal Profile vs External Site) */}
          <div className="mt-auto flex flex-col gap-2 pt-2.5 border-t border-[#EAE1D5] dark:border-[#2E2621] min-w-0">
            <div className="flex items-center gap-2 min-w-0">
              <Link
                href={`${lang === 'ru' ? '/ru' : ''}/maysternya/${maker.slug}`}
                onClick={() =>
                  setRecentMakers(
                    recordRecentMaker({
                      id: maker.id,
                      slug: maker.slug,
                      name: maker.name,
                      city: maker.city,
                      imageUrl: maker.imageUrl,
                    })
                  )
                }
                className="flex-1 min-w-0 inline-flex items-center justify-center gap-1.5 rounded-full btn-primary-2027 px-3.5 py-2.5 text-xs sm:text-[13px] font-semibold transition whitespace-nowrap"
              >
                <span className="truncate">
                  {lang === 'uk' ? 'Профіль та ціни' : 'Профиль и цены'}
                </span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </Link>

              <a
                href={appendUtm(directDestinationUrl, maker.id)}
                onClick={() => {
                  const clickType = cleanDomain.includes('instagram.com') ? 'instagram' : 'website';
                  trackMakerClick(maker.id, clickType, { category: effectiveCategory, city: maker.city });
                }}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 rounded-full px-3 py-2.5 text-xs font-semibold border transition shrink-0 whitespace-nowrap ${
                  isDark ? 'dark-btn-glass-pill' : 'btn-glass-pill'
                }`}
                title={lang === 'uk' ? 'На сайт майстерні' : 'На сайт мастерской'}
              >
                <span>
                  {cleanDomain.includes('instagram.com')
                    ? 'Instagram'
                    : lang === 'uk'
                    ? 'На сайт'
                    : 'На сайт'}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>

              <button
                type="button"
                onClick={() => toggleMakerExpand(maker.id)}
                aria-label={
                  isExpanded
                    ? lang === 'uk'
                      ? 'Згорнути детальну інформацію'
                      : 'Свернуть подробную информацию'
                    : lang === 'uk'
                    ? 'Розгорнути детальну інформацію'
                    : 'Развернуть подробную информацию'
                }
                className={`w-9 h-9 rounded-full inline-flex items-center justify-center border transition shrink-0 ${
                  isDark ? 'dark-btn-glass-pill' : 'btn-glass-pill'
                }`}
              >
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Lively Branded Messenger Pills (crisp white + authentic colored SVG icons) */}
            <div className="mt-1 pt-2.5 border-t border-[#EAE1D5] dark:border-[#33261F] flex items-center gap-1.5 min-h-[30px] text-[11px] font-semibold overflow-x-auto no-scrollbar whitespace-nowrap">
              {phoneNum && !maker.phone.startsWith('Замовлення') ? (
                <>
                  <a
                    href={`viber://chat?number=%2B${phoneNum}`}
                    onClick={() => trackMakerClick(maker.id, 'viber', { category: effectiveCategory, city: maker.city })}
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 border transition ${
                      isDark
                        ? 'bg-[#211712] border-[#3A2B24] text-[#FDF8F1] hover:border-[#7360F2]'
                        : 'bg-white border-[#EAE1D5] text-[#1E120D] hover:border-[#7360F2]'
                    }`}
                  >
                    <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="#7360F2" aria-hidden="true">
                      <path d="M11.4 0C5.5 0 .7 4.4.7 10.1c0 3 1.3 5.7 3.5 7.6v4.6l4.3-2.4c.9.3 1.9.4 2.9.4 5.9 0 10.7-4.4 10.7-10.1C22.1 4.4 17.3 0 11.4 0zm5.3 14.3c-.2.7-1.2 1.3-1.7 1.4-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 .9-2.2.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.4.2.5.7 1.8.8 1.9.1.1.1.3 0 .5-.1.2-.2.3-.3.4-.1.1-.3.3-.4.4-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.2.7-.1.3.1 1.7.8 2 1 .3.1.5.2.6.4.1.2.1.8-.1 1.4z" />
                    </svg>
                    <span>Viber</span>
                  </a>
                  <a
                    href={`https://t.me/+${phoneNum}`}
                    onClick={() => trackMakerClick(maker.id, 'telegram', { category: effectiveCategory, city: maker.city })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 border transition ${
                      isDark
                        ? 'bg-[#211712] border-[#3A2B24] text-[#FDF8F1] hover:border-[#229ED9]'
                        : 'bg-white border-[#EAE1D5] text-[#1E120D] hover:border-[#229ED9]'
                    }`}
                  >
                    <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="#229ED9" aria-hidden="true">
                      <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.56 8.16l-1.94 9.15c-.14.65-.53.81-1.08.5l-2.98-2.2-1.44 1.38c-.16.16-.29.29-.6.29l.21-3.04 5.53-5c.24-.21-.05-.33-.37-.12l-6.84 4.3-2.95-.92c-.64-.2-.65-.64.13-.95l11.53-4.44c.53-.2 1 .12.8 1.05z" />
                    </svg>
                    <span>Telegram</span>
                  </a>
                </>
              ) : (
                <span className={isDark ? 'text-[#C5B9AE]' : 'text-[#574D46]'}>
                  {lang === 'uk' ? 'Замовлення через сайт або Direct' : 'Заказ через сайт или Direct'}
                </span>
              )}
              {extraInstaUrl && (
                <a
                  href={appendUtm(extraInstaUrl, maker.id)}
                  onClick={() => trackMakerClick(maker.id, 'instagram', { category: effectiveCategory, city: maker.city })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 border transition ${
                    isDark
                      ? 'bg-[#211712] border-[#3A2B24] text-[#FDF8F1] hover:border-[#E1306C]'
                      : 'bg-white border-[#EAE1D5] text-[#1E120D] hover:border-[#E1306C]'
                  }`}
                >
                  <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="#E1306C" aria-hidden="true">
                    <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.22.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.05.41 2.22.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.22-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.05.36-2.22.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.22-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.05-.41-2.22C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.22.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.05-.36 2.22-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.86 5.86 0 00-2.12 1.38A5.86 5.86 0 00.63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.12a5.86 5.86 0 002.12 1.38c.76.3 1.64.5 2.91.56 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.86 5.86 0 002.12-1.38 5.86 5.86 0 001.38-2.12c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 00-1.38-2.12A5.86 5.86 0 0019.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zM12 16a4 4 0 110-8 4 4 0 010 8zm6.4-11.85a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z" />
                  </svg>
                  <span>Instagram</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  };

  const visibleBreadcrumbs =
    seoOverride?.breadcrumbs?.map((item) => ({
      label: lang === 'uk' ? item.labelUk : item.labelRu || item.labelUk,
      href: lang === 'uk' ? item.hrefUk : item.hrefRu || item.hrefUk,
    })) || [];

  return (
    <div
      className={`min-h-screen flex flex-col pb-20 sm:pb-0 transition-colors duration-300 overflow-x-clip ${
        isDark ? 'bg-crafo-aura-dark text-[#FDF8F1]' : 'bg-crafo-aura-light text-[#1E120D]'
      }`}
    >
      {/* STICKY CRISP FROSTED HEADER */}
      <header
        className={`sticky top-0 z-40 w-full h-14 md:h-16 border-b backdrop-blur-md transition-colors ${
          isDark ? 'border-[#33261F] bg-[#140D0A]/95' : 'border-[#EAE1D5] bg-[#FDF8F1]/95'
        }`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href={getLocalizedHref('/')}
            onClick={() => setActiveSection('home')}
            className="flex items-center gap-2.5 group text-left outline-none shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-[#1E120D] flex items-center justify-center relative overflow-hidden border border-[#E6BE7A]/40 group-hover:bg-[#B87A28] transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 2.5L20.5 12L12 21.5L3.5 12L12 2.5Z" fill="#B87A28" stroke="#E6BE7A" strokeWidth="1.5" />
                <path d="M12 6.5L16.5 12L12 17.5L7.5 12L12 6.5Z" fill="#E6BE7A" fillOpacity="0.4" />
              </svg>
            </div>
            <span className="font-serif font-semibold text-xl tracking-tight whitespace-nowrap">
              Crafo<span className="text-[#B87A28]">Hab</span>
            </span>
          </Link>

          {/* Desktop Section Links (centered) */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium shrink-0" aria-label={lang === 'uk' ? 'Основна навігація' : 'Основная навигация'}>
            <Link
              href={getSectionHref('chocolate')}
              onClick={() => handleSelectSection('chocolate')}
              className={`transition-colors whitespace-nowrap ${
                activeSection === 'chocolate'
                  ? 'text-[#B87A28] font-semibold'
                  : isDark
                  ? 'text-[#FDF8F1] hover:text-[#E6BE7A]'
                  : 'text-[#1E120D] hover:text-[#B87A28]'
              }`}
            >
              {lang === 'uk' ? 'Шоколад' : 'Шоколад'}
            </Link>
            <Link
              href={getSectionHref('cakes')}
              onClick={() => handleSelectSection('cakes')}
              className={`transition-colors whitespace-nowrap ${
                activeSection === 'cakes'
                  ? 'text-[#B87A28] font-semibold'
                  : isDark
                  ? 'text-[#FDF8F1] hover:text-[#E6BE7A]'
                  : 'text-[#1E120D] hover:text-[#B87A28]'
              }`}
            >
              {lang === 'uk' ? 'Торти' : 'Торты'}
            </Link>
            <Link
              href={getSectionHref('zefir')}
              onClick={() => handleSelectSection('zefir')}
              className={`transition-colors whitespace-nowrap ${
                activeSection === 'zefir'
                  ? 'text-[#B87A28] font-semibold'
                  : isDark
                  ? 'text-[#FDF8F1] hover:text-[#E6BE7A]'
                  : 'text-[#1E120D] hover:text-[#B87A28]'
              }`}
            >
              {lang === 'uk' ? 'Зефір' : 'Зефир'}
            </Link>
            <Link
              href={getLocalizedHref('/maysternya')}
              className={`transition-colors whitespace-nowrap ${
                isDark
                  ? 'text-[#FDF8F1] hover:text-[#E6BE7A]'
                  : 'text-[#1E120D] hover:text-[#B87A28]'
              }`}
            >
              {lang === 'uk' ? 'Майстерні' : 'Мастерские'}
            </Link>
            <Link
              href={getLocalizedHref('/blog')}
              className={`transition-colors whitespace-nowrap ${
                isDark
                  ? 'text-[#FDF8F1] hover:text-[#E6BE7A]'
                  : 'text-[#1E120D] hover:text-[#B87A28]'
              }`}
            >
              Блог
            </Link>
            <Link
              href={getLocalizedHref('/for-makers')}
              className={`transition-colors whitespace-nowrap ${
                isDark
                  ? 'text-[#C5B9AE] hover:text-[#E6BE7A]'
                  : 'text-[#574D46] hover:text-[#B87A28]'
              }`}
            >
              {lang === 'uk' ? 'Майстрам' : 'Мастерам'}
            </Link>
          </nav>

          {/* Right Header Triggers */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label={lang === 'uk' ? 'Пошук по каталогу (Ctrl+K)' : 'Поиск по каталогу (Ctrl+K)'}
              title={lang === 'uk' ? 'Пошук по каталогу (Ctrl+K)' : 'Поиск по каталогу (Ctrl+K)'}
              className={`inline-flex items-center gap-2 h-9 px-3 rounded-full text-sm font-medium border transition-colors shrink-0 ${
                isDark
                  ? 'border-[#3A2B24] bg-[#211712] text-[#FDF8F1] hover:border-[#D9A24A]'
                  : 'border-[#EAE1D5] bg-white text-[#1E120D] hover:border-[#1E120D]'
              }`}
            >
              <Search className="w-4 h-4 text-[#574D46] dark:text-[#C5B9AE]" />
              <span className="hidden sm:inline whitespace-nowrap">
                {lang === 'uk' ? 'Пошук' : 'Поиск'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsFavoritesDrawerOpen(true)}
              aria-label={lang === 'uk' ? 'Обрані майстерні та порівняння' : 'Избранные мастерские и сравнение'}
              title={lang === 'uk' ? 'Обрані майстерні та порівняння' : 'Избранные мастерские и сравнение'}
              className={`hidden sm:inline-flex relative w-9 h-9 items-center justify-center rounded-full border transition-colors shrink-0 ${
                isDark
                  ? 'border-[#3A2B24] bg-[#211712] text-[#FDF8F1] hover:border-[#B87A28] hover:text-[#E6BE7A]'
                  : 'border-[#EAE1D5] bg-white text-[#1E120D] hover:border-[#B87A28] hover:text-[#B87A28]'
              }`}
            >
              <Heart
                className={`w-4 h-4 ${
                  favoriteMakerIds.length > 0 ? 'text-[#B87A28] fill-[#B87A28]' : ''
                }`}
              />
              {favoriteMakerIds.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#B87A28] text-white text-[10px] font-bold flex items-center justify-center">
                  {favoriteMakerIds.length}
                </span>
              )}
            </button>

            {/* Language Switcher Pill (УКР | РУС) */}
            <div
              className={`inline-flex items-center rounded-full p-0.5 border text-xs font-semibold shrink-0 ${
                isDark ? 'bg-[#211712] border-[#3A2B24]' : 'bg-white border-[#EAE1D5]'
              }`}
            >
              <button
                type="button"
                onClick={() => changeLanguage('uk')}
                aria-label="Українська мова"
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  lang === 'uk'
                    ? 'bg-[#1E120D] text-white'
                    : isDark
                    ? 'text-[#C5B9AE] hover:text-white'
                    : 'text-[#574D46] hover:text-[#1E120D]'
                }`}
              >
                УКР
              </button>
              <button
                type="button"
                onClick={() => changeLanguage('ru')}
                aria-label="Русский язык"
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  lang === 'ru'
                    ? 'bg-[#1E120D] text-white'
                    : isDark
                    ? 'text-[#C5B9AE] hover:text-white'
                    : 'text-[#574D46] hover:text-[#1E120D]'
                }`}
              >
                РУС
              </button>
            </div>

            {/* Mobile/Tablet Menu Trigger */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label={lang === 'uk' ? 'Відкрити меню' : 'Открыть меню'}
              className={`lg:hidden w-9 h-9 rounded-full flex items-center justify-center border transition shrink-0 ${
                isDark
                  ? 'border-[#3A2B24] bg-[#211712] text-[#FDF8F1]'
                  : 'border-[#EAE1D5] bg-white text-[#1E120D]'
              }`}
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          MAIN CONTENT: STEP-BY-STEP 2027 ARCHITECTURE
          1) IF activeSection === 'home' -> Clean 3-Section Gateway Page
          2) IF activeSection !== 'home' -> Dedicated Section Page + Top 4 Makers
      ===================================================================== */}
      <main id="main-content" className="flex-1">
        {activeSection === 'home' ? (
          /* =================================================================
             STEP 1: HOME PAGE — CLEAN, EASY-TO-UNDERSTAND 3-SECTION GATEWAY
          ================================================================= */
          <div className="mx-auto max-w-7xl px-3 pb-8 md:px-6 md:pb-12 lg:px-8">
            {visibleBreadcrumbs.length > 0 && (
              <Breadcrumbs
                items={visibleBreadcrumbs}
                isDark={isDark}
                className="flex justify-start md:justify-center pt-3 md:pt-4"
              />
            )}

            {/* Festive Crisp Hero Block */}
            <section className="text-center pt-4 pb-5 sm:pt-7 sm:pb-6 max-w-3xl mx-auto">
              <h1
                className={`font-serif font-semibold text-[28px] sm:text-[40px] lg:text-[44px] leading-[1.12] tracking-[-0.02em] ${
                  isDark ? 'text-[#FDF8F1]' : 'text-[#1E120D]'
                }`}
              >
                {seoOverride?.h1Uk ? (
                  lang === 'uk' ? seoOverride.h1Uk : seoOverride.h1Ru || seoOverride.h1Uk
                ) : lang === 'uk' ? (
                  <>
                    Крафтовий шоколад, торти та зефір — для подарунків і{' '}
                    <em className="italic font-semibold text-[#B87A28]">особливих моментів</em>
                  </>
                ) : (
                  <>
                    Крафтовый шоколад, торты и зефир — для подарков и{' '}
                    <em className="italic font-semibold text-[#B87A28]">особенных моментов</em>
                  </>
                )}
              </h1>

              {/* Subtitle */}
              <p
                className={`mt-2.5 sm:mt-3 text-sm sm:text-[15.5px] leading-relaxed max-w-2xl mx-auto ${
                  isDark ? 'text-[#C5B9AE]' : 'text-[#574D46]'
                }`}
              >
                {seoOverride?.leadUk
                  ? lang === 'uk'
                    ? seoOverride.leadUk
                    : seoOverride.leadRu || seoOverride.leadUk
                  : lang === 'uk'
                  ? `${totalMakersCount} перевірені майстерні України: порівнюйте чесну ціну за 100 г і натуральний склад, замовляйте напряму без націнок.`
                  : `${totalMakersCount} проверенные мастерские Украины: сравнивайте честную цену за 100 г и натуральный состав, заказывайте напрямую без наценок.`}
              </p>

              {/* Two Crisp Solid CTA Buttons (NO gradients, NO colored glow) */}
              <div className="hidden sm:flex items-center justify-center gap-3 mt-5">
                <button
                  type="button"
                  onClick={() => setIsSommelierDrawerOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full btn-amber-2027 text-sm font-semibold"
                >
                  <Gift className="w-4 h-4 text-[#E6BE7A]" />
                  <span>
                    {lang === 'uk'
                      ? 'Підібрати подарунок за 30 сек'
                      : 'Подобрать подарок за 30 сек'}
                  </span>
                </button>

                <Link
                  href={getLocalizedHref('/tovary')}
                  className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition ${
                    isDark ? 'dark-btn-glass-pill' : 'btn-glass-pill'
                  }`}
                >
                  <span>
                    {lang === 'uk'
                      ? 'Усі товари з ціною за 100 г'
                      : 'Все товары с ценой за 100 г'}
                  </span>
                </Link>
              </div>

              {/* Interactive City Bar in One Clean Row */}
              {(() => {
                const topCities = popularCities.slice(0, 6);
                const totalCitiesCount = popularCities.filter((c) => c.id !== 'all').length;
                const remainingCount = Math.max(0, totalCitiesCount - 5);
                const isOtherSelected =
                  selectedCity !== 'all' && !topCities.some((c) => c.id === selectedCity);
                return (
                  <div
                    className="mt-4 sm:mt-5 flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-3 px-3 sm:mx-0 sm:px-0 whitespace-nowrap"
                    role="group"
                    aria-label={lang === 'uk' ? 'Фільтр по місту' : 'Фильтр по городу'}
                  >
                    {topCities.map((city) => {
                      const active = selectedCity === city.id;
                      return (
                        <button
                          key={city.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedCity(city.id)}
                          className={`shrink-0 px-3 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold transition-colors whitespace-nowrap ${
                            active
                              ? 'btn-pill-active'
                              : isDark
                              ? 'text-[#C5B9AE] hover:text-[#FDF8F1] hover:bg-[#211712] border border-transparent hover:border-[#3A2B24]'
                              : 'text-[#574D46] hover:text-[#1E120D] hover:bg-white border border-transparent hover:border-[#EAE1D5]'
                          }`}
                        >
                          {lang === 'uk' ? city.uk : city.ru}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => setIsCitySelectorModalOpen(true)}
                      className={`shrink-0 px-3 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold transition-colors whitespace-nowrap ${
                        isOtherSelected
                          ? 'btn-pill-active'
                          : isDark
                          ? 'text-[#E6BE7A] hover:bg-[#211712]'
                          : 'text-[#B87A28] hover:bg-white'
                      }`}
                    >
                      {isOtherSelected
                        ? `${localizeText(selectedCity, lang)} ▾`
                        : lang === 'uk'
                        ? `Ще ${remainingCount} ▾`
                        : `Ещё ${remainingCount} ▾`}
                    </button>
                  </div>
                );
              })()}
            </section>

            {/* 3 CATEGORY CARDS (Champagne & Gold crisp design; horizontal 84x84 on mobile) */}
            {(() => {
              const categoryCards: {
                section: Exclude<MacroSectionId, 'home'>;
                imageUrl: string;
                titleUk: string;
                titleRu: string;
                examplesUk: string;
                examplesRu: string;
                badgeUk: string;
                badgeRu: string;
                ctaUk: string;
                ctaRu: string;
                priority?: boolean;
              }[] = [
                {
                  section: 'chocolate',
                  imageUrl:
                    'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=85',
                  titleUk: 'Шоколад та цукерки',
                  titleRu: 'Шоколад и конфеты',
                  examplesUk: 'Плитки, дубайський шоколад, трюфелі, букети',
                  examplesRu: 'Плитки, дубайский шоколад, трюфели, букеты',
                  badgeUk:
                    selectedCity !== 'all' && citySectionCounts && citySectionCounts.chocolate > 0
                      ? `${citySectionCounts.chocolate} у м. ${selectedCity} · від 150 грн`
                      : `${chocolateMakersCount} майстерні · від 150 грн`,
                  badgeRu:
                    selectedCity !== 'all' && citySectionCounts && citySectionCounts.chocolate > 0
                      ? `${citySectionCounts.chocolate} в г. ${localizeText(selectedCity, 'ru')} · от 150 грн`
                      : `${chocolateMakersCount} мастерских · от 150 грн`,
                  ctaUk: 'Обрати шоколад',
                  ctaRu: 'Выбрать шоколад',
                  priority: true,
                },
                {
                  section: 'cakes',
                  imageUrl:
                    'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=85',
                  titleUk: 'Авторські торти',
                  titleRu: 'Авторские торты',
                  examplesUk: 'Бенто-торти, святкові, дитячі, макарони',
                  examplesRu: 'Бенто-торты, праздничные, детские, макароны',
                  badgeUk:
                    selectedCity !== 'all' && citySectionCounts && citySectionCounts.cakes > 0
                      ? `${citySectionCounts.cakes} у м. ${selectedCity} · від 480 грн`
                      : `${cakeMakersCount} кондитерських · від 480 грн`,
                  badgeRu:
                    selectedCity !== 'all' && citySectionCounts && citySectionCounts.cakes > 0
                      ? `${citySectionCounts.cakes} в г. ${localizeText(selectedCity, 'ru')} · от 480 грн`
                      : `${cakeMakersCount} кондитерских · от 480 грн`,
                  ctaUk: 'Обрати торт',
                  ctaRu: 'Выбрать торт',
                },
                {
                  section: 'zefir',
                  imageUrl: '/images/catalog/zefir-bouquet-peonies.jpg',
                  titleUk: 'Зефір та букети',
                  titleRu: 'Зефир и букеты',
                  examplesUk: 'Зефірні півонії й троянди, пастила, у шоколаді',
                  examplesRu: 'Зефирные пионы и розы, пастила, в шоколаде',
                  badgeUk:
                    selectedCity !== 'all' && citySectionCounts && citySectionCounts.zefir > 0
                      ? `${citySectionCounts.zefir} у м. ${selectedCity} · від 380 грн`
                      : `${zefirMakersCount} майстерень · від 380 грн`,
                  badgeRu:
                    selectedCity !== 'all' && citySectionCounts && citySectionCounts.zefir > 0
                      ? `${citySectionCounts.zefir} в г. ${localizeText(selectedCity, 'ru')} · от 380 грн`
                      : `${zefirMakersCount} мастерских · от 380 грн`,
                  ctaUk: 'Обрати зефір',
                  ctaRu: 'Выбрать зефир',
                },
              ];

              return (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5">
                  {categoryCards.map((card) => (
                    <Link
                      key={card.section}
                      href={getSectionHref(card.section)}
                      onClick={() => handleSelectSection(card.section)}
                      className={`group relative overflow-hidden rounded-2xl border transition-all duration-200 flex flex-row sm:flex-col items-center sm:items-stretch p-2.5 sm:p-0 gap-3 sm:gap-0 ${
                        isDark
                          ? 'bg-[#1D1511] border-[#33261F] hover:border-[#D9A24A]/60'
                          : 'bg-white border-[#EAE1D5] shadow-crisp hover:shadow-crispHover hover:border-[#D9A24A]'
                      }`}
                    >
                      {/* Mobile square thumb (84x84) / Desktop wide banner (h-48) */}
                      <div
                        className={`relative w-[84px] h-[84px] rounded-xl sm:w-full sm:h-48 sm:rounded-none overflow-hidden shrink-0 ${
                          isDark ? 'bg-[#261B15]' : 'bg-[#FDF8F1]'
                        }`}
                      >
                        <OptimizedImage
                          src={card.imageUrl}
                          alt={lang === 'uk' ? card.titleUk : card.titleRu}
                          fill
                          priority={card.priority}
                          sizes="(max-width: 640px) 84px, 33vw"
                          fallbackWidth={640}
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                        {/* Desktop crisp white opaque pill badge */}
                        <span className="hidden sm:inline-flex items-center rounded-full bg-white border border-[#EAE1D5] px-3 py-1 text-[11px] font-semibold text-[#1E120D] absolute top-3 left-3 shadow-sm">
                          {lang === 'uk' ? card.badgeUk : card.badgeRu}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="min-w-0 flex-1 flex flex-col justify-between sm:p-4">
                        <div className="min-w-0">
                          <h2 className="font-serif font-semibold text-base sm:text-xl leading-snug group-hover:text-[#B87A28] transition-colors truncate">
                            {lang === 'uk' ? card.titleUk : card.titleRu}
                          </h2>
                          <p
                            className={`mt-0.5 sm:mt-1 text-xs sm:text-[13px] line-clamp-1 sm:line-clamp-2 ${
                              isDark ? 'text-[#C5B9AE]' : 'text-[#574D46]'
                            }`}
                          >
                            {lang === 'uk' ? card.examplesUk : card.examplesRu}
                          </p>
                          {/* Mobile price badge */}
                          <span className={`sm:hidden inline-block mt-1.5 text-[11px] font-semibold ${isDark ? 'text-[#E6BE7A]' : 'text-[#8C5A16]'}`}>
                            {lang === 'uk' ? card.badgeUk : card.badgeRu}
                          </span>
                        </div>

                        {/* Desktop unified Deep Belgian Cocoa CTA button */}
                        <div className="hidden sm:block mt-3.5">
                          <span className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-[#1E120D] group-hover:bg-[#B87A28] text-white text-sm font-semibold transition-colors">
                            <span>{lang === 'uk' ? card.ctaUk : card.ctaRu}</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </div>

                      {/* Mobile right arrow */}
                      <div className={`sm:hidden pr-1 font-bold text-lg transition-colors ${isDark ? 'text-[#FDF8F1]' : 'text-[#1E120D]'} group-hover:text-[#B87A28]`}>
                        →
                      </div>
                    </Link>
                  ))}
                </div>
              );
            })()}

            {/* Mobile CTA right below the 3 category cards */}
            <div className="sm:hidden mt-3.5 space-y-2 text-center">
              <button
                type="button"
                onClick={() => setIsSommelierDrawerOpen(true)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full btn-amber-2027 py-3 px-5 text-sm font-semibold"
              >
                <Gift className="w-4 h-4 text-[#E6BE7A]" />
                <span>
                  {lang === 'uk'
                    ? 'Підібрати подарунок за 30 сек'
                    : 'Подобрать подарок за 30 сек'}
                </span>
              </button>
              <Link
                href={getLocalizedHref('/tovary')}
                className={`inline-flex items-center justify-center gap-1 text-xs font-semibold py-1 transition ${
                  isDark ? 'text-[#E6BE7A]' : 'text-[#1E120D] underline decoration-[#EAE1D5] underline-offset-4'
                }`}
              >
                <span>
                  {lang === 'uk'
                    ? 'Дивитись усі товари з ціною за 100 г →'
                    : 'Смотреть все товары с ценой за 100 г →'}
                </span>
              </Link>
            </div>

            {/* ===============================================================
                VISUAL OCCASION STORIES ("ОБЕРІТЬ ПРИВІД АБО ТРЕНД")
            =============================================================== */}
            <section className="mt-8 sm:mt-10 py-2">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B87A28]" />
                  <h2 className={`text-xs sm:text-sm font-bold uppercase tracking-wider ${isDark ? 'text-[#C5B9AE]' : 'text-[#574D46]'}`}>
                    {lang === 'uk' ? 'Оберіть привід або тренд' : 'Выберите повод или тренд'}
                  </h2>
                </div>
                {selectedStory && (
                  <button
                    type="button"
                    onClick={() => setSelectedStory(null)}
                    className="text-xs font-semibold text-[#B87A28] hover:underline"
                  >
                    {lang === 'uk' ? 'Скинути фільтр' : 'Сбросить фильтр'}
                  </button>
                )}
              </div>
              <div className="flex items-start gap-4 sm:gap-6 overflow-x-auto no-scrollbar py-1 -mx-3 px-3 sm:mx-0 sm:px-0">
                {OCCASION_STORIES.map((st) => {
                  const active = selectedStory === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => {
                        const next = active ? null : st.id;
                        setSelectedStory(next);
                        if (next) {
                          document.getElementById('products-showcase')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }}
                      className="group flex flex-col items-center gap-1.5 w-[78px] sm:w-[86px] shrink-0 text-center"
                    >
                      <div className={`w-[72px] h-[72px] rounded-full ${active ? 'story-ring-active' : 'story-ring'} transition-transform group-hover:scale-105`}>
                        <div className={`relative w-full h-full rounded-full p-0.5 overflow-hidden ${isDark ? 'bg-[#1D1511]' : 'bg-white'}`}>
                          <OptimizedImage
                            src={st.imageUrl}
                            alt={lang === 'uk' ? st.uk : st.ru}
                            fill
                            sizes="72px"
                            fallbackWidth={160}
                            className="object-cover rounded-full"
                          />
                        </div>
                      </div>
                      <span
                        className={`text-[11px] sm:text-xs leading-tight font-semibold transition-colors ${
                          active
                            ? 'text-[#B87A28]'
                            : isDark
                            ? 'text-[#FDF8F1] group-hover:text-[#E6BE7A]'
                            : 'text-[#1E120D] group-hover:text-[#B87A28]'
                        }`}
                      >
                        {lang === 'uk' ? st.uk : st.ru}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* ===============================================================
                BELOW THE FOLD: INTERACTIVE PRODUCT SHOWCASE WITH PRICE / 100G
            =============================================================== */}
            {(() => {
              const filteredShowcase = HOME_SHOWCASE_PRODUCTS.filter((p) => {
                if (showcaseTab !== 'all' && p.section !== showcaseTab) return false;
                if (selectedStory && !p.tags.includes(selectedStory)) return false;
                if (selectedCity !== 'all') {
                  const needle = selectedCity.toLowerCase();
                  if (!p.cityUk.toLowerCase().includes(needle) && !p.cityRu.toLowerCase().includes(needle)) {
                    return false;
                  }
                }
                return true;
              });
              const displayShowcase =
                showcaseTab === 'all' && !selectedStory && selectedCity === 'all'
                  ? filteredShowcase.filter((p) => p.featuredAll)
                  : filteredShowcase;
              const activeStoryObj = selectedStory
                ? OCCASION_STORIES.find((s) => s.id === selectedStory)
                : null;

              return (
                <section id="products-showcase" className="mt-8 sm:mt-10 space-y-5">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                      <h2 className="font-serif font-semibold text-2xl sm:text-3xl tracking-tight">
                        {lang === 'uk'
                          ? 'Популярні товари з чесною ціною за 100 г'
                          : 'Популярные товары с честной ценой за 100 г'}
                      </h2>
                      <p className={`mt-1 text-sm ${isDark ? 'text-[#C5B9AE]' : 'text-[#574D46]'}`}>
                        {lang === 'uk'
                          ? 'Рахуємо реальну вартість за 100 г, щоб легко порівнювати без хитрощів із вагою.'
                          : 'Считаем реальную стоимость за 100 г, чтобы легко сравнивать без уловок с весом.'}
                      </p>
                    </div>

                    {/* Segmented Filter Tabs + All Link */}
                    <div className="flex items-center justify-between sm:justify-end gap-2 flex-wrap">
                      <div
                        className={`inline-flex items-center gap-1 rounded-full p-1 border ${
                          isDark ? 'bg-[#1D1511] border-[#33261F]' : 'bg-white border-[#EAE1D5]'
                        }`}
                      >
                        {(
                          [
                            { id: 'all', uk: 'Усі', ru: 'Все' },
                            { id: 'chocolate', uk: 'Шоколад', ru: 'Шоколад' },
                            { id: 'cakes', uk: 'Торти', ru: 'Торты' },
                            { id: 'zefir', uk: 'Зефір', ru: 'Зефир' },
                          ] as const
                        ).map((tab) => {
                          const active = showcaseTab === tab.id;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() => setShowcaseTab(tab.id)}
                              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                                active
                                  ? 'bg-[#1E120D] text-white'
                                  : isDark
                                  ? 'text-[#C5B9AE] hover:text-white'
                                  : 'text-[#574D46] hover:text-[#1E120D]'
                              }`}
                            >
                              {lang === 'uk' ? tab.uk : tab.ru}
                            </button>
                          );
                        })}
                      </div>
                      <Link
                        href={getLocalizedHref('/tovary')}
                        className={`text-xs sm:text-sm font-semibold whitespace-nowrap ml-1 transition-colors ${
                          isDark ? 'text-[#E6BE7A] hover:underline' : 'text-[#B87A28] hover:text-[#9A631D]'
                        }`}
                      >
                        {lang === 'uk' ? 'Усі товари →' : 'Все товары →'}
                      </Link>
                    </div>
                  </div>

                  {/* Active Filter Banner */}
                  {(selectedCity !== 'all' || selectedStory) && (
                    <div
                      className={`px-4 py-2.5 rounded-xl border flex items-center justify-between text-xs sm:text-sm ${
                        isDark ? 'bg-[#1D1511] border-[#33261F]' : 'bg-white border-[#EAE1D5]'
                      }`}
                    >
                      <span className="font-medium">
                        {[
                          selectedCity !== 'all'
                            ? `${lang === 'uk' ? 'Місто:' : 'Город:'} ${localizeText(selectedCity, lang)}`
                            : null,
                          activeStoryObj
                            ? `${lang === 'uk' ? 'Привід:' : 'Повод:'} ${lang === 'uk' ? activeStoryObj.uk : activeStoryObj.ru}`
                            : null,
                        ]
                          .filter(Boolean)
                          .join(' · ')}{' '}
                        ({filteredShowcase.length})
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCity('all');
                          setSelectedStory(null);
                          setShowcaseTab('all');
                        }}
                        className="text-[#B87A28] font-semibold hover:underline"
                      >
                        {lang === 'uk' ? 'Показати все' : 'Показать всё'}
                      </button>
                    </div>
                  )}

                  {displayShowcase.length === 0 ? (
                    <div
                      className={`rounded-2xl border p-8 text-center ${
                        isDark ? 'bg-[#1D1511] border-[#33261F]' : 'bg-white border-[#EAE1D5]'
                      }`}
                    >
                      <p className="font-serif text-lg font-semibold">
                        {lang === 'uk'
                          ? 'За цим фільтром зараз немає позицій на вітрині'
                          : 'По этому фильтру сейчас нет позиций на витрине'}
                      </p>
                      <p className={`mt-1 text-sm ${isDark ? 'text-[#C5B9AE]' : 'text-[#574D46]'}`}>
                        {lang === 'uk'
                          ? 'Спробуйте обрати «Вся Україна» або залиште швидку заявку майстрам.'
                          : 'Попробуйте выбрать «Вся Украина» или оставьте быструю заявку мастерам.'}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCity('all');
                          setSelectedStory(null);
                          setShowcaseTab('all');
                        }}
                        className="mt-4 px-5 py-2 rounded-full btn-amber-2027 text-xs font-semibold"
                      >
                        {lang === 'uk' ? 'Показати все' : 'Показать всё'}
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                      {displayShowcase.map((item) => {
                        const maker = initialMakers.find((m) => m.id === item.makerId);
                        const href = maker
                          ? `${lang === 'ru' ? '/ru' : ''}/maysternya/${maker.slug}`
                          : getLocalizedHref(item.categoryHref);
                        return (
                          <Link
                            key={item.id}
                            href={href}
                            className={`group flex flex-col overflow-hidden rounded-2xl border transition-all duration-200 ${
                              isDark
                                ? 'bg-[#1D1511] border-[#33261F] hover:border-[#D9A24A]/60'
                                : 'bg-white border-[#EAE1D5] shadow-crisp hover:shadow-crispHover hover:border-[#D9A24A]'
                            }`}
                          >
                            <div className={`relative h-48 overflow-hidden ${isDark ? 'bg-[#261B15]' : 'bg-[#FDF8F1]'}`}>
                              <OptimizedImage
                                src={item.imageUrl}
                                alt={lang === 'uk' ? item.titleUk : item.titleRu}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                fallbackWidth={480}
                                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                              />
                            </div>
                            <div className="p-4 flex-1 flex flex-col justify-between">
                              <div>
                                <p className={`text-xs font-medium ${isDark ? 'text-[#C5B9AE]' : 'text-[#574D46]'}`}>
                                  {lang === 'uk' ? item.makerNameUk : item.makerNameRu} ·{' '}
                                  {lang === 'uk' ? item.cityUk : item.cityRu}
                                </p>
                                <h3 className="mt-1 font-serif font-semibold text-base leading-snug group-hover:text-[#B87A28] transition-colors">
                                  {lang === 'uk' ? item.titleUk : item.titleRu}
                                </h3>
                              </div>

                              <div className="mt-4">
                                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EAE1D5] dark:border-[#33261F]">
                                  <div className="min-w-0">
                                    <span className="text-base font-bold whitespace-nowrap">{item.priceUah} грн</span>
                                    <span className={`text-xs ml-1 whitespace-nowrap ${isDark ? 'text-[#C5B9AE]' : 'text-[#574D46]'}`}>
                                      · {item.weightGrams} г
                                    </span>
                                  </div>
                                  <span
                                    className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold whitespace-nowrap ${
                                      isDark
                                        ? 'bg-[#2C1F15] border-[#B87A28]/40 text-[#E6BE7A]'
                                        : 'bg-[#FDF3E3] border-[#B87A28]/25 text-[#8C5A16]'
                                    }`}
                                  >
                                    {item.pricePer100g} грн / 100 г
                                  </span>
                                </div>
                                <div className="mt-2.5 flex items-center justify-between text-xs font-semibold group-hover:text-[#B87A28] transition-colors">
                                  <span>{lang === 'uk' ? 'До майстерні →' : 'К мастерской →'}</span>
                                </div>
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  )}

                  {/* Sleek 1-Row Trust Strip (Champagne + Gold circular icon badges) */}
                  <div
                    className={`rounded-2xl border px-4 sm:px-6 py-3.5 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-center ${
                      isDark ? 'bg-[#1D1511] border-[#33261F]' : 'bg-white border-[#EAE1D5]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 text-[#D9A24A] ${isDark ? 'bg-[#261B15] border-[#33261F]' : 'bg-[#FDF8F1] border-[#EAE1D5]'}`}>
                        <Calculator className="w-4 h-4" />
                      </span>
                      <span className="text-xs sm:text-sm font-semibold">
                        {lang === 'uk' ? 'Чесна ціна за 100 г' : 'Честная цена за 100 г'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 text-[#D9A24A] ${isDark ? 'bg-[#261B15] border-[#33261F]' : 'bg-[#FDF8F1] border-[#EAE1D5]'}`}>
                        <ShieldCheck className="w-4 h-4" />
                      </span>
                      <span className="text-xs sm:text-sm font-semibold">
                        {lang === 'uk' ? '100% какао-масло, без глазурі' : '100% какао-масло, без глазури'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 text-[#D9A24A] ${isDark ? 'bg-[#261B15] border-[#33261F]' : 'bg-[#FDF8F1] border-[#EAE1D5]'}`}>
                        <Check className="w-4 h-4" />
                      </span>
                      <span className="text-xs sm:text-sm font-semibold">
                        {lang === 'uk' ? 'Напряму · 0% комісії' : 'Напрямую · 0% комиссии'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 text-[#D9A24A] ${isDark ? 'bg-[#261B15] border-[#33261F]' : 'bg-[#FDF8F1] border-[#EAE1D5]'}`}>
                        <MapPin className="w-4 h-4" />
                      </span>
                      <span className="text-xs sm:text-sm font-semibold">
                        {lang === 'uk' ? 'Доставка по всій Україні' : 'Доставка по всей Украине'}
                      </span>
                    </div>
                  </div>
                </section>
              );
            })()}

            <div className="mt-8 sm:mt-12 space-y-10">
            {/* ===============================================================
                DEEP BELGIAN CHOCOLATE FESTIVE BANNER
            =============================================================== */}
            <section className="dark-drama-bg rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#E6BE7A]/25 overflow-hidden relative">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Content */}
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-[#E6BE7A]/30 text-[#E6BE7A] text-[11px] sm:text-xs font-semibold tracking-wider uppercase">
                    <span>
                      {lang === 'uk'
                        ? 'ІНДИВІДУАЛЬНІ ЗАМОВЛЕННЯ • 0% КОМІСІЇ'
                        : 'ИНДИВИДУАЛЬНЫЕ ЗАКАЗЫ • 0% КОМИССИИ'}
                    </span>
                  </div>

                  <h2 className="mt-4 font-serif font-semibold text-2xl sm:text-4xl leading-[1.15] text-[#FDF8F1] tracking-tight">
                    {lang === 'uk' ? (
                      <>
                        Персональний підбір: 1 заявка — 3–5 пропозицій від{' '}
                        <em className="italic font-semibold text-[#E6BE7A]">кондитерів</em>
                      </>
                    ) : (
                      <>
                        Персональный подбор: 1 заявка — 3–5 предложений от{' '}
                        <em className="italic font-semibold text-[#E6BE7A]">кондитеров</em>
                      </>
                    )}
                  </h2>

                  <p className="mt-3.5 text-sm sm:text-base text-[#FDF8F1]/80 leading-relaxed max-w-xl">
                    {lang === 'uk'
                      ? 'Не пишіть у 10 різних Instagram-акаунтів вручну. Опишіть свято, бюджет і дату за 1 хвилину — перевірені локальні майстри самі надішлють фото робіт і точний розрахунок вартості напряму у Telegram або Viber.'
                      : 'Не пишите в 10 разных Instagram-аккаунтов вручную. Опишите праздник, бюджет и дату за 1 минуту — проверенные локальные мастера сами пришлют фото работ и точный расчёт стоимости напрямую в Telegram или Viber.'}
                  </p>

                  {/* Gold Checkmarks */}
                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm text-[#FDF8F1]/90 font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-[#E6BE7A]" />
                      <span>{lang === 'uk' ? 'Відповідь за 1 годину' : 'Ответ за 1 час'}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-[#E6BE7A]" />
                      <span>{lang === 'uk' ? 'Без націнок' : 'Без наценок'}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-[#E6BE7A]" />
                      <span>{lang === 'uk' ? 'Перевірені майстерні' : 'Проверенные мастерские'}</span>
                    </span>
                  </div>

                  {/* Buttons */}
                  <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setTenderCategory('cake');
                        setIsTenderModalOpen(true);
                      }}
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full btn-amber-2027 text-sm font-semibold"
                    >
                      <span>{lang === 'uk' ? 'Залишити заявку безкоштовно' : 'Оставить заявку бесплатно'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsMethodologyModalOpen(true)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-transparent border border-[#FDF8F1]/25 hover:border-[#E6BE7A] text-[#FDF8F1] text-sm font-medium transition-colors"
                    >
                      <span>{lang === 'uk' ? 'Як ми верифікуємо майстрів' : 'Как мы верифицируем мастеров'}</span>
                    </button>
                  </div>
                </div>

                {/* Right Framed Luxury Gift Photo */}
                <div className="lg:col-span-5">
                  <div className="relative rounded-2xl p-2 bg-white/5 border border-[#E6BE7A]/25">
                    <div className="relative w-full h-56 sm:h-72 overflow-hidden rounded-xl">
                      <OptimizedImage
                        src="https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=900&q=85"
                        alt={lang === 'uk' ? 'Святковий авторський торт' : 'Праздничный авторский торт'}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        fallbackWidth={700}
                        className="object-cover object-center"
                      />
                    </div>
                    <div className="absolute bottom-5 left-5 right-5 bg-[#1E120D]/90 backdrop-blur-md border border-[#E6BE7A]/30 rounded-xl px-4 py-2.5 flex items-center justify-between">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-[#E6BE7A] font-semibold">
                          {lang === 'uk' ? 'Приклад підбору' : 'Пример подбора'}
                        </p>
                        <p className="text-xs sm:text-sm text-[#FDF8F1] font-medium">
                          {lang === 'uk' ? '4 пропозиції за 35 хв · Київ' : '4 предложения за 35 мин · Киев'}
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#D9A24A]/20 text-[#E6BE7A] text-xs font-bold">
                        0%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* RECENTLY VIEWED MAKERS (if any in localStorage) */}
            {recentMakers.length > 0 && (
              <section
                aria-label={lang === 'uk' ? 'Нещодавно переглянуті' : 'Недавно просмотренные'}
                className={`rounded-2xl border px-4 py-3 flex items-center gap-2.5 overflow-x-auto no-scrollbar ${
                  isDark ? 'bg-[#1D1511]/80 border-white/10' : 'bg-[#FFFFFF]/90 border-[#EAE1D5] shadow-xs'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#B87A28] shrink-0">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{lang === 'uk' ? 'Нещодавно переглянуті:' : 'Недавно просмотренные:'}</span>
                </span>
                {recentMakers.map((item) => (
                  <Link
                    key={item.id}
                    href={`${lang === 'ru' ? '/ru' : ''}/maysternya/${item.slug}`}
                    className={`shrink-0 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
                      isDark
                        ? 'bg-[#261B15] border-white/15 text-[#FDF8F1] hover:border-[#D9A24A]'
                        : 'bg-white border-[#EAE1D5] text-[#1E120D] hover:border-[#B87A28] hover:bg-[#FDF3E3]'
                    }`}
                  >
                    <span className="truncate max-w-[180px]">
                      {cleanDisplayName(localizeText(item.name, lang))}
                    </span>
                    <span className="opacity-65 text-[10px]">
                      • {localizeText(item.city, lang)}
                    </span>
                  </Link>
                ))}
              </section>
            )}

            {/* FLAGSHIP TOP-3 SHOWCASE ON HOME */}
            <section className="space-y-5 pt-2">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#EAE1D5] dark:border-[#2E2621] pb-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B87A28]">
                    <svg className="w-3.5 h-3.5 fill-[#D9A24A]" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span>{lang === 'uk' ? 'Вибір редакції' : 'Выбор редакции'}</span>
                  </div>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold tracking-[-0.015em] mt-0.5">
                    {selectedCity !== 'all'
                      ? lang === 'uk'
                        ? `Три майстерні — ${selectedCity}`
                        : `Три мастерские — ${localizeText(selectedCity, 'ru')}`
                      : lang === 'uk'
                      ? 'Три майстерні, з яких варто почати'
                      : 'Три мастерские, с которых стоит начать'}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href={getSectionHref('chocolate')}
                    onClick={() => handleSelectSection('chocolate')}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition ${
                      isDark ? 'dark-btn-glass-pill' : 'btn-glass-pill'
                    }`}
                  >
                    {lang === 'uk' ? 'Шоколад →' : 'Шоколад →'}
                  </Link>
                  <Link
                    href={getSectionHref('cakes')}
                    onClick={() => handleSelectSection('cakes')}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition ${
                      isDark ? 'dark-btn-glass-pill' : 'btn-glass-pill'
                    }`}
                  >
                    {lang === 'uk' ? 'Торти →' : 'Торты →'}
                  </Link>
                  <Link
                    href={getSectionHref('zefir')}
                    onClick={() => handleSelectSection('zefir')}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition ${
                      isDark ? 'dark-btn-glass-pill' : 'btn-glass-pill'
                    }`}
                  >
                    {lang === 'uk' ? 'Зефір →' : 'Зефир →'}
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {homeTop3Makers.map((maker, idx) => renderMakerCard(maker, idx))}
              </div>
            </section>
            </div>
          </div>
        ) : (
          /* =================================================================
             STEP 2: DEDICATED SECTION PAGE (/shokolad, /torty, /zefir)
             - Variant Selector Cards
             - Right Drawer Triggers (Assortment & Sommelier)
             - TOP-4 MAIN PRODUCERS for the chosen product!
          ================================================================= */
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-5 lg:px-8 space-y-4">
            {visibleBreadcrumbs.length > 0 && (
              <Breadcrumbs items={visibleBreadcrumbs} isDark={isDark} />
            )}

            {/* Compact Editorial Section Header (brings first 3 maker cards above the fold!) */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
              <div className="min-w-0">
                <h1 className="font-serif text-2xl sm:text-3xl font-semibold leading-tight tracking-tight">
                  {seoOverride?.h1Uk
                    ? lang === 'uk'
                      ? seoOverride.h1Uk
                      : seoOverride.h1Ru || seoOverride.h1Uk
                    : lang === 'uk'
                    ? `${activeVariant.titleUk} — майстерні України`
                    : `${activeVariant.titleRu} — мастерские Украины`}
                  {selectedCity !== 'all' && !seoOverride?.h1Uk ? ` (${localizeText(selectedCity, lang)})` : ''}
                </h1>
                <p
                  className={`text-xs sm:text-sm mt-1 line-clamp-2 max-w-3xl ${
                    isDark ? 'text-[#C5B9AE]' : 'text-[#574D46]'
                  }`}
                >
                  {seoOverride?.leadUk
                    ? lang === 'uk'
                      ? seoOverride.leadUk
                      : seoOverride.leadRu || seoOverride.leadUk
                    : lang === 'uk'
                    ? activeVariant.shortDescUk
                    : activeVariant.shortDescRu}
                </p>
              </div>
              {seoOverride?.statsBanner ? (
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold shrink-0">
                  <span className={`rounded-full border px-2.5 py-1 ${isDark ? 'bg-[#1D1511] border-[#33261F] text-[#FDF8F1]' : 'bg-white border-[#EAE1D5] text-[#1E120D]'}`}>
                    {seoOverride.statsBanner.makersCount} {lang === 'uk' ? 'майстерень' : 'мастерских'}
                  </span>
                  <span className={`rounded-full border px-2.5 py-1 ${isDark ? 'bg-[#2C1F15] border-[#B87A28]/40 text-[#E6BE7A]' : 'bg-[#FDF3E3] border-[#B87A28]/25 text-[#8C5A16]'}`}>
                    {lang === 'uk'
                      ? `від ${seoOverride.statsBanner.minPriceUah} грн`
                      : `от ${seoOverride.statsBanner.minPriceUah} грн`}
                  </span>
                </div>
              ) : (
                <span className={`text-xs font-semibold shrink-0 ${isDark ? 'text-[#C5B9AE]' : 'text-[#574D46]'}`}>
                  {filteredMakers.length} {lang === 'uk' ? 'майстерень · 0% комісії' : 'мастерских · 0% комиссии'}
                </span>
              )}
            </div>

            {/* Horizontal Subcategory Pills (Airbnb / Etsy style) */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar whitespace-nowrap -mx-4 px-4 sm:mx-0 sm:px-0 pb-0.5">
              {currentVariantsList.map((variant) => {
                const isActive = variant.id === activeVariant.id;
                return (
                  <Link
                    key={variant.id}
                    href={getVariantUrl(variant)}
                    onClick={() => handleSelectVariant(variant)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                      isActive
                        ? 'bg-[#1E120D] border-[#1E120D] text-white'
                        : isDark
                        ? 'bg-[#1D1511] border-[#33261F] text-[#C5B9AE] hover:border-[#D9A24A] hover:text-white'
                        : 'bg-white border-[#EAE1D5] text-[#1E120D] hover:border-[#1E120D]'
                    }`}
                  >
                    {lang === 'uk' ? variant.titleUk : variant.titleRu}
                  </Link>
                );
              })}
            </div>

            {/* Sticky 1-Row Filter Toolbar */}
            <div
              className={`sticky top-14 md:top-16 z-30 rounded-2xl border px-3 py-2 backdrop-blur-md flex items-center gap-2 flex-wrap lg:flex-nowrap justify-between shadow-crisp ${
                isDark
                  ? 'bg-[#140D0A]/95 border-[#33261F]'
                  : 'bg-[#FDF8F1]/95 border-[#EAE1D5]'
              }`}
            >
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar whitespace-nowrap min-w-0 flex-1">
                {/* City selector button */}
                <button
                  type="button"
                  onClick={() => setIsCitySelectorModalOpen(true)}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold border transition-colors ${
                    selectedCity !== 'all'
                      ? 'btn-pill-active'
                      : isDark
                      ? 'bg-[#1D1511] border-[#33261F] text-[#FDF8F1] hover:border-[#D9A24A]'
                      : 'bg-white border-[#EAE1D5] text-[#1E120D] hover:border-[#1E120D]'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5 text-[#B87A28]" />
                  <span>
                    {selectedCity !== 'all'
                      ? localizeText(selectedCity, lang)
                      : lang === 'uk'
                      ? 'Вся Україна'
                      : 'Вся Украина'}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                </button>

                {/* Quick buyer filters */}
                {(
                  [
                    { key: 'sameDay' as const, uk: 'Терміново', ru: 'Срочно', count: quickFilterCounts.sameDay },
                    { key: 'novaPoshta' as const, uk: 'Нова Пошта', ru: 'Новая Почта', count: quickFilterCounts.novaPoshta },
                    { key: 'under1000' as const, uk: 'До 1000 грн', ru: 'До 1000 грн', count: quickFilterCounts.under1000 },
                    { key: 'sugarFree' as const, uk: 'Без цукру', ru: 'Без сахара', count: quickFilterCounts.sugarFree },
                  ] as const
                ).map((qf) => {
                  const isActive = activeQuickFilters.includes(qf.key);
                  const isDisabled = qf.count === 0 && !isActive;
                  return (
                    <button
                      key={qf.key}
                      type="button"
                      disabled={isDisabled}
                      onClick={() => toggleQuickFilter(qf.key)}
                      aria-pressed={isActive}
                      className={`shrink-0 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold border transition-colors ${
                        isActive
                          ? 'bg-[#1E120D] border-[#1E120D] text-white'
                          : isDisabled
                          ? 'opacity-40 cursor-not-allowed bg-transparent border-[#EAE1D5] text-[#574D46] dark:border-[#33261F]'
                          : isDark
                          ? 'bg-[#1D1511] border-[#33261F] text-[#C5B9AE] hover:border-[#D9A24A] hover:text-white'
                          : 'bg-white border-[#EAE1D5] text-[#1E120D] hover:border-[#1E120D]'
                      }`}
                    >
                      <span>{lang === 'uk' ? qf.uk : qf.ru}</span>
                      <span className="text-[10px] opacity-65">{qf.count}</span>
                    </button>
                  );
                })}

                {(selectedCity !== 'all' || activeQuickFilters.length > 0 || onlyFavorites || searchQuery.trim() !== '') && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCity('all');
                      setActiveQuickFilters([]);
                      setOnlyFavorites(false);
                      setSearchQuery('');
                    }}
                    className="shrink-0 inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-[#B87A28] hover:underline"
                  >
                    <X className="w-3 h-3" />
                    <span>{lang === 'uk' ? 'Скинути' : 'Сбросить'}</span>
                  </button>
                )}
              </div>

              {/* Right controls: inline search, sort, gift finder */}
              <div className="flex items-center gap-1.5 shrink-0 w-full lg:w-auto justify-between lg:justify-end">
                <div className="relative flex-1 lg:flex-none lg:w-48">
                  <Search className="w-3.5 h-3.5 text-[#574D46] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={lang === 'uk' ? 'Назва або місто...' : 'Название или город...'}
                    aria-label={lang === 'uk' ? 'Пошук майстерні або міста' : 'Поиск мастерской или города'}
                    className={`w-full rounded-full border pl-8 pr-3 py-1.5 text-xs font-medium outline-none transition ${
                      isDark
                        ? 'bg-[#1D1511] border-[#33261F] text-[#FDF8F1] focus:border-[#D9A24A]'
                        : 'bg-white border-[#EAE1D5] text-[#1E120D] focus:border-[#B87A28]'
                    }`}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setSortMode((prev) => (prev === 'recommended' ? 'rating' : 'recommended'))}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold border transition shrink-0 ${
                    sortMode === 'rating'
                      ? 'bg-[#1E120D] border-[#1E120D] text-white'
                      : isDark
                      ? 'dark-btn-glass-pill'
                      : 'btn-glass-pill'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">
                    {sortMode === 'recommended'
                      ? lang === 'uk'
                        ? 'Рекомендовані'
                        : 'Рекомендуемые'
                      : lang === 'uk'
                      ? 'Рейтинг ★'
                      : 'Рейтинг ★'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsSommelierDrawerOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-full btn-amber-2027 px-3.5 py-1.5 text-xs font-semibold shrink-0"
                >
                  <Gift className="w-3.5 h-3.5 text-[#E6BE7A]" />
                  <span>{lang === 'uk' ? 'Підбір' : 'Подбор'}</span>
                </button>
              </div>
            </div>

            {/* MAKERS GRID (9 cards by default + Load More 12 + Smart Nova Poshta Fallback) */}
            <section id="makers-section" className="space-y-6 pt-1">
              {filteredMakers.length === 0 ? (
                (() => {
                  const npAlternatives = initialMakers
                    .filter((m) => m.categories.includes(activeVariant.categorySlug) && m.hasNovaPoshta)
                    .sort((a, b) => b.rating - a.rating)
                    .slice(0, 3);
                  return (
                    <div className="space-y-6">
                      <div
                        className={`rounded-2xl border p-6 sm:p-8 text-center space-y-3 ${
                          isDark
                            ? 'border-[#33261F] bg-[#1D1511] text-[#FDF8F1]'
                            : 'border-[#EAE1D5] bg-white text-[#1E120D]'
                        }`}
                      >
                        <p className="font-serif text-lg sm:text-xl font-semibold">
                          {selectedCity !== 'all'
                            ? lang === 'uk'
                              ? `У місті ${selectedCity} за цими фільтрами майстерень не знайдено`
                              : `В городе ${localizeText(selectedCity, 'ru')} по этим фильтрам мастерских не найдено`
                            : lang === 'uk'
                            ? 'За обраними фільтрами майстерень не знайдено'
                            : 'По выбранным фильтрам мастерских не найдено'}
                        </p>
                        <p className={`text-xs sm:text-sm ${isDark ? 'text-[#C5B9AE]' : 'text-[#574D46]'}`}>
                          {lang === 'uk'
                            ? 'Скиньте фільтри, залиште швидку заявку або подивіться майстерні з доставкою Новою Поштою нижче.'
                            : 'Сбросьте фильтры, оставьте быструю заявку или посмотрите мастерские с доставкой Новой Почтой ниже.'}
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedCity('all');
                              setSearchQuery('');
                              setOnlyFavorites(false);
                              setActiveQuickFilters([]);
                            }}
                            className="rounded-full btn-primary-2027 px-5 py-2.5 text-xs font-semibold"
                          >
                            {lang === 'uk' ? 'Показати всю Україну' : 'Показать всю Украину'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setIsTenderModalOpen(true)}
                            className="rounded-full btn-amber-2027 px-5 py-2.5 text-xs font-semibold"
                          >
                            {lang === 'uk' ? 'Залишити заявку майстрам' : 'Оставить заявку мастерам'}
                          </button>
                        </div>
                      </div>

                      {npAlternatives.length > 0 && (
                        <div className="space-y-4">
                          <h2 className="font-serif text-xl font-semibold">
                            {lang === 'uk'
                              ? 'Доставляють Новою Поштою по всій Україні'
                              : 'Доставляют Новой Почтой по всей Украине'}
                          </h2>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            {npAlternatives.map((maker, idx) => renderMakerCard(maker, idx))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {filteredMakers.slice(0, visibleMakersCount).map((maker, idx) =>
                      renderMakerCard(maker, idx)
                    )}
                  </div>

                  {filteredMakers.length > visibleMakersCount && (
                    <div className="text-center pt-2">
                      <button
                        type="button"
                        onClick={() => setVisibleMakersCount((prev) => prev + 12)}
                        className={`inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition ${
                          isDark ? 'dark-btn-glass-pill' : 'btn-glass-pill'
                        }`}
                      >
                        <span>
                          {lang === 'uk'
                            ? `Показати ще (залишилось ${filteredMakers.length - visibleMakersCount})`
                            : `Показать ещё (осталось ${filteredMakers.length - visibleMakersCount})`}
                        </span>
                        <ChevronDown className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </>
              )}
            </section>
          </div>
        )}

        {/* SHARED BOTTOM SECTIONS: SEO GUIDE, BLOG & FAQ */}
        <div className="mx-auto max-w-7xl px-3 py-8 sm:px-6 lg:px-8 space-y-10 cv-auto">
          {seoOverride?.articleUk && (
            <section
              aria-label={lang === 'uk' ? 'Експертний гід' : 'Экспертный гид'}
              className={`rounded-3xl border p-6 sm:p-8 space-y-3 shadow-xs ${
                isDark
                  ? 'bg-[#1D1511] border-white/15 text-[#FDF8F1]'
                  : 'bg-[#FFFFFF] border-[#EAE1D5] text-[#1E120D]'
              }`}
            >
              {seoOverride.articleTitleUk && (
                <h2 className="font-serif text-xl sm:text-2xl font-bold">
                  {lang === 'uk'
                    ? seoOverride.articleTitleUk
                    : seoOverride.articleTitleRu || seoOverride.articleTitleUk}
                </h2>
              )}
              <p
                className={`text-xs sm:text-sm leading-relaxed ${
                  isDark ? 'text-[#C5B9AE]' : 'text-[#574D46]'
                }`}
              >
                {lang === 'uk'
                  ? seoOverride.articleUk
                  : seoOverride.articleRu || seoOverride.articleUk}
              </p>
            </section>
          )}

          {seoOverride?.relatedLinks && seoOverride.relatedLinks.length > 0 && (
            <section
              aria-label={lang === 'uk' ? 'Схожі запити та сусідні категорії' : 'Похожие запросы и соседние категории'}
              className={`rounded-3xl border p-5 sm:p-6 space-y-5 ${
                isDark ? 'bg-[#1D1511] border-white/15' : 'bg-[#FFFFFF] border-[#EAE1D5]'
              }`}
            >
              {seoOverride.relatedLinks.map((group, gIdx) => (
                <div key={gIdx} className="space-y-2.5">
                  <h2 className="font-serif text-base sm:text-lg font-bold">
                    {lang === 'uk' ? group.titleUk : group.titleRu}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => {
                      const targetHref =
                        lang === 'ru' && item.hrefRu
                          ? item.hrefRu
                          : getLocalizedHref(item.hrefUk);
                      return (
                        <Link
                          key={item.hrefUk}
                          href={targetHref}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-bold border transition ${
                            isDark
                              ? 'bg-[#1D1511] border-white/15 text-[#FDF8F1] hover:border-[#D9A24A]'
                              : 'bg-[#FDF8F1] border-[#EAE1D5] text-[#1E120D] hover:border-[#B87A28]'
                          }`}
                        >
                          {lang === 'uk' ? item.labelUk : item.labelRu}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* POPULAR PROGRAMMATIC CLUSTERS & CITY HUBS INTERLINKING (only on main hubs without custom cluster links) */}
          {!(seoOverride?.relatedLinks && seoOverride.relatedLinks.length > 0) && (
            <>
              <section
                aria-label={lang === 'uk' ? 'Популярні пошукові підбірки та подарунки' : 'Популярные поисковые подборки и подарки'}
                className="space-y-3 py-2 border-t border-[#EAE1D5] dark:border-[#2E2621] pt-6"
              >
                <h2 className="font-serif text-base sm:text-lg font-semibold">
                  {lang === 'uk'
                    ? 'Популярні пошуки та підбірки'
                    : 'Популярные поиски и подборки'}
                </h2>
                <div className="flex flex-wrap gap-x-2 gap-y-2">
                  {POPULAR_SEO_SHORTCUTS.map((sc) => {
                    const targetHref =
                      lang === 'ru' && sc.hrefRu ? sc.hrefRu : getLocalizedHref(sc.hrefUk);
                    return (
                      <Link
                        key={sc.hrefUk}
                        href={targetHref}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium border transition ${
                          isDark
                            ? 'bg-transparent border-[#2E2621] text-[#C5BEB6] hover:border-[#786A60] hover:text-white'
                            : 'bg-transparent border-[#DDD9D2] text-[#574D46] hover:border-[#1E120D] hover:text-[#1E120D]'
                        }`}
                      >
                        {lang === 'uk' ? sc.labelUk : sc.labelRu}
                      </Link>
                    );
                  })}
                </div>
              </section>

              <section
                aria-label={lang === 'uk' ? 'Популярні міста України' : 'Популярные города Украины'}
                className="space-y-3 py-2 border-t border-[#EAE1D5] dark:border-[#2E2621] pt-6"
              >
                <h2 className="font-serif text-base sm:text-lg font-semibold">
                  {lang === 'uk'
                    ? 'Крафтові майстерні у містах України'
                    : 'Крафтовые мастерские в городах Украины'}
                </h2>
                <div className="flex flex-wrap gap-x-2 gap-y-2">
                  {CITY_HUB_LINKS.map((city) => (
                    <Link
                      key={city.slug}
                      href={getLocalizedHref(`/misto/${city.slug}`)}
                      className={`rounded-md px-3 py-1 text-xs font-medium border transition ${
                        isDark
                          ? 'bg-transparent border-[#2E2621] text-[#C5BEB6] hover:border-[#786A60] hover:text-white'
                          : 'bg-white border-[#EAE1D5] text-[#1E120D] hover:border-[#1E120D]'
                      }`}
                    >
                      {lang === 'uk' ? city.cityNameUk : city.cityNameRu}
                    </Link>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* EXPERT BLOG & SEO LINKS (Full 4 cards on main pages; compact 1-row banner on programmatic pages to boost unique content ratio) */}
          {seoOverride?.articleUk ? (
            <div
              className={`rounded-2xl border px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                isDark
                  ? 'bg-[#1D1511] border-white/15 text-[#FDF8F1]'
                  : 'bg-[#FFFFFF] border-[#EAE1D5] text-[#1E120D]'
              }`}
            >
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold">
                <BookOpen className="w-4 h-4 text-[#B87A28] shrink-0" />
                <span>
                  {lang === 'uk'
                    ? 'Корисні гіди CrafoHab: як перевірити склад какао-масла і обрати десерт'
                    : 'Полезные гиды CrafoHab: как проверить состав какао-масла и выбрать десерт'}
                </span>
              </div>
              <Link
                href={getLocalizedHref('/blog')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1E120D] hover:bg-[#B87A28] px-4 py-2 text-xs font-extrabold text-[#FDF8F1] shadow-xs transition shrink-0 self-start sm:self-center"
              >
                <span>{lang === 'uk' ? 'Читати блог' : 'Читать блог'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <section
              id="blog-seo-section"
              className="space-y-5 border-t border-[#EAE1D5] dark:border-[#2E2621] pt-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#B87A28]">
                    {lang === 'uk' ? 'Блог CrafoHab' : 'Блог CrafoHab'}
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold tracking-[-0.015em] mt-0.5">
                    {lang === 'uk'
                      ? 'Як обрати справжній крафтовий шоколад, букет або торт'
                      : 'Как выбрать настоящий крафтовый шоколад, букет или торт'}
                  </h2>
                </div>
                <Link
                  href={getLocalizedHref('/blog')}
                  className="inline-flex items-center gap-1.5 rounded-full btn-primary-2027 px-5 py-2.5 text-xs font-semibold transition shrink-0 self-start sm:self-auto"
                >
                  <span>{lang === 'uk' ? 'Усі статті блогу' : 'Все статьи блога'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {BLOG_PREVIEW_CARDS.map((article) => (
                  <article
                    key={article.slug}
                    className={`group rounded-2xl border overflow-hidden flex flex-col transition-all ${
                      isDark
                        ? 'bg-[#1D1714] border-[#2E2621] hover:border-[#52463E]'
                        : 'bg-white border-[#EAE1D5] hover:border-[#CFCBC2] hover:shadow-[0_8px_24px_rgba(24,19,16,0.06)]'
                    }`}
                  >
                    <Link
                      href={getLocalizedHref(`/blog/${article.slug}`)}
                      className={`relative h-52 sm:h-56 w-full overflow-hidden block ${
                        isDark ? 'bg-[#261F1B]' : 'bg-[#F1EFEA]'
                      }`}
                    >
                      <OptimizedImage
                        src={article.heroImage}
                        alt={lang === 'uk' ? article.titleUk : article.titleRu}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        fallbackWidth={500}
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>
                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-2">
                      <Link href={getLocalizedHref(`/blog/${article.slug}`)}>
                        <h3 className="font-serif text-base sm:text-lg font-semibold leading-snug group-hover:text-[#B87A28] transition">
                          {lang === 'uk' ? article.titleUk : article.titleRu}
                        </h3>
                      </Link>
                      <p className={`text-xs leading-relaxed line-clamp-2 ${isDark ? 'text-[#C5BEB6]' : 'text-[#574D46]'}`}>
                        {lang === 'uk' ? article.excerptUk : article.excerptRu}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* FAQ (Semantic details/summary so 100% of answers match JSON-LD in SSR HTML) */}
          <section className="space-y-4 border-t border-[#EAE1D5] dark:border-[#2E2621] pt-8">
            <h2 className="font-serif text-lg sm:text-2xl font-semibold tracking-[-0.015em]">
              {lang === 'uk' ? 'Часті запитання покупців' : 'Частые вопросы покупателей'}
            </h2>

            <div className="space-y-2">
              {(seoOverride?.faqUk && seoOverride.faqUk.length > 0
                ? seoOverride.faqUk.map((item, idx) => ({
                    qUk: item.q,
                    aUk: item.a,
                    qRu: seoOverride.faqRu?.[idx]?.q || item.q,
                    aRu: seoOverride.faqRu?.[idx]?.a || item.a,
                  }))
                : HOME_FAQ
              ).map((faq, idx) => (
                <details
                  key={idx}
                  open={idx === 0}
                  className={`group rounded-2xl border transition ${
                    isDark ? 'bg-[#1D1714] border-[#2E2621]' : 'bg-white border-[#EAE1D5]'
                  }`}
                >
                  <summary className="cursor-pointer list-none px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-xs sm:text-sm [&::-webkit-details-marker]:hidden">
                    <span>{lang === 'uk' ? faq.qUk : faq.qRu}</span>
                    <ChevronDown className="w-4 h-4 text-[#574D46] shrink-0 transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <div className={`px-5 pb-4 text-xs sm:text-sm leading-relaxed border-t pt-3 ${isDark ? 'border-[#2E2621] text-[#C5BEB6]' : 'border-[#EAE1D5] text-[#574D46]'}`}>
                    {lang === 'uk' ? faq.aUk : faq.aRu}
                  </div>
                </details>
              ))}
            </div>
          </section>

          {/* COMPACT BOTTOM CTA BAR (doesn't duplicate the full Personal Selection block) */}
          <section
            aria-label={lang === 'uk' ? 'Швидкий підбір майстерні' : 'Быстрый подбор мастерской'}
            className={`rounded-2xl border px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              isDark
                ? 'bg-[#1D1714] border-[#2E2621] text-[#FDF8F1]'
                : 'bg-white border-[#EAE1D5] text-[#1E120D]'
            }`}
          >
            <p className="text-sm font-semibold">
              {lang === 'uk'
                ? 'Не знайшли потрібного майстра чи вільну дату?'
                : 'Не нашли нужного мастера или свободную дату?'}
            </p>
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setTenderCategory(
                    activeSection === 'cakes'
                      ? 'cake'
                      : activeSection === 'zefir'
                      ? 'zefir'
                      : 'chocolate'
                  );
                  setIsTenderModalOpen(true);
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-full btn-primary-2027 px-5 py-2.5 text-xs font-semibold transition"
              >
                <span>{lang === 'uk' ? 'Залишити заявку' : 'Оставить заявку'}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
              <Link
                href={getLocalizedHref('/maysternya')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-semibold transition ${
                  isDark ? 'dark-btn-glass-pill' : 'btn-glass-pill'
                }`}
              >
                <span>
                  {lang === 'uk'
                    ? `Усі ${totalMakersCount} майстерень`
                    : `Все ${totalMakersCount} мастерских`}
                </span>
              </Link>
            </div>
          </section>
        </div>
      </main>

      {/* FOOTER */}
      <footer
        className={`border-t py-8 px-4 sm:px-6 ${
          isDark
            ? 'bg-[#14100E] border-[#2E2621] text-[#C5BEB6]'
            : 'bg-white border-[#EAE1D5] text-[#574D46]'
        }`}
      >
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium">
          <div>
            <strong className={isDark ? 'text-white' : 'text-[#1E120D]'}>
              {lang === 'uk' ? 'CrafoHab Україна' : 'CrafoHab Украина'} (crafohab.com.ua)
            </strong>{' '}
            —{' '}
            {lang === 'uk'
              ? 'Шоколад • Авторські торти • Крафтовий зефір'
              : 'Шоколад • Авторские торты • Крафтовый зефир'}
          </div>
          <div className="flex flex-wrap justify-center gap-4 font-bold">
            <Link href={getSectionHref('chocolate')} onClick={() => handleSelectSection('chocolate')} className="hover:text-[#B87A28]">
              🍫 {lang === 'uk' ? 'Шоколад' : 'Шоколад'}
            </Link>
            <Link href={getSectionHref('cakes')} onClick={() => handleSelectSection('cakes')} className="hover:text-[#B87A28]">
              🎂 {lang === 'uk' ? 'Торти' : 'Торты'}
            </Link>
            <Link href={getSectionHref('zefir')} onClick={() => handleSelectSection('zefir')} className="hover:text-[#B87A28]">
              🌸 {lang === 'uk' ? 'Зефір' : 'Зефир'}
            </Link>
            <Link href={getLocalizedHref('/maysternya')} className="hover:text-[#B87A28]">
              🏭 {lang === 'uk' ? `Усі ${totalMakersCount} майстерень` : `Все ${totalMakersCount} мастерских`}
            </Link>
            <button
              onClick={() => setIsMethodologyModalOpen(true)}
              aria-label={lang === 'uk' ? 'Методологія відбору' : 'Методология отбора'}
              className="hover:text-[#B87A28] flex items-center gap-1"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>{lang === 'uk' ? 'Методологія відбору' : 'Методология отбора'}</span>
            </button>
            <button
              onClick={() => {
                setSelectedPlanForModal('PRO або Безкоштовний');
                setIsAddMakerModalOpen(true);
              }}
              aria-label={lang === 'uk' ? 'Додати майстерню' : 'Добавить мастерскую'}
              className="hover:text-[#B87A28]"
            >
              + {lang === 'uk' ? 'Додати майстерню' : 'Добавить мастерскую'}
            </button>
            <Link
              href={getLocalizedHref('/for-makers')}
              className="hover:text-[#B87A28] flex items-center gap-1 text-amber-700 dark:text-amber-400 font-bold"
            >
              <span>✨</span>
              <span>{lang === 'uk' ? 'Виробникам (0% комісія)' : 'Производителям (0% комиссия)'}</span>
            </Link>
            <Link
              href="/partner/stats"
              className="text-[#574D46] dark:text-[#C5B9AE] hover:text-[#B87A28] flex items-center gap-1 font-normal"
              title="Закритий кабінет статистики переходів"
            >
              <BarChart2 className="w-3.5 h-3.5 opacity-70" />
              <span>{lang === 'uk' ? 'Кабінет майстра (PIN)' : 'Кабинет мастера (PIN)'}</span>
            </Link>
            <Link
              href={getLocalizedHref('/pro-nas')}
              className="text-[#574D46] dark:text-[#C5B9AE] hover:text-[#B87A28] font-normal"
            >
              {lang === 'uk' ? 'Про нас' : 'О нас'}
            </Link>
            <Link
              href={getLocalizedHref('/privacy')}
              className="text-[#574D46] dark:text-[#C5B9AE] hover:text-[#B87A28] font-normal"
            >
              {lang === 'uk' ? 'Політика конфіденційності' : 'Политика конфиденциальности'}
            </Link>
            <button
              type="button"
              onClick={() => setIsDark(!isDark)}
              aria-label={
                isDark
                  ? lang === 'uk'
                    ? 'Увімкнути світлу тему'
                    : 'Включить светлую тему'
                  : lang === 'uk'
                  ? 'Увімкнути темну тему'
                  : 'Включить темную тему'
              }
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                isDark
                  ? 'border-white/20 bg-[#1D1511] text-[#E6BE7A] hover:border-[#E6BE7A]'
                  : 'border-[#EAE1D5] bg-white/80 text-[#1E120D] hover:border-[#B87A28]'
              }`}
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>
                {isDark
                  ? lang === 'uk'
                    ? 'Світла тема'
                    : 'Светлая тема'
                  : lang === 'uk'
                  ? 'Темна тема'
                  : 'Тёмная тема'}
              </span>
            </button>
          </div>
        </div>

        {/* Legal Disclaimer / Публічне юридичне роз'яснення */}
        <div className={`mt-6 pt-5 border-t text-[11px] leading-relaxed max-w-4xl mx-auto text-center ${
          isDark ? 'border-white/10 text-[#a89b8f]' : 'border-[#EAE1D5] text-[#574D46]'
        }`}>
          <p>
            {lang === 'uk'
              ? "Інформація взята з відкритих публічних джерел для ознайомлення споживачів. Якщо ви є власником майстерні та бажаєте оновити дані або видалити профіль — зв'яжіться з нами: "
              : "Информация взята из открытых публичных источников для ознакомления потребителей. Если вы являетесь владельцем мастерской и желаете обновить данные или удалить профиль — свяжитесь с нами: "}
            <a
              href="mailto:crafohab@ukr.net"
              className="font-bold underline hover:text-[#B87A28] transition ml-1"
            >
              crafohab@ukr.net
            </a>
          </p>
        </div>
      </footer>

      {/* =====================================================================
          STICKY MOBILE BOTTOM NAVIGATION BAR (Frosted Glass 5-Button Bar)
      ===================================================================== */}
      <nav
        aria-label={lang === 'uk' ? 'Мобільна навігація' : 'Мобильная навигация'}
        className={`sm:hidden fixed bottom-0 inset-x-0 z-40 border-t backdrop-blur-xl px-1.5 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] grid grid-cols-5 gap-1 ${
          isDark
            ? 'bg-[#14100E]/90 border-[#2E2621] text-[#FDF8F1]'
            : 'bg-white/90 border-[#EAE1D5] text-[#1E120D]'
        }`}
      >
        <Link
          href={getLocalizedHref('/')}
          onClick={() => setActiveSection('home')}
          aria-label={lang === 'uk' ? 'Каталог' : 'Каталог'}
          className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-semibold transition ${
            activeSection === 'home' ? 'text-[#B87A28] bg-[#FDF3E3] dark:bg-[#2C1F15]' : ''
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span className="mt-0.5">{lang === 'uk' ? 'Каталог' : 'Каталог'}</span>
        </Link>

        <Link
          href={getLocalizedHref('/tovary')}
          aria-label={lang === 'uk' ? 'Товари' : 'Товары'}
          className="flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-semibold"
        >
          <LayoutList className="w-4 h-4" />
          <span className="mt-0.5">{lang === 'uk' ? 'Товари' : 'Товары'}</span>
        </Link>

        <button
          type="button"
          onClick={() => setIsSommelierDrawerOpen(true)}
          aria-label={lang === 'uk' ? 'Підбір' : 'Подбор'}
          className="flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-semibold"
        >
          <Wand2 className="w-4 h-4" />
          <span className="mt-0.5">{lang === 'uk' ? 'Підбір' : 'Подбор'}</span>
        </button>

        <button
          type="button"
          onClick={() => setIsTenderModalOpen(true)}
          aria-label={lang === 'uk' ? 'Заявка' : 'Заявка'}
          className="flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-semibold"
        >
          <Gift className="w-4 h-4" />
          <span className="mt-0.5">{lang === 'uk' ? 'Заявка' : 'Заявка'}</span>
        </button>

        <button
          type="button"
          onClick={() => setIsFavoritesDrawerOpen(true)}
          aria-label={lang === 'uk' ? 'Обране' : 'Избранное'}
          className="relative flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-semibold"
        >
          <Heart
            className={`w-4 h-4 ${
              favoriteMakerIds.length > 0 ? 'text-[#B87A28] fill-[#B87A28]' : ''
            }`}
          />
          <span className="mt-0.5">{lang === 'uk' ? 'Обране' : 'Избранное'}</span>
          {favoriteMakerIds.length > 0 && (
            <span className="absolute top-0.5 right-2 rounded-full bg-[#B87A28] text-white px-1 text-[9px] leading-tight font-bold">
              {favoriteMakerIds.length}
            </span>
          )}
        </button>
      </nav>

      {/* Mobile / Tablet Slide-Over Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />
          <div
            className={`fixed inset-y-0 right-0 z-50 w-72 max-w-[85vw] flex flex-col shadow-2xl border-l animate-slide-in-right ${
              isDark
                ? 'bg-[#140D0A] border-white/15 text-[#FDF8F1]'
                : 'bg-[#FFFFFF] border-[#EAE1D5] text-[#1E120D]'
            }`}
          >
            <div className="flex items-center justify-between px-4 h-14 border-b border-[#EAE1D5] dark:border-white/10">
              <span className="font-serif text-lg font-bold">
                Crafo<span className="text-[#B87A28]">Hab</span>
              </span>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label={lang === 'uk' ? 'Закрити меню' : 'Закрыть меню'}
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  isDark ? 'bg-[#261B15] text-[#FDF8F1]' : 'bg-[#FDF3E3] text-[#1E120D]'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-5 text-sm font-bold">
              <div className="space-y-1">
                <div className={`text-[11px] font-extrabold uppercase tracking-wider px-2 pb-1 ${isDark ? 'text-[#a89b8f]' : 'text-[#574D46]'}`}>
                  {lang === 'uk' ? 'Категорії' : 'Категории'}
                </div>
                <Link
                  href={getSectionHref('chocolate')}
                  onClick={() => {
                    handleSelectSection('chocolate');
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-[#B87A28]/10 transition"
                >
                  <span>🍫 {lang === 'uk' ? 'Шоколад та цукерки' : 'Шоколад и конфеты'}</span>
                  <ArrowRight className="w-4 h-4 opacity-50" />
                </Link>
                <Link
                  href={getSectionHref('cakes')}
                  onClick={() => {
                    handleSelectSection('cakes');
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-[#B87A28]/10 transition"
                >
                  <span>🎂 {lang === 'uk' ? 'Авторські торти' : 'Авторские торты'}</span>
                  <ArrowRight className="w-4 h-4 opacity-50" />
                </Link>
                <Link
                  href={getSectionHref('zefir')}
                  onClick={() => {
                    handleSelectSection('zefir');
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-[#B87A28]/10 transition"
                >
                  <span>🌸 {lang === 'uk' ? 'Зефір та букети' : 'Зефир и букеты'}</span>
                  <ArrowRight className="w-4 h-4 opacity-50" />
                </Link>
              </div>

              <div className="space-y-1 pt-3 border-t border-[#EAE1D5] dark:border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsFavoritesDrawerOpen(true);
                  }}
                  className="w-full flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-[#B87A28]/10 transition"
                >
                  <span className="inline-flex items-center gap-2">
                    <Heart className="w-4 h-4 text-[#B87A28]" />
                    <span>{lang === 'uk' ? 'Обране' : 'Избранное'}</span>
                  </span>
                  {favoriteMakerIds.length > 0 && (
                    <span className="rounded-full bg-[#B87A28] text-white px-2 py-0.5 text-[11px] font-extrabold">
                      {favoriteMakerIds.length}
                    </span>
                  )}
                </button>
                <Link
                  href={getLocalizedHref('/for-makers')}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 rounded-xl px-3 py-2.5 hover:bg-[#B87A28]/10 transition"
                >
                  <Sparkles className="w-4 h-4 text-[#B87A28]" />
                  <span>{lang === 'uk' ? 'Майстрам' : 'Мастерам'}</span>
                </Link>
                <Link
                  href={getLocalizedHref('/blog')}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 rounded-xl px-3 py-2.5 hover:bg-[#B87A28]/10 transition"
                >
                  <BookOpen className="w-4 h-4 text-[#B87A28]" />
                  <span>{lang === 'uk' ? 'Блог' : 'Блог'}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setIsDark(!isDark)}
                  className="w-full flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-[#B87A28]/10 transition"
                >
                  <span className="inline-flex items-center gap-2">
                    {isDark ? (
                      <Sun className="w-4 h-4 text-[#E6BE7A]" />
                    ) : (
                      <Moon className="w-4 h-4 text-[#1E120D]" />
                    )}
                    <span>
                      {isDark
                        ? lang === 'uk'
                          ? 'Світла тема'
                          : 'Светлая тема'
                        : lang === 'uk'
                        ? 'Темна тема'
                        : 'Тёмная тема'}
                    </span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Micro-Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 sm:bottom-6 left-1/2 z-50 rounded-full bg-[#1E120D] text-white border border-[#D9A24A]/60 px-4 py-2 text-xs font-extrabold shadow-2xl animate-toast-in whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}

      <BackToTopButton lang={lang} isDark={isDark} />

      {isSearchOpen && (
        <CommandPaletteModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          lang={lang}
          isDark={isDark}
        />
      )}

      {hasAnyOverlayOpen && (
        <ChocoModalsAndDrawers
          lang={lang}
          isDark={isDark}
          activeSection={activeSection}
          selectedCategory={selectedCategory}
          selectedCity={selectedCity}
          setSelectedCity={setSelectedCity}
          activeVariant={activeVariant}
          getVariantUrl={getVariantUrl}
          handleSelectVariant={handleSelectVariant}
          catalogSummary={catalogSummary}
          cityCountsForModal={cityCountsForModal}
          activeRubricTotal={activeRubricTotal}
          isAssortmentDrawerOpen={isAssortmentDrawerOpen}
          setIsAssortmentDrawerOpen={setIsAssortmentDrawerOpen}
          drawerSectionTab={drawerSectionTab}
          setDrawerSectionTab={setDrawerSectionTab}
          isSommelierDrawerOpen={isSommelierDrawerOpen}
          setIsSommelierDrawerOpen={setIsSommelierDrawerOpen}
          isFavoritesDrawerOpen={isFavoritesDrawerOpen}
          setIsFavoritesDrawerOpen={setIsFavoritesDrawerOpen}
          favoriteMakerIds={favoriteMakerIds}
          toggleFavoriteMaker={toggleFavoriteMaker}
          clearFavorites={clearFavorites}
          activeMakerModal={activeMakerModal}
          setActiveMakerModal={setActiveMakerModal}
          isTenderModalOpen={isTenderModalOpen}
          setIsTenderModalOpen={setIsTenderModalOpen}
          tenderCategory={tenderCategory}
          setTenderCategory={setTenderCategory}
          isMethodologyModalOpen={isMethodologyModalOpen}
          setIsMethodologyModalOpen={setIsMethodologyModalOpen}
          isCitySelectorModalOpen={isCitySelectorModalOpen}
          setIsCitySelectorModalOpen={setIsCitySelectorModalOpen}
          isAddMakerModalOpen={isAddMakerModalOpen}
          setIsAddMakerModalOpen={setIsAddMakerModalOpen}
          selectedPlanForModal={selectedPlanForModal}
          isMakerStatsModalOpen={isMakerStatsModalOpen}
          setIsMakerStatsModalOpen={setIsMakerStatsModalOpen}
          statsModalMaker={statsModalMaker}
          setStatsModalMaker={setStatsModalMaker}
        />
      )}
    </div>
  );
}
