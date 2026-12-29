import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { HelpCircle, ChevronDown } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const { t, isHindi } = useLanguage();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    { q: t('faq.q1'), a: t('faq.a1') },
    { q: t('faq.q2'), a: t('faq.a2') },
    { q: t('faq.q3'), a: t('faq.a3') },
    { q: t('faq.q4'), a: t('faq.a4') },
    { q: t('faq.q5'), a: t('faq.a5') },
  ];

  return (
    <section id="faq-section" className="bg-[#FAF8F5] py-14 transition-colors dark:bg-[#120D10] sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-400">
            <HelpCircle className="h-4 w-4 text-[#D97706]" />
            <span>{t('faq.badge')}</span>
          </div>
          <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-stone-100">
            {t('faq.title')}
          </h2>
          <p className="mt-2 text-xs text-stone-600 dark:text-stone-400">
            {isHindi
              ? 'तीर्थ यात्रा और दर्शन सुविधा से जुड़े पारदर्शी उत्तर'
              : 'Clear answers on pilgrimage facilitation and trust policies'}
          </p>
        </div>

        {/* Accordion FAQ List */}
        <div className="mt-10 space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-xl border border-stone-200 bg-white transition-colors dark:border-stone-800 dark:bg-stone-900"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-stone-900 transition-colors hover:text-[#651C32] dark:text-stone-100 dark:hover:text-amber-300"
                >
                  <span className="font-serif sm:text-base">{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#651C32] dark:text-amber-400' : 'text-stone-400'
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-stone-100 px-5 pt-3 pb-4 text-xs leading-relaxed text-stone-600 dark:border-stone-800 dark:text-stone-300">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
