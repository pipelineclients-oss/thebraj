import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { BRAJ_DESTINATIONS } from '../data/brajData';
import { Clock, ExternalLink, ShieldAlert, Sparkles, Sun, Snowflake, CheckCircle2 } from 'lucide-react';
import { playTempleChime } from '../utils/templeAmbiance';

export const DarshanScheduleSection: React.FC = () => {
  const { t, isHindi, language } = useLanguage();
  const [selectedTempleId, setSelectedTempleId] = useState<string>('banke-bihari');
  const [season, setSeason] = useState<'summer' | 'winter'>('winter');

  const selectedDestination =
    BRAJ_DESTINATIONS.find((d) => d.id === selectedTempleId) || BRAJ_DESTINATIONS[0];

  return (
    <section id="darshan-section" className="bg-[#FAF8F5] py-16 transition-colors dark:bg-[#120D10] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
              <Sparkles className="h-4 w-4 text-[#D97706]" />
              <span>{t('darshan.badge')}</span>
            </div>

            <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl lg:text-4xl dark:text-stone-100">
              {t('darshan.title')}
            </h2>

            <p className="mt-2 max-w-2xl text-xs sm:text-sm text-stone-600 dark:text-stone-400">
              {t('darshan.subtitle')}
            </p>
          </div>

          {/* Season Toggle (Summer / Winter) */}
          <div className="flex items-center rounded-xl border border-amber-900/15 bg-white p-1 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <button
              onClick={() => {
                playTempleChime();
                setSeason('winter');
              }}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                season === 'winter'
                  ? 'bg-[#651C32] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              <Snowflake className="h-3.5 w-3.5 text-blue-300" />
              <span>{t('darshan.winterTimings')}</span>
            </button>
            <button
              onClick={() => {
                playTempleChime();
                setSeason('summer');
              }}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                season === 'summer'
                  ? 'bg-[#651C32] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              <Sun className="h-3.5 w-3.5 text-amber-400" />
              <span>{t('darshan.summerTimings')}</span>
            </button>
          </div>
        </div>

        {/* Temple Selector Pills */}
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {BRAJ_DESTINATIONS.map((dest) => (
            <button
              key={dest.id}
              onClick={() => {
                playTempleChime();
                setSelectedTempleId(dest.id);
              }}
              className={`rounded-xl border px-4 py-2.5 text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                selectedTempleId === dest.id
                  ? 'border-[#651C32] bg-[#651C32] text-white shadow-sm'
                  : 'border-stone-200 bg-white text-stone-700 hover:border-amber-900/30 hover:bg-stone-50 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:bg-stone-800'
              }`}
            >
              {dest.name[language]}
            </button>
          ))}
        </div>

        {/* Liturgy Table & Visitor Rules Grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          {/* Left Column (8 cols): Aarti Timings */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-stone-900">
              
              <div className="border-b border-stone-200 bg-stone-50/70 px-6 py-4 dark:border-stone-800 dark:bg-stone-800/40 flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                    {selectedDestination.name[language]}
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    {selectedDestination.location[language]} · {season === 'winter' ? (isHindi ? 'शीतकालीन सत्र' : 'Winter Session') : (isHindi ? 'ग्रीष्मकालीन सत्र' : 'Summer Session')}
                  </p>
                </div>

                <a
                  href={selectedDestination.officialTrustUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#651C32] hover:underline dark:text-amber-300 whitespace-nowrap shrink-0"
                >
                  <span>{t('darshan.officialTrust')}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="divide-y divide-stone-100 dark:divide-stone-800">
                {selectedDestination.aartiTimings.map((aarti, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-6 py-4">
                    <div>
                      <h4 className="font-serif text-base font-bold text-stone-900 dark:text-stone-100">
                        {aarti.name[language]}
                      </h4>
                      <p className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                        {aarti.description[language]}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="inline-flex items-center gap-1.5 rounded-lg border border-amber-900/10 bg-amber-50 px-3 py-1.5 font-mono text-xs font-bold text-amber-900 dark:border-amber-400/20 dark:bg-amber-950/40 dark:text-amber-200 whitespace-nowrap shrink-0">
                        <Clock className="h-3.5 w-3.5 text-[#D97706]" />
                        <span>{season === 'winter' ? aarti.winterTime : aarti.summerTime}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>

            <p className="mt-3 text-[11px] text-stone-500 dark:text-stone-400 italic">
              *{t('darshan.disclaimerNotice')}
            </p>
          </div>

          {/* Right Column (4 cols): Dress Code & Critical Guidelines */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <h4 className="font-serif text-sm font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#D97706]" />
                <span>{t('darshan.dressCode')}</span>
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                {selectedDestination.dressCode[language]}
              </p>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <h4 className="font-serif text-sm font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-[#651C32] dark:text-amber-400" />
                <span>{t('darshan.visitorGuidelines')}</span>
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-stone-600 dark:text-stone-300">
                {selectedDestination.visitorGuidelines[language].map((g, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
