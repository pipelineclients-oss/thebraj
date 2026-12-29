import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { TEMPLES_DATA } from '../data/temples';
import { X, CheckCircle2, MessageCircle, ShieldAlert, Sparkles, Send } from 'lucide-react';
import { playTempleChime } from '../utils/templeAmbiance';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTempleId?: string;
  initialServiceId?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialTempleId,
  initialServiceId,
}) => {
  const { t, isHindi, language } = useLanguage();

  const [templeId, setTempleId] = useState<string>(initialTempleId || 'mahakaleshwar');
  const [serviceId, setServiceId] = useState<string>(initialServiceId || '');
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [yatraDate, setYatraDate] = useState<string>('');
  const [devoteesCount, setDevoteesCount] = useState<string>('2');
  const [specialReq, setSpecialReq] = useState<string>('');

  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Sync initial props if changed
  React.useEffect(() => {
    if (initialTempleId) setTempleId(initialTempleId);
    if (initialServiceId) setServiceId(initialServiceId);
  }, [initialTempleId, initialServiceId]);

  if (!isOpen) return null;

  const currentTemple = TEMPLES_DATA.find((tmpl) => tmpl.id === templeId) || TEMPLES_DATA[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      playTempleChime();
    }, 600);
  };

  const getWhatsAppLink = () => {
    const templeName = currentTemple.name[language];
    const serviceObj = currentTemple.services.find((s) => s.id === serviceId);
    const serviceName = serviceObj ? serviceObj.name[language] : (isHindi ? 'सुगम दर्शन' : 'General Darshan');

    const msg = isHindi
      ? `नमस्ते दिव्य यात्रा! मेरा नाम ${fullName || 'श्रद्धालु'} है (${city || 'भारत'})। मुझे ${templeName} के लिए ${serviceName} की बुकिंग करनी है।\n• यात्रा तिथि: ${yatraDate || 'जल्द ही'}\n• कुल श्रद्धालु: ${devoteesCount}\n• विशेष आवश्यकता: ${specialReq || 'कोई नहीं'}\nकृपया सुविधा शुल्क व व्यवस्था की पुष्टि करें।`
      : `Namaste Divya Yatra! My name is ${fullName || 'Devotee'} from ${city || 'India'}. I want to request darshan assistance for ${templeName} (${serviceName}).\n• Preferred Date: ${yatraDate || 'Soon'}\n• Total Devotees: ${devoteesCount}\n• Special Needs: ${specialReq || 'None'}\nPlease share booking availability and details.`;

    return `https://wa.me/919876543210?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-amber-900/20 bg-[#FAF8F5] p-6 shadow-2xl transition-colors dark:border-stone-800 dark:bg-stone-900 sm:p-8"
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-stone-500 hover:bg-stone-200 dark:text-stone-400 dark:hover:bg-stone-800"
          aria-label={t('bookingModal.close')}
        >
          <X className="h-5 w-5" />
        </button>

        {isSubmitted ? (
          /* Confirmation State */
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-400">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <h3 className="mt-4 font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
              {t('bookingModal.successTitle')}
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm text-stone-600 dark:text-stone-300">
              {t('bookingModal.successDesc')}
            </p>

            <div className="mt-6 rounded-xl border border-amber-900/10 bg-amber-50 p-4 text-left text-xs text-amber-900 dark:border-stone-800 dark:bg-stone-800/60 dark:text-amber-200">
              <p><strong>{isHindi ? 'मंदिर:' : 'Temple:'}</strong> {currentTemple.name[language]}</p>
              <p className="mt-1"><strong>{isHindi ? 'नाम:' : 'Name:'}</strong> {fullName} ({phone})</p>
              <p className="mt-1"><strong>{isHindi ? 'तिथि:' : 'Date:'}</strong> {yatraDate || (isHindi ? 'अतिशीघ्र' : 'Earliest')}</p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 text-xs font-bold text-white shadow-xs hover:bg-emerald-800"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t('bookingModal.whatsappDirect')}</span>
              </a>

              <button
                onClick={() => {
                  setIsSubmitted(false);
                  onClose();
                }}
                className="inline-flex items-center justify-center rounded-lg border border-stone-300 bg-white px-5 py-3 text-xs font-semibold text-stone-800 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
              >
                {t('bookingModal.close')}
              </button>
            </div>
          </div>
        ) : (
          /* Form Content */
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-400">
              <Sparkles className="h-4 w-4 text-[#D97706]" />
              <span>{isHindi ? 'दिव्य यात्रा सुविधा डेस्क' : 'Divya Yatra Facilitation Desk'}</span>
            </div>

            <h2 className="mt-1 font-serif text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
              {t('bookingModal.title')}
            </h2>
            <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
              {t('bookingModal.subtitle')}
            </p>

            {/* Mandatory Statutory Notice */}
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-900/15 bg-amber-50 p-3 text-xs text-amber-950 dark:border-amber-400/20 dark:bg-amber-950/40 dark:text-amber-200">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
              <p className="leading-snug">
                {isHindi
                  ? 'यह एक स्वतंत्र सुविधा सेवा है, मंदिर की आधिकारिक वेबसाइट नहीं। दर्शन/सेवा की अंतिम पुष्टि मंदिर ट्रस्ट के नियमों और उपलब्धता पर निर्भर है।'
                  : 'Independent facilitation service. Not the official temple website. Final darshan/seva confirmation depends on temple trust rules and availability.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              
              {/* Select Temple & Service */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                    {isHindi ? 'पवित्र तीर्थ धाम *' : 'Sacred Temple Destination *'}
                  </label>
                  <select
                    value={templeId}
                    onChange={(e) => {
                      setTempleId(e.target.value);
                      setServiceId('');
                    }}
                    required
                    className="mt-1.5 h-10 w-full rounded-lg border border-stone-300 bg-white px-3 text-xs font-medium text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                  >
                    {TEMPLES_DATA.map((tItem) => (
                      <option key={tItem.id} value={tItem.id}>
                        {tItem.name[language]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                    {t('bookingModal.serviceSelect')}
                  </label>
                  <select
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-stone-300 bg-white px-3 text-xs font-medium text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                  >
                    <option value="">{isHindi ? 'सामान्य दर्शन सहायता (न्यूनतम शुल्क)' : 'Standard Darshan Escort'}</option>
                    {currentTemple.services.map((svc) => (
                      <option key={svc.id} value={svc.id}>
                        {svc.name[language]} (₹{svc.serviceFee})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Devotee Name & Phone */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                    {t('bookingModal.fullName')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t('bookingModal.fullNamePlaceholder')}
                    className="mt-1.5 h-10 w-full rounded-lg border border-stone-300 bg-white px-3 text-xs text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                    {t('bookingModal.phone')} *
                  </label>
                  <input
                    type="tel"
                    required
                    pattern="[0-9]{10}"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t('bookingModal.phonePlaceholder')}
                    className="mt-1.5 h-10 w-full rounded-lg border border-stone-300 bg-white px-3 text-xs text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                  />
                </div>
              </div>

              {/* City, Date, Devotees Count */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                    {t('bookingModal.city')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={t('bookingModal.cityPlaceholder')}
                    className="mt-1.5 h-10 w-full rounded-lg border border-stone-300 bg-white px-3 text-xs text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                    {t('bookingModal.yatraDate')} *
                  </label>
                  <input
                    type="date"
                    required
                    value={yatraDate}
                    onChange={(e) => setYatraDate(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-stone-300 bg-white px-3 text-xs text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                    {t('bookingModal.devoteesCount')}
                  </label>
                  <select
                    value={devoteesCount}
                    onChange={(e) => setDevoteesCount(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-stone-300 bg-white px-3 text-xs font-medium text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                  >
                    <option value="1">1 {isHindi ? 'श्रद्धालु' : 'Devotee'}</option>
                    <option value="2">2 {isHindi ? 'श्रद्धालु' : 'Devotees'}</option>
                    <option value="3-4">3 - 4 {isHindi ? 'श्रद्धालु' : 'Devotees'}</option>
                    <option value="5-8">5 - 8 {isHindi ? 'श्रद्धालु (परिवार)' : 'Family'}</option>
                    <option value="8+">8+ {isHindi ? 'बड़ा समूह' : 'Large Group'}</option>
                  </select>
                </div>
              </div>

              {/* Special Requirements */}
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                  {t('bookingModal.specialReq')}
                </label>
                <textarea
                  rows={2}
                  value={specialReq}
                  onChange={(e) => setSpecialReq(e.target.value)}
                  placeholder={t('bookingModal.specialReqPlaceholder')}
                  className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white p-3 text-xs text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                />
              </div>

              {/* Submit Buttons */}
              <div className="flex flex-col gap-3 pt-3 sm:flex-row">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#651C32] py-3 text-xs font-bold text-white shadow-xs hover:bg-[#521528] focus:outline-none focus:ring-2 focus:ring-amber-500 disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  <span>{isSubmitting ? t('bookingModal.submitting') : t('bookingModal.submitBtn')}</span>
                </button>

                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-600/30 bg-emerald-50 px-5 py-3 text-xs font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300"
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
