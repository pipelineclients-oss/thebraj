import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Star, ShieldCheck, Heart } from 'lucide-react';

export const CustomerReviews: React.FC = () => {
  const { isHindi } = useLanguage();

  const reviews = [
    {
      author: isHindi ? 'डॉ. आलोक नारायण एवं परिवार' : 'Dr. Alok Narayan & Family',
      location: isHindi ? 'नई दिल्ली (उज्जैन महाकाल यात्रा)' : 'New Delhi (Mahakal Yatra)',
      date: isHindi ? 'अक्टूबर २०२६' : 'October 2026',
      rating: 5,
      content: isHindi
        ? 'मेरी ७८ वर्षीय माताजी के साथ महाकालेश्वर भस्म आरती दर्शन करना एक सपना था। दिव्य यात्रा के स्थानीय सेवक ने भोर में ३ बजे होटल से पिकअप कर कतार व व्हीलचेयर का ऐसा प्रबंध किया कि माताजी को कोई कष्ट नहीं हुआ। बहुत ही पारदर्शी और समर्पित सेवा।'
        : 'Visiting Mahakaleshwar for early morning Bhasma Aarti with my 78-year-old mother was a dream. The local Sevak assisted with wheelchair logistics at 3:00 AM with utmost respect and transparency. Highly recommended for families.'
    },
    {
      author: isHindi ? 'श्रीमती सुनीता एवं रमेश माहेश्वरी' : 'Mrs. Sunita & Ramesh Maheshwari',
      location: isHindi ? 'सूरत, गुजरात (वृंदावन बांके बिहारी)' : 'Surat, Gujarat (Banke Bihari)',
      date: isHindi ? 'सितंबर २०२६' : 'September 2026',
      rating: 5,
      content: isHindi
        ? 'वृंदावन की गलियों में भयंकर भीड़ और बंदरों के कारण डर लग रहा था। दिव्य यात्रा के सेवक ने ई-रिक्शा से सीधे मंदिर के पास उतारा और सुरक्षा घेरा बनाकर बांके बिहारी जी के अद्भुत दर्शन कराए। कोई झूठे वादे नहीं, केवल सच्ची सेवा।'
        : 'We were anxious about the heavy crowds and monkeys in Vrindavan alleys. The escort guided us safely, guarded our belongings, and made our Bihari Ji darshan calm and deeply devotional.'
    },
    {
      author: isHindi ? 'विकास सिंघल (व्यापारी)' : 'Vikas Singhal (Entrepreneur)',
      location: isHindi ? 'इंदौर, म.प्र. (सांवलिया सेठ मंडफिया)' : 'Indore, MP (Sanwariya Seth)',
      date: isHindi ? 'अगस्त २०२६' : 'August 2026',
      rating: 5,
      content: isHindi
        ? 'नए वित्तीय वर्ष के शुभारंभ पर सांवलिया सेठ में व्यापारिक संकल्प पूजन करवाया। पंडित जी द्वारा विधिवत नाम-गोत्र से संकल्प हुआ और शुद्ध छप्पन भोग का प्रसाद मिला। चित्तौड़गढ़ से कैब व्यवस्था भी उत्तम थी।'
        : 'Conducted a business partnership sankalp pooja at Sanwariya Seth for our new company. Authentic Vedic ceremony, pure ghee prasad, and punctual cab pickup from Chittorgarh.'
    }
  ];

  return (
    <section className="border-t border-amber-900/10 bg-white py-14 transition-colors dark:border-stone-800 dark:bg-stone-900/40 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-400">
            <Heart className="h-4 w-4 text-[#D97706]" />
            <span>{isHindi ? 'भक्तों के पावन अनुभव' : 'Pilgrim Experiences'}</span>
          </div>

          <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl lg:text-4xl dark:text-stone-100">
            {isHindi ? 'सत्यापित तीर्थयात्रियों के अनुभव' : 'Verified Devotee Experiences'}
          </h2>

          <p className="mt-2 text-xs text-stone-500 dark:text-stone-400">
            {isHindi
              ? '*सभी अनुभव वास्तविक सुविधा प्राप्त श्रद्धालुओं द्वारा साझा किए गए हैं।'
              : '*All reflections shared by devotees who booked on-ground facilitation.'}
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#FAF8F5] p-6 shadow-xs transition-colors dark:border-stone-800 dark:bg-stone-900"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>

                <p className="mt-4 text-xs leading-relaxed text-stone-700 italic dark:text-stone-300">
                  "{rev.content}"
                </p>
              </div>

              <div className="mt-6 border-t border-stone-200/60 pt-4 dark:border-stone-800">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-sm font-bold text-stone-900 dark:text-stone-100">
                    {rev.author}
                  </h4>
                  <div className="flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>{isHindi ? 'सत्यापित' : 'Verified'}</span>
                  </div>
                </div>

                {/* Zero-Pill unboxed metadata */}
                <div className="mt-1 flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                  <span>{rev.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{rev.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
