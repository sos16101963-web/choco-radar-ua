import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import SubpageHeader from '@/components/SubpageHeader';
import { Mail, ShieldCheck, ArrowUpRight, Sparkles, Database, FileText } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import BackToTopButton from '@/components/BackToTopButton';
import {
  buildHreflangAlternates,
  buildSocialMetadata,
  SITE_EMAIL,
  SITE_NAME,
  SITE_URL,
} from '@/lib/siteConfig';
import { generateBreadcrumbSchema } from '@/utils/seoSchema';

const pageTitle = 'Політика конфіденційності та контакти редакції';
const pageDescription = `Політика конфіденційності платформи CrafoHab: як ми обробляємо заявки, зберігаємо обрані майстерні в браузері та працюємо із запитами власників майстерень на ${SITE_EMAIL}.`;
const pageUrl = `${SITE_URL}/privacy`;

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pageUrl,
    languages: buildHreflangAlternates('/privacy'),
  },
  robots: {
    index: false,
    follow: true,
  },
  ...buildSocialMetadata({
    title: `${pageTitle} | ${SITE_NAME}`,
    description: pageDescription,
    url: pageUrl,
    lang: 'uk',
  }),
};

export default function PrivacyPage() {
  const breadcrumbsSchema = generateBreadcrumbSchema([
    { name: 'Крафтові солодощі України', url: SITE_URL },
    { name: pageTitle, url: pageUrl },
  ]);

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: pageTitle,
    description: pageDescription,
    inLanguage: 'uk-UA',
    isPartOf: {
      '@id': `${SITE_URL}/#website`,
    },
  };

  return (
    <div className="min-h-screen bg-[#FDF8F1] text-[#1E120D]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />

      {/* Sticky Header */}
      <SubpageHeader lang="uk" activeNav="none" ukHref="/privacy" ruHref="/ru/privacy" maxWidthClass="max-w-5xl" />

      <main id="main-content" className="mx-auto max-w-4xl px-4 py-8 sm:py-10 sm:px-6 space-y-8">
        <Breadcrumbs
          items={[
            { label: 'Крафтові солодощі України', href: '/' },
            { label: pageTitle },
          ]}
        />

        <div className="space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9A24A]/20 border border-[#B87A28]/40 px-3.5 py-1 text-xs font-extrabold text-[#8C5A16]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Прозорі правила CrafoHab</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
            Політика конфіденційності та контакти редакції
          </h1>
          <p className="text-sm sm:text-base text-[#574D46] leading-relaxed">
            Тут коротко та без складних формулювань описано, як CrafoHab працює з вашими заявками, локальними збереженнями в браузері та зверненнями власників майстерень.
          </p>
        </div>

        <div className="space-y-6 rounded-3xl border border-[#EAE1D5] bg-[#FFFFFF] p-6 sm:p-8 shadow-xs">
          <section className="space-y-2">
            <h2 className="font-serif text-xl font-bold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#B87A28] shrink-0" />
              <span>1. Про каталог CrafoHab</span>
            </h2>
            <p className="text-sm text-[#574D46] leading-relaxed">
              CrafoHab (<strong>crafohab.com.ua</strong>) — незалежний український каталог майстерень крафтового шоколаду, авторських тортів та зефіру. Ми не виступаємо інтернет-магазином чи посередником в оплатах: користувачі переходять напряму на сайти, у Viber або Telegram вибраних виробників без націнок і комісій платформи (0%).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-bold flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#B87A28] shrink-0" />
              <span>2. Які дані ми отримуємо</span>
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#574D46] leading-relaxed">
              <li>
                <strong>Дані із заявок на сайті:</strong> коли ви заповнюєте форму індивідуального замовлення, додавання майстерні або заявку на безкоштовний аудит виробника, ми отримуємо лише ті поля, які ви добровільно ввели (місто, опис, назву майстерні, посилання та контактний номер або Telegram/Viber для зворотного зв’язку).
              </li>
              <li>
                <strong>Локальні збереження у вашому браузері (localStorage):</strong> вибрані майстерні («Обрані»), останні переглянуті профілі та світла чи темна тема зберігаються виключно у пам’яті вашого браузера для зручності й не передаються на наші сервери.
              </li>
              <li>
                <strong>Агреговані кліки переходів:</strong> переходи на зовнішні сайти чи контакти майстерень рахуються як знеособлена статистика без збору ваших персональних контактів.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-bold flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
              <span>3. Мета обробки та захист контактів</span>
            </h2>
            <p className="text-sm text-[#574D46] leading-relaxed">
              Контактні дані із заявок використовуються виключно для передачі вашого запиту майстрам за вибраним містом або для зв’язку редакції з власником майстерні. Ми не продаємо, не здаємо в оренду і не передаємо номери телефонів чи контакти стороннім рекламним базам.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-bold flex items-center gap-2">
              <Database className="w-5 h-5 text-[#B87A28] shrink-0" />
              <span>4. Відкриті джерела та оновлення профілів майстерень</span>
            </h2>
            <p className="text-sm text-[#574D46] leading-relaxed">
              Інформація про майстерні у каталозі взята з відкритих публічних джерел для ознайомлення споживачів. Якщо ви є власником майстерні та бажаєте оновити опис, контакти, фотографії або повністю видалити профіль з каталогу — напишіть нам на пошту редакції, і ми опрацюємо запит протягом 1–2 робочих днів.
            </p>
          </section>

          <section className="rounded-2xl border border-[#D9A24A]/50 bg-[#FDF3E3] p-5 space-y-3">
            <h2 className="font-serif text-lg font-bold flex items-center gap-2 text-[#1E120D]">
              <Mail className="w-5 h-5 text-[#B87A28] shrink-0" />
              <span>5. Контакти редакції CrafoHab</span>
            </h2>
            <p className="text-sm text-[#574D46]">
              Із будь-яких питань щодо персональних даних, співпраці або редагування карток майстерень звертайтеся на офіційну пошту:
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${SITE_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#1E120D] hover:bg-[#B87A28] text-white px-5 py-2.5 text-xs font-extrabold transition"
              >
                <Mail className="w-4 h-4" />
                <span>{SITE_EMAIL}</span>
              </a>
              <Link
                href="/for-makers"
                className="inline-flex items-center gap-1 rounded-full border border-[#EAE1D5] bg-white hover:border-[#B87A28] px-4 py-2.5 text-xs font-bold text-[#1E120D] transition"
              >
                <span>Умови для виробників</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#B87A28]" />
              </Link>
              <Link
                href="/maysternya"
                className="inline-flex items-center gap-1 rounded-full border border-[#EAE1D5] bg-white hover:border-[#B87A28] px-4 py-2.5 text-xs font-bold text-[#1E120D] transition"
              >
                <span>Каталог майстерень</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#B87A28]" />
              </Link>
            </div>
          </section>
        </div>
      </main>

      <BackToTopButton lang="uk" />

      <footer className="mt-12 border-t border-[#EAE1D5] bg-[#FDF3E3] py-8 px-4 text-center text-xs text-[#574D46] space-y-2">
        <div className="font-bold text-[#1E120D]">
          CrafoHab Україна (crafohab.com.ua) — Шоколад • Авторські торти • Крафтовий зефір
        </div>
        <p className="max-w-3xl mx-auto text-[11px] leading-relaxed text-[#574D46]">
          Пошта редакції:{' '}
          <a href={`mailto:${SITE_EMAIL}`} className="font-bold underline hover:text-[#B87A28]">
            {SITE_EMAIL}
          </a>
        </p>
      </footer>
    </div>
  );
}
