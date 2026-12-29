import React from 'react';
import { ArrowRight, Clock, ShieldCheck, Users, FileCheck2, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCatalog } from '../context/CatalogContext';
import { BUNDLED_IMAGES } from '../assets/images';
import { StatutoryDisclaimerBanner } from './StatutoryDisclaimerBanner';

interface TemplesHomeViewProps {
  onGoToServices: (templeId: string) => void;
  onGoToTimings: (templeId: string) => void;
  onOpenQuickBooking: (templeId?: string) => void;
}

const TESTIMONIALS = [
  {
    name: { hi: 'राजेश शर्मा व परिवार', en: 'Rajesh Sharma & Family' },
    city: { hi: 'अहमदाबाद, गुजरात', en: 'Ahmedabad, Gujarat' },
    temple: { hi: 'महाकालेश्वर, उज्जैन', en: 'Mahakaleshwar, Ujjain' },
    quote: {
      hi: 'भस्म आरती की सुबह ३ बजे की व्यवस्था और बुजुर्ग माताजी के लिए सेवक का सहयोग बेहद अनुशासित और सम्मानजनक था। शुल्क विभाजन पहले ही स्पष्ट बताया गया।',
      en: 'The 3 AM Bhasma Aarti coordination and ground sevak support for my elderly mother were calm and respectful. All fees were clearly itemized upfront.',
    },
  },
  {
    name: { hi: 'अनिता अग्रवाल', en: 'Anita Agarwal' },
    city: { hi: 'जयपुर, राजस्थान', en: 'Jaipur, Rajasthan' },
    temple: { hi: 'बांके बिहारी, वृंदावन', en: 'Banke Bihari, Vrindavan' },
    quote: {
      hi: 'वृंदावन की भीड़ में पहली बार हमारे बच्चों व परिवार ने सुरक्षित और शांत दर्शन किए। इत्र सेवा और पेड़ा प्रसादम समय पर मिला।',
      en: 'Even on a busy weekend in Vrindavan, our family felt guided and safe through the alleys. Itra seva and fresh peda prasad arrived right on time.',
    },
  },
  {
    name: { hi: 'सुनील पाटीदार', en: 'Sunil Patidar' },
    city: { hi: 'इंदौर, मध्य प्रदेश', en: 'Indore, Madhya Pradesh' },
    temple: { hi: 'काशी विश्वनाथ, वाराणसी', en: 'Kashi Vishwanath, Varanasi' },
    quote: {
      hi: 'रुद्राभिषेक संकल्प और स्टेशन ट्रांसफर एक ही बुकिंग संदर्भ से हो गया। ऑनलाइन ई-टिकट जांचने में भी बहुत सुविधा रही।',
      en: 'Rudrabhishek sankalp and station cab transfer ran smoothly under one booking reference. Checking our live status online was reassuring.',
    },
  },
];

export const TemplesHomeView: React.FC<TemplesHomeViewProps> = ({
  onGoToServices,
  onGoToTimings,
  onOpenQuickBooking,
}) => {
  const { isHindi, t } = useLanguage();
  const { temples, notices, siteSettings } = useCatalog();
  const activeNotices = notices.filter((n) => n.active).slice(0, 3);

  return (
    <div className="w-full">
      {/* Editorial Atmospheric Hero */}
      <section className="relative flex min-h-[76vh] w-full items-end overflow-hidden bg-[#1B1216] sm:min-h-[82vh]">
        <img
          src={BUNDLED_IMAGES.heroBraj}
          alt="Vrindavan and sacred Braj heritage skyline at dusk"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#120B0F] via-[#120B0F]/65 to-[#120B0F]/25"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-28 sm:px-6 sm:pb-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2CF7E]">
              {t('home.eyebrow')}
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-[1.14] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {t('home.headline')}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone-200 sm:text-base">
              {t('home.description')}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenQuickBooking()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#D4A44B] px-6 py-3 text-sm font-semibold text-[#1B1216] transition-colors hover:bg-[#E2B761]"
              >
                <span>{t('home.ctaBook')}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onGoToTimings(temples[0]?.id || 'bankebihari')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/35 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                <Clock className="h-4 w-4" />
                <span>{t('home.ctaTimings')}</span>
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/20 pt-5 text-xs text-stone-200 tabular-nums">
              <span>{t('home.statShrines')}</span>
              <span className="text-amber-400/70">·</span>
              <span>{t('home.statServices')}</span>
              <span className="text-amber-400/70">·</span>
              <span>
                {t('home.statSupport')}: {siteSettings.helplineDisplay}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Mandatory Statutory Disclosure */}
      <StatutoryDisclaimerBanner />

      {/* Welcome & Heritage Strip */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#651C32] dark:text-amber-400">
              {t('brand.wordmark')} · {t('brand.domain')}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-snug text-stone-900 dark:text-stone-100">
              {t('home.welcomeTitle')}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone-600 dark:text-stone-300">
              {t('home.welcomeBody')}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            <div className="overflow-hidden rounded-xl bg-stone-200 dark:bg-stone-800">
              <img
                src={BUNDLED_IMAGES.premMandir}
                alt="Prem Mandir Vrindavan illuminated at evening"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-xl bg-stone-200 dark:bg-stone-800">
              <img
                src={BUNDLED_IMAGES.govardhan}
                alt="Sacred Govardhan landscape in Braj"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Five Sacred Temples Grid */}
      <section className="border-t border-amber-900/10 bg-white/60 py-14 dark:border-stone-800 dark:bg-stone-950/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-bold text-stone-900 dark:text-stone-100">
              {t('home.shrinesTitle')}
            </h2>
            <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
              {t('home.shrinesSubtitle')}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {temples.map((temple) => {
              const lowestFee = Math.min(...temple.services.map((s) => s.serviceFee));
              const firstAarti = temple.aartiSchedule[0];
              return (
                <article
                  key={temple.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-amber-900/12 bg-white shadow-xs transition-colors hover:border-[#651C32]/35 dark:border-stone-800 dark:bg-stone-900"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-800">
                    <img
                      src={temple.heroImage}
                      alt={temple.name[isHindi ? 'hi' : 'en']}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-stone-500 dark:text-stone-400">
                      <MapPin className="h-3 w-3 shrink-0 text-[#651C32] dark:text-amber-400" />
                      <span>
                        {temple.city[isHindi ? 'hi' : 'en']}, {temple.state[isHindi ? 'hi' : 'en']}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-serif text-xl font-bold leading-snug text-stone-900 dark:text-stone-100">
                      {temple.shortName[isHindi ? 'hi' : 'en']}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                      {temple.tagline[isHindi ? 'hi' : 'en']}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-stone-200 pt-3 text-[11px] text-stone-600 dark:border-stone-800 dark:text-stone-400">
                      <span className="tabular-nums">
                        {isHindi ? 'प्रथम आरती:' : 'First Aarti:'}{' '}
                        <strong className="text-stone-900 dark:text-stone-200">
                          {firstAarti?.time.split(' ')[0] || '04:00'}
                        </strong>
                      </span>
                      <span className="tabular-nums">
                        {isHindi ? 'सुविधा शुल्क प्रारंभ:' : 'From'}{' '}
                        <strong className="text-[#651C32] dark:text-amber-400">
                          ₹{lowestFee}
                        </strong>
                      </span>
                    </div>

                    <div className="mt-5 flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => onGoToServices(temple.id)}
                        className="flex-1 rounded-lg bg-[#651C32] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#521528]"
                      >
                        {t('home.viewServices')}
                      </button>
                      <button
                        type="button"
                        onClick={() => onGoToTimings(temple.id)}
                        className="rounded-lg border border-stone-300 px-3 py-2 text-xs font-semibold text-stone-700 transition-colors hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
                      >
                        {t('home.viewTimings')}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Advisories & Notices */}
      {activeNotices.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
              {t('home.noticesTitle')}
            </h2>
            <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
              {t('home.noticesSubtitle')}
            </p>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {activeNotices.map((notice) => (
              <article
                key={notice.id}
                className="flex flex-col justify-between rounded-xl border border-amber-900/15 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
              >
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#651C32] dark:text-amber-400">
                    {notice.category} · {notice.dateLabel}
                  </p>
                  <h3 className="mt-2 font-serif text-base font-bold text-stone-900 dark:text-stone-100">
                    {notice.title[isHindi ? 'hi' : 'en']}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                    {notice.body[isHindi ? 'hi' : 'en']}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Trust Pillars */}
      <section className="border-y border-amber-900/10 bg-[#F3ECE1]/60 py-14 dark:border-stone-800 dark:bg-stone-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
            {t('home.trustTitle')}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-amber-900/10 bg-white p-6 dark:border-stone-800 dark:bg-stone-950">
              <FileCheck2 className="h-5 w-5 text-[#651C32] dark:text-amber-400" />
              <h3 className="mt-3 font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                {t('home.trust1Title')}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                {t('home.trust1Desc')}
              </p>
            </div>
            <div className="rounded-xl border border-amber-900/10 bg-white p-6 dark:border-stone-800 dark:bg-stone-950">
              <Users className="h-5 w-5 text-[#651C32] dark:text-amber-400" />
              <h3 className="mt-3 font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                {t('home.trust2Title')}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                {t('home.trust2Desc')}
              </p>
            </div>
            <div className="rounded-xl border border-amber-900/10 bg-white p-6 dark:border-stone-800 dark:bg-stone-950">
              <ShieldCheck className="h-5 w-5 text-[#651C32] dark:text-amber-400" />
              <h3 className="mt-3 font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                {t('home.trust3Title')}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                {t('home.trust3Desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
            {t('home.testimonialsTitle')}
          </h2>
          <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
            {t('home.testimonialsSubtitle')}
          </p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.name.en}
              className="flex flex-col justify-between rounded-xl border border-amber-900/10 bg-white p-6 dark:border-stone-800 dark:bg-stone-900"
            >
              <blockquote className="text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                “{item.quote[isHindi ? 'hi' : 'en']}”
              </blockquote>
              <figcaption className="mt-4 border-t border-stone-200 pt-3 text-xs dark:border-stone-800">
                <p className="font-semibold text-stone-900 dark:text-stone-100">
                  {item.name[isHindi ? 'hi' : 'en']}
                </p>
                <p className="text-[11px] text-stone-500 dark:text-stone-400">
                  {item.city[isHindi ? 'hi' : 'en']} · {item.temple[isHindi ? 'hi' : 'en']}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
};
