import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { BRAJ_DESTINATIONS } from '../data/brajData';
import { X, CheckCircle2, MessageCircle, Send, Sparkles, Compass } from 'lucide-react';
import { playTempleChime } from '../utils/templeAmbiance';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialInterest?: string;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  initialInterest,
}) => {
  const { t, isHindi, language } = useLanguage();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [interest, setInterest] = useState(initialInterest || 'Shri Banke Bihari Temple');
  const [notes, setNotes] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  React.useEffect(() => {
    if (initialInterest) setInterest(initialInterest);
  }, [initialInterest]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      playTempleChime();
    }, 600);
  };

  const getWhatsAppUrl = () => {
    const msg = isHindi
      ? `राधे राधे! मेरा नाम ${fullName || 'श्रद्धालु'} है (${city || 'भारत'})। मुझे वृंदावन/ब्रज यात्रा (${interest}) के संदर्भ में दर्शन व व्यवस्था की जानकारी चाहिए।\n• यात्रा तिथि: ${visitDate || 'जल्द ही'}\n• विशेष आवश्यकता: ${notes || 'सामान्य'}`
      : `Radhe Radhe! My name is ${fullName || 'Devotee'} from ${city || 'India'}. I am planning a pilgrimage to Vrindavan/Braj regarding ${interest}.\n• Preferred Date: ${visitDate || 'Soon'}\n• Special Inquiries: ${notes || 'General'}\nPlease guide me on visit details.`;
    return `https://wa.me/919876543210?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-amber-900/20 bg-[#FAF8F5] p-6 shadow-2xl transition-colors dark:border-stone-800 dark:bg-stone-900 sm:p-8"
        role="dialog"
        aria-modal="true"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-stone-500 hover:bg-stone-200 dark:text-stone-400 dark:hover:bg-stone-800"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        {isSuccess ? (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-400">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <h3 className="mt-4 font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
              {t('enquiry.successTitle')}
            </h3>

            <p className="mx-auto mt-2 max-w-md text-xs sm:text-sm text-stone-600 dark:text-stone-300">
              {t('enquiry.successDesc')}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-xs font-bold text-white shadow-xs hover:bg-emerald-800"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t('enquiry.whatsappDirect')}</span>
              </a>

              <button
                onClick={() => {
                  setIsSuccess(false);
                  onClose();
                }}
                className="rounded-xl border border-stone-300 bg-white px-5 py-3 text-xs font-semibold text-stone-800 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
              >
                {isHindi ? 'बंद करें' : 'Close'}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-400">
              <Sparkles className="h-4 w-4 text-[#D97706]" />
              <span>{t('enquiry.badge')}</span>
            </div>

            <h3 className="mt-1 font-serif text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
              {t('enquiry.title')}
            </h3>

            <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
              {t('enquiry.subtitle')}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                    {t('enquiry.fullName')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={isHindi ? 'जैसे: आनंद शर्मा' : 'e.g. Anand Sharma'}
                    className="mt-1.5 h-10 w-full rounded-xl border border-stone-300 bg-white px-3 text-xs text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                    {t('enquiry.phone')} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit WhatsApp number"
                    className="mt-1.5 h-10 w-full rounded-xl border border-stone-300 bg-white px-3 text-xs text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                    {t('enquiry.email')}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="devotee@example.com"
                    className="mt-1.5 h-10 w-full rounded-xl border border-stone-300 bg-white px-3 text-xs text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                    {t('enquiry.city')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={isHindi ? 'जैसे: दिल्ली, मुंबई, जयपुर' : 'e.g. New Delhi, Mumbai, London'}
                    className="mt-1.5 h-10 w-full rounded-xl border border-stone-300 bg-white px-3 text-xs text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                    {t('enquiry.interest')}
                  </label>
                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-xl border border-stone-300 bg-white px-3 text-xs font-medium text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                  >
                    {BRAJ_DESTINATIONS.map((d) => (
                      <option key={d.id} value={d.name.en}>
                        {d.name[language]}
                      </option>
                    ))}
                    <option value="84 Kos Parikrama">{isHindi ? '८४ कोस ब्रज यात्रा' : '84-Kos Braj Yatra'}</option>
                    <option value="Yamuna Aarti & Boat">{isHindi ? 'यमुना महाआरती व नौका' : 'Yamuna Maha Aarti & Boat'}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                    {t('enquiry.visitDate')}
                  </label>
                  <input
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-xl border border-stone-300 bg-white px-3 text-xs text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                  {t('enquiry.notes')}
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={isHindi ? 'वृद्ध माता-पिता हेतु व्हीलचेयर, आश्रम व्यवस्था आदि...' : 'Wheelchair for elderly parents, ashram stays, chauffeur pickup...'}
                  className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white p-3 text-xs text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#651C32] py-3 text-xs font-bold text-white shadow-xs hover:bg-[#521528] disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  <span>{isSubmitting ? t('enquiry.submitting') : t('enquiry.submit')}</span>
                </button>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-600/30 bg-emerald-50 px-5 py-3 text-xs font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
};
