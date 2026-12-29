import React, { useState } from 'react';
import { Moon, Phone, Sun, Volume2, VolumeX, Shield, MessageCircle, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCatalog } from '../context/CatalogContext';
import { buildSafeExternalUrl, buildSafeWhatsAppUrl } from '../utils/templates';
import { LegalModal } from './LegalModal';

interface FooterProps {
  onSelectTemple: (templeId: string) => void;
  onChangePage: (page: 1 | 2 | 3) => void;
  onOpenAdmin: () => void;
  isDark: boolean;
  onToggleDark: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectTemple,
  onChangePage,
  onOpenAdmin,
  isDark,
  onToggleDark,
  soundEnabled,
  onToggleSound,
}) => {
  const { isHindi, t } = useLanguage();
  const { temples, siteSettings } = useCatalog();
  const [legalTopic, setLegalTopic] = useState<'terms' | 'privacy' | 'refund' | 'about' | null>(null);

  const waUrl = buildSafeWhatsAppUrl(
    siteSettings.helplineRaw,
    isHindi
      ? 'राधे राधे! मुझे द ब्रज (The Braj) की दर्शन, पूजन व तीर्थ सुविधा जानकारी चाहिए।'
      : 'Namaste! I would like details on darshan, pooja, and pilgrimage facilitation with The Braj.'
  );

  return (
    <footer className="border-t border-amber-900/15 bg-[#1B1216] text-stone-300 no-print">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#651C32] font-serif text-sm font-bold text-[#F5D68B]">
                TB
              </span>
              <div>
                <p className="font-serif text-lg font-bold text-white">
                  {isHindi ? t('brand.name') : t('brand.wordmark')}
                </p>
                <p className="text-[10px] uppercase tracking-[0.16em] text-amber-300/80">
                  {t('brand.domain')}
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-stone-400">
              {t('footer.about')}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onToggleSound}
                className="inline-flex items-center gap-1.5 rounded-md border border-stone-700 px-2.5 py-1.5 text-[11px] text-stone-300 hover:border-amber-400/60 hover:text-white"
              >
                {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                <span>{soundEnabled ? t('nav.soundOn') : t('nav.soundOff')}</span>
              </button>
              <button
                type="button"
                onClick={onToggleDark}
                className="inline-flex items-center gap-1.5 rounded-md border border-stone-700 px-2.5 py-1.5 text-[11px] text-stone-300 hover:border-amber-400/60 hover:text-white"
              >
                {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                <span>{isDark ? t('nav.lightMode') : t('nav.darkMode')}</span>
              </button>
            </div>
          </div>

          {/* 3-Page Navigation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-amber-300/90">
              {t('footer.pagesTitle')}
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onChangePage(1)}
                  className="hover:text-white"
                >
                  {t('nav.page1')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onChangePage(2)}
                  className="hover:text-white"
                >
                  {t('nav.page2')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onChangePage(3)}
                  className="hover:text-white"
                >
                  {t('nav.page3')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalTopic('about')}
                  className="hover:text-white"
                >
                  {isHindi ? 'परिचय' : 'About The Braj'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalTopic('terms')}
                  className="hover:text-white"
                >
                  {isHindi ? 'नियम एवं शर्तें' : 'Terms & Conditions'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalTopic('privacy')}
                  className="hover:text-white"
                >
                  {isHindi ? 'गोपनीयता नीति' : 'Privacy Policy'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalTopic('refund')}
                  className="hover:text-white"
                >
                  {isHindi ? 'रद्दीकरण नीति' : 'Refund Policy'}
                </button>
              </li>
            </ul>
          </div>

          {/* 5 Shrines & Official Trust Portals */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-amber-300/90">
              {t('footer.shrinesTitle')}
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs">
              {temples.map((temple) => {
                const safeTrust = buildSafeExternalUrl(temple.officialTrustUrl);
                return (
                  <li key={temple.id} className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectTemple(temple.id)}
                      className="text-left hover:text-white"
                    >
                      {temple.shortName[isHindi ? 'hi' : 'en']}
                    </button>
                    {safeTrust !== '#' && (
                      <a
                        href={safeTrust}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={temple.officialTrustName[isHindi ? 'hi' : 'en']}
                        className="text-stone-500 hover:text-amber-300"
                      >
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Support & Admin Entry */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-amber-300/90">
              {t('footer.supportTitle')}
            </h3>
            <div className="mt-4 space-y-3 text-xs">
              <a
                href={`tel:+${siteSettings.helplineRaw}`}
                className="flex items-center gap-2 font-semibold text-white tabular-nums hover:text-amber-300"
              >
                <Phone className="h-4 w-4 text-amber-400" />
                <span>{siteSettings.helplineDisplay}</span>
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-600"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{isHindi ? 'व्हाट्सऐप सहायता' : 'WhatsApp Booking Desk'}</span>
              </a>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-stone-700 px-3 py-1.5 text-[11px] font-medium text-stone-300 hover:border-amber-400/70 hover:text-white"
                >
                  <Shield className="h-3.5 w-3.5 text-amber-400" />
                  <span>{t('nav.admin')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-stone-800 pt-6 text-[11px] leading-relaxed text-stone-400">
          <p>{t('disclaimer.label')} {t('disclaimer.text')}</p>
          <p className="mt-2 text-stone-500">{t('footer.copyright')}</p>
        </div>
      </div>

      {legalTopic && (
        <LegalModal isOpen={true} topic={legalTopic} onClose={() => setLegalTopic(null)} />
      )}
    </footer>
  );
};
