'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, MessageCircle, Pencil, ShieldCheck } from 'lucide-react';
import { SITE_EMAIL } from '@/lib/siteConfig';
import { trackMakerClaimClick } from '@/utils/analytics';

interface MakerProfileOwnerBannerProps {
  makerId: string;
  makerSlug: string;
  makerName: string;
  city: string;
  segment: string;
  mainCategory: string;
  websiteUrl: string;
  instagramUrl?: string;
  profileUrl: string;
  lang?: 'uk' | 'ru';
}

export default function MakerProfileOwnerBanner({
  makerId,
  makerSlug,
  makerName,
  city,
  segment,
  mainCategory,
  websiteUrl,
  instagramUrl,
  profileUrl,
  lang = 'uk',
}: MakerProfileOwnerBannerProps) {
  const isRu = lang === 'ru';
  const updateHref = `/for-makers?mode=update&maker=${encodeURIComponent(
    makerSlug
  )}&name=${encodeURIComponent(makerName)}&city=${encodeURIComponent(
    city
  )}&segment=${encodeURIComponent(segment)}&link=${encodeURIComponent(
    websiteUrl || instagramUrl || ''
  )}#apply-form`;

  const mailSubject = encodeURIComponent(
    isRu
      ? `Обновление профиля: ${makerName} (${city})`
      : `Оновлення профілю: ${makerName} (${city})`
  );
  const mailBody = encodeURIComponent(
    isRu
      ? `Здравствуйте!\n\nЯ представляю мастерскую «${makerName}» (${profileUrl}).\nПрошу обновить данные в каталоге CrafoHab:\n- Актуальные цены (от–до грн):\n- Новые фото или логотип:\n- Контакты / доставка:\n`
      : `Вітаю!\n\nЯ є представником майстерні «${makerName}» (${profileUrl}).\nПрошу оновити інформацію в каталозі CrafoHab:\n- Актуальні ціни (від–до грн):\n- Нові фото або логотип:\n- Контакти / доставка:\n`
  );
  const mailHref = `mailto:${SITE_EMAIL}?subject=${mailSubject}&body=${mailBody}`;

  return (
    <section
      id="owner-update"
      className="rounded-3xl border border-[#e39851]/45 bg-gradient-to-br from-[#fff9f0] via-[#fefbf7] to-[#f7ecdc] p-5 sm:p-7 space-y-4 shadow-xs"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#b06a1e]/15 border border-[#b06a1e]/30 px-3 py-1 text-[11px] font-extrabold text-[#8c4f12]">
            <span>
              {isRu ? 'Для владельцев мастерских • 0% комиссии' : 'Для власників майстерень • 0% комісії'}
            </span>
          </span>
          <h2 className="font-serif text-lg sm:text-2xl font-bold text-[#302016]">
            {isRu
              ? `Вы владелец мастерской «${makerName}»?`
              : `Ви власник майстерні «${makerName}»?`}
          </h2>
          <p className="text-xs sm:text-sm text-[#5a4638] leading-relaxed">
            {isRu
              ? 'Обновите актуальные цены, добавьте свежие фото работ, график или условия доставки — мы бесплатно обновим ваш профиль и отметим данные как подтвержденные.'
              : 'Оновіть актуальні ціни, додайте свіжі фото робіт, графік або умови доставки — ми безкоштовно оновимо ваш профіль та позначимо дані як підтверджені.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            href={updateHref}
            rel="nofollow"
            prefetch={false}
            onClick={() =>
              trackMakerClaimClick(makerId, 'form', { city, category: mainCategory })
            }
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#462b1f] hover:bg-[#b06a1e] text-white font-extrabold px-5 py-3 text-xs sm:text-sm shadow-sm transition active:scale-[0.98]"
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>
              {isRu
                ? 'Обновить цены / фото моей мастерской'
                : 'Оновити ціни / фото моєї майстерні'}
            </span>
          </Link>

          <a
            href={mailHref}
            onClick={() =>
              trackMakerClaimClick(makerId, 'email', { city, category: mainCategory })
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d4c3b3] bg-white hover:border-[#b06a1e] text-[#302016] font-bold px-4 py-3 text-xs transition"
          >
            <Mail className="w-3.5 h-3.5 text-[#b06a1e]" />
            <span>{isRu ? 'Написать на почту' : 'Написати на пошту'}</span>
          </a>

          <a
            href="https://t.me/crafohab_ua"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackMakerClaimClick(makerId, 'telegram', { city, category: mainCategory })
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-[#229ed9]/35 bg-[#229ed9]/10 hover:bg-[#229ed9]/20 text-[#0077b5] font-bold px-4 py-3 text-xs transition"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Telegram @crafohab_ua</span>
          </a>
        </div>
      </div>

      <div className="pt-3 border-t border-[#e1d5c8]/80 flex items-start gap-2.5 text-[11px] leading-relaxed text-[#6e5d50]">
        <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
        <p>
          {isRu
            ? 'Информация собрана из открытых публичных источников для ознакомления покупателей. Если вы являетесь владельцем мастерской и хотите обновить данные или удалить профиль — воспользуйтесь кнопкой выше или напишите на '
            : 'Інформація зібрана з відкритих публічних джерел для ознайомлення споживачів. Якщо ви є власником майстерні та бажаєте оновити дані або видалити профіль — скористайтеся кнопкою вище або напишіть на '}
          <a href={`mailto:${SITE_EMAIL}`} className="font-bold underline hover:text-[#b06a1e]">
            {SITE_EMAIL}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
