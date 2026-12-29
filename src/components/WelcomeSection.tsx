import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { BookOpen, Sparkles, X, ChevronRight } from 'lucide-react';
import { playTempleChime } from '../utils/templeAmbiance';

export const WelcomeSection: React.FC = () => {
  const { t, isHindi } = useLanguage();
  const [isReadingOpen, setIsReadingOpen] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#FAF8F5] py-16 transition-colors dark:bg-[#120D10] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          
          {/* Left Column: Editorial Archival Photograph */}
          <div className="lg:col-span-5">
            <div className="group relative overflow-hidden rounded-2xl border border-amber-900/15 bg-stone-100 shadow-xl dark:border-stone-800 dark:bg-stone-900">
              <img
                src="/src/assets/images/temple_radharaman_1793632396400.jpg"
                alt="Ancient carved sandstone arches of Shri Radha Raman temple courtyard"
                className="h-80 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-96 lg:h-[460px]"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-[11px] font-semibold tracking-wider uppercase text-amber-300">
                  {isHindi ? '५०० वर्षीय जीवंत परंपरा' : '500-Year-Old Living Sanctuary'}
                </p>
                <h4 className="mt-1 font-serif text-base font-bold sm:text-lg">
                  {isHindi ? 'श्री राधा रमण मंदिर प्रांगण' : 'Shri Radha Raman Courtyard'}
                </h4>
                <p className="mt-0.5 text-xs text-stone-300">
                  {isHindi ? 'अखंड पावन अग्नि एवं सात्विक वैदिक सेवा' : 'Unbroken Sacred Fire Since 1542 CE'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Essay & Philosophical Context */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
              <Sparkles className="h-4 w-4 text-[#D97706]" />
              <span>{t('welcome.badge')}</span>
            </div>

            <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl lg:text-4xl dark:text-stone-100 [text-wrap:balance]">
              {t('welcome.title')}
            </h2>

            <p className="mt-3 text-sm italic text-amber-900 dark:text-amber-300 font-serif">
              "{t('welcome.subtitle')}"
            </p>

            <div className="mt-5 space-y-4 text-xs sm:text-sm leading-relaxed text-stone-700 dark:text-stone-300">
              <p>{t('welcome.p1')}</p>
              <p>{t('welcome.p2')}</p>
            </div>

            {/* Read More Trigger */}
            <div className="mt-6 flex items-center gap-4">
              <button
                onClick={() => {
                  playTempleChime();
                  setIsReadingOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#651C32] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#521528] focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <BookOpen className="h-4 w-4 text-amber-300" />
                <span>{t('welcome.readMore')}</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* Expandable Reading Modal */}
      {isReadingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div
            className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-amber-900/20 bg-[#FAF8F5] p-6 shadow-2xl transition-colors dark:border-stone-800 dark:bg-stone-900 sm:p-8"
            role="dialog"
            aria-modal="true"
          >
            <button
              onClick={() => setIsReadingOpen(false)}
              className="absolute right-4 top-4 rounded-lg p-2 text-stone-500 hover:bg-stone-200 dark:text-stone-400 dark:hover:bg-stone-800"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-400">
              <Sparkles className="h-4 w-4 text-[#D97706]" />
              <span>{isHindi ? 'धरोहर एवं दर्शन' : 'Heritage & Metaphysics'}</span>
            </div>

            <h3 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
              {isHindi
                ? 'ब्रज मंडल: चौरासी कोस की पावन धरा और भक्ति दर्शन'
                : 'The Braj Mandala: The 84-Kos Pilgrimage & The Theology of Divine Love'}
            </h3>

            <div className="mt-4 space-y-4 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
              <p>
                {isHindi
                  ? 'श्रीमद्भागवत एवं पद्म पुराण के अनुसार ब्रज मंडल चौरासी कोस (~२५० किलोमीटर) के विस्तृत क्षेत्र में फैला हुआ है। इसमें १२ पावन वन (यथा वृंदावन, मधुवन, तालवन, कामवन, कुमुदवन, भद्रवन) और २४ उपवन सम्मिलित हैं। यमुना जी इस संपूर्ण मंडल को अमृतमयी जीवनदायिनी धारा के रूप में आलिंगनबद्ध करती हैं।'
                  : 'According to the Shrimad Bhagavatam and Padma Purana, the sacred territory of Braj covers an expanse of 84 Kos (~250 square kilometers). It encompasses 12 legendary sacred forests (including Vrindavan, Madhuvan, Talavan, and Kamavan) and 24 sub-forests, all nourished by the gently curving Yamuna River.'}
              </p>

              <div className="rounded-xl border border-amber-900/10 bg-amber-50 p-4 text-amber-950 dark:border-stone-800 dark:bg-stone-800/60 dark:text-amber-200">
                <h4 className="font-serif text-sm font-bold">
                  {isHindi ? 'षड्गोस्वामियों का योगदान:' : 'The Legacy of the Six Goswamis:'}
                </h4>
                <p className="mt-1">
                  {isHindi
                    ? 'सोलहवीं शताब्दी में श्री रूप गोस्वामी, श्री सनातन गोस्वामी, श्री जीव गोस्वामी, श्री गोपाल भट्ट गोस्वामी, श्री रघुनाथ दास गोस्वामी और श्री रघुनाथ भट्ट गोस्वामी ने वृंदावन को पुनः स्थापित किया। उन्होंने गोविंद देव, मदन मोहन और राधा दामोदर मंदिरों की प्रतिष्ठा की।'
                    : 'During the 16th century, the Six Goswamis arrived under the inspiration of Sri Chaitanya Mahaprabhu. They uncovered the lost sites of Krishna\'s pastimes, authored over two hundred Sanskrit treatises, and erected the historic red sandstone sanctuaries of Govind Dev, Madan Mohan, and Radha Damodar.'}
                </p>
              </div>

              <p>
                {isHindi
                  ? 'आज वृंदावन में ५,००० से अधिक देवालय हैं। प्रातःकाल भोर की मंगला आरती से लेकर रात्रि के शयन दर्शन तक संपूर्ण नगरी संकीर्तन, शंख ध्वनि और भावपूर्ण भक्ति से स्पंदित रहती है।'
                  : 'Today, Vrindavan is home to over 5,000 active temples. From pre-dawn Mangala aartis along the Yamuna to evening incense offerings, the town lives as a vibrant sanctuary of peace, devotion, and hospitality.'}
              </p>
            </div>

            <div className="mt-6 border-t border-stone-200 pt-4 text-right dark:border-stone-800">
              <button
                onClick={() => setIsReadingOpen(false)}
                className="rounded-lg bg-[#651C32] px-5 py-2 text-xs font-semibold text-white hover:bg-[#521528]"
              >
                {t('welcome.close')}
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
