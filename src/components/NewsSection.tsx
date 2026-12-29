import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { NEWS_ANNOUNCEMENTS, NewsAnnouncement } from '../data/brajData';
import { Bell, Sparkles, ChevronRight, X, Calendar } from 'lucide-react';
import { playTempleChime } from '../utils/templeAmbiance';

export const NewsSection: React.FC = () => {
  const { t, language, isHindi } = useLanguage();
  const [activeNotice, setActiveNotice] = useState<NewsAnnouncement | null>(null);

  const handleRead = (n: NewsAnnouncement) => {
    playTempleChime();
    setActiveNotice(n);
  };

  return (
    <section id="news-section" className="border-t border-amber-900/10 bg-white py-16 transition-colors dark:border-stone-800 dark:bg-stone-900/40 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
            <Bell className="h-4 w-4 text-[#D97706]" />
            <span>{t('news.badge')}</span>
          </div>

          <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl lg:text-4xl dark:text-stone-100">
            {t('news.title')}
          </h2>

          <p className="mx-auto mt-2 max-w-2xl text-xs sm:text-sm text-stone-600 dark:text-stone-400">
            {t('news.subtitle')}
          </p>
        </div>

        {/* News Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {NEWS_ANNOUNCEMENTS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#FAF8F5] p-6 shadow-xs transition-all hover:border-amber-900/25 hover:shadow-md dark:border-stone-800 dark:bg-stone-900"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
                  <span className="flex items-center gap-1 font-mono font-medium">
                    <Calendar className="h-3.5 w-3.5 text-amber-600" />
                    <span>{item.date}</span>
                  </span>
                  <span className="capitalize font-semibold text-amber-900 dark:text-amber-400">
                    {item.category}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-base font-bold text-stone-900 dark:text-stone-100 line-clamp-2">
                  {item.title[language]}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-stone-600 line-clamp-3 dark:text-stone-300">
                  {item.summary[language]}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-stone-200/60 dark:border-stone-800">
                <button
                  onClick={() => handleRead(item)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#651C32] hover:underline dark:text-amber-300"
                >
                  <span>{t('news.readMore')}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Notice Detail Modal */}
      {activeNotice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div
            className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-amber-900/20 bg-[#FAF8F5] p-6 shadow-2xl transition-colors dark:border-stone-800 dark:bg-stone-900 sm:p-8"
            role="dialog"
            aria-modal="true"
          >
            <button
              onClick={() => setActiveNotice(null)}
              className="absolute right-4 top-4 rounded-lg p-2 text-stone-500 hover:bg-stone-200 dark:text-stone-400 dark:hover:bg-stone-800"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="text-[11px] font-mono font-semibold text-amber-800 dark:text-amber-400">
              {activeNotice.date} · {activeNotice.category.toUpperCase()}
            </span>

            <h3 className="mt-1 font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
              {activeNotice.title[language]}
            </h3>

            <div className="mt-4 space-y-3 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
              <p className="font-medium text-stone-900 dark:text-stone-100">
                {activeNotice.summary[language]}
              </p>
              <p>{activeNotice.fullContent[language]}</p>
            </div>

            <div className="mt-6 border-t border-stone-200 pt-4 text-right dark:border-stone-800">
              <button
                onClick={() => setActiveNotice(null)}
                className="rounded-lg bg-[#651C32] px-5 py-2 text-xs font-semibold text-white hover:bg-[#521528]"
              >
                {isHindi ? 'बंद करें' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
