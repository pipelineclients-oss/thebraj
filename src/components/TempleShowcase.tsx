import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { TEMPLES_DATA, Temple } from '../data/temples';
import { MapPin, Clock, Sparkles, ArrowRight, ShieldCheck, ExternalLink } from 'lucide-react';
import { playTempleChime } from '../utils/templeAmbiance';

interface TempleShowcaseProps {
  onSelectTemple: (templeId: string) => void;
  onOpenBooking: (templeId?: string, serviceId?: string) => void;
}

type FilterKey = 'all' | 'shiva' | 'krishna' | 'MP' | 'UP' | 'RJ';

export const TempleShowcase: React.FC<TempleShowcaseProps> = ({
  onSelectTemple,
  onOpenBooking,
}) => {
  const { t, isHindi, language, formatPrice } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const filteredTemples = TEMPLES_DATA.filter((temple) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'shiva') return temple.category === 'shiva';
    if (activeFilter === 'krishna') return temple.category === 'krishna';
    return temple.stateCode === activeFilter;
  });

  const handleCardClick = (temple: Temple) => {
    playTempleChime();
    onSelectTemple(temple.id);
  };

  return (
    <section id="temple-section" className="bg-[#FAF8F5] py-14 transition-colors dark:bg-[#120D10] sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-400">
              <Sparkles className="h-4 w-4 text-[#D97706]" />
              <span>{t('templeShowcase.badge')}</span>
              <span aria-hidden="true">·</span>
              <span className="font-normal text-stone-600 dark:text-stone-400">
                {isHindi ? '५ दिव्य तीर्थ' : '5 Sacred Destinations'}
              </span>
            </div>
            <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-stone-900 transition-colors sm:text-3xl lg:text-4xl dark:text-stone-100">
              {t('templeShowcase.title')}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-stone-600 transition-colors sm:text-base dark:text-stone-400">
              {t('templeShowcase.subtitle')}
            </p>
          </div>

          {/* Interactive Filter Tabs (Segmented control) */}
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-amber-900/15 bg-white p-1 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <button
              onClick={() => setActiveFilter('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                activeFilter === 'all'
                  ? 'bg-[#651C32] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              {t('templeShowcase.filterAll')}
            </button>
            <button
              onClick={() => setActiveFilter('shiva')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                activeFilter === 'shiva'
                  ? 'bg-[#651C32] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              {t('templeShowcase.filterShiva')}
            </button>
            <button
              onClick={() => setActiveFilter('krishna')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                activeFilter === 'krishna'
                  ? 'bg-[#651C32] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              {t('templeShowcase.filterKrishna')}
            </button>
            <button
              onClick={() => setActiveFilter('MP')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                activeFilter === 'MP'
                  ? 'bg-[#651C32] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              {t('templeShowcase.filterMP')}
            </button>
            <button
              onClick={() => setActiveFilter('UP')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                activeFilter === 'UP'
                  ? 'bg-[#651C32] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              {t('templeShowcase.filterUP')}
            </button>
            <button
              onClick={() => setActiveFilter('RJ')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                activeFilter === 'RJ'
                  ? 'bg-[#651C32] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              {t('templeShowcase.filterRajasthan')}
            </button>
          </div>
        </div>

        {/* 5 Temples Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredTemples.map((temple) => {
            const minServiceFee = Math.min(...temple.services.map((s) => s.serviceFee));
            return (
              <article
                key={temple.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-amber-900/15 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-stone-800 dark:bg-stone-900"
              >
                {/* Visual Header */}
                <div className="relative h-60 w-full overflow-hidden bg-stone-100 dark:bg-stone-800">
                  <img
                    src={temple.heroImage}
                    alt={temple.name[language]}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  
                  {/* Location & Deity overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-amber-300">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{temple.city[language]}, {temple.state[language]}</span>
                    </div>
                    <h3 className="mt-1 font-serif text-lg font-bold leading-snug text-white">
                      {temple.name[language]}
                    </h3>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    {/* Unboxed Metadata (Zero-Pill discipline) */}
                    <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                      <span>{temple.stats.annualPilgrims[language]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{temple.aartiSchedule.length} {isHindi ? 'आरती समय' : 'Aarti slots'}</span>
                      <span aria-hidden="true">·</span>
                      <span>{temple.services.length} {isHindi ? 'सुविधाएं' : 'Services'}</span>
                    </div>

                    {/* Tagline */}
                    <p className="mt-3 text-sm italic text-amber-900 dark:text-amber-300 line-clamp-1">
                      "{temple.tagline[language]}"
                    </p>

                    {/* Significance Snippet */}
                    <p className="mt-2 text-xs leading-relaxed text-stone-600 line-clamp-3 dark:text-stone-300">
                      {temple.significance[language]}
                    </p>

                    {/* Aarti schedule mini highlight */}
                    <div className="mt-4 rounded-xl border border-stone-200 bg-stone-50/70 p-3 dark:border-stone-800 dark:bg-stone-800/40">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-700 dark:text-stone-300">
                        <Clock className="h-3.5 w-3.5 text-[#D97706]" />
                        <span>{isHindi ? 'प्रमुख आरती दर्शन:' : 'Main Aarti Schedule:'}</span>
                      </div>
                      <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
                        {temple.aartiSchedule[0].name[language]}: <strong className="font-semibold text-stone-900 dark:text-stone-100">{temple.aartiSchedule[0].time}</strong>
                      </p>
                    </div>

                    {/* Starting fee */}
                    <div className="mt-4 flex items-baseline justify-between border-t border-stone-100 pt-3 dark:border-stone-800">
                      <span className="text-xs text-stone-500 dark:text-stone-400">
                        {isHindi ? 'सुविधा शुल्क प्रारंभ:' : 'Facilitation Fee from:'}
                      </span>
                      <span className="font-serif text-base font-bold text-[#651C32] dark:text-amber-300">
                        {formatPrice(minServiceFee)}
                      </span>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-5 flex items-center gap-2 pt-2">
                    <button
                      onClick={() => handleCardClick(temple)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#651C32] px-3.5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#521528] focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <span>{t('templeShowcase.viewDetails')}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <button
                      onClick={() => {
                        playTempleChime();
                        onOpenBooking(temple.id);
                      }}
                      className="inline-flex items-center justify-center rounded-lg border border-amber-900/20 bg-amber-50 px-3 py-2.5 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100 dark:border-amber-700/40 dark:bg-amber-950/40 dark:text-amber-200 dark:hover:bg-amber-900/60"
                      title={t('templeShowcase.quickBook')}
                    >
                      <span>{t('templeShowcase.quickBook')}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};
