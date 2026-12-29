import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { BrajDestination } from '../data/brajData';
import {
  X,
  MapPin,
  Clock,
  ExternalLink,
  ShieldAlert,
  Sparkles,
  MessageCircle,
  FileText,
  AlertTriangle,
  Train,
  CheckCircle2
} from 'lucide-react';

interface TempleDetailModalProps {
  destination: BrajDestination | null;
  onClose: () => void;
  onOpenEnquiry: (templeName?: string) => void;
}

export const TempleDetailModal: React.FC<TempleDetailModalProps> = ({
  destination,
  onClose,
  onOpenEnquiry,
}) => {
  const { t, isHindi, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'darshan' | 'history' | 'guidelines' | 'travel'>('darshan');

  if (!destination) return null;

  const handleWhatsApp = () => {
    const templeTitle = destination.name[language];
    const msg = isHindi
      ? `नमस्ते! मुझे ${templeTitle} (${destination.location[language]}) के दर्शन समय, नियमों व यात्रा की जानकारी चाहिए।`
      : `Hello! I would like information regarding darshan timings and visit planning for ${templeTitle} (${destination.location[language]}).`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-amber-900/20 bg-[#FAF8F5] shadow-2xl transition-colors dark:border-stone-800 dark:bg-stone-900"
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 rounded-full bg-black/50 p-2 text-white hover:bg-black/70 backdrop-blur-xs"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Hero Banner inside Modal */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-stone-900">
          <img
            src={destination.image}
            alt={destination.name[language]}
            className="h-full w-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-6 text-white">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
              <MapPin className="h-4 w-4" />
              <span>{destination.location[language]}</span>
              <span aria-hidden="true">·</span>
              <span>{destination.establishedYear}</span>
            </div>

            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-extrabold text-white">
              {destination.name[language]}
            </h2>

            <p className="mt-1 text-xs sm:text-sm text-stone-200">
              {destination.deity[language]}
            </p>
          </div>
        </div>

        {/* Tabs Bar */}
        <div className="flex border-b border-stone-200 bg-white/70 px-6 overflow-x-auto no-scrollbar dark:border-stone-800 dark:bg-stone-900/80">
          <button
            onClick={() => setActiveTab('darshan')}
            className={`flex items-center gap-2 border-b-2 py-3 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'darshan'
                ? 'border-[#651C32] text-[#651C32] dark:border-amber-400 dark:text-amber-300'
                : 'border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <Clock className="h-4 w-4" />
            <span>{isHindi ? 'दर्शन व आरती समय' : 'Darshan & Aarti Schedule'}</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`flex items-center gap-2 border-b-2 py-3 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ml-6 ${
              activeTab === 'history'
                ? 'border-[#651C32] text-[#651C32] dark:border-amber-400 dark:text-amber-300'
                : 'border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <FileText className="h-4 w-4" />
            <span>{isHindi ? 'धरोहर एवं इतिहास' : 'History & Architecture'}</span>
          </button>

          <button
            onClick={() => setActiveTab('guidelines')}
            className={`flex items-center gap-2 border-b-2 py-3 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ml-6 ${
              activeTab === 'guidelines'
                ? 'border-[#651C32] text-[#651C32] dark:border-amber-400 dark:text-amber-300'
                : 'border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <AlertTriangle className="h-4 w-4" />
            <span>{isHindi ? 'वस्त्र नियम व निर्देश' : 'Visitor Guidelines'}</span>
          </button>

          <button
            onClick={() => setActiveTab('travel')}
            className={`flex items-center gap-2 border-b-2 py-3 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ml-6 ${
              activeTab === 'travel'
                ? 'border-[#651C32] text-[#651C32] dark:border-amber-400 dark:text-amber-300'
                : 'border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <Train className="h-4 w-4" />
            <span>{isHindi ? 'कैसे पहुंचें' : 'How to Reach'}</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 sm:p-8">
          
          {/* 1. Darshan & Aarti Tab */}
          {activeTab === 'darshan' && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-850">
                <h4 className="font-serif text-base font-bold text-stone-900 dark:text-stone-100">
                  {isHindi ? 'दैनिक आरती समय सारणी' : 'Daily Aarti & Darshan Schedule'}
                </h4>
                <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                  {t('darshan.disclaimerNotice')}
                </p>

                <div className="mt-4 divide-y divide-stone-100 dark:divide-stone-800">
                  {destination.aartiTimings.map((aarti, idx) => (
                    <div key={idx} className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center">
                      <div>
                        <h5 className="font-serif text-sm font-bold text-stone-900 dark:text-stone-100">
                          {aarti.name[language]}
                        </h5>
                        <p className="text-xs text-stone-600 dark:text-stone-400">
                          {aarti.description[language]}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 text-xs font-mono font-bold">
                        <span className="rounded-md bg-amber-50 px-2.5 py-1 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200">
                          {isHindi ? 'ग्रीष्म:' : 'Summer:'} {aarti.summerTime}
                        </span>
                        <span className="rounded-md bg-stone-100 px-2.5 py-1 text-stone-800 dark:bg-stone-800 dark:text-stone-200">
                          {isHindi ? 'शीत:' : 'Winter:'} {aarti.winterTime}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official Trust Link */}
              <div className="flex items-center justify-between rounded-xl border border-amber-900/10 bg-amber-50 p-4 text-xs text-amber-950 dark:border-stone-800 dark:bg-stone-850 dark:text-amber-200">
                <span className="font-medium">
                  {destination.officialTrustName[language]}
                </span>
                <a
                  href={destination.officialTrustUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#651C32] hover:underline dark:text-amber-300"
                >
                  <span>{t('darshan.officialTrust')}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          )}

          {/* 2. History & Architecture Tab */}
          {activeTab === 'history' && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-850">
                <h4 className="font-serif text-base font-bold text-stone-900 dark:text-stone-100">
                  {isHindi ? 'आध्यात्मिक महत्व एवं महिमा' : 'Spiritual Significance'}
                </h4>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  {destination.spiritualSignificance[language]}
                </p>
              </div>

              <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-850">
                <h4 className="font-serif text-base font-bold text-stone-900 dark:text-stone-100">
                  {isHindi ? 'इतिहास एवं प्राकट्य' : 'History & Origin'}
                </h4>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  {destination.historyAndOrigin[language]}
                </p>
              </div>

              <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-850">
                <h4 className="font-serif text-base font-bold text-stone-900 dark:text-stone-100">
                  {isHindi ? 'स्थापत्य कला एवं संरचना' : 'Architecture & Structural Craft'}
                </h4>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  {destination.architecture[language]}
                </p>
              </div>
            </div>
          )}

          {/* 3. Guidelines Tab */}
          {activeTab === 'guidelines' && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-850">
                <h4 className="flex items-center gap-2 font-serif text-base font-bold text-stone-900 dark:text-stone-100">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  <span>{t('darshan.dressCode')}</span>
                </h4>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  {destination.dressCode[language]}
                </p>
              </div>

              <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-850">
                <h4 className="flex items-center gap-2 font-serif text-base font-bold text-stone-900 dark:text-stone-100">
                  <ShieldAlert className="h-4 w-4 text-[#651C32] dark:text-amber-400" />
                  <span>{t('darshan.visitorGuidelines')}</span>
                </h4>
                <ul className="mt-3 space-y-2.5 text-xs text-stone-700 dark:text-stone-300">
                  {destination.visitorGuidelines[language].map((g, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* 4. Travel Tab */}
          {activeTab === 'travel' && (
            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-850 space-y-4">
              <div>
                <strong className="text-xs font-semibold text-stone-900 dark:text-stone-100">
                  {isHindi ? 'निकटतम रेलवे स्टेशन:' : 'Nearest Railway Station:'}
                </strong>
                <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400">
                  {destination.travelInfo.nearestStation}
                </p>
              </div>
              <div>
                <strong className="text-xs font-semibold text-stone-900 dark:text-stone-100">
                  {isHindi ? 'वृंदावन केंद्र से दूरी:' : 'Distance from Vrindavan Center:'}
                </strong>
                <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400">
                  {destination.travelInfo.distanceFromVrindavanCenter}
                </p>
              </div>
              <div>
                <strong className="text-xs font-semibold text-stone-900 dark:text-stone-100">
                  {isHindi ? 'स्थानीय आवागमन:' : 'Local Transit:'}
                </strong>
                <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400">
                  {destination.travelInfo.localTransit[language]}
                </p>
              </div>
            </div>
          )}

          {/* Action Row */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-6 dark:border-stone-800">
            <button
              onClick={() => {
                onClose();
                onOpenEnquiry(destination.name[language]);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#651C32] px-6 py-3 text-xs font-bold text-white shadow-xs hover:bg-[#521528]"
            >
              <Sparkles className="h-4 w-4 text-amber-300" />
              <span>{isHindi ? 'तीर्थ सहायता अनुरोध करें' : 'Request Pilgrimage Assistance'}</span>
            </button>

            <button
              onClick={handleWhatsApp}
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-600/30 bg-emerald-50 px-5 py-3 text-xs font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
