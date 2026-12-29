import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  activePage: 1 | 2 | 3;
  onChangePage: (page: 1 | 2 | 3) => void;
  onOpenQuickBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onChangePage,
  onOpenQuickBooking,
}) => {
  const { language, setLanguage, isHindi, t } = useLanguage();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-amber-900/10 bg-[#FAF8F5]/95 backdrop-blur-md transition-colors dark:border-stone-800 dark:bg-[#120D10]/95 no-print">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onChangePage(1)}
          className="flex shrink-0 items-center gap-2.5 text-left"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#651C32] font-serif text-sm font-bold text-[#F5D68B]">
            TB
          </span>
          <span className="flex flex-col leading-none">
            <span className="whitespace-nowrap font-serif text-lg font-bold tracking-tight text-stone-900 dark:text-stone-100">
              {isHindi ? t('brand.name') : t('brand.wordmark')}
            </span>
            <span className="hidden whitespace-nowrap text-[10px] tracking-[0.14em] uppercase text-stone-500 sm:block dark:text-stone-400">
              {t('brand.domain')}
            </span>
          </span>
        </button>

        {/* Zone 2: Primary 3-Page Navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 md:flex"
        >
          {([1, 2, 3] as const).map((pageNum) => {
            const isActive = activePage === pageNum;
            const label =
              pageNum === 1
                ? t('nav.page1')
                : pageNum === 2
                ? t('nav.page2')
                : t('nav.page3');
            return (
              <button
                key={pageNum}
                type="button"
                onClick={() => onChangePage(pageNum)}
                className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#651C32]/10 text-[#651C32] dark:bg-amber-400/15 dark:text-amber-300'
                    : 'text-stone-700 hover:bg-stone-200/60 dark:text-stone-300 dark:hover:bg-stone-800/70'
                }`}
              >
                {label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Switch + Single Primary CTA */}
        <div className="flex shrink-0 items-center gap-2.5">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-lg border border-stone-300/80 bg-white p-0.5 text-[11px] font-semibold dark:border-stone-700 dark:bg-stone-900"
          >
            <button
              type="button"
              onClick={() => setLanguage('hi')}
              className={`whitespace-nowrap rounded-md px-2 py-1 transition-colors ${
                language === 'hi'
                  ? 'bg-[#651C32] text-white'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              हिंदी
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`whitespace-nowrap rounded-md px-2 py-1 transition-colors ${
                language === 'en'
                  ? 'bg-[#651C32] text-white'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenQuickBooking}
            className="hidden whitespace-nowrap rounded-lg bg-[#651C32] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#521528] sm:inline-flex"
          >
            {t('nav.bookCta')}
          </button>
        </div>
      </div>

      {/* Compact Mobile Page Tabs (single row, small height) */}
      <nav
        aria-label="Mobile sections"
        className="grid grid-cols-3 border-t border-amber-900/10 bg-[#FAF8F5] text-[11px] font-semibold md:hidden dark:border-stone-800 dark:bg-[#120D10]"
      >
        {([1, 2, 3] as const).map((pageNum) => {
          const isActive = activePage === pageNum;
          const label =
            pageNum === 1
              ? t('nav.page1')
              : pageNum === 2
              ? t('nav.page2')
              : t('nav.page3');
          return (
            <button
              key={pageNum}
              type="button"
              onClick={() => onChangePage(pageNum)}
              className={`truncate py-2 transition-colors ${
                isActive
                  ? 'border-b-2 border-[#651C32] text-[#651C32] dark:border-amber-400 dark:text-amber-300'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              {label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
