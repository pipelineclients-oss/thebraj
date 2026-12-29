import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ShieldAlert, ExternalLink } from 'lucide-react';
import { buildSafeExternalUrl } from '../utils/templates';

interface StatutoryDisclaimerBannerProps {
  trustName?: string;
  trustUrl?: string;
}

export const StatutoryDisclaimerBanner: React.FC<StatutoryDisclaimerBannerProps> = ({
  trustName,
  trustUrl,
}) => {
  const { t } = useLanguage();
  const safeUrl = trustUrl ? buildSafeExternalUrl(trustUrl) : '#';

  return (
    <aside
      aria-label="Statutory Trust Disclosure"
      className="w-full border-y border-amber-900/10 bg-amber-50/80 px-4 py-3 text-xs text-amber-950 transition-colors dark:border-amber-400/10 dark:bg-amber-950/25 dark:text-amber-200 no-print"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2.5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-2 sm:items-center">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 sm:mt-0 dark:text-amber-400" />
          <p className="leading-relaxed">
            <strong className="font-semibold text-amber-900 dark:text-amber-300">
              {t('disclaimer.label')}{' '}
            </strong>
            {t('disclaimer.text')}
          </p>
        </div>

        {trustUrl && safeUrl !== '#' && (
          <a
            href={safeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-medium text-amber-800 underline decoration-amber-400/60 underline-offset-2 hover:text-amber-950 dark:text-amber-300 dark:hover:text-amber-100"
          >
            <span>{trustName || t('disclaimer.portal')}</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>
    </aside>
  );
};
