'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import type { MakerSegment } from '@/data/chocolateData';
import OptimizedImage from './OptimizedImage';

export interface DirectoryMaker {
  id: string;
  slug: string;
  name: string;
  city: string;
  regionCity: string;
  segment: MakerSegment;
  specialty: string;
  rating: number;
  isVerified: boolean;
  imageUrl?: string;
}

export interface DirectorySegmentGroup {
  id: MakerSegment;
  title: string;
  emoji: string;
}

interface MakersDirectoryFilterProps {
  makers: DirectoryMaker[];
  segmentGroups: DirectorySegmentGroup[];
  lang?: 'uk' | 'ru';
}

const FEATURED_CITIES_UK = [
  'all',
  'Київ',
  'Львів',
  'Одеса',
  'Дніпро',
  'Харків',
  'Запоріжжя',
  'Івано-Франківськ',
  'Полтава',
  'Вінниця',
  'Луцьк',
  'Черкаси',
];

const FEATURED_CITIES_RU = [
  'all',
  'Киев',
  'Львов',
  'Одесса',
  'Днепр',
  'Харьков',
  'Запорожье',
  'Ивано-Франковск',
  'Полтава',
  'Винница',
  'Луцк',
  'Черкассы',
];

function matchesCity(maker: DirectoryMaker, cityFilter: string): boolean {
  if (cityFilter === 'all') return true;
  const needle = cityFilter.toLowerCase();
  return (
    (maker.city || '').toLowerCase().includes(needle) ||
    (maker.regionCity || '').toLowerCase().includes(needle)
  );
}

export default function MakersDirectoryFilter({
  makers,
  segmentGroups,
  lang = 'uk',
}: MakersDirectoryFilterProps) {
  const isRu = lang === 'ru';
  const prefix = isRu ? '/ru' : '';
  const featuredCities = isRu ? FEATURED_CITIES_RU : FEATURED_CITIES_UK;
  const [query, setQuery] = useState('');
  const [selectedSegment, setSelectedSegment] = useState<'all' | MakerSegment>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'rating' | 'name'>('rating');
  const [visibleLimit, setVisibleLimit] = useState<number>(24);

  React.useEffect(() => {
    setVisibleLimit(24);
  }, [query, selectedSegment, selectedCity, sortBy]);

  const allCities = useMemo(() => {
    const citySet = new Set<string>();
    makers.forEach((m) => {
      const rawCity = (m.city || m.regionCity || '').trim();
      if (!rawCity) return;
      const parts = rawCity.split(/[,/]/);
      parts.forEach((part) => {
        const clean = part.split('(')[0].replace(/^(м|г)\.\s*/i, '').trim();
        if (!clean || clean === 'Вся Україна' || clean === 'Україна' || clean === 'Вся Украина' || clean === 'Украина') return;
        if (clean.toLowerCase().includes('област')) return;
        citySet.add(clean);
      });
    });
    return Array.from(citySet).sort((a, b) => a.localeCompare(b, isRu ? 'ru' : 'uk'));
  }, [makers, isRu]);

  const segmentCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    makers.forEach((m) => {
      counts[m.segment] = (counts[m.segment] || 0) + 1;
    });
    return counts;
  }, [makers]);

  const hasActiveFilters =
    query.trim() !== '' || selectedSegment !== 'all' || selectedCity !== 'all' || sortBy !== 'rating';

  const resetFilters = () => {
    setQuery('');
    setSelectedSegment('all');
    setSelectedCity('all');
    setSortBy('rating');
  };

  const filteredMakers = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = makers.filter((m) => {
      if (selectedSegment !== 'all' && m.segment !== selectedSegment) return false;
      if (!matchesCity(m, selectedCity)) return false;
      if (q !== '') {
        const hit =
          m.name.toLowerCase().includes(q) ||
          m.city.toLowerCase().includes(q) ||
          m.regionCity.toLowerCase().includes(q) ||
          m.specialty.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });

    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name, isRu ? 'ru' : 'uk'));
    }
    return list;
  }, [makers, query, selectedSegment, selectedCity, sortBy, isRu]);

  const visibleGroups = useMemo(() => {
    return segmentGroups.filter((g) =>
      selectedSegment === 'all' ? true : g.id === selectedSegment
    );
  }, [segmentGroups, selectedSegment]);

  return (
    <div className="space-y-8">
      {/* Interactive Filter & Search Controls */}
      <section
        aria-label={isRu ? 'Поиск и фильтры каталога мастерских' : 'Пошук та фільтри каталогу майстерень'}
        className="rounded-3xl border border-[#EAE1D5] bg-[#FFFFFF] p-4 sm:p-6 shadow-xs space-y-4"
      >
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#B87A28] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isRu
                  ? 'Найти мастерскую, город или изделие...'
                  : 'Знайти майстерню, місто або виріб...'
              }
              aria-label={
                isRu
                  ? 'Найти мастерскую, город или изделие'
                  : 'Знайти майстерню, місто або виріб'
              }
              className="w-full rounded-full border border-[#EAE1D5] bg-white pl-10 pr-10 py-2.5 text-sm text-[#1E120D] placeholder:text-[#8c7a6b] focus:border-[#B87A28] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={isRu ? 'Очистить поиск' : 'Очистити пошук'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#574D46] hover:text-[#1E120D] p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <label className="sr-only" htmlFor="directory-city-select">
              {isRu ? 'Фильтр по городу' : 'Фільтр по місту'}
            </label>
            <select
              id="directory-city-select"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="rounded-full border border-[#EAE1D5] bg-white px-3.5 py-2.5 text-xs font-bold text-[#1E120D] focus:border-[#B87A28] focus:outline-none"
            >
              <option value="all">{isRu ? 'Все города Украины' : 'Усі міста України'}</option>
              {allCities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setSortBy((prev) => (prev === 'rating' ? 'name' : 'rating'))}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE1D5] bg-white hover:border-[#B87A28] px-3.5 py-2.5 text-xs font-bold text-[#1E120D] transition active:scale-95"
              title={isRu ? 'Изменить порядок сортировки' : 'Змінити порядок сортування'}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#B87A28]" />
              <span>
                {sortBy === 'rating'
                  ? isRu
                    ? 'По рейтингу'
                    : 'За рейтингом'
                  : isRu
                  ? 'По названию А–Я'
                  : 'За назвою А–Я'}
              </span>
            </button>
          </div>
        </div>

        {/* Segment Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto md:flex-wrap md:overflow-visible no-scrollbar pb-0.5">
          <button
            type="button"
            onClick={() => setSelectedSegment('all')}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
              selectedSegment === 'all'
                ? 'bg-[#1E120D] text-white shadow-xs'
                : 'bg-[#FDF3E3] text-[#574D46] hover:bg-[#e5d5c3]'
            }`}
          >
            {isRu ? `Все (${makers.length})` : `Усі (${makers.length})`}
          </button>
          {segmentGroups.map((group) => {
            const count = segmentCounts[group.id] || 0;
            if (count === 0) return null;
            const active = selectedSegment === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setSelectedSegment(active ? 'all' : group.id)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition inline-flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#B87A28] text-white shadow-xs'
                    : 'bg-white border border-[#EAE1D5] text-[#574D46] hover:border-[#B87A28]'
                }`}
              >
                <span>{group.emoji}</span>
                <span className="truncate max-w-[200px]">{group.title}</span>
                <span className="opacity-70 text-[10px]">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Quick City Pills + Result Counter */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-[#EAE1D5]/60">
          <div className="flex flex-wrap items-center gap-1.5">
            {featuredCities.map((cityId) => {
              const active = selectedCity === cityId;
              return (
                <button
                  key={cityId}
                  type="button"
                  onClick={() => setSelectedCity(cityId)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    active
                      ? 'bg-[#B87A28] text-white'
                      : 'bg-[#FDF8F1] border border-[#EAE1D5] text-[#574D46] hover:border-[#B87A28]'
                  }`}
                >
                  {cityId === 'all' ? (isRu ? 'Вся Украина' : 'Вся Україна') : cityId}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs font-bold text-[#574D46]">
            <span>
              {isRu ? 'Показано' : 'Показано'}{' '}
              <strong className="text-[#1E120D]">{Math.min(visibleLimit, filteredMakers.length)}</strong>{' '}
              {isRu ? `из ${filteredMakers.length} мастерских` : `з ${filteredMakers.length} майстерень`}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-[#B87A28] hover:underline"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isRu ? 'Сбросить фильтры' : 'Скинути фільтри'}</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Filtered Results or Grouped Sections */}
      {filteredMakers.length === 0 ? (
        <div className="rounded-3xl border border-[#EAE1D5] bg-[#FFFFFF] p-8 sm:p-10 text-center space-y-3">
          <p className="font-serif text-lg font-bold text-[#1E120D]">
            {isRu ? 'По вашему запросу мастерских не найдено' : 'За вашим запитом майстерень не знайдено'}
          </p>
          <p className="text-xs sm:text-sm text-[#574D46]">
            {isRu
              ? `Попробуйте изменить город или сбросить фильтры, чтобы увидеть все ${makers.length} проверенных производителей.`
              : `Спробуйте змінити місто або скинути фільтри, щоб побачити всі ${makers.length} перевірених виробників.`}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1E120D] hover:bg-[#B87A28] text-white px-5 py-2.5 text-xs font-bold transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isRu ? 'Сбросить фильтры' : 'Скинути фільтри'}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {visibleGroups.map((group) => {
            const pagedMakers = filteredMakers.slice(0, visibleLimit);
            const makersInGroup = pagedMakers.filter((m) => m.segment === group.id);
            const totalInGroup = filteredMakers.filter((m) => m.segment === group.id).length;
            if (makersInGroup.length === 0) return null;

            return (
              <section key={group.id} className="space-y-4 cv-auto">
                <div className="flex items-center justify-between border-b border-[#EAE1D5] pb-3">
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold flex items-center gap-2">
                    <span>{group.title}</span>
                  </h2>
                  <span className="rounded-full bg-[#FDF3E3] px-3 py-1 text-xs font-semibold text-[#8C5A16] shrink-0">
                    {totalInGroup}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {makersInGroup.map((maker) => (
                    <Link
                      key={maker.id}
                      href={`${prefix}/maysternya/${maker.slug}`}
                      className="group rounded-2xl border border-[#EAE1D5] bg-[#FFFFFF] hover:border-[#B87A28] hover:shadow-lg transition p-4 flex items-start gap-3.5"
                    >
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-[#FDF3E3] border border-[#EAE1D5]">
                        <OptimizedImage
                          src={maker.imageUrl}
                          alt={maker.name}
                          fill
                          sizes="64px"
                          fallbackWidth={160}
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif text-sm sm:text-base font-bold leading-snug group-hover:text-[#B87A28] transition line-clamp-1">
                            {maker.name}
                          </h3>
                          <span className="shrink-0 text-[11px] font-bold text-[#8C5A16]">
                            ★ {maker.rating}
                          </span>
                        </div>

                        <p className="flex items-center gap-1 text-xs font-medium text-[#574D46]">
                          <MapPin className="w-3 h-3 text-[#B87A28] shrink-0" />
                          <span className="truncate">{maker.city}</span>
                          {maker.isVerified && (
                            <CheckCircle2 className="w-3 h-3 text-[#B87A28] shrink-0 ml-1" />
                          )}
                        </p>

                        <p className="text-xs text-[#574D46] line-clamp-2 leading-relaxed">
                          {maker.specialty}
                        </p>

                        <div className="pt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#B87A28]">
                          <span>{isRu ? 'Профиль и контакты' : 'Профіль та контакти'}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
          {filteredMakers.length > visibleLimit && (
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleLimit((prev) => prev + 24)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#EAE1D5] bg-white hover:border-[#1E120D] text-[#1E120D] px-6 py-3 text-sm font-semibold transition-colors shadow-crisp"
              >
                {isRu
                  ? `Показать ещё 24 (осталось ${filteredMakers.length - visibleLimit})`
                  : `Показати ще 24 (залишилось ${filteredMakers.length - visibleLimit})`}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
