import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { BRAJ_HISTORY_TIMELINE } from '../data/brajData';
import { BookOpen, Sparkles, Milestone } from 'lucide-react';

export const HistoryHeritage: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <section id="history-section" className="border-t border-amber-900/10 bg-white py-16 transition-colors dark:border-stone-800 dark:bg-stone-900/40 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
            <Sparkles className="h-4 w-4 text-[#D97706]" />
            <span>{t('history.badge')}</span>
          </div>

          <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl lg:text-4xl dark:text-stone-100">
            {t('history.title')}
          </h2>

          <p className="mx-auto mt-2 max-w-2xl text-xs sm:text-sm text-stone-600 dark:text-stone-400">
            {t('history.subtitle')}
          </p>
        </div>

        {/* Illustrated Timeline */}
        <div className="relative mt-16 max-w-4xl mx-auto">
          
          {/* Central Vertical Timeline Rule */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2 bg-gradient-to-b from-amber-300 via-[#651C32] to-amber-400/40 dark:from-amber-600 dark:via-amber-800 dark:to-stone-800" />

          <div className="space-y-12">
            {BRAJ_HISTORY_TIMELINE.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Node */}
                  <div className="absolute left-4 sm:left-1/2 top-1.5 -translate-x-1/2 z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#651C32] text-amber-300 shadow-md dark:border-stone-900">
                    <Milestone className="h-3.5 w-3.5" />
                  </div>

                  {/* Spacer for opposite column on desktop */}
                  <div className="hidden sm:block sm:w-1/2" />

                  {/* Content Card */}
                  <div className="ml-10 sm:ml-0 sm:w-1/2 sm:px-8">
                    <div className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-6 shadow-xs transition-all hover:border-amber-900/30 hover:shadow-md dark:border-stone-800 dark:bg-stone-900">
                      
                      {/* Zero-Pill clean metadata header */}
                      <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                        <span className="font-serif font-bold text-amber-900 dark:text-amber-300">
                          {item.yearDisplay[language]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-stone-700 dark:text-stone-300">
                          {item.badge[language]}
                        </span>
                      </div>

                      <h3 className="mt-2 font-serif text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100">
                        {item.title[language]}
                      </h3>

                      <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                        {item.description[language]}
                      </p>

                      <div className="mt-4 border-t border-stone-200/60 pt-3 dark:border-stone-800">
                        <p className="text-[11px] font-semibold text-amber-900 dark:text-amber-400">
                          {item.significance[language]}
                        </p>
                      </div>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
