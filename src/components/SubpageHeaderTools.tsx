'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { Heart, Search } from 'lucide-react';
import { getStoredFavorites } from '@/lib/uxStorage';

const CommandPaletteModal = dynamic(() => import('./CommandPaletteModal'), {
  ssr: false,
});

interface SubpageHeaderToolsProps {
  lang?: 'uk' | 'ru';
}

export default function SubpageHeaderTools({ lang = 'uk' }: SubpageHeaderToolsProps) {
  const isRu = lang === 'ru';
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [favCount, setFavCount] = useState(0);

  useEffect(() => {
    setFavCount(getStoredFavorites().length);
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    const onStorage = () => setFavCount(getStoredFavorites().length);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsSearchOpen(true)}
        aria-label={isRu ? 'Поиск по каталогу (Ctrl+K)' : 'Пошук по каталогу (Ctrl+K)'}
        title={isRu ? 'Поиск по каталогу (Ctrl+K)' : 'Пошук по каталогу (Ctrl+K)'}
        className="inline-flex items-center gap-2 h-9 px-3 rounded-full text-sm font-medium border border-[#EAE1D5] bg-white text-[#1E120D] hover:border-[#1E120D] transition-colors shrink-0"
      >
        <Search className="w-4 h-4 text-[#574D46]" />
        <span className="hidden sm:inline whitespace-nowrap">
          {isRu ? 'Поиск' : 'Пошук'}
        </span>
      </button>

      <Link
        href={isRu ? '/ru?fav=1' : '/?fav=1'}
        aria-label={isRu ? 'Избранные мастерские' : 'Обрані майстерні'}
        title={isRu ? 'Избранные мастерские' : 'Обрані майстерні'}
        className="hidden sm:inline-flex relative w-9 h-9 items-center justify-center rounded-full border border-[#EAE1D5] bg-white text-[#1E120D] hover:border-[#B87A28] hover:text-[#B87A28] transition-colors shrink-0"
      >
        <Heart className={`w-4 h-4 ${favCount > 0 ? 'text-[#B87A28] fill-[#B87A28]' : ''}`} />
        {favCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#B87A28] text-white text-[10px] font-bold flex items-center justify-center">
            {favCount}
          </span>
        )}
      </Link>

      {isSearchOpen && (
        <CommandPaletteModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          lang={lang}
          isDark={false}
        />
      )}
    </>
  );
}
