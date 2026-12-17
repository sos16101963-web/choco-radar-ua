import React from 'react';
import Link from 'next/link';
import { SITE_EMAIL } from '@/lib/siteConfig';

interface SubpageFooterProps {
  lang?: 'uk' | 'ru';
  maxWidthClass?: string;
}

export default function SubpageFooter({
  lang = 'uk',
  maxWidthClass = 'max-w-7xl',
}: SubpageFooterProps) {
  const isRu = lang === 'ru';
  const prefix = isRu ? '/ru' : '';

  return (
    <footer className="mt-12 border-t border-[#EAE1D5] bg-white py-8 px-4 sm:px-6 lg:px-8 text-xs text-[#574D46]">
      <div
        className={`mx-auto ${maxWidthClass} flex flex-col sm:flex-row items-center justify-between gap-4`}
      >
        <div className="flex items-center gap-2 text-center sm:text-left">
          <span className="font-serif font-semibold text-base text-[#1E120D]">
            Crafo<span className="text-[#B87A28]">Hab</span>
          </span>
          <span>·</span>
          <span>
            {isRu
              ? 'Каталог крафтовых мастерских Украины (0% комиссии)'
              : 'Каталог крафтових майстерень України (0% комісії)'}
          </span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-medium">
          <Link href={`${prefix}/shokolad`} className="hover:text-[#B87A28] transition-colors">
            Шоколад
          </Link>
          <Link href={`${prefix}/torty`} className="hover:text-[#B87A28] transition-colors">
            {isRu ? 'Торты' : 'Торти'}
          </Link>
          <Link href={`${prefix}/zefir`} className="hover:text-[#B87A28] transition-colors">
            {isRu ? 'Зефир' : 'Зефір'}
          </Link>
          <Link href={`${prefix}/tovary`} className="hover:text-[#B87A28] transition-colors">
            {isRu ? 'Товары / 100 г' : 'Товари / 100 г'}
          </Link>
          <Link href={`${prefix}/maysternya`} className="hover:text-[#B87A28] transition-colors">
            {isRu ? 'Мастерские' : 'Майстерні'}
          </Link>
          <Link href={`${prefix}/blog`} className="hover:text-[#B87A28] transition-colors">
            Блог
          </Link>
          <Link href={`${prefix}/for-makers`} className="hover:text-[#B87A28] transition-colors">
            {isRu ? 'Мастерам' : 'Майстрам'}
          </Link>
          <Link href={`${prefix}/pro-nas`} className="hover:text-[#B87A28] transition-colors">
            {isRu ? 'О нас' : 'Про нас'}
          </Link>
          <Link href={`${prefix}/privacy`} className="hover:text-[#B87A28] transition-colors">
            {isRu ? 'Конфиденциальность' : 'Конфіденційність'}
          </Link>
        </nav>
      </div>

      <p className="mt-5 pt-4 border-t border-[#EAE1D5] max-w-4xl mx-auto text-center text-[11px] leading-relaxed text-[#574D46]">
        {isRu
          ? 'Информация собрана из открытых публичных источников. Чтобы обновить или удалить профиль мастерской, напишите: '
          : 'Інформація зібрана з відкритих публічних джерел. Щоб оновити або видалити профіль майстерні, напишіть: '}
        <a
          href={`mailto:${SITE_EMAIL}`}
          className="font-semibold underline hover:text-[#B87A28] transition-colors"
        >
          {SITE_EMAIL}
        </a>
      </p>
    </footer>
  );
}
