import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { FESTIVALS_CALENDAR } from '../data/brajData';
import { Calendar, Sparkles, MapPin, Clock, ArrowRight } from 'lucide-react';

export const FestivalsSection: React.FC<{ onOpenEnquiry: (festivalName?: string) => void }> = ({
  onOpenEnquiry,
}) => {
  const { t, language, isHindi } = useLanguage();

  return (
    <section id="festivals-section" className="border-t border-amber-900/10 bg-white py-16 transition-colors dark:border-stone-800 dark:bg-stone-900/40 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
            <Sparkles className="h-4 w-4 text-[#D97706]" />
            <span>{t('festivals.badge')}</span>
          </div>

          <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl lg:text-4xl dark:text-stone-100">
            {t('festivals.title')}
          </h2>

          <p className="mx-auto mt-2 max-w-2xl text-xs sm:text-sm text-stone-600 dark:text-stone-400">
            {t('festivals.subtitle')}
          </p>
        </div>

        {/* Festival Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {FESTIVALS_CALENDAR.map((festival) => (
            <article
              key={festival.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-[#FAF8F5] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-stone-800 dark:bg-stone-900"
            >
              {/* Image banner with Date overlay */}
              <div className="relative h-56 w-full overflow-hidden bg-stone-900">
                <img
                  src={festival.image}
                  alt={festival.name[language]}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                <div className="absolute left-3.5 top-3.5 rounded-lg bg-black/60 px-3 py-1 font-mono text-xs font-bold text-amber-300 backdrop-blur-md">
                  {festival.date2026}
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <span className="text-[11px] font-medium text-amber-300">
                    {festival.hinduMonth[language]}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-white leading-snug">
                    {festival.name[language]}
                  </h3>
                </div>
              </div>

              {/* Content Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  
                  {/* Clean unboxed metadata */}
                  <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                    <span>{festival.typicalSeason[language]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{festival.duration[language]}</span>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                    {festival.description[language]}
                  </p>

                  <div className="mt-4 border-t border-stone-200/60 pt-3 text-xs space-y-2 dark:border-stone-800">
                    <div>
                      <strong className="text-stone-800 dark:text-stone-200">
                        {t('festivals.ritualsLabel')}:{' '}
                      </strong>
                      <span className="text-stone-600 dark:text-stone-400">
                        {festival.rituals[language]}
                      </span>
                    </div>

                    <div>
                      <strong className="text-stone-800 dark:text-stone-200">
                        {t('festivals.locationsLabel')}:{' '}
                      </strong>
                      <span className="text-stone-600 dark:text-stone-400">
                        {festival.locationsCelebrated[language]}
                      </span>
                    </div>
                  </div>

                </div>

                <div className="mt-5 pt-3 border-t border-stone-200/60 dark:border-stone-800">
                  <button
                    onClick={() => onOpenEnquiry(festival.name[language])}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#651C32] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#521528]"
                  >
                    <span>{isHindi ? 'उत्सव दर्शन योजना बनाएं' : 'Plan Festival Visit'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
