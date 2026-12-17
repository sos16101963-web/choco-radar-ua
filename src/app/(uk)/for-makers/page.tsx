import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import SubpageHeader from '@/components/SubpageHeader';
import BackToTopButton from '@/components/BackToTopButton';
import {
  ShieldCheck,
  TrendingUp,
  Percent,
  CheckCircle2,
  Users,
  Award,
  ArrowRight,
  Sparkles,
  Phone,
  BarChart2,
  MessageCircle,
  HelpCircle,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import { generateBreadcrumbSchema } from '@/utils/seoSchema';
import {
  buildHreflangAlternates,
  buildSocialMetadata,
  SITE_NAME,
  SITE_URL,
} from '@/lib/siteConfig';
import ForMakersAuditForm from './ForMakersAuditForm';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Виробникам та кондитерам — Розміщення без комісій',
  description:
    'Підключіть вашу майстерню шоколаду, тортів або зефіру до CrafoHab. 0% комісії, прямі переходи на сайт і в Instagram, заявки на індивідуальні замовлення.',
  alternates: {
    canonical: `${SITE_URL}/for-makers`,
    languages: buildHreflangAlternates('/for-makers'),
  },
  ...buildSocialMetadata({
    title: `Виробникам та кондитерам — Розміщення без комісій | ${SITE_NAME}`,
    description: '0% комісії з продажів, прямі клієнти та заявки на індивідуальні замовлення по вашому місту.',
    url: `${SITE_URL}/for-makers`,
    lang: 'uk',
  }),
};

export default function ForMakersPage() {
  const breadcrumbsSchema = generateBreadcrumbSchema([
    { name: 'Крафтові солодощі України', url: SITE_URL },
    { name: 'Виробникам шоколаду, тортів і зефіру', url: `${SITE_URL}/for-makers` },
  ]);

  return (
    <div className="min-h-screen bg-[#FDF8F1] text-[#1E120D]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />

      {/* Top Navigation */}
      <SubpageHeader lang="uk" activeNav="for-makers" ukHref="/for-makers" ruHref="/ru/for-makers" maxWidthClass="max-w-6xl" />

      <div className="mx-auto max-w-5xl px-4 pt-6">
        <Breadcrumbs
          items={[
            { label: 'Крафтові солодощі України', href: '/' },
            { label: 'Виробникам шоколаду, тортів і зефіру' },
          ]}
        />
      </div>

      {/* Hero Section */}
      <section className="mx-auto max-w-5xl px-4 pt-6 pb-16 text-center space-y-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B87A28]/15 border border-[#B87A28]/30 px-3.5 py-1 text-xs font-extrabold text-[#B87A28]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Для українських кондитерських та шоколатьє</span>
        </span>

        <h1 className="font-serif text-3xl sm:text-5xl font-semibold leading-[1.12] tracking-[-0.02em] text-[#1E120D]">
          Отримуйте прямих платоспроможних покупців <br className="hidden sm:inline" />
          <em className="italic font-semibold text-[#B87A28]">
            з 0% комісії за замовлення
          </em>
        </h1>

        <p className="text-sm sm:text-base text-[#574D46] max-w-2xl mx-auto leading-relaxed">
          CrafoHab — це каталог українських майстерень крафтових солодощів. Ми не ховаємо контакти
          і не стягуємо відсоток з ваших продажів, як Prom (18–25%) або Flowwow (20–30%). Клієнт купує
          безпосередньо на вашому сайті, в Instagram або месенджері за вашим прайсом.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#apply-form"
            className="rounded-full bg-[#B87A28] hover:bg-[#9A631D] text-white font-semibold px-7 py-3.5 text-sm shadow-crisp transition-colors flex items-center gap-2"
          >
            <span>Подати заявку на верифікацію</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <Link
            href="/partner/stats"
            className="rounded-full border border-[#EAE1D5] bg-white hover:border-[#1E120D] text-[#1E120D] font-semibold px-6 py-3.5 text-sm transition-colors"
          >
            Кабінет аналітики переходів
          </Link>
        </div>
      </section>

      {/* 3 Pillars for Makers */}
      <section className="bg-white border-y border-[#EAE1D5] py-14 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B87A28]">
              Чому крафтовики обирають CrafoHab
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">
              3 ключові переваги для вашого кондитерського бізнесу
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-[#FDF8F1] border border-[#EAE1D5] space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-600 flex items-center justify-center text-xl font-bold">
                0%
              </div>
              <h3 className="font-serif text-lg font-bold">Жодної комісії з чеку</h3>
              <p className="text-xs sm:text-sm text-[#574D46] leading-relaxed">
                Покупець натискає «Перейти» і відразу потрапляє у ваш кошик або Instagram Direct. Гроші
                надходять безпосередньо на ваш ФОП/рахунок без затримок і процентних вирахувань.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#FDF8F1] border border-[#EAE1D5] space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#B87A28]/15 text-[#B87A28] flex items-center justify-center text-xl font-bold">
                🎯
              </div>
              <h3 className="font-serif text-lg font-bold">Заявки на індивідуальні замовлення</h3>
              <p className="text-xs sm:text-sm text-[#574D46] leading-relaxed">
                Покупці залишають заявки на індивідуальні торти на свято, весілля та корпоративні бокси.
                Ви отримуєте зрозумілий запит із містом, датою та бюджетом.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#FDF8F1] border border-[#EAE1D5] space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-pink-500/15 text-pink-600 flex items-center justify-center text-xl font-bold">
                🏷️
              </div>
              <h3 className="font-serif text-lg font-bold">Позначка «Перевірений склад»</h3>
              <p className="text-xs sm:text-sm text-[#574D46] leading-relaxed">
                Підтвердження натурального складу (без пальмової олії та кондитерської глазурі) підвищує
                довіру покупців і допомагає обґрунтувати чесну ціну ручної роботи.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table: CrafoHab vs Aggregators */}
      <section className="mx-auto max-w-5xl px-4 py-16 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B87A28]">
            Порівняння каналів
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">
            Чому CrafoHab вигідніший за традиційні маркетплейси
          </h2>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-[#EAE1D5] bg-white shadow-sm">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#FDF3E3] border-b border-[#EAE1D5] text-[#1E120D]">
              <tr>
                <th className="p-4 font-bold">Критерій</th>
                <th className="p-4 font-bold text-[#B87A28]">CrafoHab</th>
                <th className="p-4 font-bold text-gray-500">Prom / Rozetka</th>
                <th className="p-4 font-bold text-gray-500">Flowwow</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE1D5]">
              <tr>
                <td className="p-4 font-medium">Комісія за успішне замовлення</td>
                <td className="p-4 font-extrabold text-emerald-600">0%</td>
                <td className="p-4 text-gray-600">15–22%</td>
                <td className="p-4 text-gray-600">20–30%</td>
              </tr>
              <tr>
                <td className="p-4 font-medium">Куди йде покупець</td>
                <td className="p-4 font-extrabold text-emerald-600">
                  На ваш сайт / в Instagram / Телефон
                </td>
                <td className="p-4 text-gray-600">Залишається в маркетплейсі</td>
                <td className="p-4 text-gray-600">У додаток посередника</td>
              </tr>
              <tr>
                <td className="p-4 font-medium">Конкуренція з дешевим мас-маркетом</td>
                <td className="p-4 font-extrabold text-emerald-600">
                  Ні (лише крафтовий шоколад і натуральні десерти)
                </td>
                <td className="p-4 text-gray-600">Так (дешева кондитерська глазур)</td>
                <td className="p-4 text-gray-600">Змішана</td>
              </tr>
              <tr>
                <td className="p-4 font-medium">UTM-трекінг та Google Analytics</td>
                <td className="p-4 font-extrabold text-emerald-600">
                  Повна прозорість (utm_source=crafohab)
                </td>
                <td className="p-4 text-gray-600">Заблоковано</td>
                <td className="p-4 text-gray-600">Недоступно</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Application Form */}
      <section id="apply-form" className="bg-[#FDF3E3] py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl bg-white rounded-3xl p-6 sm:p-8 border border-[#EAE1D5] shadow-md space-y-5">
          <div className="text-center space-y-1.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#B87A28]">
              Безкоштовний аудит майстерні
            </span>
            <h2 className="font-serif text-2xl font-bold">
              Подати заявку на підключення майстерні
            </h2>
            <p className="text-xs text-[#574D46]">
              Заповніть форму за 1 хвилину. Наш експерт перевірить склад продукції та зв’яжеться з вами
              для відкриття персонального профілю.
            </p>
          </div>

          <ForMakersAuditForm />

          <p className="text-[11px] text-center text-[#574D46]">
            Або напишіть нам напряму в Telegram:{' '}
            <a
              href="https://t.me/crafohab_ua"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B87A28] underline font-bold"
            >
              @crafohab_ua
            </a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <BackToTopButton lang="uk" />
      <footer className="border-t border-[#EAE1D5] py-8 px-4 text-center text-xs text-[#574D46]">
        <div>CrafoHab Україна • Каталог незалежних крафтових виробників</div>
        <div className="pt-2">
          <Link href="/" className="hover:text-[#B87A28] underline">
            Повернутися до каталогу продукції
          </Link>
        </div>
      </footer>
    </div>
  );
}
