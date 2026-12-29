import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { BRAJ_DESTINATIONS, BrajDestination } from '../data/brajData';
import { MapPin, Clock, Sparkles, ArrowRight, Compass } from 'lucide-react';
import { playTempleChime } from '../utils/templeAmbiance';

interface ExplorePlacesProps {
  onSelectTemple: (templeId: string) => void;
}

type FilterCategory = 'all' | 'vrindavan' | 'mathura' | 'govardhan' | 'barsana';

export const ExplorePlaces: React.FC<ExplorePlacesProps> = ({ onSelectTemple }) => {
  const { t, isHindi, language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all');

  const filteredPlaces = BRAJ_DESTINATIONS.filter((d) => {
    if (activeCategory === 'all') return true;
    return d.category === activeCategory;
  });

  const handleCardClick = (place: BrajDestination) => {
    playTempleChime();
    onSelectTemple(place.id);
  };

  return (
    <section id="places-section" className="bg-[#FAF8F5] py-16 transition-colors dark:bg-[#120D10] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header & Filter Tabs */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
              <Sparkles className="h-4 w-4 text-[#D97706]" />
              <span>{t('places.badge')}</span>
              <span aria-hidden="true">·</span>
              <span className="text-stone-500 normal-case font-medium">
                {isHindi ? 'पावन धाम एवं देवालय' : 'Sanctified Shrines'}
              </span>
            </div>
            
            <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl lg:text-4xl dark:text-stone-100">
              {t('places.title')}
            </h2>
            
            <p className="mt-2 max-w-2xl text-xs sm:text-sm text-stone-600 dark:text-stone-400">
              {t('places.subtitle')}
            </p>
          </div>

          {/* Segmented Filter Control */}
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-amber-900/15 bg-white p-1 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <button
              onClick={() => setActiveCategory('all')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                activeCategory === 'all'
                  ? 'bg-[#651C32] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              {t('places.filterAll')}
            </button>
            <button
              onClick={() => setActiveCategory('vrindavan')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                activeCategory === 'vrindavan'
                  ? 'bg-[#651C32] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              {t('places.filterVrindavan')}
            </button>
            <button
              onClick={() => setActiveCategory('mathura')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                activeCategory === 'mathura'
                  ? 'bg-[#651C32] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              {t('places.filterMathura')}
            </button>
            <button
              onClick={() => setActiveCategory('govardhan')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                activeCategory === 'govardhan'
                  ? 'bg-[#651C32] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              {t('places.filterGovardhan')}
            </button>
            <button
              onClick={() => setActiveCategory('barsana')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                activeCategory === 'barsana'
                  ? 'bg-[#651C32] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              {t('places.filterBarsana')}
            </button>
          </div>
        </div>

        {/* Sacred Places Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredPlaces.map((place) => (
            <article
              key={place.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-amber-900/15 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl dark:border-stone-800 dark:bg-stone-900"
            >
              {/* Card Imagery with Scrim */}
              <div className="relative h-64 w-full overflow-hidden bg-stone-900">
                <img
                  src={place.image}
                  alt={place.name[language]}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                {/* Location and Category Tag */}
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-amber-300">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{place.location[language]}</span>
                  </div>
                  <h3 className="mt-1 font-serif text-lg font-bold text-white leading-snug">
                    {place.name[language]}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  
                  {/* Clean unboxed metadata (Zero-Pill discipline) */}
                  <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                    <span>{place.establishedYear}</span>
                    <span aria-hidden="true">·</span>
                    <span>{place.aartiTimings.length} {isHindi ? 'आरती' : 'Aartis'}</span>
                    <span aria-hidden="true">·</span>
                    <span className="capitalize">{place.category}</span>
                  </div>

                  {/* Deity descriptor */}
                  <p className="mt-2 text-xs font-semibold text-amber-900 dark:text-amber-400">
                    {place.deity[language]}
                  </p>

                  {/* Short Description */}
                  <p className="mt-2 text-xs leading-relaxed text-stone-600 line-clamp-3 dark:text-stone-300">
                    {place.shortDesc[language]}
                  </p>

                  {/* Aarti highlight strip */}
                  <div className="mt-4 rounded-xl border border-stone-200 bg-stone-50/70 p-3 dark:border-stone-800 dark:bg-stone-800/50">
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1 text-stone-600 dark:text-stone-400">
                        <Clock className="h-3.5 w-3.5 text-[#D97706]" />
                        <span>{place.aartiTimings[0].name[language]}:</span>
                      </span>
                      <strong className="font-semibold text-stone-900 dark:text-stone-100">
                        {place.aartiTimings[0].summerTime}
                      </strong>
                    </div>
                  </div>

                </div>

                {/* Action CTA */}
                <div className="mt-5 pt-3 border-t border-stone-100 dark:border-stone-800">
                  <button
                    onClick={() => handleCardClick(place)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#651C32] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#521528] focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    <span>{t('places.exploreDetails')}</span>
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
