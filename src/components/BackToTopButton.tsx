'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

interface BackToTopButtonProps {
  lang?: 'uk' | 'ru';
  isDark?: boolean;
}

export default function BackToTopButton({
  lang = 'uk',
  isDark = false,
}: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  const label = lang === 'ru' ? 'Наверх страницы' : 'Повернутися вгору';

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={label}
      title={label}
      className={`fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-30 w-10 h-10 rounded-full flex items-center justify-center shadow-crisp border backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${
        isDark
          ? 'bg-[#1D1511]/95 border-[#3A2B24] text-[#E6BE7A] hover:border-[#D9A24A]'
          : 'bg-white/95 border-[#EAE1D5] text-[#1E120D] hover:border-[#1E120D]'
      }`}
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
