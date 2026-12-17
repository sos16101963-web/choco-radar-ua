'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Heart, Instagram, Phone, Share2 } from 'lucide-react';
import { trackMakerClick, appendUtm } from '@/utils/analytics';
import { extractPhoneDigits } from '@/lib/siteConfig';
import {
  getStoredFavorites,
  recordRecentMaker,
  shareOrCopy,
  toggleStoredFavorite,
} from '@/lib/uxStorage';

interface MakerProfileActionsProps {
  makerId: string;
  makerSlug?: string;
  makerName: string;
  city: string;
  mainCategory: string;
  websiteUrl: string;
  instagramUrl?: string;
  phone?: string;
  imageUrl?: string;
  profileUrl: string;
  lang?: 'uk' | 'ru';
}

export default function MakerProfileActions({
  makerId,
  makerSlug,
  makerName,
  city,
  mainCategory,
  websiteUrl,
  instagramUrl,
  phone,
  imageUrl,
  profileUrl,
  lang = 'uk',
}: MakerProfileActionsProps) {
  const isRu = lang === 'ru';
  const [shareState, setShareState] = useState<'idle' | 'shared' | 'copied'>('idle');
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    setIsFav(getStoredFavorites().includes(makerId));
    if (makerSlug) {
      recordRecentMaker({
        id: makerId,
        slug: makerSlug,
        name: makerName,
        city,
        imageUrl,
      });
    }
  }, [makerId, makerSlug, makerName, city, imageUrl]);

  const phoneDigits = extractPhoneDigits(phone);
  const displayPhone = phone
    ? phone
        .replace(/\s*\([^0-9)]*\)\s*/g, ' ')
        .split(',')[0]
        .replace(/\s*\([^)]*$/, '')
        .trim()
    : '';
  const showInstagram = Boolean(instagramUrl && instagramUrl !== websiteUrl);

  const handleShare = async () => {
    const res = await shareOrCopy({
      title: makerName,
      text: `${makerName} (${city}) — CrafoHab`,
      url: profileUrl,
    });
    if (res === 'shared' || res === 'copied') {
      setShareState(res);
      window.setTimeout(() => setShareState('idle'), 2400);
    }
  };

  const handleCopyPhone = async () => {
    if (!displayPhone || typeof navigator === 'undefined' || !navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(displayPhone);
      setPhoneCopied(true);
      window.setTimeout(() => setPhoneCopied(false), 2200);
    } catch {
      // Clipboard blocked or unavailable
    }
  };

  const handleToggleFavorite = () => {
    const { added } = toggleStoredFavorite(makerId);
    setIsFav(added);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2.5">
        <a
          href={appendUtm(websiteUrl, makerId)}
          onClick={() =>
            trackMakerClick(
              makerId,
              websiteUrl.includes('instagram.com') ? 'instagram' : 'website',
              { category: mainCategory, city }
            )
          }
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex max-w-full min-w-0 items-center justify-center gap-2 rounded-full bg-[#B87A28] hover:bg-[#9A631D] text-white font-semibold px-5 sm:px-6 py-3 text-xs sm:text-sm shadow-crisp transition-colors active:scale-[0.98]"
        >
          <span className="truncate">
            {isRu ? 'Перейти на сайт производителя' : 'Перейти на сайт виробника'} ({makerName.split('—')[0].trim()})
          </span>
          <ArrowUpRight className="w-4 h-4 shrink-0" />
        </a>

        {showInstagram && instagramUrl && (
          <a
            href={appendUtm(instagramUrl, makerId)}
            onClick={() =>
              trackMakerClick(makerId, 'instagram', { category: mainCategory, city })
            }
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE1D5] bg-[#FFFFFF] hover:border-[#B87A28] text-[#1E120D] font-bold px-4 py-3 text-xs sm:text-sm transition"
          >
            <Instagram className="w-4 h-4 text-[#B87A28]" />
            <span>Instagram</span>
          </a>
        )}

        <button
          type="button"
          onClick={handleToggleFavorite}
          className={`inline-flex items-center gap-1.5 rounded-full border font-bold px-4 py-3 text-xs transition active:scale-[0.98] ${
            isFav
              ? 'bg-[#B87A28] border-[#B87A28] text-white shadow-sm'
              : 'border-[#EAE1D5] bg-white hover:border-[#B87A28] text-[#574D46]'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-white' : 'text-[#B87A28]'}`} />
          <span>{isFav ? (isRu ? 'В избранном' : 'В обраному') : (isRu ? 'В избранное' : 'В обране')}</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE1D5] bg-white hover:bg-[#FDF3E3] text-[#574D46] font-bold px-4 py-3 text-xs transition active:scale-[0.98]"
        >
          {shareState !== 'idle' ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#B87A28]" />
              <span>
                {shareState === 'shared'
                  ? isRu
                    ? 'Поделились ✓'
                    : 'Поділилися ✓'
                  : isRu
                  ? 'Ссылка скопирована!'
                  : 'Посилання скопійовано!'}
              </span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5 text-[#B87A28]" />
              <span>{isRu ? 'Поделиться профилем' : 'Поділитися профілем'}</span>
            </>
          )}
        </button>
      </div>

      {phoneDigits && phone && (
        <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs">
          <a
            href={`tel:+${phoneDigits}`}
            onClick={() =>
              trackMakerClick(makerId, 'phone', { category: mainCategory, city })
            }
            className="inline-flex items-center gap-1.5 font-bold text-[#1E120D] hover:text-[#B87A28] transition"
          >
            <Phone className="w-3.5 h-3.5 text-[#B87A28]" />
            <span>{displayPhone}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyPhone}
            className="inline-flex items-center gap-1 rounded-full border border-[#EAE1D5] bg-white hover:border-[#B87A28] px-2.5 py-0.5 text-[11px] font-bold text-[#574D46] transition active:scale-95"
          >
            {phoneCopied ? (
              <>
                <Check className="w-3 h-3 text-emerald-600" />
                <span>{isRu ? 'Скопировано ✓' : 'Скопійовано ✓'}</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-[#B87A28]" />
                <span>{isRu ? 'Копировать' : 'Копіювати'}</span>
              </>
            )}
          </button>

          <span className="text-[#EAE1D5]">•</span>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-medium text-[#574D46]">
              {isRu ? 'Быстрый заказ:' : 'Швидке замовлення:'}
            </span>
            <a
              href={`viber://chat?number=%2B${phoneDigits}`}
              onClick={() =>
                trackMakerClick(makerId, 'viber', { category: mainCategory, city })
              }
              className="inline-flex items-center justify-center rounded-full px-3 py-1 text-[11px] font-bold bg-[#7360f2]/15 text-[#5e35b1] hover:bg-[#7360f2] hover:text-white border border-[#7360f2]/30 transition"
              title={isRu ? 'Быстрый заказ в Viber' : 'Швидке замовлення у Viber'}
            >
              Viber
            </a>
            <a
              href={`https://t.me/+${phoneDigits}`}
              onClick={() =>
                trackMakerClick(makerId, 'telegram', { category: mainCategory, city })
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full px-3 py-1 text-[11px] font-bold bg-[#229ed9]/15 text-[#0088cc] hover:bg-[#229ed9] hover:text-white border border-[#229ed9]/30 transition"
              title={isRu ? 'Быстрый заказ в Telegram' : 'Швидке замовлення у Telegram'}
            >
              Telegram
            </a>
          </div>
        </div>
      )}
      {/* Sticky Mobile CTA Bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#EAE1D5] bg-white/95 backdrop-blur-md px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] flex items-center gap-2 shadow-[0_-4px_20px_rgba(30,18,13,0.08)]">
        <a
          href={appendUtm(websiteUrl, makerId)}
          onClick={() =>
            trackMakerClick(
              makerId,
              websiteUrl.includes('instagram.com') ? 'instagram' : 'website',
              { category: mainCategory, city }
            )
          }
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-w-0 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#B87A28] active:bg-[#9A631D] text-white font-semibold py-2.5 px-4 text-xs"
        >
          <span className="truncate">
            {isRu ? 'На сайт мастерской' : 'На сайт майстерні'}
          </span>
          <ArrowUpRight className="w-4 h-4 shrink-0" />
        </a>
        {phoneDigits && phone && (
          <>
            <a
              href={`tel:+${phoneDigits}`}
              onClick={() => trackMakerClick(makerId, 'phone', { category: mainCategory, city })}
              aria-label={isRu ? 'Позвонить' : 'Зателефонувати'}
              className="w-10 h-10 rounded-full border border-[#EAE1D5] bg-[#FDF8F1] text-[#1E120D] flex items-center justify-center shrink-0"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href={`https://t.me/+${phoneDigits}`}
              onClick={() => trackMakerClick(makerId, 'telegram', { category: mainCategory, city })}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="w-10 h-10 rounded-full border border-[#EAE1D5] bg-white flex items-center justify-center shrink-0"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#229ED9" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.56 8.16l-1.94 9.15c-.14.65-.53.81-1.08.5l-2.98-2.2-1.44 1.38c-.16.16-.29.29-.6.29l.21-3.04 5.53-5c.24-.21-.05-.33-.37-.12l-6.84 4.3-2.95-.92c-.64-.2-.65-.64.13-.95l11.53-4.44c.53-.2 1 .12.8 1.05z" />
              </svg>
            </a>
          </>
        )}
      </div>
    </div>
  );
}
