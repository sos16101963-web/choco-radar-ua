'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Calculator, Sparkles } from 'lucide-react';

interface BentoPreset {
  id: string;
  guestsLabel: string;
  shortWeight: string;
  weightUk: string;
  weightRu: string;
  diameterUk: string;
  diameterRu: string;
  priceRange: string;
  leadTimeUk: string;
  leadTimeRu: string;
  formatNoteUk: string;
  formatNoteRu: string;
}

const BENTO_PRESETS: BentoPreset[] = [
  {
    id: '1-2',
    guestsLabel: '1–2',
    shortWeight: '400 г',
    weightUk: '400 г (0,4 кг)',
    weightRu: '400 г (0,4 кг)',
    diameterUk: '10 см',
    diameterRu: '10 см',
    priceRange: '480–620 грн',
    leadTimeUk: 'Можна день у день (від 2–4 год у студіях)',
    leadTimeRu: 'Можно день в день (от 2–4 ч в студиях)',
    formatNoteUk: 'Класичний міні-ланчбокс зі свічкою та ложечкою для романтичного чи особистого подарунка.',
    formatNoteRu: 'Классический мини-ланчбокс со свечкой и ложечкой для романтического или личного подарка.',
  },
  {
    id: '2-3',
    guestsLabel: '2–3',
    shortWeight: '500 г',
    weightUk: '500 г (0,5 кг)',
    weightRu: '500 г (0,5 кг)',
    diameterUk: '11 см',
    diameterRu: '11 см',
    priceRange: '550–720 грн',
    leadTimeUk: 'Замовлення за 24 год або на сьогодні',
    leadTimeRu: 'Заказ за 24 ч или на сегодня',
    formatNoteUk: 'Найпопулярніший формат на день народження, подяку або комплімент на 2–3 порції.',
    formatNoteRu: 'Самый популярный формат на день рождения, благодарность или комплимент на 2–3 порции.',
  },
  {
    id: '3-4',
    guestsLabel: '3–4',
    shortWeight: '600 г',
    weightUk: '600 г (0,6 кг)',
    weightRu: '600 г (0,6 кг)',
    diameterUk: '12 см',
    diameterRu: '12 см',
    priceRange: '650–850 грн',
    leadTimeUk: 'Замовлення за 1–2 дні (в окремих студіях — на сьогодні)',
    leadTimeRu: 'Заказ за 1–2 дня (в отдельных студиях — на сегодня)',
    formatNoteUk: 'Збільшений бенто-макс у ланч-боксі або прозорому тубусі — оптимально для невеликої компанії чи родини.',
    formatNoteRu: 'Увеличенный бенто-макс в ланч-боксе или прозрачном тубусе — оптимально для небольшой компании или семьи.',
  },
  {
    id: '5-8',
    guestsLabel: '5–8',
    shortWeight: '1–1,2 кг',
    weightUk: '1 000–1 200 г (1–1,2 кг)',
    weightRu: '1 000–1 200 г (1–1,2 кг)',
    diameterUk: '14–16 см',
    diameterRu: '14–16 см',
    priceRange: '950–1 450 грн',
    leadTimeUk: 'Краще бронювати за 2–3 дні',
    leadTimeRu: 'Лучше бронировать за 2–3 дня',
    formatNoteUk: 'Компактний святковий торт формату S замість ланч-бокса — по 150–180 г на кожного гостя.',
    formatNoteRu: 'Компактный праздничный торт формата S вместо ланч-бокса — по 150–180 г на каждого гостя.',
  },
];

const BENTO_CITIES = [
  { slug: 'kharkiv', uk: 'Харків', ru: 'Харьков' },
  { slug: 'dnipro', uk: 'Дніпро', ru: 'Днепр' },
  { slug: 'odesa', uk: 'Одеса', ru: 'Одесса' },
  { slug: 'kyiv', uk: 'Київ', ru: 'Киев' },
  { slug: 'lviv', uk: 'Львів', ru: 'Львов' },
  { slug: 'vinnytsia', uk: 'Вінниця', ru: 'Винница' },
  { slug: 'zaporizhzhia', uk: 'Запоріжжя', ru: 'Запорожье' },
  { slug: 'poltava', uk: 'Полтава', ru: 'Полтава' },
  { slug: 'ivano-frankivsk', uk: 'Івано-Франківськ', ru: 'Ивано-Франковск' },
  { slug: 'cherkasy', uk: 'Черкаси', ru: 'Черкассы' },
  { slug: 'lutsk-volyn', uk: 'Луцьк', ru: 'Луцк' },
];

export default function BentoWeightCalculator({ lang }: { lang: 'uk' | 'ru' }) {
  const isRu = lang === 'ru';
  const [selectedId, setSelectedId] = useState<string>('2-3');
  const active = BENTO_PRESETS.find((p) => p.id === selectedId) || BENTO_PRESETS[1];

  return (
    <section
      aria-label={isRu ? 'Калькулятор веса и цены бенто-торта' : 'Калькулятор ваги та ціни бенто-торта'}
      className="rounded-3xl border-2 border-[#e39851] bg-gradient-to-br from-[#fffaf2] via-[#fefbf7] to-[#f4e6d4] p-5 sm:p-7 space-y-5 shadow-sm overflow-x-clip"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e39851]/25 border border-[#b06a1e]/35 px-3 py-0.5 text-[11px] font-extrabold text-[#8c4f12]">
            <Calculator className="w-3.5 h-3.5" />
            <span>{isRu ? 'Онлайн-расчет по гостям' : 'Онлайн-розрахунок за гостями'}</span>
          </span>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#302016]">
            {isRu
              ? 'Калькулятор веса, диаметра и цены бенто-торта'
              : 'Калькулятор ваги, діаметра та ціни бенто-торта'}
          </h2>
        </div>
        <span className="text-xs font-bold text-[#7a6858]">
          {isRu ? 'Норма: ~160–200 г на человека' : 'Норма: ~160–200 г на людину'}
        </span>
      </div>

      {/* Guest Presets */}
      <div className="space-y-2">
        <div className="text-xs font-extrabold uppercase tracking-wider text-[#8c4f12]">
          {isRu ? 'Сколько человек будет за столом?' : 'Скільки людей буде за столом?'}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {BENTO_PRESETS.map((preset) => {
            const isActive = preset.id === active.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setSelectedId(preset.id)}
                aria-pressed={isActive}
                className={`rounded-2xl border px-3.5 py-2.5 text-left transition cursor-pointer ${
                  isActive
                    ? 'bg-[#462b1f] border-[#462b1f] text-white shadow-md'
                    : 'bg-white border-[#d4c3b3] text-[#302016] hover:border-[#b06a1e]'
                }`}
              >
                <div className="text-xs sm:text-sm font-extrabold">
                  {preset.guestsLabel} {isRu ? 'чел.' : 'ос.'}
                </div>
                <div className={`text-[11px] font-semibold ${isActive ? 'text-[#f5c492]' : 'text-[#7a6858]'}`}>
                  {preset.shortWeight}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Highlighted Output */}
      <div className="rounded-2xl border border-[#e1d5c8] bg-white p-4 sm:p-5 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl bg-[#fbf6ee] p-3 border border-[#e1d5c8]/70">
            <div className="text-[11px] font-bold text-[#7a6858]">
              {isRu ? 'Рекомендуемый вес' : 'Рекомендована вага'}
            </div>
            <div className="text-lg sm:text-xl font-extrabold text-[#462b1f] mt-0.5">
              {isRu ? active.weightRu : active.weightUk}
            </div>
          </div>
          <div className="rounded-xl bg-[#fbf6ee] p-3 border border-[#e1d5c8]/70">
            <div className="text-[11px] font-bold text-[#7a6858]">
              {isRu ? 'Диаметр коржа' : 'Діаметр торта'}
            </div>
            <div className="text-lg sm:text-xl font-extrabold text-[#462b1f] mt-0.5">
              {isRu ? active.diameterRu : active.diameterUk}
            </div>
          </div>
          <div className="rounded-xl bg-[#fff4e6] p-3 border border-[#e39851]/50">
            <div className="text-[11px] font-bold text-[#8c4f12]">
              {isRu ? 'Средняя цена в Украине' : 'Середня ціна в Україні'}
            </div>
            <div className="text-lg sm:text-xl font-extrabold text-[#b06a1e] mt-0.5">
              {active.priceRange}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#5a4638] pt-1">
          <p>{isRu ? active.formatNoteRu : active.formatNoteUk}</p>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 text-emerald-800 px-3 py-1 font-bold shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
            <span>{isRu ? active.leadTimeRu : active.leadTimeUk}</span>
          </span>
        </div>
      </div>

      {/* Reference Table (Featured Snippet friendly) */}
      <div className="overflow-x-auto rounded-2xl border border-[#e1d5c8] bg-white">
        <table className="w-full text-left text-xs border-collapse">
          <thead className="bg-[#f1e6da] text-[#302016]">
            <tr>
              <th className="py-2.5 px-3 font-extrabold">{isRu ? 'Гости' : 'Гості'}</th>
              <th className="py-2.5 px-3 font-extrabold">{isRu ? 'Вес (г / кг)' : 'Вага (г / кг)'}</th>
              <th className="py-2.5 px-3 font-extrabold">{isRu ? 'Диаметр' : 'Діаметр'}</th>
              <th className="py-2.5 px-3 font-extrabold">{isRu ? 'Цена' : 'Ціна'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e1d5c8]/80 text-[#4a382e]">
            {BENTO_PRESETS.map((row) => (
              <tr
                key={row.id}
                className={row.id === active.id ? 'bg-[#fff8ef] font-bold text-[#302016]' : ''}
              >
                <td className="py-2 px-3">
                  {row.guestsLabel} {isRu ? 'чел.' : 'ос.'}
                </td>
                <td className="py-2 px-3">{isRu ? row.weightRu : row.weightUk}</td>
                <td className="py-2 px-3">{isRu ? row.diameterRu : row.diameterUk}</td>
                <td className="py-2 px-3 font-bold text-[#8c4f12]">{row.priceRange}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Direct City CTAs */}
      <div className="space-y-2">
        <div className="text-xs font-extrabold text-[#462b1f]">
          {isRu
            ? 'Заказать бенто-торт напрямую у кондитера в вашем городе (0% комиссии):'
            : 'Замовити бенто-торт напряму у кондитера вашого міста (0% комісії):'}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {BENTO_CITIES.map((city) => (
            <Link
              key={city.slug}
              href={isRu ? `/ru/misto/${city.slug}/bento-torty` : `/misto/${city.slug}/bento-torty`}
              className="inline-flex items-center gap-1 rounded-full bg-white border border-[#d4c3b3] hover:border-[#b06a1e] hover:bg-[#462b1f] hover:text-white px-3 py-1.5 text-[11px] font-bold text-[#302016] transition"
            >
              <span>{isRu ? city.ru : city.uk}</span>
              <ArrowUpRight className="w-3 h-3" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
