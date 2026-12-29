import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Temple, FacilitatedService } from '../data/temples';
import {
  ArrowLeft,
  MapPin,
  Clock,
  ExternalLink,
  ShieldAlert,
  CheckCircle2,
  Calendar,
  Sparkles,
  Plane,
  Train,
  Car,
  AlertTriangle,
  MessageCircle,
  FileText
} from 'lucide-react';
import { playTempleChime } from '../utils/templeAmbiance';

interface TempleDetailViewProps {
  temple: Temple;
  onBack: () => void;
  onOpenBooking: (templeId: string, serviceId?: string) => void;
}

export const TempleDetailView: React.FC<TempleDetailViewProps> = ({
  temple,
  onBack,
  onOpenBooking,
}) => {
  const { t, isHindi, language, formatPrice } = useLanguage();
  const [activeTab, setActiveTab] = useState<'services' | 'aarti' | 'about' | 'rules' | 'travel'>('services');

  const handleWhatsAppInquiry = (service?: FacilitatedService) => {
    const serviceName = service ? service.name[language] : (isHindi ? 'दर्शन सहायता' : 'Darshan Assistance');
    const msg = isHindi
      ? `नमस्ते दिव्य यात्रा टीम! मुझे ${temple.name.hi} के लिए ${serviceName} की जानकारी व बुकिंग में सहायता चाहिए। कृपया विवरण बताएं।`
      : `Hello Divya Yatra Team! I need guidance and booking facilitation for ${temple.name.en} (${serviceName}). Please share the details.`;
    const url = `https://wa.me/919876543210?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-20 transition-colors dark:bg-[#120D10]">
      
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-amber-900/10 bg-white/70 py-3 backdrop-blur-xs transition-colors dark:border-stone-800 dark:bg-stone-900/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => {
              playTempleChime();
              onBack();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-700 transition-colors hover:text-[#651C32] dark:text-stone-300 dark:hover:text-amber-300"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t('templeDetail.backToList')}</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
            <span className="hidden sm:inline">{temple.state[language]}</span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span className="font-medium text-stone-800 dark:text-stone-200">{temple.city[language]}</span>
          </div>
        </div>
      </div>

      {/* Hero Visual Banner with Scrim & Essential Details */}
      <div className="relative h-72 w-full overflow-hidden bg-stone-900 sm:h-96 lg:h-[440px]">
        <img
          src={temple.heroImage}
          alt={temple.name[language]}
          className="h-full w-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />

        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8 text-white">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-amber-300">
            <MapPin className="h-4 w-4" />
            <span>{temple.city[language]}, {temple.state[language]}</span>
            <span aria-hidden="true">·</span>
            <span>{temple.deity[language]}</span>
          </div>

          <h1 className="mt-2 font-serif text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            {temple.name[language]}
          </h1>

          <p className="mt-2 max-w-3xl text-sm italic text-amber-100 sm:text-base">
            "{temple.tagline[language]}"
          </p>

          {/* Quick Stats Strip (Zero-Pill discipline) */}
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-300">
            <span><strong>{temple.stats.annualPilgrims[language]}</strong></span>
            <span aria-hidden="true">·</span>
            <span><strong>{temple.stats.ancientOrigin[language]}</strong></span>
            <span aria-hidden="true">·</span>
            <span><strong>{isHindi ? 'औसत सुगम दर्शन:' : 'Avg. Darshan:'}</strong> {temple.stats.avgDarshanTime[language]}</span>
          </div>
        </div>
      </div>

      {/* Mandatory Statutory Disclaimer Callout for this Temple */}
      <div className="border-b border-amber-900/10 bg-amber-50/90 py-3 dark:border-amber-400/10 dark:bg-amber-950/40">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 text-xs sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-amber-950 dark:text-amber-200">
            <ShieldAlert className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
            <p>
              <strong className="font-semibold text-amber-900 dark:text-amber-300">
                {isHindi ? 'स्वतंत्र सुविधा सेवा: ' : 'Independent Facilitation Service: '}
              </strong>
              {isHindi
                ? 'यह एक स्वतंत्र सुविधा सेवा है, मंदिर की आधिकारिक वेबसाइट नहीं। दर्शन/सेवा की अंतिम पुष्टि मंदिर ट्रस्ट के नियमों और उपलब्धता पर निर्भर है।'
                : 'Independent facilitation service. Not the official temple website. Final darshan/seva confirmation depends on temple trust rules and availability.'}
            </p>
          </div>

          <a
            href={temple.officialTrustUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-amber-900 underline underline-offset-2 hover:text-[#651C32] dark:text-amber-300 whitespace-nowrap shrink-0"
          >
            <span>{temple.officialTrustName[language]}</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Content Container */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        
        {/* Navigation Tabs (Interactive Segmented Control) */}
        <div className="flex border-b border-stone-200 overflow-x-auto no-scrollbar dark:border-stone-800">
          <button
            onClick={() => setActiveTab('services')}
            className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'services'
                ? 'border-[#651C32] text-[#651C32] dark:border-amber-400 dark:text-amber-300'
                : 'border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            <span>{t('templeDetail.servicesAvailable')} ({temple.services.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('aarti')}
            className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'aarti'
                ? 'border-[#651C32] text-[#651C32] dark:border-amber-400 dark:text-amber-300'
                : 'border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <Clock className="h-4 w-4" />
            <span>{t('templeDetail.darshanTimings')}</span>
          </button>

          <button
            onClick={() => setActiveTab('about')}
            className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'about'
                ? 'border-[#651C32] text-[#651C32] dark:border-amber-400 dark:text-amber-300'
                : 'border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <FileText className="h-4 w-4" />
            <span>{isHindi ? 'महिमा एवं इतिहास' : 'Significance & History'}</span>
          </button>

          <button
            onClick={() => setActiveTab('rules')}
            className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'rules'
                ? 'border-[#651C32] text-[#651C32] dark:border-amber-400 dark:text-amber-300'
                : 'border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <AlertTriangle className="h-4 w-4" />
            <span>{t('templeDetail.rulesGuidelines')}</span>
          </button>

          <button
            onClick={() => setActiveTab('travel')}
            className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'travel'
                ? 'border-[#651C32] text-[#651C32] dark:border-amber-400 dark:text-amber-300'
                : 'border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <Car className="h-4 w-4" />
            <span>{t('templeDetail.travelRoute')}</span>
          </button>
        </div>

        {/* Tab 1: Available Facilitated Services */}
        {activeTab === 'services' && (
          <div className="mt-8">
            <div className="rounded-xl border border-amber-900/10 bg-amber-50/50 p-4 text-xs text-amber-900 dark:border-stone-800 dark:bg-stone-900/50 dark:text-amber-200">
              <p>
                <strong>{isHindi ? 'पारदर्शिता नीति: ' : 'Pricing Transparency: '}</strong>
                {t('templeDetail.serviceFeeNotice')}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {temple.services.map((service) => (
                <div
                  key={service.id}
                  className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-all hover:border-amber-900/25 hover:shadow-md dark:border-stone-800 dark:bg-stone-900"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-400">
                          <span className="capitalize">{service.type}</span>
                          <span aria-hidden="true">·</span>
                          <span>{service.duration[language]}</span>
                        </div>
                        <h3 className="mt-1 font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
                          {service.name[language]}
                        </h3>
                      </div>

                      <div className="text-right">
                        <div className="text-xs text-stone-500 dark:text-stone-400">
                          {isHindi ? 'सुविधा शुल्क' : 'Service Fee'}
                        </div>
                        <div className="font-serif text-xl font-bold text-[#651C32] dark:text-amber-300">
                          {formatPrice(service.serviceFee)}
                        </div>
                      </div>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                      {service.description[language]}
                    </p>

                    {/* Inclusions */}
                    <div className="mt-4 border-t border-stone-100 pt-3 dark:border-stone-800">
                      <h4 className="text-xs font-bold text-stone-900 dark:text-stone-200">
                        {t('templeDetail.inclusions')}
                      </h4>
                      <ul className="mt-2 space-y-1.5 text-xs text-stone-600 dark:text-stone-300">
                        {service.inclusions[language].map((inc, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Dress Code & Cancellation */}
                    <div className="mt-4 grid grid-cols-1 gap-2.5 rounded-xl border border-stone-100 bg-stone-50 p-3 text-xs text-stone-600 dark:border-stone-800 dark:bg-stone-800/50 dark:text-stone-400">
                      <div>
                        <strong className="text-stone-800 dark:text-stone-200">
                          {t('templeDetail.dressCode')}:{' '}
                        </strong>
                        <span>{service.dressCode[language]}</span>
                      </div>
                      <div>
                        <strong className="text-stone-800 dark:text-stone-200">
                          {t('templeDetail.idProof')}:{' '}
                        </strong>
                        <span>{service.idRequirements[language]}</span>
                      </div>
                      <div>
                        <strong className="text-stone-800 dark:text-stone-200">
                          {t('templeDetail.cancellation')}:{' '}
                        </strong>
                        <span>{service.cancellationPolicy[language]}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex items-center gap-3 border-t border-stone-100 pt-4 dark:border-stone-800">
                    <button
                      onClick={() => {
                        playTempleChime();
                        onOpenBooking(temple.id, service.id);
                      }}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#651C32] px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#521528] focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <span>{t('templeDetail.bookService')}</span>
                    </button>

                    <button
                      onClick={() => handleWhatsAppInquiry(service)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-600/30 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300"
                      title={t('templeDetail.inquireWhatsApp')}
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span className="hidden sm:inline">{t('templeDetail.inquireWhatsApp')}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Aarti & Darshan Schedule */}
        {activeTab === 'aarti' && (
          <div className="mt-8 space-y-4">
            <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <div className="border-b border-stone-200 bg-stone-50 px-6 py-4 dark:border-stone-800 dark:bg-stone-800/50">
                <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                  {temple.name[language]} — {t('templeDetail.darshanTimings')}
                </h3>
                <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                  {isHindi
                    ? 'दैनिक आरती समय मंदिर ट्रस्ट द्वारा निर्धारित हैं। विशेष पर्वों पर समय में परिवर्तन संभव है।'
                    : 'Daily aarti timings are established by the Temple Trust and may change during festive periods.'}
                </p>
              </div>

              <div className="divide-y divide-stone-100 dark:divide-stone-800">
                {temple.aartiSchedule.map((aarti, idx) => (
                  <div key={idx} className="flex flex-col justify-between gap-2 px-6 py-4 sm:flex-row sm:items-center">
                    <div>
                      <h4 className="font-serif text-base font-bold text-stone-900 dark:text-stone-100">
                        {aarti.name[language]}
                      </h4>
                      <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400">
                        {aarti.description[language]}
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-1.5 rounded-lg border border-amber-900/10 bg-amber-50/80 px-3 py-1.5 font-mono text-xs font-bold text-amber-900 dark:border-amber-400/20 dark:bg-amber-950/40 dark:text-amber-200 whitespace-nowrap shrink-0">
                      <Clock className="h-3.5 w-3.5 text-[#D97706]" />
                      <span>{aarti.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end">
              <a
                href={temple.officialTrustUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-900 hover:underline dark:text-amber-300"
              >
                <span>{t('templeDetail.directOfficialLink')}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Tab 3: Significance, History & Architecture */}
        {activeTab === 'about' && (
          <div className="mt-8 space-y-6">
            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                {isHindi ? 'आध्यात्मिक महिमा एवं महत्व' : 'Spiritual Significance'}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                {temple.significance[language]}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900">
                <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                  {isHindi ? 'इतिहास एवं परंपरा' : 'History & Heritage'}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  {temple.history[language]}
                </p>
              </div>

              <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900">
                <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                  {isHindi ? 'स्थापत्य कला एवं मंदिर संरचना' : 'Architecture & Temple Layout'}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  {temple.architecture[language]}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Guidelines & Dress Code */}
        {activeTab === 'rules' && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
                <span>{isHindi ? 'वस्त्र संहिता नियम' : 'Dress Code Guidelines'}</span>
              </h3>
              <ul className="mt-4 space-y-3 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                {temple.dressCodeRules[language].map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-bold text-[#651C32] dark:text-amber-400">•</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                <ShieldAlert className="h-5 w-5 text-[#651C32] dark:text-amber-400" />
                <span>{isHindi ? 'मंदिर परिसर के सामान्य नियम' : 'Temple Precinct Rules'}</span>
              </h3>
              <ul className="mt-4 space-y-3 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                {temple.templeRules[language].map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-bold text-[#651C32] dark:text-amber-400">•</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Tab 5: Travel & Route Guide */}
        {activeTab === 'travel' && (
          <div className="mt-8 space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                  <Plane className="h-5 w-5" />
                </div>
                <h4 className="mt-3 font-serif text-base font-bold text-stone-900 dark:text-stone-100">
                  {isHindi ? 'निकटतम हवाई अड्डा' : 'Nearest Airport'}
                </h4>
                <p className="mt-1 text-xs text-stone-700 dark:text-stone-300">
                  {temple.travelGuide.nearestAirport.name[language]}
                </p>
                <p className="mt-2 text-xs font-semibold text-stone-900 dark:text-stone-200">
                  {temple.travelGuide.nearestAirport.distance}
                </p>
              </div>

              <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                  <Train className="h-5 w-5" />
                </div>
                <h4 className="mt-3 font-serif text-base font-bold text-stone-900 dark:text-stone-100">
                  {isHindi ? 'निकटतम रेलवे स्टेशन' : 'Nearest Railway Station'}
                </h4>
                <p className="mt-1 text-xs text-stone-700 dark:text-stone-300">
                  {temple.travelGuide.nearestRailway.name[language]}
                </p>
                <p className="mt-2 text-xs font-semibold text-stone-900 dark:text-stone-200">
                  {temple.travelGuide.nearestRailway.distance}
                </p>
              </div>

              <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <Calendar className="h-5 w-5" />
                </div>
                <h4 className="mt-3 font-serif text-base font-bold text-stone-900 dark:text-stone-100">
                  {isHindi ? 'दर्शन हेतु श्रेष्ठ समय' : 'Best Time to Visit'}
                </h4>
                <p className="mt-1 text-xs text-stone-700 dark:text-stone-300">
                  {temple.travelGuide.bestTimeToVisit[language]}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <h4 className="flex items-center gap-2 font-serif text-base font-bold text-stone-900 dark:text-stone-100">
                <Car className="h-5 w-5 text-[#651C32] dark:text-amber-400" />
                <span>{isHindi ? 'सड़क मार्ग एवं वाहन कनेक्टिविटी' : 'Road Connectivity'}</span>
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                {temple.travelGuide.roadConnectivity[language]}
              </p>
              <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                <span className="text-xs text-stone-500">
                  {isHindi ? 'होटल एवं कैब पिकअप सुविधा उपलब्ध' : 'Hotel & Chauffeur Cab transfers available'}
                </span>
                <button
                  onClick={() => onOpenBooking(temple.id)}
                  className="text-xs font-semibold text-[#651C32] hover:underline dark:text-amber-300"
                >
                  {isHindi ? 'कैब व होटल इंक्वायरी करें →' : 'Cab & Hotel Inquiry →'}
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
