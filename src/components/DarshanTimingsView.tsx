import React, { useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { Search, Printer, ExternalLink, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { db } from '../lib/firebase';
import { useLanguage } from '../context/LanguageContext';
import { useCatalog } from '../context/CatalogContext';
import type { BookingLookupRecord } from '../data/catalog';
import { buildSafeExternalUrl } from '../utils/templates';
import { StatutoryDisclaimerBanner } from './StatutoryDisclaimerBanner';
import { TicketDocumentSheet } from './PrintableTicket';

interface DarshanTimingsViewProps {
  onGoToBooking: (templeId: string) => void;
  onPrintTicket: (record: BookingLookupRecord) => void;
}

const FAQS = [
  {
    q: {
      hi: 'क्या यह मंदिर ट्रस्ट की आधिकारिक वेबसाइट है?',
      en: 'Is The Braj the official temple trust website?',
    },
    a: {
      hi: 'नहीं। द ब्रज एक स्वतंत्र तीर्थ सुविधा सेवा है। हम स्थानीय सेवक, कतार मार्गदर्शन, होटल व वाहन समन्वय प्रदान करते हैं; अंतिम दर्शन एवं आरती पुष्टि संबंधित मंदिर ट्रस्ट के नियमों के अधीन होती है।',
      en: 'No. The Braj is an independent pilgrimage facilitation desk. We coordinate local sevaks, queue guidance, stays, and transfers while official temple entry follows trust regulations.',
    },
  },
  {
    q: {
      hi: 'सुविधा शुल्क और मंदिर ट्रस्ट भेंट में क्या अंतर है?',
      en: 'What is the difference between facilitation fee and temple trust offering?',
    },
    a: {
      hi: 'सुविधा शुल्क हमारी ग्राउंड सहायता और समन्वय सेवा के लिए है। मंदिर ट्रस्ट की आधिकारिक टिकट या दान भेंट (जैसे प्रोटोकॉल टोकन या पूजन रसीद) मंदिर काउंटर पर सीधे देय होती है।',
      en: 'The facilitation fee covers our ground escort and planning services. Official temple trust tokens, receipts, and donations are paid directly to the respective temple trust.',
    },
  },
  {
    q: {
      hi: 'अपनी बुकिंग या भुगतान स्थिति कैसे जांचें?',
      en: 'How can I verify my booking or payment status?',
    },
    a: {
      hi: 'ऊपर दिए गए लाइव ई-टिकट जांच बॉक्स में अपनी बुकिंग संदर्भ संख्या (जैसे TB-2026-ABCDEF) दर्ज करें। यह सीधे क्लाउड रिकॉर्ड से लाइव स्थिति और नियुक्त सेवक दिखाता है।',
      en: 'Enter your Booking Reference (e.g., TB-2026-ABCDEF) in the live cloud lookup box above to see real-time status, assigned sevak, and printable invoice.',
    },
  },
];

export const DarshanTimingsView: React.FC<DarshanTimingsViewProps> = ({
  onGoToBooking,
  onPrintTicket,
}) => {
  const { isHindi, t } = useLanguage();
  const { temples, templeOverlays, siteSettings } = useCatalog();

  const [lookupRef, setLookupRef] = useState('');
  const [lookupState, setLookupState] = useState<'idle' | 'loading' | 'found' | 'not_found' | 'invalid'>('idle');
  const [lookupResult, setLookupResult] = useState<BookingLookupRecord | null>(null);
  const [selectedTempleId, setSelectedTempleId] = useState<string>(temples[0]?.id || 'mahakaleshwar');

  const activeTemple = temples.find((tpl) => tpl.id === selectedTempleId) || temples[0];
  const overlay = templeOverlays[activeTemple.id];

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = lookupRef.trim().toUpperCase();
    if (!/^TB-[0-9]{4}-[A-Z0-9]{6}$/.test(cleaned)) {
      setLookupResult(null);
      setLookupState('invalid');
      return;
    }

    setLookupState('loading');
    setLookupResult(null);
    try {
      const snap = await getDoc(doc(db, 'bookingLookups', cleaned));
      if (!snap.exists()) {
        setLookupState('not_found');
        return;
      }
      setLookupResult(snap.data() as BookingLookupRecord);
      setLookupState('found');
    } catch {
      setLookupState('not_found');
    }
  };

  return (
    <div className="w-full pb-16">
      <section className="border-b border-amber-900/10 bg-[#1B1216] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2CF7E]">
            {t('brand.wordmark')} · {t('nav.page3')}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">
            {t('timings.title')}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-stone-300">
            {t('timings.subtitle')}
          </p>
        </div>
      </section>

      <StatutoryDisclaimerBanner
        trustName={activeTemple.officialTrustName[isHindi ? 'hi' : 'en']}
        trustUrl={activeTemple.officialTrustUrl}
      />

      <div className="mx-auto max-w-7xl space-y-12 px-4 pt-10 sm:px-6 lg:px-8">
        {/* LIVE CLOUD E-TICKET LOOKUP */}
        <section className="rounded-2xl border border-amber-900/15 bg-white p-6 shadow-xs sm:p-8 dark:border-stone-800 dark:bg-stone-900">
          <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
            {t('timings.lookupTitle')}
          </h2>
          <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
            {t('timings.lookupSubtitle')}
          </p>

          <form onSubmit={handleLookup} className="mt-5 flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={lookupRef}
              onChange={(e) => setLookupRef(e.target.value)}
              placeholder={t('timings.lookupPlaceholder')}
              className="flex-1 rounded-lg border border-stone-300 bg-[#FAF8F5] px-4 py-2.5 font-mono text-sm uppercase tracking-wider text-stone-900 focus:border-[#651C32] focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
            />
            <button
              type="submit"
              disabled={lookupState === 'loading'}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#651C32] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#521528] disabled:opacity-50"
            >
              <Search className="h-4 w-4" />
              <span>{lookupState === 'loading' ? t('timings.lookupLoading') : t('timings.lookupBtn')}</span>
            </button>
          </form>

          {lookupState === 'invalid' && (
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-700/40 dark:bg-amber-950/30 dark:text-amber-200">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{t('timings.lookupInvalid')}</span>
            </div>
          )}

          {lookupState === 'not_found' && (
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{t('timings.lookupNotFound')}</span>
            </div>
          )}

          {lookupState === 'found' && lookupResult && (
            <div className="mt-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-900 dark:border-emerald-800/50 dark:bg-emerald-950/30 dark:text-emerald-200">
                <div className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{t('timings.lookupFound')}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onPrintTicket(lookupResult)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#651C32] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#521528]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>{t('timings.printBtn')}</span>
                </button>
              </div>
              <TicketDocumentSheet
                booking={lookupResult}
                helplineDisplay={siteSettings.helplineDisplay}
              />
            </div>
          )}
        </section>

        {/* DAILY SCHEDULES & RULES */}
        <section>
          <div className="flex flex-wrap gap-2">
            {temples.map((temple) => (
              <button
                key={temple.id}
                type="button"
                onClick={() => setSelectedTempleId(temple.id)}
                className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  activeTemple.id === temple.id
                    ? 'border-[#651C32] bg-[#651C32] text-white'
                    : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200'
                }`}
              >
                {temple.shortName[isHindi ? 'hi' : 'en']}
              </button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-amber-900/15 bg-white p-6 lg:col-span-7 dark:border-stone-800 dark:bg-stone-900">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
                    {activeTemple.name[isHindi ? 'hi' : 'en']}
                  </h2>
                  <p className="mt-1 text-xs text-stone-500">
                    {t('timings.schedulesTitle')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onGoToBooking(activeTemple.id)}
                  className="rounded-lg bg-[#651C32] px-4 py-2 text-xs font-semibold text-white hover:bg-[#521528]"
                >
                  {t('nav.bookCta')}
                </button>
              </div>

              {overlay?.seasonalNote && (overlay.seasonalNote.hi || overlay.seasonalNote.en) && (
                <p className="mt-4 rounded-lg border border-amber-900/15 bg-amber-50 px-3.5 py-2 text-xs text-amber-950 dark:border-amber-700/30 dark:bg-amber-950/30 dark:text-amber-200">
                  {overlay.seasonalNote[isHindi ? 'hi' : 'en']}
                </p>
              )}

              <div className="mt-5 divide-y divide-stone-200 dark:divide-stone-800">
                {activeTemple.aartiSchedule.map((item) => (
                  <div key={item.name.en} className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                        {item.name[isHindi ? 'hi' : 'en']}
                      </p>
                      <p className="text-xs text-stone-600 dark:text-stone-400">
                        {item.description[isHindi ? 'hi' : 'en']}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold tabular-nums text-[#651C32] dark:text-amber-400">
                      <Clock className="h-3.5 w-3.5" />
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl border border-amber-900/15 bg-white p-6 dark:border-stone-800 dark:bg-stone-900">
                <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
                  {t('timings.rulesTitle')}
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                  {activeTemple.dressCodeRules[isHindi ? 'hi' : 'en'].map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                  {activeTemple.templeRules[isHindi ? 'hi' : 'en'].map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>

                {buildSafeExternalUrl(activeTemple.officialTrustUrl) !== '#' && (
                  <a
                    href={buildSafeExternalUrl(activeTemple.officialTrustUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#651C32] underline underline-offset-2 dark:text-amber-400"
                  >
                    <span>{activeTemple.officialTrustName[isHindi ? 'hi' : 'en']}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* FAQS */}
        <section>
          <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
            {t('timings.faqTitle')}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {FAQS.map((faq) => (
              <div
                key={faq.q.en}
                className="rounded-xl border border-amber-900/15 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
              >
                <h3 className="font-serif text-base font-bold text-stone-900 dark:text-stone-100">
                  {faq.q[isHindi ? 'hi' : 'en']}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                  {faq.a[isHindi ? 'hi' : 'en']}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
