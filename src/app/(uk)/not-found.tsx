import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B87A28]">404</p>
      <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1E120D]">
        Сторінку не знайдено
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#574D46]">
        Схоже, ця адреса переїхала або була видалена. Поверніться на головну або відкрийте каталог майстерень.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-[#1E120D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#352017] transition-colors"
        >
          На головну
        </Link>
        <Link
          href="/maysternya"
          className="rounded-full border border-[#EAE1D5] bg-white px-6 py-2.5 text-sm font-semibold text-[#1E120D] hover:border-[#1E120D] transition-colors"
        >
          Усі майстерні
        </Link>
      </div>
    </main>
  );
}
