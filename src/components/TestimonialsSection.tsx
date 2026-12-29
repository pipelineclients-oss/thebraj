import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PILGRIM_TESTIMONIALS } from '../data/brajData';
import { Heart, Star, Sparkles, CheckCircle2 } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const { t, language, isHindi } = useLanguage();

  return (
    <section className="bg-[#FAF8F5] py-16 transition-colors dark:bg-[#120D10] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
            <Heart className="h-4 w-4 text-[#D97706]" />
            <span>{t('testimonials.badge')}</span>
          </div>

          <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl lg:text-4xl dark:text-stone-100">
            {t('testimonials.title')}
          </h2>

          <p className="mx-auto mt-2 max-w-2xl text-xs sm:text-sm text-stone-600 dark:text-stone-400">
            {t('testimonials.subtitle')}
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILGRIM_TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-xs transition-colors dark:border-stone-800 dark:bg-stone-900"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                  ))}
                </div>

                <p className="mt-4 font-serif text-xs sm:text-sm italic leading-relaxed text-stone-700 dark:text-stone-300">
                  "{item.quote[language]}"
                </p>
              </div>

              <div className="mt-6 border-t border-stone-100 pt-4 dark:border-stone-800">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-serif text-sm font-bold text-stone-900 dark:text-stone-100">
                      {item.author[language]}
                    </h4>
                    <p className="text-[11px] text-stone-500 dark:text-stone-400">
                      {item.role[language]} · {item.origin[language]}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{isHindi ? 'सत्यापित' : 'Verified'}</span>
                  </div>
                </div>

                <p className="mt-2 text-[10px] text-stone-400 font-mono">
                  {item.visitContext[language]}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
