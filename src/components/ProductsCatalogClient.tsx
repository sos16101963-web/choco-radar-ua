'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, SlidersHorizontal, X } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

export interface CatalogProductItem {
  id: string;
  titleUk: string;
  titleRu: string;
  makerName: string;
  makerSlug: string;
  cityUk: string;
  cityRu: string;
  section: 'chocolate' | 'cakes' | 'zefir';
  priceUah: number;
  weightGrams: number;
  pricePer100g: number;
  rating: number;
  isSugarFree: boolean;
  isVegan: boolean;
  imageUrl: string;
  cacaoType?: string;
}

interface ProductsCatalogClientProps {
  products: CatalogProductItem[];
  lang: 'uk' | 'ru';
}

export default function ProductsCatalogClient({
  products,
  lang,
}: ProductsCatalogClientProps) {
  const isRu = lang === 'ru';
  const prefix = isRu ? '/ru' : '';
  const [section, setSection] = useState<'all' | 'chocolate' | 'cakes' | 'zefir'>('all');
  const [onlySugarFree, setOnlySugarFree] = useState(false);
  const [onlyVegan, setOnlyVegan] = useState(false);
  const [sortBy, setSortBy] = useState<'per100' | 'price' | 'rating'>('per100');

  const filtered = useMemo(() => {
    return products
      .filter((p) => {
        if (section !== 'all' && p.section !== section) return false;
        if (onlySugarFree && !p.isSugarFree) return false;
        if (onlyVegan && !p.isVegan) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'per100') return a.pricePer100g - b.pricePer100g;
        if (sortBy === 'price') return a.priceUah - b.priceUah;
        return b.rating - a.rating;
      });
  }, [products, section, onlySugarFree, onlyVegan, sortBy]);

  const hasFilters = section !== 'all' || onlySugarFree || onlyVegan;

  return (
    <div className="space-y-5">
      {/* Sticky Filter & Sort Toolbar */}
      <div className="sticky top-14 md:top-16 z-30 rounded-2xl border border-[#EAE1D5] bg-[#FDF8F1]/95 backdrop-blur-md px-3 py-2 shadow-crisp flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar whitespace-nowrap">
          <div className="inline-flex items-center gap-1 bg-white border border-[#EAE1D5] rounded-full p-0.5">
            {(
              [
                { id: 'all', uk: 'Усі', ru: 'Все' },
                { id: 'chocolate', uk: 'Шоколад', ru: 'Шоколад' },
                { id: 'cakes', uk: 'Торти', ru: 'Торты' },
                { id: 'zefir', uk: 'Зефір', ru: 'Зефир' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSection(tab.id)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                  section === tab.id
                    ? 'bg-[#1E120D] text-white'
                    : 'text-[#574D46] hover:text-[#1E120D]'
                }`}
              >
                {isRu ? tab.ru : tab.uk}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOnlySugarFree((prev) => !prev)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold border transition-colors ${
              onlySugarFree
                ? 'bg-[#FDF3E3] border-[#B87A28]/35 text-[#8C5A16]'
                : 'bg-white border-[#EAE1D5] text-[#1E120D] hover:border-[#1E120D]'
            }`}
          >
            {isRu ? 'Без сахара' : 'Без цукру'}
          </button>

          <button
            type="button"
            onClick={() => setOnlyVegan((prev) => !prev)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold border transition-colors ${
              onlyVegan
                ? 'bg-[#FDF3E3] border-[#B87A28]/35 text-[#8C5A16]'
                : 'bg-white border-[#EAE1D5] text-[#1E120D] hover:border-[#1E120D]'
            }`}
          >
            {isRu ? 'Веган' : 'Веган'}
          </button>

          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setSection('all');
                setOnlySugarFree(false);
                setOnlyVegan(false);
              }}
              className="shrink-0 inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-[#B87A28] hover:underline"
            >
              <X className="w-3 h-3" />
              <span>{isRu ? 'Сбросить' : 'Скинути'}</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#574D46] font-medium hidden sm:inline">
            {isRu ? `Найдено: ${filtered.length}` : `Знайдено: ${filtered.length}`}
          </span>
          <label className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE1D5] bg-white px-3 py-1.5 font-semibold text-[#1E120D]">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#B87A28]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'per100' | 'price' | 'rating')}
              className="bg-transparent outline-none cursor-pointer text-xs font-semibold"
              aria-label={isRu ? 'Сортировка' : 'Сортування'}
            >
              <option value="per100">
                {isRu ? 'Сначала дешевле за 100 г' : 'Спочатку дешевші за 100 г'}
              </option>
              <option value="price">
                {isRu ? 'Сначала дешевле за шт' : 'Спочатку дешевші за шт'}
              </option>
              <option value="rating">
                {isRu ? 'По рейтингу ★' : 'За рейтингом ★'}
              </option>
            </select>
          </label>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#EAE1D5] bg-white p-10 text-center space-y-3">
          <p className="font-serif text-lg font-semibold text-[#1E120D]">
            {isRu ? 'По этим фильтрам товаров пока нет' : 'За цими фільтрами товарів поки немає'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSection('all');
              setOnlySugarFree(false);
              setOnlyVegan(false);
            }}
            className="rounded-full bg-[#B87A28] hover:bg-[#9A631D] text-white px-5 py-2.5 text-xs font-semibold transition-colors"
          >
            {isRu ? 'Показать все товары' : 'Показати всі товари'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {filtered.map((item) => {
            const title = isRu ? item.titleRu : item.titleUk;
            const city = isRu ? item.cityRu : item.cityUk;
            return (
              <Link
                key={item.id}
                href={`${prefix}/maysternya/${item.makerSlug}`}
                className="group bg-white border border-[#EAE1D5] rounded-2xl overflow-hidden shadow-crisp hover:shadow-crispHover hover:border-[#D9A24A] transition-all flex flex-col"
              >
                <div className="relative h-48 bg-[#FDF8F1] overflow-hidden">
                  <OptimizedImage
                    src={item.imageUrl}
                    alt={title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    fallbackWidth={480}
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white border border-[#EAE1D5] px-2.5 py-0.5 text-[11px] font-bold text-[#1E120D] shadow-sm">
                    <span className="text-[#D9A24A]">★</span>
                    {item.rating}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#574D46] truncate">
                      {item.makerName} · {city}
                    </p>
                    <h2 className="mt-1 font-serif font-semibold text-base text-[#1E120D] leading-snug line-clamp-2 group-hover:text-[#B87A28] transition-colors">
                      {title}
                    </h2>
                    {(item.isSugarFree || item.isVegan) && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {item.isSugarFree && (
                          <span className="rounded-full bg-[#FDF8F1] border border-[#EAE1D5] px-2 py-0.5 text-[10px] font-semibold text-[#574D46]">
                            {isRu ? 'Без сахара' : 'Без цукру'}
                          </span>
                        )}
                        {item.isVegan && (
                          <span className="rounded-full bg-[#FDF8F1] border border-[#EAE1D5] px-2 py-0.5 text-[10px] font-semibold text-[#574D46]">
                            Веган
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EAE1D5]">
                      <div className="min-w-0">
                        <span className="text-base font-bold text-[#1E120D] whitespace-nowrap">
                          {item.priceUah} грн
                        </span>
                        <span className="text-xs text-[#574D46] ml-1 whitespace-nowrap">
                          · {item.weightGrams} г
                        </span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FDF3E3] border border-[#B87A28]/25 text-[#8C5A16] text-[11px] font-bold whitespace-nowrap">
                        {item.pricePer100g} грн / 100 г
                      </span>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between text-xs font-semibold text-[#1E120D] group-hover:text-[#B87A28] transition-colors">
                      <span>{isRu ? 'К мастерской' : 'До майстерні'}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
