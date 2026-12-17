import React from 'react';
import Link from 'next/link';
import { ShieldCheck, ArrowRight } from 'lucide-react';

interface EditorialTeamBoxProps {
  lang?: 'uk' | 'ru';
  updatedAt?: string;
}

export default function EditorialTeamBox({ lang = 'uk', updatedAt }: EditorialTeamBoxProps) {
  const isRu = lang === 'ru';
  const aboutHref = isRu ? '/ru/pro-nas' : '/pro-nas';

  return (
    <aside
      aria-label={isRu ? 'О команде редакции' : 'Про команду редакції'}
      className="rounded-2xl border border-[#EAE1D5] bg-[#FAF6F0] p-5 flex flex-col sm:flex-row sm:items-center gap-4"
    >
      <div className="w-11 h-11 rounded-full bg-[#1E120D] text-[#E6BE7A] flex items-center justify-center shrink-0">
        <ShieldCheck className="w-5 h-5" />
      </div>
      <div className="space-y-1 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <span className="text-sm font-bold text-[#1E120D]">
            {isRu ? 'Команда редакции CrafoHab' : 'Команда редакції CrafoHab'}
          </span>
          {updatedAt && (
            <span className="text-xs text-[#6E6259]">
              · {isRu ? `Обновлено: ${updatedAt}` : `Оновлено: ${updatedAt}`}
            </span>
          )}
        </div>
        <p className="text-xs sm:text-sm text-[#574D46] leading-relaxed">
          {isRu
            ? 'Материал подготовлен на основе открытых данных и прайсов 164 украинских мастерских в каталоге CrafoHab. Мы проверяем заявленный состав (какао-масло вместо пальмовой глазури), пересчитываем цену за 100 г и отдельно отмечаем партнёров платформы.'
            : 'Матеріал підготовлено на основі відкритих даних і прайсів 164 українських майстерень у каталозі CrafoHab. Ми перевіряємо заявлений склад (какао-масло замість пальмової глазурі), перераховуємо ціну за 100 г та окремо позначаємо партнерів платформи.'}
        </p>
      </div>
      <Link
        href={aboutHref}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8C5A16] hover:text-[#1E120D] whitespace-nowrap shrink-0 transition-colors"
      >
        {isRu ? 'Методология' : 'Методологія'}
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </aside>
  );
}
