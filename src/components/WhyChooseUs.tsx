import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Receipt, UserCheck, Heart, ShieldCheck, Sparkles } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="why-us-section" className="border-t border-amber-900/10 bg-white py-14 transition-colors dark:border-stone-800 dark:bg-stone-900/40 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-400">
            <Sparkles className="h-4 w-4 text-[#D97706]" />
            <span>{t('whyUs.badge')}</span>
          </div>
          <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl lg:text-4xl dark:text-stone-100">
            {t('whyUs.title')}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-stone-600 sm:text-base dark:text-stone-400">
            {t('whyUs.subtitle')}
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          
          <div className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-6 transition-all hover:border-amber-900/25 hover:shadow-sm dark:border-stone-800 dark:bg-stone-900">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
              <Receipt className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-serif text-base font-bold text-stone-900 dark:text-stone-100">
              {t('whyUs.pillar1Title')}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
              {t('whyUs.pillar1Desc')}
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-6 transition-all hover:border-amber-900/25 hover:shadow-sm dark:border-stone-800 dark:bg-stone-900">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#651C32]/10 text-[#651C32] dark:bg-[#651C32]/30 dark:text-amber-300">
              <UserCheck className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-serif text-base font-bold text-stone-900 dark:text-stone-100">
              {t('whyUs.pillar2Title')}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
              {t('whyUs.pillar2Desc')}
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-6 transition-all hover:border-amber-900/25 hover:shadow-sm dark:border-stone-800 dark:bg-stone-900">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
              <Heart className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-serif text-base font-bold text-stone-900 dark:text-stone-100">
              {t('whyUs.pillar3Title')}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
              {t('whyUs.pillar3Desc')}
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-6 transition-all hover:border-amber-900/25 hover:shadow-sm dark:border-stone-800 dark:bg-stone-900">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-serif text-base font-bold text-stone-900 dark:text-stone-100">
              {t('whyUs.pillar4Title')}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
              {t('whyUs.pillar4Desc')}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
