import React from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import SubpageHeaderTools from './SubpageHeaderTools';

interface SubpageHeaderProps {
  lang?: 'uk' | 'ru';
  activeNav?: 'chocolate' | 'cakes' | 'zefir' | 'makers' | 'blog' | 'for-makers' | 'products' | 'none';
  ukHref?: string;
  ruHref?: string;
  maxWidthClass?: string;
}

export default function SubpageHeader({
  lang = 'uk',
  activeNav = 'none',
  ukHref,
  ruHref,
  maxWidthClass = 'max-w-7xl',
}: SubpageHeaderProps) {
  const isRu = lang === 'ru';
  const prefix = isRu ? '/ru' : '';

  const navItems: {
    id: NonNullable<SubpageHeaderProps['activeNav']>;
    href: string;
    label: string;
    muted?: boolean;
  }[] = [
    { id: 'chocolate', href: `${prefix}/shokolad`, label: 'Шоколад' },
    { id: 'cakes', href: `${prefix}/torty`, label: isRu ? 'Торты' : 'Торти' },
    { id: 'zefir', href: `${prefix}/zefir`, label: isRu ? 'Зефир' : 'Зефір' },
    { id: 'makers', href: `${prefix}/maysternya`, label: isRu ? 'Мастерские' : 'Майстерні' },
    { id: 'blog', href: `${prefix}/blog`, label: 'Блог' },
    { id: 'for-makers', href: `${prefix}/for-makers`, label: isRu ? 'Мастерам' : 'Майстрам', muted: true },
  ];

  const resolvedUkHref = ukHref || '/';
  const resolvedRuHref = ruHref || '/ru';

  return (
    <header className="sticky top-0 z-40 w-full h-14 md:h-16 border-b border-[#EAE1D5] bg-[#FDF8F1]/95 backdrop-blur-md">
      <div
        className={`mx-auto flex h-full ${maxWidthClass} items-center justify-between gap-3 px-4 sm:px-6 lg:px-8`}
      >
        {/* Left: Minimalist CrafoHab Logo (Cocoa & Warm Gold Diamond) */}
        <Link href={prefix || '/'} className="flex items-center gap-2.5 group shrink-0">
          <div className="w-9 h-9 rounded-xl bg-[#1E120D] flex items-center justify-center relative overflow-hidden border border-[#E6BE7A]/40 group-hover:bg-[#B87A28] transition-colors">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 2.5L20.5 12L12 21.5L3.5 12L12 2.5Z"
                fill="#B87A28"
                stroke="#E6BE7A"
                strokeWidth="1.5"
              />
              <path
                d="M12 6.5L16.5 12L12 17.5L7.5 12L12 6.5Z"
                fill="#E6BE7A"
                fillOpacity="0.4"
              />
            </svg>
          </div>
          <span className="font-serif font-semibold text-xl tracking-tight text-[#1E120D] whitespace-nowrap">
            Crafo<span className="text-[#B87A28]">Hab</span>
          </span>
        </Link>

        {/* Center: Unified Navigation (matches ChocoRadarApp identically) */}
        <nav
          className="hidden lg:flex items-center gap-6 text-sm font-medium shrink-0"
          aria-label={isRu ? 'Основная навигация' : 'Основна навігація'}
        >
          {navItems.map((item) => {
            const active = activeNav === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`transition-colors whitespace-nowrap ${
                  active
                    ? 'text-[#B87A28] font-semibold'
                    : item.muted
                    ? 'text-[#574D46] hover:text-[#B87A28]'
                    : 'text-[#1E120D] hover:text-[#B87A28]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Search, Favorites, Lang Switcher & Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <SubpageHeaderTools lang={lang} />

          <div className="inline-flex items-center rounded-full p-0.5 border border-[#EAE1D5] bg-white text-xs font-semibold shrink-0">
            {isRu ? (
              <>
                <Link
                  href={resolvedUkHref}
                  className="rounded-full px-2.5 py-1 text-[#574D46] hover:text-[#1E120D] transition-colors"
                >
                  УКР
                </Link>
                <span className="rounded-full px-2.5 py-1 bg-[#1E120D] text-white">РУС</span>
              </>
            ) : (
              <>
                <span className="rounded-full px-2.5 py-1 bg-[#1E120D] text-white">УКР</span>
                <Link
                  href={resolvedRuHref}
                  className="rounded-full px-2.5 py-1 text-[#574D46] hover:text-[#1E120D] transition-colors"
                >
                  РУС
                </Link>
              </>
            )}
          </div>

          {/* Lightweight Mobile/Tablet Dropdown Menu */}
          <details className="relative lg:hidden">
            <summary
              aria-label={isRu ? 'Открыть меню' : 'Відкрити меню'}
              className="list-none [&::-webkit-details-marker]:hidden w-9 h-9 rounded-full border border-[#EAE1D5] bg-white text-[#1E120D] flex items-center justify-center cursor-pointer hover:border-[#1E120D] transition-colors"
            >
              <Menu className="w-4 h-4" />
            </summary>
            <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-[#EAE1D5] bg-white shadow-crispHover p-2 z-50 space-y-0.5 text-sm font-semibold">
              <Link
                href={prefix || '/'}
                className="block rounded-xl px-3 py-2 text-[#1E120D] hover:bg-[#FDF8F1] hover:text-[#B87A28] transition-colors"
              >
                {isRu ? 'Главная' : 'Головна'}
              </Link>
              <Link
                href={`${prefix}/tovary`}
                className={`block rounded-xl px-3 py-2 transition-colors ${
                  activeNav === 'products'
                    ? 'bg-[#FDF3E3] text-[#8C5A16]'
                    : 'text-[#1E120D] hover:bg-[#FDF8F1] hover:text-[#B87A28]'
                }`}
              >
                {isRu ? 'Товары (цена / 100 г)' : 'Товари (ціна / 100 г)'}
              </Link>
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`block rounded-xl px-3 py-2 transition-colors ${
                    activeNav === item.id
                      ? 'bg-[#FDF3E3] text-[#8C5A16]'
                      : 'text-[#1E120D] hover:bg-[#FDF8F1] hover:text-[#B87A28]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={isRu ? '/ru?fav=1' : '/?fav=1'}
                className="block rounded-xl px-3 py-2 text-[#574D46] hover:bg-[#FDF8F1] hover:text-[#B87A28] transition-colors border-t border-[#EAE1D5] mt-1 pt-2"
              >
                {isRu ? 'Избранное' : 'Обране'}
              </Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
