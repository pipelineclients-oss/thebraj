import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCatalog } from '../context/CatalogContext';
import { PhoneCall, MessageCircle, ArrowRight } from 'lucide-react';
import { buildSafeWhatsAppUrl } from '../utils/templates';

interface MobileStickyBarProps {
  onOpenBooking: () => void;
  onActionSound: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({
  onOpenBooking,
  onActionSound,
}) => {
  const { isHindi, t } = useLanguage();
  const { siteSettings } = useCatalog();

  const waUrl = buildSafeWhatsAppUrl(
    siteSettings.helplineRaw,
    isHindi
      ? 'राधे राधे! मुझे द ब्रज से दर्शन व यात्रा सुविधा की जानकारी चाहिए।'
      : 'Namaste! I would like darshan and travel facilitation details from The Braj.'
  );

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 block border-t border-amber-900/15 bg-[#FAF8F5]/95 px-3 py-2 backdrop-blur-md lg:hidden dark:border-stone-800 dark:bg-[#120D10]/95 no-print">
      <div className="flex items-center gap-2">
        <a
          href={`tel:+${siteSettings.helplineRaw}`}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-stone-300 bg-white text-emerald-700 dark:border-stone-700 dark:bg-stone-900 dark:text-emerald-400"
          aria-label={isHindi ? 'कॉल करें' : 'Call'}
          title={siteSettings.helplineDisplay}
        >
          <PhoneCall className="h-4 w-4" />
        </a>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-700/30 bg-emerald-50 text-emerald-700 dark:border-emerald-600/30 dark:bg-emerald-950/50 dark:text-emerald-300"
          aria-label="WhatsApp"
        >
          <MessageCircle className="h-4 w-4" />
        </a>
        <button
          type="button"
          onClick={() => {
            onActionSound();
            onOpenBooking();
          }}
          className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#651C32] px-4 text-xs font-semibold text-white hover:bg-[#521528]"
        >
          <span className="truncate">{t('nav.bookCta')}</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" />
        </button>
      </div>
    </div>
  );
};
