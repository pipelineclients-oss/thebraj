import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Sparkles, ArrowRight } from 'lucide-react';

export const HowItWorks: React.FC<{ onOpenBooking: () => void }> = ({ onOpenBooking }) => {
  const { t, isHindi } = useLanguage();

  const steps = [
    {
      num: isHindi ? '१' : '01',
      title: t('howItWorks.step1'),
      desc: t('howItWorks.step1Desc'),
    },
    {
      num: isHindi ? '२' : '02',
      title: t('howItWorks.step2'),
      desc: t('howItWorks.step2Desc'),
    },
    {
      num: isHindi ? '३' : '03',
      title: t('howItWorks.step3'),
      desc: t('howItWorks.step3Desc'),
    },
    {
      num: isHindi ? '४' : '04',
      title: t('howItWorks.step4'),
      desc: t('howItWorks.step4Desc'),
    },
  ];

  return (
    <section id="how-it-works-section" className="bg-[#FAF8F5] py-14 transition-colors dark:bg-[#120D10] sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-400">
            <Sparkles className="h-4 w-4 text-[#D97706]" />
            <span>{t('howItWorks.badge')}</span>
          </div>
          <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl lg:text-4xl dark:text-stone-100">
            {t('howItWorks.title')}
          </h2>
        </div>

        {/* 4 Steps Grid (Editorial numbering, no code syntax) */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="relative flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-xs transition-colors dark:border-stone-800 dark:bg-stone-900"
            >
              <div>
                <span className="font-serif text-3xl font-extrabold text-[#651C32]/30 dark:text-amber-400/30">
                  {step.num}
                </span>
                <h3 className="mt-3 font-serif text-base font-bold text-stone-900 dark:text-stone-100">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                  {step.desc}
                </p>
              </div>

              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-stone-300 dark:text-stone-700">
                  <ArrowRight className="h-5 w-5" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 rounded-lg bg-[#651C32] px-6 py-3 text-xs font-bold text-white shadow-sm hover:bg-[#521528] focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <span>{t('nav.bookNow')}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
