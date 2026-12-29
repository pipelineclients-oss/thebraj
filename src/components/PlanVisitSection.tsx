import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { TRAVEL_GUIDE_DATA, SACRED_KUNDS_COORDINATES } from '../data/brajData';
import { Plane, Train, Car, Utensils, MapPin, Sparkles, Navigation, Info } from 'lucide-react';
import { playTempleChime } from '../utils/templeAmbiance';

export const PlanVisitSection: React.FC = () => {
  const { t, isHindi, language } = useLanguage();
  const [activeKundId, setActiveKundId] = useState<string>('k1');

  const selectedKund =
    SACRED_KUNDS_COORDINATES.find((k) => k.id === activeKundId) || SACRED_KUNDS_COORDINATES[0];

  return (
    <section id="travel-section" className="bg-[#FAF8F5] py-16 transition-colors dark:bg-[#120D10] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
            <Navigation className="h-4 w-4 text-[#D97706]" />
            <span>{t('travel.badge')}</span>
          </div>

          <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl lg:text-4xl dark:text-stone-100">
            {t('travel.title')}
          </h2>

          <p className="mx-auto mt-2 max-w-2xl text-xs sm:text-sm text-stone-600 dark:text-stone-400">
            {t('travel.subtitle')}
          </p>
        </div>

        {/* Transit Connectivity Cards (3 columns) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          
          {/* Air Travel */}
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
              <Plane className="h-6 w-6" />
            </div>
            
            <h3 className="mt-4 font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
              {t('travel.airways')}
            </h3>

            <div className="mt-4 space-y-3 divide-y divide-stone-100 dark:divide-stone-800">
              {TRAVEL_GUIDE_DATA.airports.map((airport, i) => (
                <div key={i} className="pt-2.5 first:pt-0">
                  <h4 className="text-xs font-bold text-stone-800 dark:text-stone-200">
                    {airport.name[language]}
                  </h4>
                  <p className="font-mono text-[11px] font-semibold text-[#651C32] dark:text-amber-300">
                    {airport.distance}
                  </p>
                  <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                    {airport.description[language]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Rail Travel */}
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
              <Train className="h-6 w-6" />
            </div>

            <h3 className="mt-4 font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
              {t('travel.railways')}
            </h3>

            <div className="mt-4 space-y-3 divide-y divide-stone-100 dark:divide-stone-800">
              {TRAVEL_GUIDE_DATA.railways.map((rail, i) => (
                <div key={i} className="pt-2.5 first:pt-0">
                  <h4 className="text-xs font-bold text-stone-800 dark:text-stone-200">
                    {rail.name[language]}
                  </h4>
                  <p className="font-mono text-[11px] font-semibold text-[#651C32] dark:text-amber-300">
                    {rail.distance}
                  </p>
                  <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                    {rail.description[language]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Road Travel */}
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
              <Car className="h-6 w-6" />
            </div>

            <h3 className="mt-4 font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
              {t('travel.roadways')}
            </h3>

            <p className="mt-4 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
              {TRAVEL_GUIDE_DATA.roadways[language]}
            </p>

            <div className="mt-5 rounded-xl border border-stone-100 bg-stone-50 p-3 text-xs text-stone-600 dark:border-stone-800 dark:bg-stone-800/40 dark:text-stone-400">
              <strong className="text-stone-800 dark:text-stone-200">
                {isHindi ? 'स्थानीय आवागमन:' : 'Local E-Rickshaws:'}
              </strong>{' '}
              {isHindi
                ? 'वृंदावन की गलियों में प्रदूषण-मुक्त बैटरी ई-रिक्शा न्यूनतम ₹२०-३० में सुलभ हैं।'
                : 'Eco-friendly battery e-rickshaws operate throughout town at fixed reasonable fares.'}
            </div>
          </div>

        </div>

        {/* Interactive Sacred Kunds Map & Exploration */}
        <div className="mt-12 rounded-3xl border border-amber-900/15 bg-white p-6 sm:p-8 shadow-sm dark:border-stone-800 dark:bg-stone-900">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-5 dark:border-stone-800">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-400">
                <MapPin className="h-4 w-4 text-[#D97706]" />
                <span>{t('travel.interactiveMap')}</span>
              </div>
              <h3 className="mt-1 font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
                {isHindi ? 'पावन ब्रज कुंड एवं सरोवर परिपथ' : 'Sacred Kunds & Parikrama Landmarks'}
              </h3>
            </div>

            <p className="text-xs text-stone-500 dark:text-stone-400">
              {t('travel.clickCoordinates')}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Clickable Kund Badges */}
            <div className="lg:col-span-5 space-y-2.5">
              {SACRED_KUNDS_COORDINATES.map((kund) => (
                <button
                  key={kund.id}
                  onClick={() => {
                    playTempleChime();
                    setActiveKundId(kund.id);
                  }}
                  className={`w-full flex items-center justify-between rounded-xl border p-3.5 text-left transition-all ${
                    activeKundId === kund.id
                      ? 'border-[#651C32] bg-[#651C32]/10 dark:bg-[#651C32]/30 shadow-xs'
                      : 'border-stone-200 bg-[#FAF8F5] hover:border-amber-900/30 hover:bg-amber-50/50 dark:border-stone-800 dark:bg-stone-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold ${
                        activeKundId === kund.id
                          ? 'bg-[#651C32] text-white'
                          : 'bg-stone-200 text-stone-700 dark:bg-stone-700 dark:text-stone-300'
                      }`}
                    >
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-bold text-stone-900 dark:text-stone-100">
                        {kund.name[language]}
                      </h4>
                      <p className="text-[11px] text-stone-500 dark:text-stone-400">
                        {kund.type}
                      </p>
                    </div>
                  </div>

                  <span className="font-mono text-[11px] text-stone-400">
                    {kund.lat}° N
                  </span>
                </button>
              ))}
            </div>

            {/* Visual Simulated Map Display Box */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-2xl border border-stone-200 bg-stone-900 p-6 text-white shadow-inner dark:border-stone-700">
                
                {/* Background artistic cartography lines */}
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#D97706_1px,transparent_1px)] [background-size:16px_16px]" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-amber-500/20 px-2.5 py-1 text-xs font-bold text-amber-300 font-mono">
                      {selectedKund.lat}° N, {selectedKund.lng}° E
                    </span>
                    <span className="text-xs text-stone-400">
                      Vrindavan-Govardhan Sector
                    </span>
                  </div>

                  <h4 className="mt-4 font-serif text-2xl font-bold text-white">
                    {selectedKund.name[language]}
                  </h4>

                  <p className="mt-2 text-xs sm:text-sm text-stone-300 leading-relaxed max-w-lg">
                    {selectedKund.desc[language]}
                  </p>

                  <div className="mt-6 flex items-center gap-3 pt-4 border-t border-white/10">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${selectedKund.lat},${selectedKund.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D97706] to-[#B45309] px-4 py-2 text-xs font-bold text-white shadow-xs hover:from-[#B45309] hover:to-[#92400E]"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      <span>{isHindi ? 'गूगल मैप्स पर दिशा देखें' : 'Open in Google Maps'}</span>
                    </a>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>

        {/* Satvik Cuisine Highlight Strip */}
        <div className="mt-12 rounded-3xl border border-amber-900/10 bg-amber-50/60 p-6 sm:p-8 dark:border-stone-800 dark:bg-stone-900/50">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-400">
            <Utensils className="h-4 w-4 text-[#D97706]" />
            <span>{t('travel.cuisine')}</span>
          </div>

          <h3 className="mt-1 font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
            {isHindi ? 'प्रामाणिक ब्रज सात्विक प्रसाद एवं खान-पान' : 'Sacred Satvik Delicacies of Braj'}
          </h3>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {TRAVEL_GUIDE_DATA.satvikDining.map((food, i) => (
              <div
                key={i}
                className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900"
              >
                <h4 className="font-serif text-base font-bold text-stone-900 dark:text-stone-100">
                  {food.item[language]}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                  {food.desc[language]}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
